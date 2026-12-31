// created by prism.macroworks.co.uk
using System;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;
class Creator {
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode)] static extern bool SetDllDirectory(string path);
    [DllImport("libvosk.dll",CallingConvention=CallingConvention.Cdecl)] static extern IntPtr vosk_model_new(string path);
    [DllImport("libvosk.dll",CallingConvention=CallingConvention.Cdecl)] static extern IntPtr vosk_recognizer_new(IntPtr m,float rate);
    [DllImport("libvosk.dll",CallingConvention=CallingConvention.Cdecl)] static extern void vosk_recognizer_set_words(IntPtr r,int enabled);
    [DllImport("libvosk.dll",CallingConvention=CallingConvention.Cdecl)] static extern int vosk_recognizer_accept_waveform(IntPtr r,byte[] b,int n);
    [DllImport("libvosk.dll",CallingConvention=CallingConvention.Cdecl)] static extern IntPtr vosk_recognizer_result(IntPtr r);
    [DllImport("libvosk.dll",CallingConvention=CallingConvention.Cdecl)] static extern IntPtr vosk_recognizer_final_result(IntPtr r);
    static int Align(){
        SetDllDirectory(Path.GetFullPath("vosk"));
        var m=vosk_model_new("vosk-model-small-en-us-0.15");
        if(m==IntPtr.Zero)return 2;
        var r=vosk_recognizer_new(m,16000);
        if(r==IntPtr.Zero)return 3;
        vosk_recognizer_set_words(r,1);
        var stream=Console.OpenStandardInput();var buffer=new byte[8000];int n;
        Console.Write("[");
        while((n=stream.Read(buffer,0,buffer.Length))>0){
            int ok=vosk_recognizer_accept_waveform(r,buffer,n);
            if(ok<0)return 4;
            if(ok==1)Console.Write(Marshal.PtrToStringAnsi(vosk_recognizer_result(r))+",");
        }
        Console.Write(Marshal.PtrToStringAnsi(vosk_recognizer_final_result(r))+"]");
        return 0;
    }
    [STAThread] static int Main(string[] args){
        try{
            if(args.Length==1&&args[0]=="--align")return Align();
            if(args.Length==1&&args[0]=="--folder"){
                using(var form=new FolderBrowserDialog()){
                    form.Description="Choose the destination for Creator exports";
                    if(form.ShowDialog()==DialogResult.OK){Console.OutputEncoding=new UTF8Encoding(false);Console.Write(form.SelectedPath);}
                }return 0;
            }
            string root=AppDomain.CurrentDomain.BaseDirectory;
            var p=new ProcessStartInfo(Path.Combine(root,@"runtime\node.exe"),@"src\creator.cjs");
            p.UseShellExecute=false;p.CreateNoWindow=true;p.WorkingDirectory=root;p.RedirectStandardError=true;
            using(var child=Process.Start(p)){
                string message=child.StandardError.ReadToEnd();child.WaitForExit();
                if(child.ExitCode!=0)throw new Exception(message.Substring(0,Math.Min(message.Length,700)));
            }return 0;
        }catch(Exception e){if(args.Length==0)MessageBox.Show(e.Message,"Prism Creator");return 1;}
    }
}
