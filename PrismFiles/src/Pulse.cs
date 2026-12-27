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
            long now = clock.ElapsedMilliseconds;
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
            string key=null;bool trusted=false;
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
                if(name=="origin"){if(value!="https://xpui.app.spotify.com")return;trusted=true;}
            }
            if(key==null || Convert.FromBase64String(key).Length!=16) return;
            string accept;
            using(SHA1 sha=SHA1.Create()) accept=Convert.ToBase64String(sha.ComputeHash(Encoding.ASCII.GetBytes(key+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11")));
            byte[] response=Encoding.ASCII.GetBytes("HTTP/1.1 101 Switching Protocols\r\nConnection: Upgrade\r\nUpgrade: websocket\r\nSec-WebSocket-Accept: "+accept+"\r\n\r\n");
            stream.Write(response,0,response.Length);
            if(trusted){
                byte[] hello=Encoding.ASCII.GetBytes("{\"dub\":\"supported\"}");
                stream.WriteByte(129);stream.WriteByte((byte)hello.Length);
                stream.Write(hello,0,hello.Length);
            }
            Dub dub=null;
            string sent=null;
            Interlocked.Increment(ref clients);
            try {
                while(!exit) {
                    if(client.Client.Poll(0,SelectMode.SelectRead)){
                        // One short, masked, final ASCII command. No audio or
                        // process identifiers cross this control channel.
                        if(!trusted || stream.ReadByte()!=129)break;
                        int len=stream.ReadByte()-128;
                        if(len<1||len>4)break;
                        byte[] mask=new byte[4];
                        for(int i=0;i<4;i++)mask[i]=(byte)stream.ReadByte();
                        string cmd="";
                        for(int i=0;i<len;i++){
                            int c=stream.ReadByte();if(c<0)return;
                            cmd+=(char)(c^mask[i]);
                        }
                        if(cmd=="x"){
                            if(dub!=null)dub.Dispose();
                            dub=null;sent=null;
                        } else if(cmd[0]=='a'){
                            int volume;
                            if(!Int32.TryParse(cmd.Substring(1),NumberStyles.None,CultureInfo.InvariantCulture,out volume) || volume<1 || volume>100)break;
                            if(dub==null)dub=new Dub();
                            dub.volume=volume;
                            dub.Ping(0);
                        } else {
                            int beat;
                            if(dub==null || (cmd[0]!='r'&&cmd[0]!='e') ||
                               !Int32.TryParse(cmd.Substring(1),NumberStyles.None,CultureInfo.InvariantCulture,out beat)
                               ||beat<280||beat>900)break;
                            dub.Ping(cmd[0]=='r'?-beat:beat);
                        }
                    }
                    if(dub!=null && dub.status!=sent){
                        sent=dub.status;
                        byte[] status=Encoding.ASCII.GetBytes("{\"dub\":\""+sent+"\"}");
                        stream.WriteByte(129);stream.WriteByte((byte)status.Length);
                        stream.Write(status,0,status.Length);
                    }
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
            } finally { if(dub!=null)dub.Dispose();Interlocked.Decrement(ref clients); }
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
    static void Main(string[] args) {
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

// created by prism.macroworks.co.uk
// The delay only accepts the Spotify process tree. Never substitute the
// desktop meter: that would repeat other applications and feed back on itself.
[ComImport, Guid("72A22D78-CDE4-431D-B8CC-843A71199B6D"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface DubOperation {
    void GetActivateResult(out int hr, [MarshalAs(UnmanagedType.IUnknown)] out object result);
}
[ComVisible(true), Guid("41D949AB-9862-444A-80F6-C261334DA5EB"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface DubHandler {
    [PreserveSig] int ActivateCompleted(DubOperation operation);
}
[ComVisible(true), Guid("94EA2B94-E9CC-49E0-C0FF-EE64CA8F5B90"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] public interface DubAgile {}
[ComVisible(true), ClassInterface(ClassInterfaceType.None)]
public sealed class DubActivation : DubHandler, DubAgile {
    [StructLayout(LayoutKind.Sequential)]
    struct Params { public int type, pid, mode; }
    [StructLayout(LayoutKind.Sequential)]
    struct Variant { public long type; public int length; public IntPtr data; }
    [DllImport("Mmdevapi.dll", CharSet=CharSet.Unicode, ExactSpelling=true)]
    static extern int ActivateAudioInterfaceAsync(string path,ref Guid iid,ref Variant parameters,
        DubHandler handler,out DubOperation operation);
    readonly object gate=new object();
    bool complete;
    int hr;
    object result;
    public int ActivateCompleted(DubOperation operation) {
        lock(gate) {
            try { operation.GetActivateResult(out hr,out result); }
            catch(Exception e) { hr=e.HResult; }
            complete=true;
            Monitor.PulseAll(gate);
        }
        return 0;
    }
    internal Audio Open(int pid) {
        Variant v=new Variant { type=65, length=12, data=Marshal.AllocHGlobal(12) };
        try {
            Marshal.StructureToPtr(new Params {type=1,pid=pid,mode=0},v.data,false);
            Guid iid=typeof(Audio).GUID;
            DubOperation op;
            Marshal.ThrowExceptionForHR(ActivateAudioInterfaceAsync(@"VAD\Process_Loopback",ref iid,ref v,this,out op));
            lock(gate) {
                if(!complete && !Monitor.Wait(gate,3000)) throw new TimeoutException();
                if(hr<0)throw new Exception("Callback "+hr.ToString("X"));
                GC.KeepAlive(op);
                return (Audio)result;
            }
        } finally { Marshal.FreeHGlobal(v.data); }
    }
}

class Dub : IDisposable {
    const int Rate=44100;
    [StructLayout(LayoutKind.Sequential,Pack=2)]
    struct Format {
        public short tag,channels;
        public int rate,bytes;
        public short align,bits,extra;
    }
    static Format Pcm() { return new Format {tag=1,channels=2,rate=Rate,bytes=4*Rate,align=4,bits=16}; }
    [StructLayout(LayoutKind.Sequential)]
    struct Header {
        public IntPtr data;
        public int size,recorded;
        public IntPtr user;
        public int flags,loops;
        public IntPtr next,reserved;
    }
    [DllImport("winmm.dll")] static extern int waveOutOpen(out IntPtr handle,int device,ref Format format,IntPtr callback,IntPtr instance,int flags);
    [DllImport("winmm.dll")] static extern int waveOutPrepareHeader(IntPtr h,IntPtr header,int size);
    [DllImport("winmm.dll")] static extern int waveOutWrite(IntPtr h,IntPtr header,int size);
    [DllImport("winmm.dll")] static extern int waveOutReset(IntPtr h);
    [DllImport("winmm.dll")] static extern int waveOutUnprepareHeader(IntPtr h,IntPtr header,int size);
    [DllImport("winmm.dll")] static extern int waveOutClose(IntPtr h);

    // A single bounded wet voice. Releasing the audio device cancels the tail.
    class Wet : IDisposable {
        IntPtr handle,header,samples;
        bool prepared;
        readonly int size=Marshal.SizeOf(typeof(Header));
        public void Play(short[] pcm) {
            Dispose();
            Format format=Pcm();
            if(waveOutOpen(out handle,-1,ref format,IntPtr.Zero,IntPtr.Zero,0)!=0){handle=IntPtr.Zero;throw new InvalidOperationException();}
            samples=Marshal.AllocHGlobal(pcm.Length*2);
            Marshal.Copy(pcm,0,samples,pcm.Length);
            header=Marshal.AllocHGlobal(size);
            Marshal.StructureToPtr(new Header {data=samples,size=pcm.Length*2},header,false);
            if(waveOutPrepareHeader(handle,header,size)!=0) throw new InvalidOperationException();
            prepared=true;
            if(waveOutWrite(handle,header,size)!=0) throw new InvalidOperationException();
        }
        public void Dispose() {
            if(handle==IntPtr.Zero)return;
            waveOutReset(handle);
            if(prepared && waveOutUnprepareHeader(handle,header,size)!=0)return;
            waveOutClose(handle);
            Marshal.FreeHGlobal(header);Marshal.FreeHGlobal(samples);
            handle=header=samples=IntPtr.Zero;prepared=false;
        }
    }

    internal class Delay {
        static readonly double[] rollGain={.78,.93,.79,.54},echoGain={.84,.54,.33};
        static readonly double[] ratchetGain={.73,.86,.78,.87,.69,.48};
        readonly short[] ring=new short[Rate*2];
        int cursor,available;
        public void Push(short[] block,int frames) {
            for(int i=0;i<frames*2;i++){
                ring[cursor++]=block[i];
                if(cursor==ring.Length)cursor=0;
            }
            available=Math.Min(Rate,available+frames);
        }
        // Prefer the latest syllable. If the cue lands on a gap, look back
        // at most half a beat for a stronger centered, midrange slice.
        int ChooseStart(int frames,int lookback) {
            int latest=(cursor+ring.Length-frames*2)%ring.Length,chosen=latest;
            double best=0;
            for(int offset=0;offset<=Math.Min(available-frames,lookback);offset+=Rate/100){
                int start=(latest+ring.Length-2*offset)%ring.Length;
                double energy=0,prior=0;
                for(int i=0;i<frames;i+=8){
                    int at=(start+2*i)%ring.Length;
                    double mid=(ring[at]+ring[at+1])*.5;
                    if(i>0)energy+=Math.Abs(mid-prior);
                    prior=mid;
                }
                double score=energy*(1-.35*offset/Math.Max(1,lookback));
                if(offset==0||score>best*1.5){best=score;chosen=start;}
            }
            return chosen;
        }
        // Compress only peaks in the return. A single loud consonant should
        // not turn down the whole phrase. Leave the Spotify stream untouched.
        static short Limit(double sample,int volume) {
            double ceiling=15000.0*volume/100;
            if(ceiling<=0)return 0;
            double knee=ceiling*.76,level=Math.Abs(sample);
            if(level<=knee)return (short)sample;
            double room=ceiling-knee;
            return (short)(Math.Sign(sample)*(knee+room*(level-knee)/(room+level-knee)));
        }
        public short[] Render(bool roll,int beat,bool alternate=false,int volume=100) {
            double quarter=Rate*beat/1000.0;
            int step=(int)Math.Round(quarter*(roll?.25:alternate?.5:.75));
            int n=roll?step:alternate?(int)(step*.83):step*2/3;
            if(available<n)return null;
            int first=roll?0:step-n;
            bool ratchet=roll&&alternate;
            double[] gains=ratchet?ratchetGain:roll?rollGain:echoGain;
            int start=ChooseStart(n,(int)(quarter*.5));
            // Keep sub-bass and wide backing instruments out of the way.
            // Reuse the filtered slice at its original sample rate on every tap.
            double lowL=0,lowR=0,energy=0;
            double k=1-Math.Exp(-2*Math.PI*185/Rate);
            float[] slice=new float[n*2];
            for(int i=0;i<n;i++){
                int at=(start+2*i)%ring.Length;
                double l=ring[at],r=ring[at+1];
                lowL+=k*(l-lowL);lowR+=k*(r-lowR);
                l-=.83*lowL;r-=.83*lowR;
                double center=(l+r)*.5,side=(l-r)*.24;
                slice[i*2]=(float)(center+side);
                slice[i*2+1]=(float)(center-side);
                energy+=center*center;
            }
            double rms=Math.Sqrt(energy/n);
            double lift=rms<120?1:Math.Min(1.65,Math.Max(1,4200*volume/100.0/rms));
            short[] wet=new short[(first+(roll?4*step:2*step+n))*2];
            for(int tap=0;tap<gains.Length;tap++){
                bool fast=ratchet&&tap>=2;
                int offset=fast?2*step+(tap-2)*step/2:tap*step;
                int length=fast?step/2:n;
                double pan=roll?0:(tap%2==0?.29:-.29)*(alternate?-1:1);
                for(int i=0;i<length;i++){
                    double edge=Math.Min(1,Math.Min(i,length-1-i)/200.0);
                    double gain=(.5-.5*Math.Cos(Math.PI*edge))*gains[tap]*lift;
                    int dest=2*(first+offset+i);
                    wet[dest]=Limit(slice[2*i]*gain*(1-Math.Max(0,pan)),volume);
                    wet[dest+1]=Limit(slice[2*i+1]*gain*(1+Math.Min(0,pan)),volume);
                }
            }
            return wet;
        }
    }
    static int SpotifyPid() {
        string expected=System.IO.Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),@"Spotify\Spotify.exe");
        int pid=0,session=Process.GetCurrentProcess().SessionId;
        DateTime first=DateTime.MaxValue;
        foreach(Process p in Process.GetProcessesByName("Spotify"))using(p)try {
            if(p.SessionId==session && p.StartTime<first && String.Equals(p.MainModule.FileName,expected,StringComparison.OrdinalIgnoreCase)){
                first=p.StartTime;pid=p.Id;
            }
        } catch(Exception){}
        if(pid==0)throw new InvalidOperationException();
        return pid;
    }
    internal static Audio Init(int pid,out Capture reader) {
        Audio client=new DubActivation().Open(pid);
        IntPtr fmt=Marshal.AllocHGlobal(18);
        try {
            Marshal.StructureToPtr(Pcm(),fmt,false);
            client.Initialize(0,unchecked((int)0x80020000),0,0,fmt,IntPtr.Zero);
            Guid guid=typeof(Capture).GUID;
            client.GetService(ref guid,out reader);
            client.Start();
            return client;
        } catch { Marshal.ReleaseComObject(client);throw; }
        finally {Marshal.FreeHGlobal(fmt);}
    }

    public volatile int volume;
    volatile bool done;
    int trigger;
    volatile int expires;
    public volatile string status="starting";
    readonly Thread thread;
    public Dub(){
        expires=Environment.TickCount+1600;
        thread=new Thread(Run){IsBackground=true};
        thread.SetApartmentState(ApartmentState.MTA);
        thread.Start();
    }
    public void Ping(int command){
        expires=Environment.TickCount+1600;
        if(command!=0)Interlocked.Exchange(ref trigger,command);
    }
    public void Dispose(){done=true;}
    void Run(){
        Audio client=null;
        Capture reader=null;
        try {
            client=Init(SpotifyPid(),out reader);
            var delay=new Delay();
            int rolls=0,echoes=0;
            short[] block=new short[Rate*2];
            int lastSignal=Environment.TickCount-3000;
            using(var wet=new Wet()){
                while(!done && unchecked(expires-Environment.TickCount)>0){
                    int n;
                    reader.GetNextPacketSize(out n);
                    if(n>0){
                        IntPtr p; int flags;
                        reader.GetBuffer(out p,out n,out flags,IntPtr.Zero,IntPtr.Zero);
                        try {
                            if(n>Rate)throw new InvalidOperationException();
                            if((flags&2)!=0)Array.Clear(block,0,n*2);
                            else Marshal.Copy(p,block,0,n*2);
                            for(int i=0;i<n*2;i++)if(block[i]>12||block[i]<-12){lastSignal=Environment.TickCount;break;}
                            delay.Push(block,n);
                        } finally {reader.ReleaseBuffer(n);}
                    } else Thread.Sleep(4);
                    status=unchecked(Environment.TickCount-lastSignal)<550?"live":"silent";
                    int command=Interlocked.Exchange(ref trigger,0);
                    if(command!=0 && !done && status=="live"){
                        bool roll=command<0;
                        bool alternate=((roll?rolls++:echoes++)&1)!=0;
                        short[] pcm=delay.Render(roll,Math.Abs(command),alternate,volume);
                        if(pcm!=null&&!done)wet.Play(pcm);
                    }
                }
            }
        } catch(Exception){} finally {
            status="off";
            if(client!=null)try{client.Stop();}catch{}
            if(reader!=null)Marshal.ReleaseComObject(reader);
            if(client!=null)Marshal.ReleaseComObject(client);
        }
    }
}
