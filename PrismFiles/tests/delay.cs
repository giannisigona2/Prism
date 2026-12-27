// created by prism.macroworks.co.uk
// Compile with src\Pulse.cs and /main:DelayTests. Synthetic stereo input only.
using System;
class DelayTests {
    const int Rate=44100;
    static short[] Probe(bool roll,int ms,int hz,bool side) {
        var delay=new Dub.Delay();
        if(delay.Render(roll,ms)!=null)throw new Exception("Unprimed delay");
        var block=new short[2*Rate];
        for(int i=0;i<Rate;i++) {
            short x=(short)(16000*Math.Sin(2*Math.PI*i*hz/Rate));
            block[2*i]=x;block[2*i+1]=side?(short)-x:x;
        }
        delay.Push(block,Rate);
        delay.Push(block,255);
        return delay.Render(roll,ms);
    }
    static double Energy(short[] data) {
        double sum=0;
        foreach(short x in data)sum+=x*x;
        return Math.Sqrt(sum/data.Length);
    }
    static void Main(){
        foreach(int beat in new[]{280,500,900}) foreach(bool roll in new[]{true,false}){
            short[] wet=Probe(roll,beat,880,false);
            double center=Energy(wet);
            if(Energy(Probe(roll,beat,60,false))>center*.42)throw new Exception("Bass buildup");
            if(Energy(Probe(roll,beat,880,true))>center*.51)throw new Exception("Backing bleed");
            int step=(int)Math.Round(Rate*beat*(roll?.25:.75)/1000);
            int n=roll?step:step*2/3,first=roll?0:step-n;
            int last=32000;
            for(int i=0;i<(roll?4:3);i++){
                int p=2*(first+i*step);
                int peak=0,crossings=0;
                for(int j=1;j<n;j++){
                    int at=p+2*j;
                    peak=Math.Max(peak,Math.Abs((int)wet[at]));
                    if(wet[at]>0&&wet[at-2]<=0)crossings++;
                }
                if(wet[p]!=0 || peak<700 || (roll&&i==1?peak<=last:peak>=last))
                    throw new Exception("Tap position or envelope");
                if(Math.Abs(crossings-880.0*n/Rate)>2)throw new Exception("Pitch shifted");
                last=peak;
            }
        }
        foreach(int beat in new[]{280,500,900}) foreach(bool roll in new[]{true,false}){
            var delay=new Dub.Delay();
            short[] input=new short[2*Rate];
            // End on a gap longer than the current slice. The preceding
            // syllable should be selected even though this cue is quiet.
            int gap=(int)(Rate*beat*.45/1000);
            for(int i=0;i<Rate-gap;i++)
                input[i*2]=input[i*2+1]=(short)(21000*Math.Sin(2*Math.PI*880*i/Rate));
            delay.Push(input,Rate);
            short[] wet=delay.Render(roll,beat,true,37);
            if(Energy(wet)<1300)throw new Exception("Missed phrase before gap");
            int pulses=0,last=-10000;
            for(int i=0;i<wet.Length;i+=2){
                if(Math.Abs((int)wet[i])>5550||Math.Abs((int)wet[i+1])>5550)throw new Exception("Peak limit");
                if(Math.Abs((int)wet[i])<400)continue;
                if(i-last>48)pulses++;
                last=i;
            }
            if(pulses!=(roll?6:3))throw new Exception("Unexpected repeat count: "+pulses);
            if(Energy(delay.Render(roll,beat,true,0))!=0)throw new Exception("Mute");
        }

        Console.WriteLine("PASS repeat pitch, fade, low end and stereo balance at 3 tempos");
    }
}
