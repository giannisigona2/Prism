// created by prism.macroworks.co.uk
// Build alongside src\Pulse.cs with /main:DelayTests. No devices required.
using System;
class DelayTests {
    static void Main() {
        var delay = new Dub.Delay();
        if (delay.Render(false,500) != null) throw new Exception("Unprimed delay");
        short[] x = new short[44100 * 2];
        for(int i=0; i<x.Length; i+=2) { x[i]=12000; x[i+1]=-6000; }
        delay.Push(x,44100);
        delay.Push(x,255);
        foreach(int beat in new[]{280,500,900}) foreach(bool roll in new[]{true,false}) {
            short[] wet=delay.Render(roll,beat);
            int step=(int)Math.Round(44100*beat*(roll?.25:.75)/1000);
            int first=roll?0:step-step*2/3;
            int last=roll?0:30000;
            for(int i=0;i<(roll?4:3);i++){
                int p=2*(first+i*step);
                int gain=wet[p+400];
                if(wet[p]!=0 || gain<=0 || wet[p+401]>=0 || (roll?gain<=last:gain>=last))
                    throw new Exception("Tap position, fade or channel error");
                last=gain;
            }
        }
    }
}
