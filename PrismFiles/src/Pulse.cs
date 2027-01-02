// created by prism.macroworks.co.uk
using System;
using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Net.Sockets;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Threading;

[ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]
class Enumerator {}
[ComImport, Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface Devices {
    void EnumEndpoints();
    void GetDefaultAudioEndpoint(int flow, int role, out Endpoint device);
}
[ComImport, Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface Endpoint {
    void Activate(ref Guid iid, int context, IntPtr parameters, out Audio audio);
    void OpenPropertyStore();
    void GetId([MarshalAs(UnmanagedType.LPWStr)] out string id);
}
[ComImport, Guid("1CB9AD4C-DBFA-4C32-B178-C2F568A703B2"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface Audio {
    void Initialize(int mode, int flags, long duration, long periodicity, IntPtr format, IntPtr session);
    void BufferSize(); void Latency(); void Padding(); void Supported();
    void GetMixFormat(out IntPtr format);
    void Period(); void Start(); void Stop(); void Reset(); void Event();
    void GetService(ref Guid iid, out Capture capture);
}
[ComImport, Guid("C8ADBD64-E71E-48A0-A4DE-185C395CD317"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface Capture {
    void GetBuffer(out IntPtr data, out int frames, out int flags, IntPtr pos, IntPtr time);
    void ReleaseBuffer(int frames);
    void GetNextPacketSize(out int frames);
}

class Pulse {
    static volatile string json = "";
    static volatile bool exit;
    static int clients;
    static bool test;
    static Process library;
    static void StartLibrary(){
        try{
            var start=new ProcessStartInfo(System.IO.Path.Combine(AppDomain.CurrentDomain.BaseDirectory,@"runtime\node.exe"),@"src\server.cjs");
            start.WorkingDirectory=AppDomain.CurrentDomain.BaseDirectory;
            start.UseShellExecute=false;start.CreateNoWindow=true;
            start.RedirectStandardInput=true;
            library=Process.Start(start);
        }catch{}
    }

    class Meter {
        double priorBass, priorMid, priorHigh, fluxMean, fluxDev, band;
        int serial;
        double low, low2, mid, b, h, l, bass, high, level, hit, drop, avg, slow, peak = .03;
        int count;
        long lastHit = -1000, lastDrop = -3000;
        readonly Stopwatch clock = Stopwatch.StartNew();
        double a, c;
        public Meter(int rate) {
            a = 1-Math.Exp(-2*Math.PI*160/rate);
            c = 1-Math.Exp(-2*Math.PI*3400/rate);
        }
        public void Sample(double x) {
            if (double.IsNaN(x) || Math.Abs(x)>8) x=0;
            low += a*(x-low); low2 += a*(low-low2); mid += c*(x-mid);
            band += (mid-low2)*(mid-low2);
            b += low2*low2; h += (x-mid)*(x-mid); l += x*x;
            count++;
        }
        double Clamp(double x) { return Math.Min(1, Math.Max(0,x)); }
        double Smooth(double old, double x) { return old+(x-old)*(x>old?.7:.19); }
        long prev;
        public void Update() {
            UpdateAt(clock.ElapsedMilliseconds);
        }
        public void UpdateAt(long now) {
            double dt = Math.Max(1,now-prev); prev=now;
            double n=Math.Max(1,count), rms=Math.Sqrt(l/n);
            if(count==0 && dt < 25) { prev=now-(long)dt; return; }
            peak=Math.Max(.012,Math.Max(rms,peak*Math.Exp(-dt/1800)));
            double gain=1/(peak+.002);
            double raw=Clamp(Math.Sqrt(b/n)*gain*1.35);
            bass=Smooth(bass,raw);
            high=Smooth(high,Clamp(Math.Sqrt(h/n)*gain*4));
            level=Smooth(level,Clamp(rms*gain));
            hit*=Math.Exp(-dt/90); drop*=Math.Exp(-dt/440);
            // Positive changes in three bands catch kicks, snares and softer percussion.
            double lo=Math.Sqrt(b/n)*gain, md=Math.Sqrt(band/n)*gain, hi=Math.Sqrt(h/n)*gain;
            double flux=Math.Max(0,lo-priorBass)*1.35+Math.Max(0,md-priorMid)*.85+Math.Max(0,hi-priorHigh)*1.8;
            double floor=Math.Max(.065,fluxMean+1.7*fluxDev);
            double smoothing=1-Math.Exp(-dt/350);
            fluxDev+=(Math.Abs(flux-fluxMean)-fluxDev)*smoothing;
            fluxMean+=(flux-fluxMean)*smoothing;
            priorBass=lo; priorMid=md; priorHigh=hi;
            if (now-lastHit>155 && rms>.0008 && (flux>floor || (raw>.19 && raw>avg*1.25+.055))) {
                hit=Clamp(Math.Max((raw-avg)*2.1,.35+(flux-floor)*1.6)); lastHit=now; serial++;
                if (now>1000 && now-lastDrop>1900 && raw>.62 && raw>slow*1.65+.14 && raw-avg>.31) {
                    drop=Clamp((raw-slow)*1.6); lastDrop=now;
                }
            }
            avg+=(raw-avg)*(1-Math.Exp(-dt/125));
            slow+=(raw-slow)*(1-Math.Exp(-dt/1150));
            b=h=l=band=0; count=0;
            json=String.Format(CultureInfo.InvariantCulture,
                "{{\"bass\":{0:F3},\"hit\":{1:F3},\"drop\":{2:F3},\"high\":{3:F3},\"level\":{4:F3},\"seq\":{5}"+" "+"}}",
                bass,hit,drop,high,level,serial);
        }
    }

    static void Release(object o) { if (o!=null) Marshal.ReleaseComObject(o); }
    static void Listen() {
        Devices ds=null; Endpoint device=null; Audio audio=null; Capture capture=null;
        IntPtr format=IntPtr.Zero;
        try {
            ds=(Devices)new Enumerator();
            ds.GetDefaultAudioEndpoint(0,1,out device);
            string id; device.GetId(out id);
            Guid guid=typeof(Audio).GUID;
            device.Activate(ref guid,23,IntPtr.Zero,out audio);
            audio.GetMixFormat(out format);
            int tag=Marshal.ReadInt16(format), rate=Marshal.ReadInt32(format,4);
            int channels=Marshal.ReadInt16(format,2), stride=Marshal.ReadInt16(format,12);
            int width=Marshal.ReadInt16(format,14)/8;
            if(tag==-2) tag=Marshal.ReadInt32(format,24);
            if(!((tag==3 && width==4) || (tag==1 && width>=2 && width<=4))) throw new NotSupportedException();
            audio.Initialize(0,0x20000,1000000,0,format,IntPtr.Zero);
            guid=typeof(Capture).GUID;
            audio.GetService(ref guid,out capture);
            Meter meter=new Meter(rate);
            byte[] buf=new byte[stride*rate/5];
            audio.Start();
            if(test) Console.WriteLine("Loopback {0} Hz, {1} channels, format {2}",rate,channels,tag);
            Stopwatch clock=Stopwatch.StartNew();
            long last=0, check=0;
            while(!exit && Thread.VolatileRead(ref clients)>0) {
                int frames,flags;
                capture.GetNextPacketSize(out frames);
                while(frames>0) {
                    IntPtr ptr;
                    capture.GetBuffer(out ptr,out frames,out flags,IntPtr.Zero,IntPtr.Zero);
                    int bytes=frames*stride;
                    try {
                        if(buf.Length<bytes) buf=new byte[bytes];
                        if((flags&2)==0) Marshal.Copy(ptr,buf,0,bytes);
                    } finally { capture.ReleaseBuffer(frames); }
                    if((flags&2)==0) for(int i=0;i<bytes;i+=stride) {
                        double x=0;
                        int used=Math.Min(2,channels);
                        for(int j=0;j<used;j++) {
                            int p=i+j*width;
                            if(tag==3) x+=BitConverter.ToSingle(buf,p);
                            else if(width==2) x+=BitConverter.ToInt16(buf,p)/32768.0;
                            else if(width==3) x+=((buf[p]<<8)|(buf[p+1]<<16)|(buf[p+2]<<24))/2147483648.0;
                            else x+=BitConverter.ToInt32(buf,p)/2147483648.0;
                        }
                        meter.Sample(x/used);
                    }
                    capture.GetNextPacketSize(out frames);
                }
                long now=clock.ElapsedMilliseconds;
                if(now-last>=20) { meter.Update(); last=now; }
                if(now-check>=2500) {
                    Endpoint current; string next;
                    ds.GetDefaultAudioEndpoint(0,1,out current);
                    try { current.GetId(out next); } finally { Release(current); }
                    if(next!=id) break;
                    check=now;
                }
                Thread.Sleep(6);
            }
            audio.Stop();
        } finally {
            Marshal.FreeCoTaskMem(format);
            Release(capture); Release(audio); Release(device); Release(ds);
        }
    }

    static void RunAudio() {
        while(!exit) {
            new Meter(48000).Update();
            if(Thread.VolatileRead(ref clients)==0) { Thread.Sleep(200); continue; }
            try { Listen(); }
            catch(Exception e) { if(test) Console.WriteLine(e); new Meter(48000).Update(); Thread.Sleep(1200); }
        }
    }
    static void Serve(object state) {
        using(TcpClient client=(TcpClient)state) try {
            client.NoDelay=true; client.ReceiveTimeout=2000; client.SendTimeout=1000;
            NetworkStream stream=client.GetStream();
            string key=null;
            int size=0;
            var reader=new System.IO.StreamReader(stream,Encoding.ASCII,false,1024,true);
            if(reader.ReadLine()!="GET / HTTP/1.1") return;
            for(;;) {
                string line=reader.ReadLine();
                if(line==null || (size+=line.Length)>8192) return;
                if(line=="") break;
                int k=line.IndexOf(':'); if(k<0) return;
                string name=line.Substring(0,k).ToLowerInvariant(), value=line.Substring(k+1).Trim();
                if(name=="sec-websocket-key") key=value;
                if(name=="origin" && value!="https://xpui.app.spotify.com") return;
            }
            if(key==null || Convert.FromBase64String(key).Length!=16) return;
            string accept;
            using(SHA1 sha=SHA1.Create()) accept=Convert.ToBase64String(sha.ComputeHash(Encoding.ASCII.GetBytes(key+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11")));
            byte[] response=Encoding.ASCII.GetBytes("HTTP/1.1 101 Switching Protocols\r\nConnection: Upgrade\r\nUpgrade: websocket\r\nSec-WebSocket-Accept: "+accept+"\r\n\r\n");
            stream.Write(response,0,response.Length);
            Interlocked.Increment(ref clients);
            try {
                while(!exit && !client.Client.Poll(0,SelectMode.SelectRead)) {
                    string msg=json;
                    if(msg.Length>0) {
                        byte[] frame=new byte[msg.Length+2];
                        frame[0]=129; frame[1]=(byte)msg.Length;
                        Encoding.ASCII.GetBytes(msg,0,msg.Length,frame,2);
                        stream.Write(frame,0,frame.Length);
                    }
                    Thread.Sleep(12);
                }
                stream.Write(new byte[]{136,2,3,232},0,4);
            } finally { Interlocked.Decrement(ref clients); }
        } catch(Exception) {}
    }

    // created by prism.macroworks.co.uk
    // The watcher never opens an audio device or starts Spotify itself.
    static void Watch() {
        string exe = System.Reflection.Assembly.GetExecutingAssembly().Location;
        string expected = System.IO.Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), @"Spotify\Spotify.exe");
        int session = Process.GetCurrentProcess().SessionId;
        bool first;
        using (var guard = new Mutex(true, @"Local\PrismWatch_" + exe.GetHashCode(), out first)) {
            if (!first) return;
            while (System.IO.File.Exists(exe)) {
                bool running = false;
                foreach (Process p in Process.GetProcessesByName("Spotify")) {
                    using(p) try {
                        if (p.SessionId == session && String.Equals(p.MainModule.FileName,expected,StringComparison.OrdinalIgnoreCase))
                            running = true;
                    } catch (Exception) {}
                }
                if (running) {
                    try {
                        using (var helper = Process.Start(exe, "--attach")) helper.WaitForExit();
                    } catch (Exception) {}
                    Thread.Sleep(3000);
                }
                Thread.Sleep(1500);
            }
        }
    }
    // Offline jobs use the same meter with a sample clock and no audio device.
    static void AnalyseFile() {
        var meter=new Meter(16000);
        var reader=new System.IO.BinaryReader(Console.OpenStandardInput());
        using(var writer=new System.IO.StreamWriter(Console.OpenStandardOutput(),new UTF8Encoding(false))) {
            long n=0;
            for(;;) {
                var bytes=reader.ReadBytes(640);
                if(bytes.Length==0) break;
                for(int i=0;i+1<bytes.Length;i+=2) meter.Sample(BitConverter.ToInt16(bytes,i)/32768.0);
                n+=bytes.Length/2;
                meter.UpdateAt(n/16);
                writer.WriteLine(json);
            }
        }
    }
    static void Main(string[] args) {
        if(args.Length==1 && args[0]=="--meter") { AnalyseFile(); return; }
        if(args.Length==1 && args[0]=="--record") { try { new SongCapture().Record(); } catch { Environment.ExitCode=1; } return; }
        if (Array.IndexOf(args,"--watch")>=0) { Watch(); return; }
        if (Array.IndexOf(args,"--attach")>=0 && Process.GetProcessesByName("Spotify").Length==0) return;
        if(args.Length==0 && Process.GetProcessesByName("Spotify").Length==0) { try { Process.Start(System.IO.Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),@"Spotify\Spotify.exe")); } catch { return; } }
        bool first; using(var guard=new Mutex(true,@"Local\SpotifyPulse17865",out first)) { if(!first) return; StartServer(args); }
    }
    static void StartServer(string[] args) {
        test=args.Length==1 && args[0]=="--test";
        TcpListener server=new TcpListener(IPAddress.Loopback,17865);
        try { server.Start(); } catch(SocketException) { return; }
        if(!test) StartLibrary();
        new Thread(RunAudio){ IsBackground=true }.Start();
        Stopwatch clock=Stopwatch.StartNew();
        long check=-1000;
        bool seen=false;
        try {
            while(true) {
                long now=clock.ElapsedMilliseconds;
                if(test && now>8000) break;
                if(!test && now-check>=1000) {
                    Process[] list=Process.GetProcessesByName("Spotify");
                    foreach(Process p in list) p.Dispose();
                    if(list.Length!=0) seen=true;
                    else if(seen || (now>45000 && Array.IndexOf(args,"--wait")<0)) break;
                    check=now;
                }
                if(server.Pending()) ThreadPool.QueueUserWorkItem(Serve,server.AcceptTcpClient());
                else Thread.Sleep(80);
            }
        } finally { exit=true; server.Stop(); if(library!=null)try{library.StandardInput.Close();}catch{} }
    }
}
// created by prism.macroworks.co.uk
// Dedicated Spotify process tree. Never fall back to the system meter.
[ComImport, Guid("72A22D78-CDE4-431D-B8CC-843A71199B6D"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface Activation {
    void GetActivateResult(out int result, [MarshalAs(UnmanagedType.IUnknown)] out object client);
}
[ComVisible(true), Guid("41D949AB-9862-444A-80F6-C261334DA5EB"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface Completion { void ActivateCompleted(Activation op); }

[ComVisible(true), ClassInterface(ClassInterfaceType.None)]
public class SongCapture : Completion, Agile {
    [StructLayout(LayoutKind.Sequential)]
    struct Blob { public long type; public int size; public IntPtr data; }
    [DllImport("Mmdevapi.dll", CharSet=CharSet.Unicode, ExactSpelling=true)]
    static extern int ActivateAudioInterfaceAsync(string path, ref Guid id, ref Blob parameters, Completion handler, out Activation op);
    ManualResetEvent ready = new ManualResetEvent(false);
    Audio audio;
    volatile bool stopped;
    public void ActivateCompleted(Activation op) {
        try {
            int hr; object client;
            op.GetActivateResult(out hr, out client);
            if(hr==0) audio=(Audio)client;
        } catch {} finally { ready.Set(); }
    }
    public void Record() {
        int pid=0, session=Process.GetCurrentProcess().SessionId;
        foreach(var app in Process.GetProcessesByName("Spotify")) using(app) {
            try { if(app.SessionId==session && app.MainWindowHandle!=IntPtr.Zero) { pid=app.Id; break; } } catch {}
        }
        if(pid==0) return;
        Guid id=typeof(Audio).GUID;
        var blob=new Blob { type=65, size=12, data=Marshal.AllocHGlobal(18) };
        try {
            Marshal.Copy(new int[]{1,pid,0},0,blob.data,3);
            Activation operation;
            Marshal.ThrowExceptionForHR(ActivateAudioInterfaceAsync(@"VAD\Process_Loopback",ref id,ref blob,this,out operation));
            if(!ready.WaitOne(5000) || audio==null) return;
            GC.KeepAlive(operation);
            Marshal.Copy(new short[]{1,2,0,0,0,0,4,16,0},0,blob.data,9);
            Marshal.WriteInt32(blob.data,4,44100);
            Marshal.WriteInt32(blob.data,8,176400);
            audio.Initialize(0,unchecked((int)0x80020000),0,0,blob.data,IntPtr.Zero);
        } finally { Marshal.FreeHGlobal(blob.data); }
        Capture capture; id=typeof(Capture).GUID;
        audio.GetService(ref id,out capture);
        var output=Console.OpenStandardOutput();
        new Thread(()=>{try{Console.OpenStandardInput().ReadByte();}catch{} stopped=true;}) {IsBackground=true}.Start();
        CopyPackets(audio,capture,output,()=>stopped);
    }
    // WASAPI timestamps describe the first sample, even when the read loop
    // is delayed. Preserve silent gaps and never write overlapping audio twice.
    public static long PacketStart(long cursor, long timestamp, long elapsed, int frames, int flags) {
        long fallback=Math.Max(0,elapsed-frames);
        long start=(flags&4)!=0 || timestamp < -4410 || timestamp>elapsed+4410 ? fallback : timestamp;
        if(Math.Abs(start-cursor)<=88) return cursor;
        return start;
    }
    static long SamplesSince(long origin) {
        return (long)Math.Round((Stopwatch.GetTimestamp()-origin)*(44100.0/Stopwatch.Frequency));
    }
    static void CopyPackets(Audio audio,Capture capture,System.IO.Stream output,Func<bool> stopped) {
        var buffer=new byte[176400];
        var silence=new byte[176400];
        var timestamp=Marshal.AllocHGlobal(8);
        long cursor=0;
        try {
            audio.Start();
            long origin=Stopwatch.GetTimestamp();
            long epoch=(long)Math.Round(origin*(10000000.0/Stopwatch.Frequency));
            output.WriteByte(1);output.Flush();
            while(!stopped() && SamplesSince(origin)<3910L*44100) {
                int count; capture.GetNextPacketSize(out count);
                if(count==0) {Thread.Sleep(2);continue;}
                IntPtr data; int frames,flags;
                capture.GetBuffer(out data,out frames,out flags,IntPtr.Zero,timestamp);
                long start;
                try {
                    long qpc=Marshal.ReadInt64(timestamp);
                    long first=(long)Math.Round((qpc-epoch)*.00441);
                    start=PacketStart(cursor,first,SamplesSince(origin),frames,flags);
                    if((flags&2)!=0)Array.Clear(buffer,0,frames*4);
                    else Marshal.Copy(data,buffer,0,frames*4);
                } finally {capture.ReleaseBuffer(frames);}
                while(start>cursor && !stopped()){
                    int pad=(int)Math.Min(44100L,start-cursor);
                    output.Write(silence,0,pad*4);cursor+=pad;
                }
                int skip=(int)Math.Min(frames,Math.Max(0L,cursor-start));
                if(frames>skip)output.Write(buffer,skip*4,(frames-skip)*4);
                cursor+=frames-skip;
            }
        } finally {Marshal.FreeHGlobal(timestamp);audio.Stop();}
    }
}

[ComVisible(true), Guid("94EA2B94-E9CC-49E0-C0FF-EE64CA8F5B90"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface Agile {}
