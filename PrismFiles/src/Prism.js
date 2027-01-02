// created by prism.macroworks.co.uk
// Prism • Spicetify extension
(() => {
  const ready = setInterval(() => {
    const S = window.Spicetify;
    if (!S?.Player?.getProgress || !S.Playbar?.Button || !document.body) return;
    clearInterval(ready);
    start(S);
  }, 400);
  function start(S) {
    let P = S.Player;
    const root = document.documentElement;
    const css = document.createElement("style");
    css.textContent = `
:root{--ice:142,227,255;--ink:162,110,255}
#main .Root{background:#080914!important}
#main .Root__top-container{
 isolation:isolate;background:#090b18!important;
 --spice-button:rgb(var(--ice));--spice-button-active:rgb(var(--ice));--spice-rgb-button:var(--ice);
 --spice-text:#fff;--spice-subtext:#d9dce9;--text-subdued:#d9dce9;
 --prism-edge:inset 0 0 0 1px #ffffff21,inset 0 1px 1px #fff3,inset 1px 0 0 rgba(var(--ice),.1),0 8px 24px #02031226}
#main .Root__top-container::before,#main .Root__top-container::after{
 content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}
#main .Root__top-container::before{
 background:var(--art,none) center/cover no-repeat;filter:blur(48px) saturate(175%);opacity:.62;clip-path:inset(0)}
#main .Root__top-container::after{
 background:radial-gradient(ellipse at 2% 8%,rgba(var(--ice),.52),transparent 51%),
 radial-gradient(ellipse at 99% 30%,rgba(var(--ink),.55),transparent 52%),
 radial-gradient(ellipse at 52% 110%,rgba(var(--ice),.39),transparent 48%),
 linear-gradient(116deg,#0c14364d,#08081880 45%,#1508365c)}
#main .Root__globalNav,#main .main-globalNav-globalNav{background:transparent!important}
#main :is(.main-globalNav-navLink,.main-globalNav-searchInputContainer .main-topBar-searchBar){
 background:#11142666!important;box-shadow:inset 0 0 0 1px #ffffff30,inset 0 1px 1px #ffffff20}
#main .main-globalNav-searchInputContainer .main-topBar-searchBar:focus{box-shadow:inset 0 0 0 2px rgb(var(--ice))!important}
#main :is(.Root__nav-bar,.Root__main-view,.Root__right-sidebar,.Root__now-playing-bar){
 --prism-tint:var(--ice);
 background:linear-gradient(135deg,#ffffff10,transparent 24%,transparent 75%,#ffffff08),
 radial-gradient(ellipse at 0 0,rgba(var(--prism-tint),.11),transparent 57%),#080b1b9e!important;
 border-radius:19px!important;box-shadow:var(--prism-edge)!important;
 backdrop-filter:blur(24px) saturate(145%)}
#main .Root__right-sidebar{--prism-tint:var(--ink)}
#main :is(.Root__nav-bar,.Root__right-sidebar) :is(.encore-base-set,.encore-dark-theme){
 --background-base:#151520}
#main :is(.Root__nav-bar,.Root__right-sidebar,.Root__main-view){--background-base:#151520}
#main :is(.Root__nav-bar,.Root__right-sidebar)>:not([role=separator]),
#main :is(.main-nowPlayingBar-container,.main-view-container,.main-yourLibraryX-library,.main-yourLibraryX-entryPoints,.main-buddyFeed-container,.main-view-container__scroll-node,.main-home-home,.main-rootlist-rootlist,.main-browse-browse,.main-nowPlayingView-nowPlayingView,.main-view-container__mh-footer-container,.D56jlo4eZiO_uR9CJ0hc,.ZDb8FjylyS1RZnYv3ubr){
 background-color:transparent!important}
#main .main-nowPlayingView-section{
 background:linear-gradient(145deg,#ffffff12,#ffffff06),#07091842!important;
 border-radius:15px!important;box-shadow:inset 0 0 0 1px #ffffff17}
#main :is(.main-home-homeHeader,.main-entityHeader-backgroundColor,.main-actionBarBackground-background){opacity:.26!important}
#main :is(.main-card-card,.main-shelf-card,[data-testid=grid-container] [data-encore-id=card]){
 border-radius:14px!important;background:#ffffff05!important}
#main :is(.main-card-card,.main-trackList-trackListRow,.main-shelf-card,[data-encore-id=card]):hover{
 background:#ffffff15!important;box-shadow:inset 0 0 0 1px #ffffff17;border-radius:13px!important}
#main .Root__now-playing-bar{
 margin:0!important;padding:0 8px!important;
 background:linear-gradient(115deg,rgba(var(--ink),.23),transparent 39%,rgba(var(--ice),.15)),linear-gradient(#ffffff0e,transparent),#070a1ba8!important}
#main .Root__now-playing-bar .cover-art{border-radius:11px;overflow:hidden;box-shadow:0 3px 14px #0005}
#main .Root__now-playing-bar :is(.progress-bar,[data-testid=progress-bar]){
 --fg-color:rgb(var(--ice))!important;--progress-bar-color:rgb(var(--ice))!important;--bg-color:#ffffff36!important}
#main .Root__now-playing-bar [data-testid=control-button-playpause]{
 background:linear-gradient(145deg,#fff,rgb(var(--ice)) 75%)!important;color:#060812!important;
 box-shadow:0 0 20px rgba(var(--ice),.46),inset 0 1px 1px #fff}


#prism{position:fixed;inset:0;z-index:2147483647;color:white;font-family:Arial,sans-serif;overflow:hidden;background:#050610;isolation:isolate;user-select:none}
#prism[hidden]{display:none!important}
#prism .mist{position:absolute;inset:-15%;background:center/cover;filter:blur(85px) saturate(180%);opacity:.43}
#prism canvas{position:absolute;inset:0;width:100%;height:100%;background:radial-gradient(ellipse at center,#030415aa,transparent 75%)}
#prism .scene{position:absolute;inset:12% 6%;display:grid;place-items:center;perspective:850px;text-align:center}
#prism .line{font:1000 clamp(22px,6.6vw,145px)/1.02 "Arial Black",Arial,sans-serif;letter-spacing:-.055em;text-transform:uppercase;text-wrap:balance;overflow-wrap:anywhere;transform-style:preserve-3d;text-shadow:0 2px rgb(var(--ice)),0 4px #555574,0 6px #333349,0 8px #161728,0 14px 24px #000,0 0 48px rgba(var(--ice),.6)}

#prism .scene{inset:0;pointer-events:none;perspective:900px}
#prism .line{position:relative;width:max-content;white-space:nowrap;will-change:transform,opacity;font-family:"Arial Black",Arial,sans-serif;line-height:1.16;letter-spacing:-.06em}
#prism .tail{position:absolute;inset:0;color:transparent;-webkit-text-stroke:2px rgb(var(--ice));text-shadow:none}
#prism .caption{position:absolute;top:71%;left:14%;right:14%;font:650 clamp(16px,1.65vw,34px)/1.28 "Segoe UI";text-align:center;text-shadow:0 2px 10px #000;color:#e4e6efb0;text-wrap:balance}
#prism .current{color:white;text-shadow:0 0 15px rgb(var(--ice));border-bottom:2px solid rgb(var(--ice))}
#prism .signal{margin-left:auto;letter-spacing:.15em;font-size:11px;font-weight:800}
#prism .signal:before{content:"";display:inline-block;margin-right:8px;width:9px;height:9px;border-radius:50%;background:#ffcd7e}
#prism .live:before{background:#83ffcb;box-shadow:0 0 18px #7fffd4;transform:scale(calc(1 + var(--pulse)))}
#prism .exit{margin-left:10px!important}
#prism footer{flex-wrap:wrap;gap:7px}
#prism footer button{padding:12px 16px;background:#0c0b1d8c}
#prism footer span{font-size:12px;letter-spacing:.13em;margin-left:20px}
#prism footer .delay{min-width:95px}
#prism .mist{opacity:.35}
#main button.prism-launch:has(svg.prism-icon){width:auto!important;min-width:79px!important;border:1px solid rgba(var(--ice),.62)!important;border-radius:23px!important;color:#fff!important;background:rgba(var(--ice),.15)!important;display:flex!important;align-items:center;justify-content:center;gap:5px;padding:0 9px!important;height:30px!important}
#main button.prism-launch:has(svg.prism-icon):after{content:"Prism";font:700 13px "Segoe UI"}
@media(max-width:1150px){#main button.prism-launch:has(svg.prism-icon){min-width:30px!important;padding:0 4px!important}#main button.prism-launch:has(svg.prism-icon):after{display:none}}


#main :is(.Root__right-sidebar,.Root__now-playing-bar) :is([data-testid="context-item-link"],[data-testid="context-item-info-title"],[data-testid="context-item-info-artist"],.main-trackInfo-name,.main-trackInfo-artists,.main-nowPlayingView-trackInfo){color:#fff!important}
#main [data-testid=control-button-playpause] svg,#main [aria-checked=true][data-encore-id=chip] span{color:#10111b!important;fill:currentColor}
#main .Root__top-container::before{filter:blur(34px) saturate(235%);opacity:.72}
#main :is(.Root__nav-bar,.Root__right-sidebar,.Root__main-view,.Root__now-playing-bar){border:1px solid #ffffff21!important;box-shadow:inset 0 1px 1px #ffffff40,inset 1px 0 #ffffff19,0 10px 35px #0003!important}
#main .Root__now-playing-bar{overflow:visible}
#prism .caption{z-index:1;color:#f2f4ffba}
#prism .caption span.current{color:rgb(var(--ice));text-shadow:0 0 14px #000,0 2px 3px black}
#prism .hero{position:relative;z-index:1}
#prism .tail{font-style:italic}
#main .Root__nav-bar,#main .Root__right-sidebar{overflow:hidden}
#main :is(.Root__nav-bar,.Root__right-sidebar) :is(.main-yourLibraryX-library,.main-nowPlayingView-nowPlayingView,.main-yourLibraryX-entryPoints,[data-testid="now-playing-view"],[data-testid="your-library"]){background:transparent!important}
#main :is(.Root__nav-bar,.Root__right-sidebar){--background-base:rgba(16,17,31,.36)!important}
#main .Root__main-view{background:linear-gradient(124deg,#ffffff14,transparent 32%,rgba(var(--ink),.10)),#090a19a6!important}
#prism footer button:focus-visible{outline:2px solid rgb(var(--ice))}
#prism footer button:hover{background:rgba(var(--ice),.32)}
#prism footer button:nth-child(2){min-width:82px;background:rgb(var(--ice));color:#10101b}
#prism header,#prism footer{z-index:3}
#prism .line{pointer-events:none}

#prism header,#prism footer{position:absolute;left:4%;right:4%;display:flex;align-items:center;gap:15px;transition:opacity .4s}
#prism header{top:5%}#prism footer{bottom:5%;justify-content:center}
#prism img{width:62px;height:62px;border-radius:15px;box-shadow:0 6px 24px #0006}
#prism strong{font-size:17px}#prism small{display:block;letter-spacing:.14em;color:rgb(var(--ice));margin-top:5px}
#prism button{color:white;font:600 14px Arial;background:#ffffff17;border:1px solid #fff4;border-radius:30px;padding:12px 20px;cursor:pointer;backdrop-filter:blur(15px)}
#prism button:hover{background:#fff3}#prism .exit{margin-left:auto}
#prism.idle :is(header,footer){opacity:0}#prism.idle{cursor:none}

`;
    css.textContent +=
      '\n#prism .ghost{position:absolute;left:12%;right:12%;font:850 clamp(18px,3.4vw,72px)/1.1 "Segoe UI";text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;filter:blur(4px);opacity:.28;pointer-events:none}\n#prism .up{bottom:73%}#prism .down{top:79%}\n#prism .phrase{white-space:normal;width:79vw;line-height:1;letter-spacing:-.05em;text-wrap:balance;overflow-wrap:anywhere}\n#prism .phrase .hero{width:100%}\n#prism .line[data-cut="1"] .hero{font-style:italic;color:rgb(var(--ice))}\n#prism .line[data-cut="2"] .tail{color:transparent;-webkit-text-stroke:2px white}\n#prism .line[data-cut="3"] .hero{font-family:Impact,"Arial Black",sans-serif;letter-spacing:0}\n#prism header .mode{margin-left:auto;font-size:12px;letter-spacing:.09em}\n#prism header .signal{margin-left:14px}\n#prism header button{white-space:nowrap}\n#prism header>div:first-of-type{min-width:0;overflow:hidden;max-height:63px}\n@media(max-width:960px){#prism header{flex-wrap:wrap;gap:6px}#prism header img{display:none}#prism header>div:first-of-type{max-width:25vw}#prism header button{padding:8px}}\n\r\n';
    css.textContent += `
#prism .desk{display:none}
#prism.computer .desk{display:flex;position:absolute;inset:20% 9%;align-items:center;gap:8vw;pointer-events:none}
#prism.computer :is(.scene,.ghost){display:none}
#prism.computer canvas{opacity:.42}
#prism.computer .caption{top:84%;font-size:1.3vw}
#prism .disc{position:relative;flex:0 0 23vw;aspect-ratio:1;background:var(--art) center/cover;box-shadow:0 20px 70px #0009;transform:rotate(-6deg);isolation:isolate}
#prism .disc:after{content:'';position:absolute;inset:0;background:inherit;box-shadow:inset 1px 1px #fff6}
#prism .disc:before{content:'';position:absolute;inset:2% -28% 2% 32%;background:radial-gradient(circle,#111 2%,rgb(var(--ice)) 2.3% 19%,transparent 20%),repeating-radial-gradient(circle,#090911 0px,#24242b 2px,#0c0d11 4px);border-radius:50%;box-shadow:0 10px 35px #0009}
#prism .panel{width:51vw;position:relative;background:#12141af5;border:1px solid #ffffff30;border-radius:16px;box-shadow:0 20px 80px #0008;font:600 clamp(12px,1.3vw,24px) Consolas,monospace;overflow-wrap:anywhere}
#prism .bar{padding:1.2vw;border-bottom:1px solid #ffffff22;color:#bbb;display:flex;gap:1vw}
#prism .bar:before{content:"●";color:#ff746a;text-shadow:1.15em 0 #ffcc54,2.3em 0 #43ce82;margin-right:2.5em}
#prism .terminal{padding:2vw 2.2vw;font-size:clamp(20px,3vw,68px);line-height:1.1;text-wrap:balance}
#prism .terminal:after{content:"▌";color:rgb(var(--ice))}
#prism .diff{padding:.9vw 2vw;background:#fc616124;color:#ff9494}
#prism .diff:before{content:"−  "}
#prism .desk[data-shot="1"] .terminal{background:#53f0a019;color:#9ffac5}
#prism .desk[data-shot="1"] .terminal:before{content:"+ "}
#prism .desk:not([data-shot="1"]) .diff,#prism .desk[data-shot="0"] .bar{display:none}
#prism .desk[data-shot="0"] .panel{background:none;border:0;box-shadow:none}
#prism .desk[data-shot="0"] .terminal{font:950 3.9vw/.99 "Arial Black",Arial;text-transform:uppercase;letter-spacing:-.055em}
#prism .desk[data-shot="0"] .terminal:after{display:block;content:attr(data-copy);color:transparent;-webkit-text-stroke:1.4px rgb(var(--ice));margin-top:.3em}
#prism .arrows{position:absolute;bottom:-1em;right:4%;font:900 2.4vw Arial;color:white;text-shadow:0 2px 5px #000;transform:rotate(-18deg)}
#prism .errors{display:none}
#prism .desk[data-shot="3"] .errors{display:grid;gap:.6vw;padding:1vw 2vw}
#prism .errors i{display:block;height:.48vw;background:linear-gradient(90deg,#ff716e,rgba(var(--ink),.4));transform-origin:left}
#prism .desk[data-shot="3"] .bar{color:#ff8f91}
#prism .desk[data-shot="2"] .terminal{background:linear-gradient(90deg,rgba(var(--ink),.5),transparent)}
#prism .desk .panel{max-height:58vh}
#prism .desk .terminal{max-height:39vh;overflow:hidden}

`;
    css.textContent +=
      '\n#prism{--kick:0;--blast:0}\n#prism .mist{opacity:.28;transform:scale(calc(1 + var(--blast)*.14))}\n#prism.computer canvas{opacity:.79}\n#prism .desk .panel{background:#0a0b13e8;box-shadow:inset 0 1px #ffffff26,0 28px 74px #0009}\n#prism .desk[data-shot="0"] .terminal{font-size:clamp(32px,6vw,124px)}\n#prism .desk[data-shot="0"] .panel{background:none;box-shadow:none}\n#prism .desk[data-shot="2"] .terminal{font-size:clamp(30px,5vw,105px);letter-spacing:-.06em}\n#prism .desk .disc:before{transform:translateX(calc(var(--kick)*3vw))}\n#prism .halo{display:none;position:absolute;height:64vmin;width:64vmin;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-12deg) scale(calc(.95 + var(--kick)*.105));background:var(--art) center/cover;border:1px solid #ffffff55;box-shadow:0 0 90px rgba(var(--ink),.45);pointer-events:none}\n#prism[data-edit=orbit] .halo,#prism[data-edit=poster] .halo{display:block}\n#prism[data-edit=orbit] .halo{border-radius:50%;opacity:.67;box-shadow:0 0 0 1.3vmin #09091388,0 0 0 1.45vmin rgba(var(--ice),.6),0 0 0 5vmin #0003,0 0 0 5.12vmin #fff5,0 0 110px rgba(var(--ink),.8)}\n#prism[data-edit=orbit] .halo:after{content:\'\';position:absolute;inset:-4vmin;border:1vmin dashed rgba(var(--ice),.58);border-radius:50%;transform:rotate(var(--turn))}\n#prism[data-edit=poster] .halo{filter:grayscale(.84) contrast(1.2);opacity:.74}\n#prism[data-edit=poster] .hero{font-family:Impact,"Arial Black",sans-serif;letter-spacing:.01em;font-style:italic}\n#prism:is([data-edit=echo],[data-edit=supernova]) .hero:before,#prism:is([data-edit=echo],[data-edit=supernova]) .hero:after{content:attr(data-echo);position:absolute;inset:0;pointer-events:none;color:transparent;-webkit-text-stroke:1.6px rgba(var(--ice),.74);text-shadow:none;transform:translateY(-94%) skewX(-9deg);opacity:.55}\n#prism:is([data-edit=echo],[data-edit=supernova]) .hero:after{transform:translateY(94%) skewX(-9deg);-webkit-text-stroke-color:rgb(var(--ink))}\n#prism .phrase .hero:before,#prism .phrase .hero:after{display:none}\n#prism:is([data-edit=echo],[data-edit=supernova],[data-edit=poster],[data-edit=orbit]) .ghost{display:none}\n#prism[data-edit=supernova] .hero{color:white;text-shadow:0 4px rgb(var(--ice)),0 9px #171023,0 12px 36px #000,0 0 64px rgb(var(--ink))}\n#prism .caption,#prism.computer .caption{top:auto;bottom:14%;left:8%;right:8%;font:650 clamp(18px,1.65vw,36px)/1.26 "Segoe UI";color:#fffd;pointer-events:none;text-shadow:0 2px 6px black,0 0 12px black}\n#prism .caption .current{color:white;background:rgba(var(--ink),.55);border-radius:.25em;box-shadow:0 0 0 .09em rgba(var(--ink),.55);border:0}\n#prism .down{top:72%}\n#prism footer button:nth-child(5){border-color:rgba(var(--ice),.65);min-width:134px}\n#prism .ghost{opacity:.2}\n#prism .desk .diff{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#prism .desk .arrows{pointer-events:none}\n@media(max-height:700px){#prism footer{bottom:2%}#prism .caption{bottom:16%}}\n\n';
    css.textContent +=
      '\n#prism .light{opacity:.91;background:none}\n#prism canvas:not(.light){opacity:.58;mix-blend-mode:screen}\n#prism .scene{isolation:isolate}\n#prism .scene:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at center,#0009 0%,transparent 62%)}\n#prism .ghost{display:none}\n#prism .hero{letter-spacing:-.042em;text-shadow:0 .025em .05em #0006,0 .045em 0 rgba(var(--ink),.42),0 15px 42px #0009}\n#prism .halo{display:none}\n#prism .caption,#prism.computer .caption{bottom:15%;font:650 clamp(16px,1.8vw,35px)/1.45 "Segoe UI",sans-serif;color:#ffffffa8;left:10%;right:10%;text-shadow:0 2px 8px #000,0 0 25px #000}\n#prism .caption .current{color:white;background:none;box-shadow:none;border-bottom:3px solid rgb(var(--ice));border-radius:0;text-shadow:0 0 22px rgba(var(--ice),.9)}\n#prism .caption span{transition:color .1s}\n#prism .caption.waiting{bottom:39%;font-size:clamp(22px,4.5vw,86px);font-weight:800;color:white;line-height:1.05}\n#prism .deck{pointer-events:none;position:absolute;inset:0;isolation:isolate;overflow:hidden}\n#prism .deck i{position:absolute;inset:0;background:var(--art) center/cover;opacity:0;will-change:transform}\n#prism[data-edit=parallax] .deck i{opacity:.68;filter:grayscale(.65) contrast(1.32);clip-path:polygon(0 0,26% 0,14% 100%,0 100%)}\n#prism[data-edit=parallax] .deck i:nth-child(2){clip-path:polygon(27% 0,53% 0,41% 100%,15% 100%);opacity:.36}\n#prism[data-edit=parallax] .deck i:nth-child(3){clip-path:polygon(54% 0,80% 0,68% 100%,42% 100%);opacity:.43}\n#prism[data-edit=parallax] .deck i:nth-child(4){clip-path:polygon(81% 0,100% 0,100% 100%,69% 100%)}\n#prism[data-edit=sleeve] .halo{display:block;border-radius:4px;width:32vw;height:32vw;left:25%;box-shadow:0 30px 90px #0009,1em 1em rgba(var(--ink),.48),2em 2em rgba(var(--ice),.18)}\n#prism[data-edit=sleeve] .scene{left:42%;right:2%}\n#prism[data-edit=sleeve] .line{transform-origin:center}\n#prism[data-edit=sleeve] .hero{font-style:italic;color:white}\n#prism[data-edit=sleeve] .caption{left:46%;right:5%;bottom:21%;text-align:center}\n#prism[data-edit=sleeve] .caption.waiting{bottom:42%;font-size:3.4vw}\n#prism[data-edit=echo] .hero{font-family:Impact,"Arial Black";font-style:italic}\n#prism[data-edit=fold] .hero{color:rgb(var(--ice));font-family:Impact,"Arial Black";letter-spacing:.015em}\n#prism[data-edit=poster] .halo{width:51vmin;height:64vmin;filter:grayscale(1) contrast(1.22);border:10px solid #f4f3ea;transform:translate(-50%,-50%) rotate(9deg)}\n#prism[data-edit=poster] .hero{font-family:Georgia,serif;font-style:italic;font-weight:800;letter-spacing:-.075em}\n#prism[data-edit=orbit] .halo{height:51vmin;width:51vmin}\n#prism[data-edit=supernova] canvas:not(.light){opacity:.94}\n#prism[data-edit=supernova] .hero{font-family:Impact,"Arial Black";letter-spacing:.015em}\n#prism .shutter{position:absolute;inset:0;pointer-events:none;z-index:2;opacity:0;background:linear-gradient(114deg,transparent 15%,rgba(var(--ink),.83) 38%,rgba(var(--ice),.8) 42%,#080814 43%,#080814 68%,transparent 69%);mix-blend-mode:screen}\n#prism footer{width:max-content;max-width:95%;margin:auto;left:0;right:0;background:#060912a6;border-radius:40px;backdrop-filter:blur(22px);padding:7px;border:1px solid #ffffff26}\n#prism footer button{background:transparent;border:1px solid transparent}\n#prism footer button:nth-child(2){background:white;color:#0d0d18}\n#prism header .mode{color:rgb(var(--ice));background:#0809119c}\n#prism .guide{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 10vw #0006}\n#prism .line.phrase{width:75vw}\n#prism[data-edit=sleeve] .line.phrase{width:47vw}\n#prism .hero:empty:before,#prism .hero:empty:after{display:none}\n#prism[data-edit=supernova] .hero:before,#prism[data-edit=supernova] .hero:after{opacity:.36}\n\n#prism:is([data-edit=supernova],[data-edit=echo]) .hero:after{transform:translateY(79%) skewX(-8deg) scale(.81);opacity:.31}\n#prism:is([data-edit=supernova],[data-edit=echo]) .hero:before{transform:translateY(-79%) skewX(-8deg) scale(.81);opacity:.31}\n#prism .caption:not(.waiting){background:linear-gradient(90deg,transparent,#04040a5e 32%,#04040a5e 68%,transparent);padding:.18em .65em;border-radius:2em}\n#prism .caption.waiting{font-size:clamp(20px,3.2vw,62px);max-height:38vh;overflow:hidden;line-height:1.18}\n#prism .hero:empty,#prism .tail:empty{visibility:hidden}\n#prism header{z-index:4}\n@media(max-width:960px){#prism footer{gap:1px}#prism footer button{font-size:12px;padding:9px}#prism footer span{margin-left:4px}#prism .caption{bottom:19%}}\n';
    document.head.append(css);
    const el = document.createElement("div");
    el.id = "prism";
    el.hidden = true;
    el.innerHTML =
      '<div class="mist"></div><canvas></canvas><div class="ghost up"></div><div class="ghost down"></div><div class="scene"><div class="line"><div class="tail"></div><div class="hero"></div></div></div><div class="caption"></div><header><img alt=""><div><strong></strong><small></small></div><button class="mode" title="Clear imported lyrics">Timing</button><button class="import">Load LRC</button><div class="signal"></div><button class="prefs"></button><button class="exit"></button><section class="options" hidden><b>Settings</b><label>Developer controls <input class="debugToggle" type="checkbox"></label><button class="sync">Refresh word timings</button></section></header><footer><button></button><button></button><button></button><time class="elapsed">0:00</time><input class="seek" type="range" aria-label="Playback position" min="0" max="1" step="1"><time class="duration">0:00</time><div class="volbox"><i class="volumeIcon"></i><input type="range" aria-label="Spotify volume" class="volume" min="0" max="100" step="1"><time class="percent"></time></div></footer>';
    css.textContent +=
      "#prism:is([data-edit=corona],[data-edit=canyon],[data-edit=loom],[data-edit=prism],[data-edit=eclipse]) canvas:not(.light){opacity:.94}#prism .hero{backface-visibility:hidden}#prism footer{max-width:96vw}#prism footer button{white-space:nowrap}";
    css.textContent +=
      "#prism:not(.developer) :is(.mode,.import,.signal,.sync),#prism .options[hidden]{display:none!important}\n#prism:not(.developer) .prefs{margin-left:auto}\n#prism :is(.prefs,.exit){display:grid;place-items:center;padding:0;width:44px;height:44px;background:#090b14aa}\n#prism .options{position:absolute;top:calc(100% + 12px);right:0;width:235px;padding:20px;border-radius:20px;background:#0a0d19ed;border:1px solid #ffffff30;font:500 14px system-ui;box-shadow:0 15px 50px #0007;backdrop-filter:blur(24px)}\n#prism .options label{margin-top:15px;display:flex;align-items:center;justify-content:space-between;cursor:pointer}\n#prism .options input{width:18px;height:18px;accent-color:rgb(var(--ice))}\n#prism .sync{margin-top:14px;width:100%}\n#prism footer{display:flex;gap:10px;flex-wrap:nowrap;box-sizing:border-box;width:min(95vw,1040px);bottom:3%;padding:10px 20px;box-shadow:0 8px 35px #0005;background:#080b15db}\n#prism footer button{display:grid;place-items:center;padding:0;width:36px;height:38px;flex:none}\n#prism footer button:nth-child(2){width:48px;min-width:48px;height:48px;border-radius:50%;background:white;color:#080b15}\n#prism footer .look{width:auto;padding:0 13px;background:#ffffff0e;border-color:#ffffff20}\n#prism footer time{font:600 12px/1 system-ui;font-variant-numeric:tabular-nums;min-width:34px;text-align:center;color:#eee}\n#prism .volbox{display:flex;align-items:center;gap:9px;padding-left:14px;border-left:1px solid #ffffff30}\n#prism .volumeIcon{display:flex}\n#prism footer input[type=range]{appearance:none;margin:0;background:transparent;height:30px;cursor:pointer;min-width:0;accent-color:rgb(var(--ice))}\n#prism .seek{flex:1;width:0}\n#prism .volume{width:clamp(65px,8vw,115px)}\n#prism footer input::-webkit-slider-runnable-track{height:5px;border-radius:6px;background:linear-gradient(90deg,rgb(var(--ice)) var(--fill),#ffffff36 var(--fill))}\n#prism footer input::-webkit-slider-thumb{appearance:none;background:white;width:13px;height:13px;border-radius:50%;margin-top:-4px;box-shadow:0 0 12px #fff5}\n#prism footer input:hover::-webkit-slider-thumb{transform:scale(1.25)}\n@media(max-width:790px){#prism footer{gap:4px;padding:6px 9px}#prism footer :is(.percent,.volumeIcon,.look){display:none}#prism .volbox{padding-left:6px}}\n@media(max-height:760px){#prism footer{bottom:1%;padding-block:4px}#prism .caption{bottom:15%}}";
    document.body.append(el);
    const q = (s) => el.querySelector(s),
      cv = q("canvas"),
      ctx = cv.getContext("2d"),
      line = q(".line"),
      buttons = el.querySelectorAll("footer button");
    let revision = 0,
      paintRetry = 0;
    let uri,
      art,
      title,
      lyrics = [],
      beats = [],
      segments = [],
      a,
      b,
      last,
      loaded,
      frame,
      timer,
      full = false,
      soft = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches || false;
    function palette(x, y) {
      const rgb = (h) =>
        h
          .slice(1)
          .match(/../g)
          .map((n) => parseInt(n, 16));
      a = rgb(x);
      b = rgb(y);
      // Expand the artwork's chroma, keeping muted sleeves in a related palette.
      function vivid(rgb, shift) {
        const [r, g, b] = rgb,
          hi = Math.max(...rgb),
          lo = Math.min(...rgb),
          d = hi - lo;
        const sector = hi === r ? (g - b) / d : hi === g ? 2 + (b - r) / d : 4 + (r - g) / d;
        const h = (d < 6 ? 216 : sector * 60 + 360) + shift;
        const sat = Math.min(0.91, 0.62 + d / 500);
        return [0, 8, 4].map((k) => {
          const n = (k + h / 30) % 12;
          return Math.round(255 * (0.59 - 0.41 * sat * Math.max(-1, Math.min(n - 3, 9 - n, 1))));
        });
      }
      a = vivid(a, 0);
      b = vivid(b, 0);
      if (Math.hypot(...a.map((v, i) => v - b[i])) < 130) b = vivid(a, -57);
      root.style.setProperty("--ice", a.map((v) => Math.round(65 + 0.74 * v)).join(","));
      root.style.setProperty("--ink", b.join(","));
    }
    function durationMs() {
      try {
        const n = P.getDuration();
        return Number.isFinite(n) && n > 0 ? n : 0;
      } catch {
        return 0;
      }
    }
    function isRunning() {
      try {
        return !!P.isPlaying();
      } catch {
        return false;
      }
    }
    function nowItem() {
      const item = [
        S.Player?.data?.item,
        S.Player?.origin?._state?.item,
        P.data?.item,
        P.origin?._state?.item,
      ].find((x) => x?.uri && x.metadata?.title);
      if (item?.uri && item.metadata?.title) return item;
      const bar = document.querySelector(".Root__now-playing-bar");
      const link = bar?.querySelector('a[href*="/track/"]');
      const id = link?.href?.match(/\/track\/([A-Za-z0-9]{22})/)?.[1];
      if (!id) return item;
      return {
        uri: "spotify:track:" + id,
        metadata: {
          title:
            link.textContent || bar.querySelector("[data-testid=context-item-info-title]")?.textContent,
          artist_name: bar.querySelector('a[href*="/artist/"]')?.textContent,
          image_url: bar.querySelector("img")?.src,
        },
      };
    }
    function track() {
      if (S.Player?.getProgress && S.Player !== P) P = S.Player;
      const item = nowItem(),
        m = item?.metadata;
      if (!item?.uri || !m) return;
      if (uri === item.uri) return;

      const key = (uri = item.uri);
      painter.reset();
      reference = null;
      pendingCues = null;
      library10.syncCurrent();
      revision++;
      lastBurst = -Infinity;
      echoes.forEach((x) => x.remove());
      echoes = [];
      transportClock = {};
      camera = origin = null;
      sceneName = "";
      sizeKey = "";
      oldRow = oldWord = null;
      seq = [];
      lastDraw = -1;
      stamp = -Infinity;
      levels = {};
      lastOnset = -Infinity;

      prev = performance.now();
      // Keep the last bitmap and adaptive resolution until the worker delivers this track.
      priority = 0;
      source = "";
      loaded = null;
      last = null;
      lyrics = [];
      beats = [];
      segments = [];
      title = m.title || item.name || "Prism";
      q("strong").textContent = title;
      q("small").textContent = m.artist_name || "";
      art = m.image_xlarge_url || m.image_large_url || m.image_url || item.images?.[0]?.url || "";
      const url = art.replace("spotify:image:", "https://i.scdn.co/image/");
      q("img").hidden = !url;
      if (url) q("img").src = url;
      root.style.setProperty("--art", url ? "url(" + JSON.stringify(url) + ")" : "none");
      q(".mist").style.backgroundImage = url ? "url(" + JSON.stringify(url) + ")" : "none";
      if (art) colors(key, art, url, revision);
      else palette("#59ceff", "#9b56ff");
      restTitle.textContent = title;
      restTitle.style.setProperty(
        "--portrait-title",
        Math.min(78, 470 / Math.sqrt(Math.max(1, title.length))) + "px",
      );
      restTitle.style.fontSize =
        "min(10vh, " + Math.min(5.8, 34 / Math.sqrt(Math.max(1, title.length))) + "vw)";
      cover.classList.toggle("empty", !url);
      data(key, {
        title,
        artist: m.artist_name,
        isrc: m.isrc,
        duration: durationMs() / 1000,
      });
    }
    async function colors(key, id, url, rev) {
      try {
        const c = await S.colorExtractor(id);
        const v = Object.values(c || {}).filter((h) => /^#[0-9a-f]{6}$/i.test(h));
        if (v.length) {
          if (rev === revision && uri === key)
            palette(c.VIBRANT || v[0], c.DARK_VIBRANT || v[1] || v[0]);
          return;
        }
      } catch {}
      try {
        const im = new Image();
        im.crossOrigin = "anonymous";
        im.src = url;
        await im.decode();
        const g = document.createElement("canvas").getContext("2d");
        g.drawImage(im, 0, 0, 16, 16);
        const d = g.getImageData(0, 0, 16, 16).data,
          px = [];
        for (let i = 0; i < d.length; i += 4) px.push([...d.slice(i, i + 3)]);
        const sat = (p) => Math.max(...p) - Math.min(...p);
        px.sort((u, v) => sat(v) - sat(u));
        const hex = (p) => "#" + p.map((n) => n.toString(16).padStart(2, "0")).join("");
        if (rev === revision && uri === key) palette(hex(px[12]), hex(px[104]));
      } catch {}
    }
    function data(k, info) {
      if (!k?.startsWith("spotify:track:") || loaded === k) return;
      const rev = revision;
      loaded = k;
      library10.stage(
        k,
        info || {
          title,
          artist: nowItem()?.metadata?.artist_name,
          duration: durationMs() / 1000,
        },
      );
      const id = k.split(":")[2];
      Promise.resolve()
        .then(() =>
          S.CosmosAsync.get(
            "https://spclient.wg.spotify.com/color-lyrics/v2/track/" +
              id +
              "?format=json&vocalRemoval=false&market=from_token",
          ),
        )
        .then((r) => {
          if (revision === rev && r?.lyrics?.syncType === "LINE_SYNCED")
            accept(
              k,
              r.lyrics.lines.map((l) => ({
                start: Number(l.startTimeMs) / 1000,
                text: l.words?.trim() || "",
              })),
              "Spotify",
              1.5,
            );
        })
        .catch(() => {});
      Promise.resolve()
        .then(() => S.getAudioData(k))
        .then((r) => {
          if (rev === revision && k === uri) {
            beats = Array.isArray(r?.beats) ? r.beats : [];
            segments = Array.isArray(r?.segments) ? r.segments : [];
          }
        })
        .catch(() => {});
    }
    function at(list, t) {
      let lo = 0,
        hi = list.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (list[mid].start <= t) lo = mid + 1;
        else hi = mid;
      }
      return list[lo - 1];
    }
    function makeLight(surface) {
      const layer = surface || document.createElement("canvas");
      layer.className = "light";
      if (!surface) el.insertBefore(layer, cv);
      const gl = layer.getContext("webgl2", {
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
      if (!gl) {
        layer.remove?.();
        return () => {};
      }
      layer.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        if (layer.style) layer.style.visibility = "hidden";
      });
      layer.addEventListener("webglcontextrestored", () => {
        if (surface) return;
        layer.remove();
        try {
          paint = makeLight();
        } catch {
          paint = () => {};
        }
      });
      const shader = (type, src) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
        return sh;
      };
      const p = gl.createProgram();
      gl.attachShader(
        p,
        shader(
          gl.VERTEX_SHADER,
          `#version 300 es
 void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}`,
        ),
      );
      gl.attachShader(
        p,
        shader(
          gl.FRAGMENT_SHADER,
          `#version 300 es
 precision highp float;
 uniform vec2 res;
 uniform vec3 ice,ink;
 uniform vec4 audio;
 uniform float time,scene;
 out vec4 frag;
 mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
 float fog(float d,float s){return s/(abs(d)+s);}
 float line(float v){return abs(fract(v+.5)-.5);}
 void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;
 float t=time,b=audio.x,h=audio.y,d=audio.z,treble=audio.w;
 vec2 q=uv+vec2(.048*sin(t*.64),.043*cos(t*.78));
 q*=turn(.08*sin(t*.37)+.26*d);
 float r=max(.012,length(q)),a=atan(q.y,q.x);
 vec3 col=.012+.034*mix(ice,ink,.5+.5*sin(t+a));
 vec3 c=mix(ice,ink,.5+.5*cos(2.*a+t*.55+r*3.));
 if(scene<.5){
 // Refracted radial light in a receding, faceted shaft.
 float u=a*.15915494+t*.032+sin(r*5.-t)*.025;
 float z=.43/r+t*.54+d*.15;
 float edge=line(u*12.);
 float tile=line(z+sin(u*25.)*.08);
 col+=c*(.16*fog(edge,.009)+.23*fog(tile,.011))*(.5+b);
 col+=c*pow(max(0.,cos(u*50.265+t+z*.45)),18.)*(.16+.42*h);
 col+=mix(c,vec3(1.),.34)*fog(tile,.003)*smoothstep(.28,.5,edge)*(.6+treble);
 }else if(scene<1.5){
 // Long-exposure ribbons, layered like folded sheets of glass.
 for(int i=0;i<7;i++){
 float k=float(i),x=q.x*(2.4+k*.16)+t*.53+k*.57;
 float y=q.y+.23*sin(x)+.12*cos(x*1.68-t*.74)+.032*(k-3.)+.08*b*sin(x*2.);
 vec3 band=mix(ink,ice,k/6.);
 col+=band*(.14*fog(y,.016)+.41*fog(y,.0018)+.08*fog(y+.026,.04))*(.8+.6*h);
 }
 }else if(scene<2.5){
 // Moving perspective floor and ceiling with a central skyline.
 float y=abs(q.y)+.014,z=.25/y;
 vec2 grid=vec2(q.x*z*5.+.15*sin(t),z+t*.68);
 float lanes=fog(line(grid.x),.014)+fog(line(grid.y),.014);
 col+=c*(lanes*.55+.07)*smoothstep(.03,.36,y);
 col+=mix(ink,ice,.5+.5*sin(q.x*5.+t))*fog(y-.065,.033)*(.35+.42*b);
 }else{
 // Petal-shaped lenses with diffracted rims.
 for(int i=0;i<8;i++){
 float f=fract(float(i)/8.+t*.1);
 float angle=a+t*.14+f*.56;
 float rim=r*(1.+.085*sin(5.*angle)+.046*cos(9.*angle-t*.53))-f*f*.96;
 vec3 hue=mix(ice,ink,.5+.5*cos(angle*3.+f*5.));
 col+=hue*(.21*fog(rim,.028)+.49*fog(rim,.0019)+.18*fog(rim+.013,.002))*(.64+h*.7)*smoothstep(.13,.39,f)*(1.-smoothstep(.86,1.,f));
 }
 }
 float streak=pow(max(0.,sin(a*69.+sin(a*12.+t)*3.)),32.);
 col+=c*d*(.35+streak*1.65)*smoothstep(.16,.72,r);
 col*=.27+.85*smoothstep(.08,.61,r);
 col+=.024*fract(sin(dot(floor(gl_FragCoord.xy),vec2(41.7,63.1)))*916.3);
 frag=vec4(1.-exp(-col*1.16),1.);
 }`,
        ),
      );
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error("Light shader failed");
      gl.useProgram(p);
      const loc = Object.fromEntries(
        ["res", "ice", "ink", "audio", "time", "scene"].map((k) => [k, gl.getUniformLocation(p, k)]),
      );
      let clock = 0;
      return function light(w, h, dt, bass, hit, impact, high, soft, scene, a, b) {
        const scale = surface ? 1 : 0.7;
        const W = Math.floor(w * scale),
          H = Math.floor(h * scale);
        if (layer.width !== W || layer.height !== H) {
          layer.width = W;
          layer.height = H;
          gl.viewport(0, 0, W, H);
        }
        clock += dt * (soft ? 0.2 : 1 + 0.4 * bass + impact * 2.5);
        gl.uniform2f(loc.res, W, H);
        gl.uniform1f(loc.time, clock);
        gl.uniform1f(
          loc.scene,
          {
            helix: 1,
            slipstream: 0,
            shatter: 3,
            loom: 1,
            corona: 0,
            prism: 3,
            canyon: 2,
            eclipse: 1,
            flight: 0,
            supernova: 0,
            echo: 2,
            orbit: 3,
            poster: 1,
            parallax: 2,
            fold: 3,
          }[scene] ?? 1,
        );
        gl.uniform3fv(
          loc.ice,
          a.map((n) => n / 255),
        );
        gl.uniform3fv(
          loc.ink,
          b.map((n) => n / 255),
        );
        gl.uniform4f(loc.audio, soft ? 0 : bass, hit, impact, high);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
    }
    let paint;
    try {
      paint = makeLight();
    } catch (e) {
      q(".light")?.remove();
      paint = () => {};
      console.warn("Prism canvas fallback", e);
    }

    function scratchCanvas() {
      return typeof document === "undefined"
        ? new OffscreenCanvas(1, 1)
        : document.createElement("canvas");
    }
    function makeWaves(cv) {
      const c = cv.getContext("2d"),
        glow = scratchCanvas(),
        g = glow.getContext("2d");
      const { sin, cos, exp, pow, PI } = Math,
        tau = 2 * PI;
      const ink = (a, f) => "rgba(" + a.join(",") + "," + Math.min(1, f) + ")";
      let seed = 8172;
      function rand() {
        seed = (1664525 * seed + 1013904223) >>> 0;
        return seed / 4294967296;
      }
      const dust = Array.from({ length: 560 }, () => {
        const p = rand() * tau;
        return [cos(p), sin(p), rand(), 0.4 + rand() * 1.35, rand()];
      });
      let clock = 0,
        travel = 0,
        rush = 0,
        prev = 0,
        cooldown = 0;
      const pulses = [],
        N = 144,
        rows = 52;
      // Factor the fixed horizontal frequencies out of the per-frame wave grid.
      const basis = Array.from({ length: N + 1 }, (_, i) => {
        const x = (2 * i) / N - 1;
        return [
          x,
          sin(x * 5.8),
          cos(x * 5.8),
          sin(x * 10.7),
          cos(x * 10.7),
          cos(x * 16.1),
          sin(x * 16.1),
          sin(x * 37),
          cos(x * 37),
        ];
      });
      const grid = Array.from({ length: rows }, () => new Float32Array((N + 1) * 2));
      return function draw({
        t,
        dt,
        bass,
        hit,
        drop,
        high,
        level,
        a,
        b,
        soft,
        impact = 0,
        intense = false,
      }) {
        const w = cv.width,
          h = cv.height;
        if (!w || !h) return;
        const d = Math.min(0.075, Math.max(0, dt)),
          motion = soft ? 0.35 : 1;
        clock += d * motion * (0.69 + 0.38 * level + 0.6 * drop);
        travel += d * motion * (0.081 + 0.038 * level + 0.073 * bass + 0.22 * drop + 0.36 * impact);
        rush += d * motion * (0.07 + 0.052 * level + 0.39 * drop + 0.5 * impact + 0.08 * hit);
        cooldown -= d;
        if (cooldown <= 0 && (drop > prev + 0.13 || hit > 0.69)) {
          pulses.push({ r: 0, p: Math.max(drop, hit * 0.52) });
          cooldown = soft ? 0.9 : 0.34;
        }
        prev = drop;
        for (const p of pulses) p.r += d * motion * (0.85 + 0.34 * p.p);
        while (pulses.length && pulses[0].r > 1.25) pulses.shift();
        const u = clock,
          k = Math.min(w / 1300, h / 710),
          power = motion * (0.39 * bass + 0.17 * hit + 0.68 * drop);
        const cx = w * (0.5 + 0.049 * sin(u * 0.47)),
          cy = h * (0.5 + 0.029 * cos(u * 0.6));
        c.save();
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, w, h);
        c.globalCompositeOperation = "lighter";
        c.translate(cx, cy);
        c.rotate(motion * (0.047 * sin(0.38 * u) + drop * 0.12 * sin(1.5 * u)) + 0.019 * sin(0.71 * u));
        function haze(x, y, rx, ry, col, opacity) {
          c.save();
          c.translate(x, y);
          c.scale(rx, ry);
          const gradient = c.createRadialGradient(0, 0, 0, 0, 0, 1);
          gradient.addColorStop(0, ink(col, opacity));
          gradient.addColorStop(0.38, ink(col, opacity * 0.38));
          gradient.addColorStop(1, ink(col, 0));
          c.fillStyle = gradient;
          c.fillRect(-1, -1, 2, 2);
          c.restore();
        }
        haze(-0.37 * w, 0.19 * h, 0.48 * w, 0.42 * h, a, 0.16 + 0.1 * power);
        haze(0.38 * w, -0.17 * h, 0.5 * w, 0.48 * h, b, 0.15 + 0.1 * power);
        const colors = [a, b],
          white = [232, 244, 255];
        const shift = (travel * rows) % 1;
        for (let side = 0; side < 2; side++) {
          const sign = side ? -1 : 1,
            col = colors[side],
            other = colors[1 - side];
          const gradient = c.createLinearGradient(-w * 0.55, 0, w * 0.55, 0);
          gradient.addColorStop(0, ink(col, 1));
          gradient.addColorStop(0.38, ink(col, 0.72));
          gradient.addColorStop(0.62, ink(other, 0.72));
          gradient.addColorStop(1, ink(other, 1));
          const phase = side * 2.36 + u * 1.26;
          for (let j = 0; j < rows; j++) {
            const z = (j + shift) / rows,
              depth = z * z,
              row = grid[j];
            let shock = 0;
            for (const p of pulses) shock += exp(-((z - p.r) ** 2) * 205) * p.p;
            const span = w * (0.42 + 0.73 * depth),
              offset = w * 0.068 * sin(phase * 0.6 + z * 4) * z;
            const bend = phase + z * 6.3,
              swell = sin(phase * 0.7 - z * 8);
            const amp = (0.055 + 0.113 * z) * (1 + power * 0.86 + 0.94 * shock + impact * 0.67);
            const q = -z * 8 + phase * 0.63,
              r = z * 11 - phase * 1.22,
              v = -z * 13 + phase * 2,
              fine = 0.028 + 0.047 * high;
            const ca = 0.52 * cos(bend),
              sa = 0.52 * sin(bend),
              cb = 0.31 * cos(q),
              sb = 0.31 * sin(q),
              cc = 0.16 * cos(r),
              sc = 0.16 * sin(r),
              cd = fine * cos(v),
              sd = fine * sin(v);
            for (let i = 0; i <= N; i++) {
              const f = basis[i],
                X = span * f[0] + offset;
              const wave =
                f[1] * ca +
                f[2] * sa +
                f[3] * cb +
                f[4] * sb +
                f[5] * cc -
                f[6] * sc +
                f[7] * cd +
                f[8] * sd;
              const bank = Math.min(1, Math.abs(X / w) * 2.45);
              const y =
                0.134 +
                0.574 * depth +
                0.023 * swell * z +
                amp * (wave * (0.34 + 1.16 * bank) - 0.97 * bank * bank) -
                0.105 * shock * (0.26 + 0.74 * bank);
              row[i * 2] = X;
              row[i * 2 + 1] = sign * h * y;
            }
            const fade = Math.min(1, z * 7, (1 - z) * 8) * (side ? 0.74 : 1);
            const filament = 0.5 + 0.5 * cos(tau * (z * 3.3 - travel * 2.2 + side * 0.27));
            const bright = filament ** 8;
            c.globalAlpha = fade * (0.12 + 0.1 * z + 0.17 * bright + 0.085 * power + 0.22 * shock);
            c.strokeStyle = gradient;
            c.lineWidth = k * (0.76 + 0.63 * z + bright * 0.87 + shock * 1.6);
            c.beginPath();
            c.moveTo(row[0], row[1]);
            for (let i = 2; i < row.length; i += 2) c.lineTo(row[i], row[i + 1]);
            c.stroke();
            if (bright > 0.77 || shock > 0.36) {
              c.globalAlpha = fade * (0.19 * bright + 0.24 * shock);
              c.strokeStyle = ink(white, 1);
              c.lineWidth = k * 0.73;
              c.stroke();
            }
          }
          c.globalAlpha = 0.095 + 0.055 * power;
          c.strokeStyle = gradient;
          c.lineWidth = k * 0.69;
          c.beginPath();
          for (let i = 0; i <= N * 2; i += 6) {
            c.moveTo(grid[3][i], grid[3][i + 1]);
            for (let j = 4; j < rows - 2; j++) c.lineTo(grid[j][i], grid[j][i + 1]);
          }
          c.stroke();
        }
        c.globalAlpha = 1;
        for (const p of pulses) {
          const r = p.r;
          if (r < 0.06 || r > 0.96) continue;
          c.strokeStyle = ink(b, 0.17 * p.p * sin(PI * r));
          c.lineWidth = k * (1 + 3 * r);
          c.beginPath();
          c.ellipse(0, 0, w * r * 0.85, h * r * 0.74, 0, 0, tau);
          c.stroke();
        }
        // Bass bursts move through depth, with no full-frame flashes.
        if (!soft && drop > 0.035) {
          c.save();
          c.rotate(u * 0.34);
          for (let j = 0; j < 7; j++) {
            const z = (j / 7 + travel * 1.9) % 1;
            const r = (0.09 + 0.82 * z * z) * h;
            c.lineWidth = k * (0.8 + z * 3.8);
            c.strokeStyle = ink(j % 2 ? a : b, 0.64 * drop * sin(PI * z));
            c.beginPath();
            for (let i = 0; i < 12; i++) {
              const angle = (i * tau) / 12 + j * 0.09;
              c.moveTo(r * 1.35 * cos(angle), r * sin(angle));
              c.lineTo(r * 1.35 * cos(angle + 0.32), r * sin(angle + 0.32));
            }
            c.stroke();
          }
          c.restore();
        }
        if (!soft && (impact > 0.035 || intense)) {
          const force = Math.max(impact, intense ? 0.24 : 0);
          c.save();
          c.rotate(u * 0.51 + force * 0.45);
          // A broken ring tunnel rushes from the vanishing point to the frame edges.
          for (let j = 0; j < 13; j++) {
            const z = (j / 13 + travel * 2.8) % 1,
              r = h * (0.14 + 0.99 * z * z);
            c.rotate(0.094 + 0.045 * force);
            c.lineWidth = k * (0.6 + 4.8 * z * z);
            c.strokeStyle = ink(j % 2 ? a : b, 0.61 * force * sin(PI * z));
            c.beginPath();
            for (let n = 0; n < 8; n++) {
              const p = (n * tau) / 8;
              c.moveTo(r * cos(p), r * sin(p));
              c.arc(0, 0, r, p, p + 0.58);
            }
            c.stroke();
          }
          for (let j = 0; j < 3; j++) {
            c.strokeStyle = ink([a, b, white][j], (0.26 + 0.36 * hit) * force);
            c.lineWidth = (j + 1) * k;
            c.beginPath();
            for (let i = j; i < 189; i += 3) {
              const [x, y, s, v] = dust[i],
                z = (s + rush * v * 1.6) % 1;
              const r = 0.16 + 0.71 * z * z,
                l = 0.01 + z * z * (0.1 + 0.34 * force);
              c.moveTo(x * w * r, y * h * r);
              c.lineTo(x * w * (r + l), y * h * (r + l));
            }
            c.stroke();
          }
          c.restore();
        }

        // Broken triangular facets that accelerate outward, leaving the centre clear.
        if (!soft && impact > 0.09) {
          c.save();
          for (let j = 0; j < 86; j++) {
            const [vx, vy, seed, speed] = dust[j];
            const end = (1 - impact) * speed;
            if (end > 1) continue;
            const z = 0.16 + end * end * 0.89 + 0.12 * seed;
            const x = vx * w * z,
              y = vy * h * z;
            const angle = seed * 100 + end * 6,
              cs = cos(angle),
              sn = sin(angle);
            const radius = k * (6 + seed * 21) * (1 + end);
            c.globalAlpha = 0.9 * impact * (0.25 + seed * 0.7);
            c.fillStyle = ink(j % 2 ? a : b, 0.23);
            c.strokeStyle = ink(j % 5 ? b : white, 0.7);
            c.lineWidth = k * 1.5;
            c.beginPath();
            c.moveTo(x + radius * cs, y + radius * sn);
            c.lineTo(x - radius * sn * 0.47, y + radius * cs * 0.47);
            c.lineTo(x - radius * (0.4 * cs - 0.23 * sn), y - radius * (0.4 * sn + 0.23 * cs));
            c.closePath();
            c.fill();
            c.stroke();
          }
          c.restore();
        }

        const count = soft ? 150 : dust.length;
        for (let m = 0; m < 3; m++) {
          c.strokeStyle = ink(m === 2 ? white : colors[m], 1);
          for (let i = m; i < count; i += 3) {
            const [x, y, s, v, l] = dust[i],
              z = (s + rush * v) % 1;
            const r = 0.09 + 0.76 * z * z;
            if (r < 0.17 && Math.abs(y) < 0.74) continue;
            const tail = 0.001 + 0.002 * z + motion * z * z * v * (0.008 * hit + 0.115 * drop);
            const X = w * x,
              Y = h * y;
            c.globalAlpha =
              Math.min(1, z * 3, (1 - z) * 6) * (0.14 + 0.37 * l + 0.22 * high + 0.2 * power);
            c.lineWidth = k * (0.42 + 1.65 * z * l);
            c.beginPath();
            c.moveTo(X * r, Y * r);
            c.lineTo(X * (r + tail), Y * (r + tail));
            c.stroke();
          }
        }
        c.restore();
        const gw = Math.max(1, w >> 3),
          gh = Math.max(1, h >> 3);
        if (glow.width !== gw || glow.height !== gh) {
          glow.width = gw;
          glow.height = gh;
        }
        g.clearRect(0, 0, gw, gh);
        g.drawImage(cv, 0, 0, gw, gh);
        c.save();
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.globalCompositeOperation = "lighter";
        c.globalAlpha = Math.min(0.98, 0.61 + 0.23 * power + 0.26 * impact);
        c.drawImage(glow, 0, 0, w, h);
        c.restore();
      };
    }

    palette("#59ceff", "#9b56ff");
    // Warm the shader on a tiny surface before the first fullscreen draw.
    try {
      paint(16, 16, 0, 0, 0, 0, 0, true, "sleeve", a, b);
    } catch {}
    const draw = makeWaves(cv),
      caption = q(".caption"),
      signal = q(".signal"),
      hero = q(".hero"),
      tail = q(".tail");
    let socket,
      levels = {},
      stamp = -Infinity,
      retry = 0,
      prev = 0,
      oldWord,
      oldRow,
      seq = [];
    let quality = 1;
    let sizeKey = "",
      lastDraw = -1,
      active = false;
    let lastOnset = -Infinity;
    function connect() {
      if(S.creatorHost)return;
      if (socket || el.hidden || performance.now() < retry) return;
      retry = performance.now() + 3000;
      try {
        const ws = (socket = new WebSocket("ws://127.0.0.1:17865/"));
        ws.onmessage = (e) => {
          if (ws !== socket || typeof e.data !== "string" || e.data.length > 400) return;
          try {
            const v = JSON.parse(e.data);
            if (
              ["bass", "hit", "level", "drop", "high"].every(
                (k) => Number.isFinite(v[k]) && v[k] >= 0 && v[k] <= 1,
              )
            ) {
              const attack = v.seq != null && levels.seq != null && v.seq !== levels.seq;
              if (attack) lastOnset = performance.now();
              levels = v;
              stamp = performance.now();
            }
          } catch {}
        };
        ws.onclose = () => {
          if (socket === ws) socket = null;
        };
      } catch {}
    }
    function disconnect() {
      const ws = socket;
      socket = null;
      stamp = -Infinity;
      ws?.close();
    }
    /* (The MIT License)

Copyright (C) 2011-2015 by Vitaly Puzrin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
    function timedRows(karaoke) {
      if (!Array.isArray(karaoke)) return [];
      const rows = [];
      for (const l of karaoke) {
        let cursor = Number(l.startTime),
          slots = [];
        if (!Number.isFinite(cursor) || cursor < 0 || !Array.isArray(l.text)) continue;
        for (const part of l.text) {
          const start = Number(part.startTime ?? cursor),
            end = Number(part.endTime ?? start + Number(part.time));
          if (!Number.isFinite(start + end) || start < 0 || end < start) {
            slots = [];
            break;
          }
          cursor = end;
          const word = String(part.word || "").trim();
          if (!word) continue;
          const prev = slots.at(-1);
          if (prev && part.joinPrev && prev.start <= start / 1000) {
            prev.word += word;
            prev.end = Math.max(prev.end, end / 1000);
            continue;
          }
          if (prev && prev.start === start / 1000) {
            prev.word += " " + word;
            prev.end = Math.max(prev.end, end / 1000);
            continue;
          }
          if (prev && prev.start > start / 1000) {
            slots = [];
            break;
          }
          slots.push({ word, start: start / 1000, end: end / 1000, j: slots.length });
        }
        if (!slots.length) continue;
        const text = slots.map((s) => s.word).join(" ");
        const precise = slots.length > 0 && slots.every((s) => !/\s/.test(s.word));
        rows.push({ start: slots[0].start, end: slots.at(-1).end, text, slots: precise ? slots : null });
      }
      return rows.some((r) => r.slots?.length > 1) ? rows.sort((a, b) => a.start - b.start) : [];
    }
    function enhanced(text, duration = durationMs()) {
      const ms = (m, s, f) => 60000 * Number(m) + 1000 * Number(s) + Number((f || "").padEnd(3, "0"));
      const lines = [];
      for (const raw of text.split(/\r?\n/)) {
        const tags = [...raw.matchAll(/<(\d+):(\d{2})(?:[.:](\d{1,3}))?>/g)];
        const first = raw.match(/^\[(\d+):(\d{2})(?:[.:](\d{1,3}))?\]/);
        if (first && raw.slice(first[0].length, tags[0]?.index).trim())
          tags.unshift({ ...first, index: 0 });
        const parts = tags.map((tag, i) => ({
          startTime: ms(tag[1], tag[2], tag[3]),
          word: raw.slice(tag.index + tag[0].length, tags[i + 1]?.index).trim(),
        }));
        if (parts.length) lines.push(parts);
      }
      return timedRows(
        lines.map((parts, i) => ({
          startTime: parts[0].startTime,
          text: parts.map((p, j) => ({
            ...p,
            endTime: parts[j + 1]?.startTime ?? lines[i + 1]?.[0].startTime ?? duration,
          })),
        })),
      );
    }
    function cue(row) {
      if (row.slots?.length) return row.slots;
      const next = lyrics[lyrics.indexOf(row) + 1]?.start;
      return [
        {
          word: row.text,
          start: row.start,
          end: row.end > row.start ? row.end : (next ?? durationMs() / 1000),
          j: 0,
          line: /\s/.test(row.text),
        },
      ];
    }

    let source = "",
      priority = 0;
    // Cross-check independent lyric timelines against Spotify's current recording.
    // created by prism.macroworks.co.uk
    let reference = null,
      pendingCues = null;
    // created by prism.macroworks.co.uk
    function alignment(native, words) {
      const same = { bad: false, offset: 0 };
      const pairs = matchStarts(native, words);
      if (pairs.length < 4) return same;
      const diffs = pairs.map((p) => p.delta);
      const offset = median(diffs),
        size = Math.abs(offset);
      const stable = diffs.filter((x) => Math.abs(x - offset) < 0.145).length >= 0.78 * diffs.length;
      const sustained = diffs.some(
        (_, i) => i >= 3 && diffs.slice(i - 3, i + 1).every((x) => Math.abs(x - offset) > 0.24),
      );
      if (stable && !sustained && size <= 5 && words[0].start + offset >= 0) {
        // Allow small corrections only with tightly clustered independent anchors.
        const tight =
          pairs.length >= 7 &&
          diffs.filter((x) => Math.abs(x - offset) < 0.035).length >= 0.85 * pairs.length;
        return pairs.length >= 5 && size >= (tight ? 0.055 : 0.135) ? { bad: false, offset } : same;
      }
      // Follow a changing clock only if adjacent, independent observations agree.
      // A discontinuity usually indicates a different edit, not a tempo change.
      if (pairs.length >= 7 && pairs.length >= 0.45 * Math.min(native.length, words.length)) {
        const knots = pairs.map(({ at }, i) => ({
          at,
          delta: median(diffs.slice(Math.max(0, i - 1), i + 2)),
        }));
        const coherent = knots.every(({ at, delta }, i) => {
          if (Math.abs(delta) > 5) return false;
          if (!i) return true;
          const prev = knots[i - 1],
            gap = at - prev.at;
          return gap > 0 && Math.abs(delta - prev.delta) <= Math.min(0.52, 0.06 + gap * 0.045);
        });
        const support = pairs.filter((p, i) => Math.abs(p.delta - knots[i].delta) < 0.18).length;
        if (
          coherent &&
          support >= pairs.length * 0.78 &&
          words[0].start + knots[0].delta >= 0 &&
          knots.filter((p) => Math.abs(p.delta) > 0.16).length >= 3
        ) {
          return { bad: false, offset: 0, knots };
        }
      }
      // Different verses may have different sub-second offsets. Require three
      // consecutive anchors to support a section and limit the time-scale change.
      if (pairs.length >= 8 && Math.max(...diffs.map(Math.abs)) < 0.86) {
        const knots = [];
        for (let i = 1; i < pairs.length - 1; i++) {
          const window = diffs.slice(i - 1, i + 2);
          if (Math.max(...window) - Math.min(...window) > 0.19) continue;
          const delta = median(window);
          knots.push({ at: pairs[i].at, delta: Math.abs(delta) < 0.12 ? 0 : delta });
        }
        if (
          knots.length >= pairs.length * 0.5 &&
          knots.some((k) => Math.abs(k.delta) > 0.19) &&
          words[0].start + knots[0].delta >= 0 &&
          knots.every(
            (k, i) => !i || Math.abs(k.delta - knots[i - 1].delta) < 0.12 * (k.at - knots[i - 1].at),
          )
        ) {
          return { bad: false, offset: 0, knots };
        }
      }
      const bad = diffs.filter((x) => Math.abs(x) > 0.85).length;
      const drift = diffs.some(
        (_, i) => i >= 3 && diffs.slice(i - 3, i + 1).every((x) => Math.abs(x) > 1.2),
      );
      return { bad: drift || bad >= Math.max(3, diffs.length * 0.28), offset: 0 };
    }
    function median(values) {
      const a = values.slice().sort((a, b) => a - b),
        m = a.length >> 1;
      return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
    }
    function tokens(text) {
      return (
        String(text || "")
          .normalize("NFKC")
          .toLowerCase()
          .replace(/['’]/g, "")
          .match(/[\p{L}\p{N}]+/gu) || []
      );
    }
    function matchStarts(native, words) {
      // Index the first word of every possible phrase, including starts inside merged lines.
      const index = new Map(),
        stream = [];
      for (const row of words) {
        const keys = tokens(row.text);
        const slots = row.slots?.length === keys.length ? row.slots : null;
        for (let j = 0; j < keys.length; j++) {
          const at = j ? slots?.[j].start : row.start;
          if (Number.isFinite(at)) {
            if (!index.has(keys[j])) index.set(keys[j], []);
            index.get(keys[j]).push({ at, pos: stream.length, row, j });
          }
          stream.push(keys[j]);
        }
      }
      // Choose the best ordered sequence across the recording, not the nearest
      // occurrence one line at a time. Prefix maxima keep this sparse for long tracks.
      const tree = new Array(stream.length + 1);
      function better(a, b) {
        if (!a) return b;
        if (!b) return a;
        if (a.score !== b.score) return a.score > b.score ? a : b;
        return a.error <= b.error ? a : b;
      }
      function prefix(n) {
        let best;
        for (; n > 0; n -= n & -n) best = better(best, tree[n]);
        return best;
      }
      for (const line of native) {
        const keys = tokens(line.text);
        if (!Number.isFinite(line.start) || !keys.length || (keys.length === 1 && keys[0].length < 5))
          continue;
        const items = index.get(keys[0]) || [];
        const possible = [];
        for (const p of items) {
          const delta = line.start - p.at,
            distance = Math.abs(delta);
          if (distance > 12 && (keys.length < 3 || items.length !== 1)) continue;
          let n = 1;
          while (n < keys.length && n < 12 && keys[n] === stream[p.pos + n]) n++;
          if (n < Math.min(3, keys.length) || (distance > 12 && n < Math.min(keys.length, 12))) continue;
          const prev = prefix(p.pos);
          const jump = prev ? Math.abs(prev.pair.delta - delta) : 0;
          possible.push({
            pair: { ...p, delta, line },
            prev,
            score: (prev?.score || 0) + 4 + Math.min(6, n),
            error: (prev?.error || 0) + Math.min(6, distance) + Math.min(jump, 4) * 2 + (p.j ? 0.04 : 0),
          });
        }
        // A line can only be consumed once, so insert all its candidates together.
        for (const item of possible) {
          for (let i = item.pair.pos + 1; i < tree.length; i += i & -i) tree[i] = better(tree[i], item);
        }
      }
      const pairs = [];
      for (let node = prefix(stream.length); node; node = node.prev) pairs.push(node.pair);
      return pairs.reverse();
    }
    function retime(rows, { offset, knots }) {
      if (!knots && !offset) return rows;
      function move(t) {
        if (!Number.isFinite(t)) return t;
        if (!knots) return t + offset;
        let low = 0,
          high = knots.length;
        while (low < high) {
          const m = (low + high) >> 1;
          if (knots[m].at <= t) low = m + 1;
          else high = m;
        }
        const a = knots[low - 1],
          b = knots[low];
        if (!a || !b) return t + (a || b).delta;
        return t + a.delta + ((b.delta - a.delta) * (t - a.at)) / (b.at - a.at);
      }
      return rows.map((r) => ({
        ...r,
        start: move(r.start),
        end: move(r.end),
        slots: r.slots?.map((w) => ({ ...w, start: move(w.start), end: move(w.end) })),
      }));
    }

    // A late provider may improve the rest of a track. Never rewind the active
    // phrase or permanently splice different sources into the seek timeline.
    function activate(rows, from, rank) {
      pendingCues = null;
      oldWord = undefined;
      priority = rank;
      lyrics = rows;
      source = from;
      oldRow = null;
    }
    function settleCues(time) {
      if (pendingCues && (time >= pendingCues.boundary || time < pendingCues.since - 0.08)) {
        const { rows, from, rank } = pendingCues;
        activate(rows, from, rank);
      }
    }
    function accept(key, rows, from, rank, refresh = false) {
      if (uri !== key || !rows?.length) return;
      if (rank < 4 && priority >= 4) return;
      if (from === "Spotify") {
        reference = rows;
        if ((pendingCues?.rank ?? priority) > 1.5 && priority < 4) {
          const stored = library10.original(key);
          if (!stored) return;
          accept(key, stored, pendingCues?.from ?? source, pendingCues?.rank ?? priority, true);
          return;
        }
      } else if (reference && rank > 1.5 && rank < 4) {
        const check = alignment(reference, rows);
        if (check.bad) {
          activate(reference, "Spotify", 1.5);
          library10.flagMismatch(key);
          return;
        }
        rows = retime(rows, check);
      }
      if (
        uri !== key ||
        !rows?.length ||
        (!refresh && rank <= (pendingCues?.rank ?? priority)) ||
        (refresh && priority >= 4)
      )
        return;
      rows = rows
        .filter((r) => Number.isFinite(r.start) && r.start >= 0 && typeof r.text === "string")
        .sort((a, b) => a.start - b.start);
      if (!rows.some((r) => r.text.trim() && r.text !== "♪")) return;
      const time = transportClock.key === key ? transportClock.t : 0;
      const current = at(lyrics, time),
        incoming = at(rows, time);
      if (!el.hidden && rank < 4 && current?.text && incoming && transportClock.running) {
        const next = rows[rows.indexOf(incoming) + 1];
        const end = current.end ?? lyrics[lyrics.indexOf(current) + 1]?.start;
        if (
          next &&
          next.start - time < 12 &&
          (end == null || time < end) &&
          Math.abs(current.start - incoming.start) < 1.25
        ) {
          pendingCues = { rows, from, rank, boundary: next.start, since: time };
          return;
        }
      }
      activate(rows, from, rank);
    }
    const pick = document.createElement("input");
    pick.type = "file";
    pick.accept = ".lrc,.elrc,.txt";
    let pickKey;
    q(".import").onclick = () => {
      pickKey = uri;
      pick.value = "";
      pick.click();
    };
    pick.onchange = async () => {
      const f = pick.files[0],
        key = pickKey;
      if (!f || key !== uri) return;
      try {
        if (f.size > 512000) throw Error();
        const raw = await f.text(),
          rows = enhanced(raw, durationMs());
        if (!rows.length || uri !== key) throw Error();
        localStorage.setItem("prism-lrc:" + key, JSON.stringify(raw));
        priority = 0;
        accept(key, rows, "Your LRC", 5);
      } catch {
        q(".mode").textContent = "Choose an enhanced LRC with word tags";
      }
    };
    q(".mode").onclick = () => {
      if (priority !== 5) return;
      localStorage.removeItem("prism-lrc:" + uri);
      priority = 0;
      source = "";
      lyrics = [];
      loaded = null;
      library10.stage(
        uri,
        { title, artist: nowItem()?.metadata?.artist_name, duration: durationMs() / 1000 },
        true,
      );
      data(uri);
    };

    const look = document.createElement("button");
    look.className = "look";
    q("footer").append(look);
    // Use the audio clock to cut scenes. Never modify a lyric timestamp.
    function makeArena(cv) {
      const c = cv.getContext("2d"),
        { sin, cos, PI, pow } = Math,
        tau = PI * 2;
      const history = Array.from({ length: 128 }, () => [0, 0, 0]);
      let head = 0,
        travel = 0,
        stamp = -1,
        beat = -1,
        phase = 0,
        prior = "",
        track = "",
        prev = 0;
      const sample = (i) => history[(head - (i & 127) + 128) & 127];
      return function arena({ name, t, dt, bass, hit, high, level, impact, a, b, soft, key }) {
        const w = cv.width,
          h = cv.height;
        if (key !== track || t < stamp - 0.1 || t - stamp > 0.6) {
          for (const row of history) row.fill(0);
          stamp = beat = -1;
          track = key;
          travel = phase = 0;
        }
        if (t - stamp >= 0.022) {
          head = (head + 1) & 127;
          history[head] = [bass, level, high];
          stamp = t;
        }
        const punch = soft ? 0 : hit,
          burst = soft ? 0 : impact;
        if (punch > 0.42 && prev < 0.42 && t - beat > 0.19) beat = t;
        prev = punch;
        const age = t - beat;
        travel += dt * (soft ? 0.075 : 0.17 + 0.21 * bass + 0.36 * punch + 1.14 * burst);
        phase += dt * (soft ? 0.17 : 0.38 + 0.52 * level + 0.38 * high + burst);
        if (!["corona", "canyon", "loom", "prism", "eclipse", "supernova"].includes(name)) return false;
        c.clearRect(0, 0, w, h);
        c.save();
        c.translate(w / 2, h / 2);
        c.scale(h, h);
        const half = w / (2 * h),
          u = phase,
          energy = soft ? 0.18 : bass;
        const A = "rgb(" + a + ")",
          B = "rgb(" + b + ")";
        const grad = c.createLinearGradient(-0.68, -0.2, 0.68, 0.25);
        grad.addColorStop(0, A);
        grad.addColorStop(0.47, "#f3fbff");
        grad.addColorStop(1, B);
        const stroke = (color, alpha, width) => {
          c.globalAlpha = Math.max(0, Math.min(1, alpha));
          c.strokeStyle = color;
          c.lineWidth = width;
          c.stroke();
        };
        c.lineJoin = "round";
        c.globalCompositeOperation = "lighter";
        if (name === "corona" || name === "supernova") {
          // Perspective fly-through of rippling speaker cones. Each ring reads an older slice of the signal.
          const nova = name === "supernova";
          for (let i = 0; i < 23; i++) {
            const z = (travel + i / 23) % 1,
              R = (0.11 / (1.16 - z)) * (1 + 0.23 * energy + 0.55 * burst);
            const [lo, mid, hi] = sample(Math.floor((1 - z) * 56));
            c.beginPath();
            for (let j = 0; j <= 144; j++) {
              const p = (tau * j) / 144,
                theta = p + z * 1.55 + u;
              const r =
                R *
                (1 +
                  (0.04 + 0.1 * lo) * sin(6 * theta - 4 * u) +
                  0.07 * hi * cos(23 * p + u) +
                  0.08 * mid * sin(3 * p - u));
              c.lineTo(
                r * cos(p) * (1.26 + 0.22 * cos(u)),
                r * sin(p) + 0.08 * (1 - z) * cos(u * 2 + z * 5),
              );
            }
            c.closePath();
            stroke(
              i % 4 ? (i % 2 ? A : B) : grad,
              Math.sin(PI * z) * (0.22 + mid * 0.56),
              0.00065 + z * z * 0.0023,
            );
          }
          for (let j = 0; j < 220; j++) {
            const p = j * 2.39996 + u * 0.12,
              z = (travel * (nova ? 1.7 : 0.85) + j * 0.613) % 1;
            const r = 0.16 + z * z,
              len = (0.006 + high * 0.045 + burst * 0.33) * z;
            c.beginPath();
            c.moveTo(r * cos(p), r * sin(p));
            c.lineTo((r + len) * cos(p), (r + len) * sin(p));
            stroke(j % 3 ? A : "#fff", z * (0.4 + high), 0.0008 + burst * 0.002);
          }
        } else if (name === "canyon") {
          // Mirror walls of extruded bars with a trail of past kicks.
          c.rotate(0.085 * sin(u) + 0.07 * punch);
          for (let i = 79; i >= 0; i--) {
            const z = i + 1 - (travel % 1),
              x = 1.55 / (z * 0.21 + 1.23),
              dx = x * x * 0.14;
            const [lo, mid, hi] = sample(i);
            for (const side of [-1, 1]) {
              const y = x * (0.14 + 0.74 * lo + mid * 0.28) + 0.016,
                face = side * x;
              c.fillStyle = side < 0 ? A : B;
              c.globalAlpha = 0.12 + 0.25 * mid;
              c.fillRect(face, -y, side * dx, 2 * y);
              c.beginPath();
              c.moveTo(face, -y);
              c.lineTo(face, y);
              c.lineTo(face + side * dx, y * 0.89);
              c.moveTo(face, -y);
              c.lineTo(face + side * dx, -y * 0.89);
              stroke(side < 0 ? A : B, 0.25 + hi * 0.68, 0.0016);
              for (const sign of [-1, 1]) {
                c.beginPath();
                c.moveTo(face, sign * y);
                c.lineTo(face, sign * (y + 0.022 + hi * x * 0.5));
                stroke("#fff", 0.25 + hi, 0.0025);
              }
            }
          }
        } else if (name === "loom") {
          for (let i = 0; i < 44; i++) {
            const f = i / 43,
              [lo, mid, hi] = sample(i * 2);
            c.beginPath();
            for (let j = 0; j <= 132; j++) {
              const x = (j / 66 - 1) * half,
                p = 6 * x - 3 * u + f * 4;
              const y =
                (0.19 + lo * 0.19) * sin(p) +
                (0.08 + 0.15 * hi) * cos(p * 1.7 + u) +
                0.08 * sin(x * 14 + f * 7 + u) +
                0.19 * (f - 0.5);
              c.lineTo(x, y);
            }
            stroke(i % 7 ? (i < 22 ? A : B) : grad, 0.16 + 0.34 * mid, i % 7 ? 0.001 : 0.0026);
          }
        } else if (name === "prism") {
          // Counter-rotating 3D octahedra projected into a mirrored gallery.
          for (let i = 0; i < 14; i++) {
            const z = (i / 14 + travel * 0.35) % 1,
              r = 0.065 + 0.19 * z + 0.055 * energy,
              angle = u + i * 1.7;
            const x = (0.27 + z * 0.77) * (i % 2 ? 1 : -1),
              y = 0.32 * sin(i * 2.22 + u);
            const pts = [];
            for (let j = 0; j < 6; j++) {
              const p = (j * PI) / 2 + angle,
                X = j < 4 ? cos(p) : 0,
                Y = j < 4 ? 0 : j === 4 ? 1.34 : -1.34,
                Z = j < 4 ? sin(p) : 0;
              const scale = r / (1 + 0.29 * (Z * cos(angle) - Y * sin(angle)));
              pts.push([x + X * scale, y + scale * (Y * cos(angle) + Z * sin(angle))]);
            }
            for (let j = 0; j < 4; j++)
              for (const k of [4, 5]) {
                c.beginPath();
                c.moveTo(...pts[j]);
                c.lineTo(...pts[(j + 1) % 4]);
                c.lineTo(...pts[k]);
                c.closePath();
                c.fillStyle = k === 4 ? A : B;
                c.globalAlpha = 0.025 + 0.07 * high;
                c.fill();
                stroke(grad, 0.55 * sin(PI * z), 0.0015 + 0.002 * punch);
              }
          }
        } else {
          // Tilted orbital disc with an opaque inner shadow.
          c.rotate(-0.36 + 0.2 * sin(u));
          for (let i = 0; i < 68; i++) {
            const f = i / 68,
              [lo, mid, hi] = sample(i),
              radius = 0.255 + f * 0.82 + 0.057 * lo;
            c.beginPath();
            c.ellipse(0, 0, radius, radius * (0.21 + 0.06 * energy) + 0.013 * mid, 0, 0, tau);
            stroke(i % 4 ? (i % 2 ? A : B) : grad, (1 - f) * (0.18 + 0.64 * hi), 0.001 + 0.0015 * hi);
          }
          c.globalCompositeOperation = "source-over";
          c.globalAlpha = 1;
          c.fillStyle = "#040510";
          c.beginPath();
          c.arc(0, 0, 0.254 + energy * 0.048, 0, tau);
          c.fill();
          stroke(grad, 0.95, 0.003 + punch * 0.009);
          for (let i = 0; i < 12; i++) {
            c.beginPath();
            c.arc(0, 0, 0.264 + energy * 0.048 + i * 0.004, 0, tau);
            stroke(i % 2 ? A : B, 0.36 / (1 + i * 0.4), 0.006);
          }
        }
        if (age >= 0 && age < 0.58 && !soft) {
          c.beginPath();
          c.arc(0, 0, 0.15 + age * (1.36 + burst), 0, tau);
          stroke(grad, 0.56 * (1 - age / 0.58), 0.0018 + 0.006 * burst);
        }
        c.restore();
        return true;
      };
    }

    function makeDepth(cv) {
      const c = cv.getContext("2d"),
        { sin, cos, PI } = Math,
        tau = 2 * PI;
      let phase = 0,
        distance = 0,
        surge = 0,
        pulse = 0,
        last = 0,
        key = "",
        age = 10;
      const samples = new Float32Array(96);
      let head = 0;
      function path(color, alpha, width) {
        c.strokeStyle = color;
        c.globalAlpha = Math.min(1, Math.max(0, alpha));
        c.lineWidth = width;
        c.stroke();
      }
      return function depth({ name, uri, dt, hit, bass, high, level, impact, a, b, soft }) {
        if (key !== uri) {
          key = uri;
          age = 0;
          samples.fill(0);
          pulse = surge = 0;
          distance = 0;
        }
        age += dt;
        const w = cv.width,
          h = cv.height,
          half = w / (2 * h),
          k = soft ? 0.12 : 1,
          low = h < 700;
        pulse = Math.max(pulse * Math.exp(-dt * 9), k * hit);
        surge = Math.max(surge * Math.exp(-dt * 3.2), k * impact);
        const sub = k * bass,
          air = k * high;
        phase += dt * (soft ? 0.15 : 0.6 + 0.65 * level + 0.8 * pulse + 1.6 * surge);
        distance =
          (distance + dt * (soft ? 0.04 : 0.175 + 0.22 * sub + 0.35 * pulse + 0.84 * surge)) % 1000;
        last += dt;
        if (last >= 0.02) {
          head = (head + 1) % 96;
          samples[head] = sub * 0.72 + air * 0.28;
          last = 0;
        }
        const u = phase,
          travel = distance,
          entry = soft ? 0 : Math.exp(-age * 3.6);
        const main = name === "helix" || name === "slipstream" || name === "shatter";
        if (!main && surge < 0.05 && pulse < 0.4 && entry < 0.08) return;
        const A = "rgb(" + a + ")",
          B = "rgb(" + b + ")",
          white = "#effaff";
        c.save();
        try {
          c.setTransform(h, 0, 0, h, w * 0.5, h * 0.5);
          if (main) c.clearRect(-half, -0.5, half * 2, 1);
          c.globalCompositeOperation = "lighter";
          c.lineJoin = "round";
          c.rotate(0.11 * sin(u * 0.85) + 0.24 * surge * sin(1.55 * u) + entry * 0.36);
          const g = c.createLinearGradient(-0.57, -0.24, 0.57, 0.24);
          g.addColorStop(0, A);
          g.addColorStop(0.46, B);
          g.addColorStop(0.62, white);
          g.addColorStop(1, A);
          if (name === "helix") {
            // Two braided banks of strings sharing a rolling audio history.
            const N = low ? 98 : 144,
              lanes = low ? 12 : 19;
            const yaw = 0.4 * sin(u * 0.63),
              sy = sin(yaw),
              cy = cos(yaw);
            for (let bank = 0; bank < 2; bank++)
              for (let j = 0; j <= lanes; j++) {
                const v = j / lanes - 0.5;
                c.beginPath();
                for (let i = 0; i <= N; i++) {
                  const f = i / N,
                    x = (f - 0.5) * 3.9;
                  const m = samples[(head + 96 - Math.floor(Math.abs(f - 0.5) * 176)) % 96];
                  const angle =
                    x * (2.85 + sub * 0.52) +
                    u * 1.68 +
                    bank * PI +
                    v * 1.07 +
                    0.3 * sin(6 * x - u) +
                    0.38 * m;
                  const radius =
                    0.38 +
                    0.16 * v +
                    0.21 * m +
                    0.14 * sub +
                    0.11 * surge +
                    0.028 * sin(19 * x + 4 * u + v * 2);
                  const z = radius * cos(angle),
                    y = radius * sin(angle);
                  const scale = (1.56 + 0.25 * pulse + 0.21 * surge) / (2.3 + cy * z - sy * x);
                  const X = (cy * x + sy * z) * scale,
                    Y = y * scale;
                  if (i === 0) c.moveTo(X, Y);
                  else c.lineTo(X, Y);
                }
                const edge = j === 0 || j === lanes;
                if (edge) path(bank ? B : A, 0.085, 0.026 + 0.022 * sub);
                path(edge ? g : bank ? B : A, edge ? 0.91 : 0.18 + 0.1 * air, edge ? 0.0035 : 0.0012);
              }
          } else if (name === "slipstream") {
            // A curved, banked camera path through open polygonal gates.
            const gates = low ? 19 : 29,
              edges = 8;
            const point = (f, j) => {
              const angle = (j * tau) / edges + 0.48 * u + 1.7 * f + 0.49 * sin(4 * f + u);
              const r = (0.092 / (1.04 - f)) * (1 + 0.15 * sub + 0.24 * surge);
              return [
                0.27 * (1 - f) * sin(u + f * 4.3) + r * cos(angle),
                0.15 * (1 - f) * cos(1.3 * u + f * 3) + r * sin(angle),
              ];
            };
            for (let i = 0; i < gates; i++) {
              const f = (i / gates + travel) % 1;
              const alpha = Math.sin(PI * f) * (0.31 + 0.57 * f + 0.14 * pulse);
              c.beginPath();
              for (let j = 0; j <= edges; j++) {
                const p = point(f, j);
                if (j === 0) c.moveTo(...p);
                else c.lineTo(...p);
              }
              if (i % 4 === 0) path(i % 8 ? A : B, alpha * 0.26, 0.02 * f + 0.003);
              path(i % 4 ? (i % 2 ? A : B) : g, alpha, 0.00075 + f * f * (i % 4 ? 0.002 : 0.008));
              c.beginPath();
              for (let j = 0; j < edges; j++) {
                c.moveTo(...point(f, j));
                c.lineTo(...point(Math.min(0.999, f + 0.82 / gates), j));
              }
              path(i % 2 ? B : white, alpha * 0.59, 0.0009 + f * 0.001);
            }
          } else if (name === "shatter") {
            // Back-to-front spinning crystal fins. Each fin has three shaded faces.
            const count = low ? 62 : 98;
            for (let i = 0; i < count; i++) {
              const z = (i + ((travel * count) % 1)) / count;
              const index = i - Math.floor(travel * count);
              const az = index * 2.399963 + u * 0.36 + z * 1.32;
              const radius = (0.17 + 0.075 * sin(index * 23.51) + 0.09 * sub) / (1.16 - z);
              const x = radius * cos(az) * 1.66,
                y = radius * sin(az);
              const len = (0.042 + 0.1 * z * z + 0.13 * surge) * (1 + 0.36 * sin(index));
              const spin = u * 1.8 + index * 3.1;
              c.save();
              c.translate(x, y);
              c.rotate(az + 0.79 * sin(spin) + 0.3);
              const face = 0.026 * (0.25 + z),
                m = face * sin(spin);
              c.beginPath();
              c.moveTo(-len * 0.67, 0);
              c.lineTo(0, -face);
              c.lineTo(len, 0);
              c.lineTo(0, face);
              c.closePath();
              c.globalAlpha = z * 0.47;
              c.fillStyle = index % 2 ? A : B;
              c.fill();
              path(index % 2 ? B : A, 0.15 + 0.69 * z, 0.0016);
              c.beginPath();
              c.moveTo(-len * 0.67, 0);
              c.lineTo(0, m);
              c.lineTo(len, 0);
              c.lineTo(0, -face);
              c.closePath();
              c.globalAlpha = z * (0.12 + 0.48 * Math.max(0, cos(spin)));
              c.fillStyle = white;
              c.fill();
              c.restore();
            }
          }
          // A continuous burst of perspective trails, not a full-frame flash.
          const force = Math.max(surge, pulse * 0.45, entry);
          if (force > 0.045 || main) {
            for (let bank = 0; bank < 3; bank++) {
              c.beginPath();
              for (let i = bank; i < (low ? 96 : 174); i += 3) {
                const f = (i * 0.618034 + travel * (1 + 0.05 * bank)) % 1;
                const theta = i * 4.293 + u * 0.11;
                const r = 0.17 + f * f * 1.12,
                  tail = (0.005 + 0.17 * force + 0.026 * air) * f * f;
                const x = cos(theta),
                  y = sin(theta);
                c.moveTo(x * r, y * r);
                c.lineTo(x * (r + tail), y * (r + tail));
              }
              path(
                [A, B, white][bank],
                (0.21 + 0.69 * force) * (bank === 2 ? 0.54 : 1),
                0.001 + 0.0015 * force,
              );
            }
          }
          if (surge > 0.16 || entry > 0.12) {
            for (let i = 0; i < 3; i++) {
              const r = 0.18 + (1 - Math.max(entry, surge)) * 0.86 + i * 0.026;
              c.beginPath();
              c.ellipse(0, 0, r, r * (0.62 + 0.22 * sin(u)), u * 0.46, 0, tau);
              path(i === 1 ? white : g, 0.55 * Math.max(entry, surge), i === 1 ? 0.001 : 0.004);
            }
          }
        } finally {
          c.restore();
        }
      };
    }

    const depth = makeDepth(cv);
    const arena = makeArena(cv);
    // created by prism.macroworks.co.uk
    const kinetic = ["ripple", "iris", "aurora", "facet", "magnet"];
    // created by prism.macroworks.co.uk
    function kineticFrame(c, { name, t, bass, hit, impact, a, b, soft, high }) {
      const mode = kinetic.indexOf(name);
      if (mode < 0) return false;
      const { sin, cos, PI } = Math,
        T = 2 * PI,
        w = c.canvas.width,
        h = c.canvas.height,
        edge = w / h / 2;
      const p = soft ? 0 : Math.min(1, 0.65 * hit + 0.74 * impact),
        u = t * (soft ? 0.07 : 1),
        v = soft ? 0 : bass;
      const A = "rgb(" + a + ")",
        B = "rgb(" + b + ")",
        white = "#f8ffff";
      const gradient = (x, y, X, Y, ...colors) => {
        const f = c.createLinearGradient(x, y, X, Y);
        colors.forEach((col, i) => f.addColorStop(i / (colors.length - 1), col));
        return f;
      };
      function glow(x, y, r, col, k) {
        const f = c.createRadialGradient(x, y, 0, x, y, r);
        f.addColorStop(0, col);
        f.addColorStop(1, "transparent");
        c.globalAlpha = k;
        c.fillStyle = f;
        c.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
      function dot(x, y, r, col, k) {
        c.globalAlpha = k;
        c.fillStyle = col;
        c.beginPath();
        c.arc(x, y, r, 0, T);
        c.fill();
      }
      function stroke(col, width, k) {
        c.strokeStyle = col;
        c.lineWidth = width;
        c.globalAlpha = k;
        c.stroke();
      }
      function face(col, k, ...coords) {
        c.globalAlpha = k;
        c.fillStyle = col;
        c.beginPath();
        for (let i = 0; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1]);
        c.closePath();
        c.fill();
      }
      c.save();
      try {
        c.setTransform(h, 0, 0, h, w / 2, h / 2);
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 1;
        c.fillStyle = "#09071b";
        c.fillRect(-edge, -0.5, 2 * edge, 1);
        c.globalCompositeOperation = "lighter";
        c.lineJoin = "round";
        if (mode === 0) {
          // Ripple: a striped sun above a moving ocean and a broken reflection.
          const y = 0.065 + 0.025 * sin(u),
            r = 0.24 + 0.045 * p;
          glow(0, y, 0.94, B, 0.48);
          glow(0, y, 0.48, A, 0.39);
          c.save();
          c.beginPath();
          c.arc(0, y - 0.04, r, 0, T);
          c.clip();
          c.fillStyle = gradient(0, y - r - 0.04, 0, y, white, A, B);
          c.globalAlpha = 0.86;
          for (let i = 0; i < 25; i++)
            c.fillRect(-r, y - 0.04 - r + i * 0.014, 2 * r, 0.014 - 0.00042 * i);
          c.restore();
          for (let i = 0; i < 63; i++) {
            const z = ((i / 63 + u * 0.14) % 1) ** 2,
              Y = y + 0.52 * z;
            c.beginPath();
            for (let j = 0; j <= 90; j++) {
              const x = (j / 45 - 1) * edge;
              const wave =
                sin(10 * x - 3 * u + z * 9) + sin(21 * x + z * 13 + u) + 0.52 * cos(42 * x - u * 2);
              c.lineTo(x, Y + wave * (0.003 + (0.018 + 0.024 * v) * z));
            }
            stroke(i % 4 ? A : B, 0.001 + z * 0.002, 0.13 + 0.5 * z);
            const X = 0.21 * z * sin(i * 145 + u * 3),
              L = (0.04 + 0.23 * z) * (0.65 + 0.34 * sin(53 * i + u));
            c.globalAlpha = 0.52 * (1 - z);
            c.fillStyle = i % 4 ? A : white;
            c.fillRect(X - L / 2, Y, L, 0.001 + z * 0.004);
          }
          for (let i = 0; i < 90; i++) {
            const z = (i * 0.618 + u * 0.22) % 1;
            dot(sin(i * 34) * edge, y - 0.62 * z, 0.001 + 0.003 * (1 - z), white, (1 - z) * 0.68);
          }
        } else if (mode === 1) {
          // Iris: overlapping brushed metal blades with chasing radial tick marks.
          c.scale(Math.max(1, edge / 0.85), 1);
          c.rotate(0.27 * u);
          const open = 0.194 + 0.054 * sin(u * 1.7) + 0.082 * p;
          glow(0, 0, 0.91, A, 0.39);
          for (let i = 0; i < 16; i++) {
            c.rotate(T / 16);
            const k = 0.16 * sin(u * 1.7) + 0.23 * p;
            face(
              gradient(0, open, 0.34, 0.72, i % 2 ? A : B, "#251d4b", "#020310"),
              0.53,
              0,
              open,
              0.31 + k,
              0.47,
              0.94,
              1.1,
              0.17,
              1.18,
              -0.1,
              open + 0.018,
            );
            stroke(i % 2 ? white : A, 0.002, 0.66);
            for (let j = 0; j < 8; j++) {
              c.rotate(T / 128);
              c.globalAlpha = 0.4 + 0.35 * cos(4 * u + i);
              c.fillStyle = j ? A : white;
              c.fillRect(0, 0.39, 0.004, j ? 0.019 : 0.069);
            }
            c.rotate(-T / 16);
          }
          for (let j = 0; j < 4; j++) {
            c.beginPath();
            c.arc(0, 0, open + j * 0.012, 0, T);
            stroke(j ? A : white, j ? 0.002 : 0.005, 0.8 - j * 0.16);
          }
        } else if (mode === 2) {
          // Aurora. Draw folded ribbons over a star field and mirror the light
          // in moving slivers below the mountain ridge. Keep the lyrics clear.
          const horizon = 0.236,
            yaw = 0.16 * sin(0.28 * u),
            lift = 0.038 * p;
          glow(-edge * 0.74, -0.23, 0.56, B, 0.38 + 0.15 * p);
          glow(edge * 0.75, -0.17, 0.61, A, 0.4 + 0.12 * p);
          glow(yaw, horizon, 0.64, B, 0.28 + 0.17 * v);
          for (let i = 0; i < 115; i++) {
            const x = edge * 2 * (((i * 0.618034 + u * 0.004) % 1) - 0.5),
              y = -0.5 + 0.65 * ((i * 0.4563) % 1);
            const size = 0.00065 + 0.0012 * ((i * 0.713) % 1);
            const twinkle = 0.52 + 0.36 * sin(i + u * 2);
            c.globalAlpha = twinkle;
            c.fillStyle = white;
            c.fillRect(x, y, size, size);
            if (i % 13 === 0) {
              c.fillRect(x - 0.004, y, 0.009, 0.0007);
              c.fillRect(x, y - 0.005, 0.0007, 0.011);
            }
          }
          for (let j = 0; j < 3; j++) {
            const col = j === 1 ? B : A,
              points = 146;
            const veil = gradient(0, -0.54, 0, -0.07, "transparent", col, col);
            const ridge = (x) =>
              -0.236 +
              0.056 * j +
              0.067 * sin(x * 5 + u * 0.83 + j * 2.1) +
              0.042 * cos(x * 9 - u * 0.64 + j) +
              lift * cos(x * 7 + j);
            c.beginPath();
            for (let i = 0; i <= points; i++) {
              const k = i / points;
              const x = edge * (k * 2.4 - 1.2) + 0.085 * sin(k * 24 + j + u * 0.64);
              const y = ridge(x) + 0.032 * cos(k * 24 + j + u * 0.64);
              const len = 0.23 + 0.14 * sin(k * 21 + u * 0.95) + 0.08 * v;
              const alpha =
                (0.14 + 0.1 * cos(k * 42 - u * 1.6 + j)) * (0.5 + 0.5 * Math.min(1, Math.abs(x) * 3));
              c.beginPath();
              c.moveTo(x, y);
              c.lineTo(x - 0.043 + len * 0.24, y - len);
              c.lineTo(x + 0.02 + len * 0.24, y - len);
              c.lineTo(x + 0.024, y);
              c.closePath();
              c.fillStyle = veil;
              c.globalAlpha = alpha * (0.55 + p * 0.45);
              c.fill();
              if (i % 3 === 0) {
                c.beginPath();
                c.moveTo(x, y);
                c.lineTo(x + len * 0.24, y - len * 0.83);
                stroke(white, 0.0008, alpha * 0.5);
              }
            }
            c.beginPath();
            for (let i = 0; i <= points; i++) {
              const k = i / points,
                x = edge * (k * 2.4 - 1.2) + 0.085 * sin(k * 24 + j + u * 0.64);
              c.lineTo(x, ridge(x) + 0.032 * cos(k * 24 + j + u * 0.64));
            }
            stroke(col, 0.018, 0.08);
            stroke(col, 0.0045, 0.24);
            stroke(white, 0.001, 0.32 + 0.23 * p);
          }
          for (let i = 0; i < 7; i++) {
            const phase = (i * 0.381 + u * 0.37) % 1,
              x = edge * (((i * 0.73) % 1) * 2 - 1) + phase * 0.72 - 0.36,
              y = -0.55 + phase * 0.57;
            c.beginPath();
            c.moveTo(x - 0.17, y - 0.135);
            c.lineTo(x, y);
            stroke(
              gradient(x - 0.17, y - 0.135, x, y, "transparent", i % 2 ? A : B, white),
              0.0017,
              Math.sin(PI * phase) ** 2 * (0.4 + 0.5 * p),
            );
          }
          c.globalCompositeOperation = "source-over";
          for (let i = 0; i < 3; i++) {
            const peak = (x) => {
              const q = x + 0.032 * u * (i + 1);
              return (
                horizon -
                0.031 * (3 - i) -
                (0.05 + (0.18 * Math.abs(x)) / edge) *
                  (0.53 +
                    0.21 * cos(q * 10 + i) +
                    0.17 * sin(21 * q + i) +
                    0.09 * cos(53 * q) +
                    0.06 * sin(q * 101))
              );
            };
            c.beginPath();
            c.moveTo(-edge, horizon);
            for (let k = 0; k <= 180; k++) {
              const x = edge * (k / 90 - 1);
              c.lineTo(x, peak(x));
            }
            c.lineTo(edge, horizon);
            c.closePath();
            c.fillStyle = gradient(0, -0.13, 0, horizon, i === 1 ? B : A, "#110d2b", "#08081c");
            c.globalAlpha = 0.65 + 0.16 * i;
            c.fill();
          }
          c.fillStyle = gradient(0, horizon, 0, 0.5, "#161234", "#050719");
          c.globalAlpha = 1;
          c.fillRect(-edge, horizon, edge * 2, 0.5 - horizon);
          c.globalCompositeOperation = "lighter";
          glow(yaw, horizon, 0.23, A, 0.56 + 0.3 * p);
          glow(-yaw, horizon, 0.36, B, 0.26);
          for (let i = 0; i < 210; i++) {
            const z = ((i * 0.618 + u * 0.29) % 1) ** 2,
              y = horizon + z * 0.27;
            const span = 0.026 + z * 0.14;
            const x = yaw + (edge + 0.08) * sin(i * 63.212) + 0.022 * sin(i + u * 3);
            c.globalAlpha =
              (0.04 + 0.18 * p + 0.24 * Math.exp(-10 * Math.abs(x - yaw))) * (1 - 0.72 * z);
            c.fillStyle = i % 3 === 0 ? white : i % 2 ? A : B;
            c.fillRect(x - span / 2, y, span, 0.0009 + 0.002 * z);
          }
        } else if (mode === 3) {
          // Facet: a crystalline city seen rushing along an open central valley.
          glow(0, 0, 0.72, B, 0.5);
          c.rotate(0.15 * sin(u * 0.73));
          for (let i = 0; i < 88; i++) {
            const z = ((i / 88 + u * 0.25) % 1) ** 2;
            for (const sign of [-1, 1]) {
              const x = (0.14 + z * 1.34) * sign,
                y = 0.04 * sin(u + x * 3);
              const height = 0.05 + z * (0.68 + 0.38 * sin(i * 25 + sign) + 0.29 * v);
              for (const side of [-1, 1]) {
                const tip = y + side * (0.11 + 0.095 * cos(i * 11 + u) + 0.035 * p),
                  base = tip + side * height,
                  L = 0.012 + 0.095 * z;
                face(i % 3 ? A : B, 0.16 + 0.28 * z, x, tip, x + L, base, x, base + L);
                face(i % 2 ? B : A, 0.12 + 0.15 * z, x, tip, x - L, base, x, base + L);
                stroke(white, 0.0008, 0.24 + z * 0.42);
              }
            }
          }
        } else {
          // Magnet: charged particles riding arcs between two oppositely lit poles.
          const x = edge * (0.66 + 0.064 * cos(u)),
            y = 0.15 * sin(u * 1.4);
          const spectrum = gradient(-x, 0, x, 0, A, "#bf7dff", B);
          for (let i = 0; i < 28; i++) {
            const s = i % 2 ? 1 : -1,
              hump = s * (0.19 + i * 0.024 + 0.05 * sin(u + i * 0.6) + v * 0.1);
            c.beginPath();
            c.moveTo(-x, y);
            c.bezierCurveTo(-x * 0.72, hump, x * 0.72, hump, x, -y);
            stroke(spectrum, 0.0013, 0.22 + p * 0.25);
            for (let j = 0; j < 6; j++) {
              const f = (j / 6 + i * 0.31 + u * (0.23 + i * 0.006)) % 1,
                q = 1 - f;
              const X = x * (-q * q * q - 2.16 * q * q * f + 2.16 * q * f * f + f * f * f),
                Y = y * (q * q * q - f * f * f) + 3 * q * f * hump;
              dot(X, Y, 0.002 + 0.004 * f + p * 0.003, j % 3 ? spectrum : white, 0.82);
            }
          }
          for (const s of [-1, 1]) {
            const col = s === 1 ? B : A;
            glow(x * s, -y * s, 0.34 + 0.08 * p, col, 0.88);
            for (let j = 1; j <= 4; j++) {
              c.beginPath();
              c.arc(x * s, -y * s, 0.031 * j + 0.03 * p, u * j, u * j + 4.5);
              stroke(col, 0.005, 0.78);
            }
            dot(x * s, -y * s, 0.036 + 0.021 * p, white, 0.96);
          }
        }
        // Foreground light travels on a separate depth plane in each scene.
        if (!soft) {
          c.setTransform(h, 0, 0, h, w / 2, h / 2);
          c.globalCompositeOperation = "lighter";
          const flare = Math.min(1, 0.66 * p + 0.34 * v),
            reach = Math.hypot(edge, 0.5);
          if (mode === 0) {
            // Expanding, scalloped wavefronts bend around the solar disc.
            const spectrum = gradient(-edge, -0.3, edge, 0.3, B, A, white, A, B);
            c.translate(0, 0.027 + 0.025 * sin(u));
            for (let j = 0; j < 10; j++) {
              const z = (j / 10 + u * 0.22) % 1,
                r = 0.16 + z * z * reach + 0.066 * flare;
              c.beginPath();
              for (let i = 0; i <= 96; i++) {
                const q = (T * i) / 96;
                const R =
                  r *
                  (1 +
                    (0.024 + 0.038 * flare) * sin(7 * q - u * 3 + z * 5) +
                    0.022 * cos(13 * q + u * 4));
                c.lineTo(R * cos(q), R * sin(q) * (0.86 + 0.12 * sin(u * 0.8)));
              }
              c.closePath();
              stroke(spectrum, 0.0012 + 0.002 * z, (0.25 + 0.39 * flare) * sin(PI * z));
            }
          } else if (mode === 1) {
            // Counter-rotating lens tracks and sweeping arcs of reflected light.
            c.rotate(-u * 0.61);
            for (let j = 0; j < 5; j++) {
              const r = 0.27 + j * 0.081 + 0.026 * sin(u * 2 + j) + flare * 0.034;
              const angle = sin(j * 3.71) * PI + u * (j % 2 ? 1.4 : -0.65);
              for (let i = 0; i < 3; i++) {
                const q = angle + (T * i) / 3;
                c.beginPath();
                c.arc(0, 0, r, q, q + 0.72);
                stroke(j % 2 ? A : B, 0.012, 0.22 + 0.23 * flare);
                stroke(white, 0.0018, 0.54);
                dot(r * cos(q), r * sin(q), 0.004 + 0.005 * flare, white, 0.88);
              }
            }
          } else if (mode === 2) {
            // A curved curtain of light crosses the sky, mirrored on the lake.
            for (let j = 0; j < 12; j++) {
              const z = j / 11,
                phase = u * 1.45 + z * 1.6;
              c.beginPath();
              for (let i = 0; i <= 72; i++) {
                const x = (i / 36 - 1) * edge;
                const y =
                  -0.22 +
                  0.14 * sin(x * 4 + phase) +
                  0.046 * sin(x * 9 - u * 2 + z) +
                  0.075 * z -
                  0.047 * flare;
                c.lineTo(x, y);
              }
              stroke(j === 6 ? white : j < 6 ? B : A, j === 6 ? 0.0024 : 0.0012, 0.15 + 0.34 * flare);
            }
            const X = 0.47 * edge * sin(u * 0.9);
            glow(X, 0.24, 0.19 + 0.12 * flare, B, 0.39 + 0.39 * flare);
            for (let j = 0; j < 42; j++) {
              const z = (j / 42 + u * 0.51) % 1;
              const x = X * (1 + z * 0.34) + 0.11 * z * sin(j * 83 + u * 3),
                y = 0.242 + 0.27 * z * z;
              c.fillStyle = j % 4 ? A : white;
              c.globalAlpha = (1 - z) * (0.4 + 0.44 * flare);
              c.fillRect(x - 0.055 * z, y, 0.011 + 0.11 * z, 0.001 + 0.004 * z);
            }
          } else if (mode === 3) {
            // Open diamond gates bank past the camera with the crystal canyon.
            c.rotate(0.15 * sin(u * 0.73));
            for (let i = 0; i < 7; i++) {
              const z = (i / 7 + u * 0.37) % 1,
                r = 0.14 + z * z * (reach + 0.4) + flare * 0.055;
              const cx = 0.105 * sin(u * 1.7 + z * 3) * z;
              c.beginPath();
              for (let k = 0; k <= 4; k++) {
                const q = (k * PI) / 2 + 0.34 * sin(u * 0.93 + z * 2);
                c.lineTo(cx + r * cos(q), r * 0.82 * sin(q));
              }
              c.closePath();
              stroke(i % 2 ? A : B, 0.012 * z + 0.002, (0.19 + 0.28 * flare) * sin(PI * z));
              stroke(white, 0.001 + 0.002 * z, 0.63 * sin(PI * z));
            }
          } else {
            // Forked discharges spring out of the orbiting terminals on attacks.
            const x = edge * (0.66 + 0.064 * cos(u)),
              y = 0.15 * sin(u * 1.4);
            for (const side of [-1, 1]) {
              for (let j = 0; j < 3; j++) {
                c.beginPath();
                c.moveTo(side * x, -side * y);
                for (let i = 1; i <= 26; i++) {
                  const z = i / 26,
                    k = sin(PI * z);
                  const jump = 0.022 * sin(i * 271 + j + u * 19) + 0.014 * cos(i * 71 - u * 13);
                  c.lineTo(
                    side * x * (1 - z * 0.86),
                    -side * y * (1 - z) + side * (0.2 + j * 0.063 + jump) * k + side * z * 0.115 + jump,
                  );
                }
                stroke(side < 0 ? A : B, 0.011, 0.07 + 0.19 * flare);
                stroke(white, 0.0012, 0.07 + 0.74 * p * p);
              }
            }
          }
        }
      } finally {
        c.restore();
      }
      return true;
    }

    // created by prism.macroworks.co.uk
    // All letters are visible on the cue. Animate their geometry, never their
    // start times. Bound the travel when two words are very close together.
    function typeMotion(node, word, scene, seconds, newCue) {
      const n = kinetic.indexOf(scene);
      if (
        soft ||
        theme !== "prism" ||
        word.length > 24 ||
        !/^[-\p{Script=Latin}0-9'’!?.,()]+$/u.test(word)
      )
        return;
      const chars = Array.from(word),
        duration = Math.min(570, seconds * 910);
      if (duration < 65) return;
      const changing = camera && cameraScene !== scene;
      const amount = Math.min(0.62, duration / 385, 8 / chars.length) * (changing ? 0.72 : 1);
      const flip = Number(line.dataset.cut) % 2 ? 1 : -1;
      node.replaceChildren(
        ...chars.map((ch, i) => {
          const part = document.createElement("span");
          part.textContent = ch;
          part.style.display = "inline-block";
          if (!newCue) return part;
          const x = (2 * i) / Math.max(1, chars.length - 1) - (chars.length > 1 ? 1 : 0);
          const s = i % 2 ? -flip : flip,
            k = x * amount,
            f = amount * s;
          const wave = Math.cos(x * 3.8 + flip * 0.85) * amount;
          let from, over;
          if (n < 0) {
            // Keep every face visible from frame one. Each letter settles independently.
            if (["orbit", "helix", "echo", "eclipse", "corona"].includes(scene)) {
              from = `perspective(6em) translate3d(${k * 0.13}em,${wave * 0.43}em,${-Math.abs(k) * 0.86}em) rotateY(${k * 48}deg) rotateZ(${wave * 16}deg)`;
              over = `translateY(${-wave * 0.1}em) rotateZ(${-wave * 5}deg)`;
            } else if (["shatter", "supernova", "fold", "poster"].includes(scene)) {
              from = `perspective(6em) translate3d(${k * 0.22}em,${f * 0.34}em,${-0.44 * amount}em) rotateX(${f * 59}deg) rotateZ(${f * 18}deg)`;
              over = `translateY(${-f * 0.083}em) rotateX(${-f * 13}deg)`;
            } else {
              from = `perspective(7em) translateY(${k * 0.29 + wave * 0.19}em) rotateY(${f * 42}deg) rotateZ(${-k * 19}deg)`;
              over = `translateY(${-k * 0.08}em) rotateZ(${k * 6}deg)`;
            }
          } else if (n === 0) {
            // Crest rolls across the baseline, then rebounds under it.
            from = `translateY(${wave * 0.52}em) rotate(${k * 17}deg) scaleY(${1 + amount * 0.59})`;
            over = `translateY(${-wave * 0.14}em) rotate(${-k * 6}deg) scaleY(.87)`;
          } else if (n === 1) {
            // Alternating leaves hinge out from the centre of the aperture.
            part.style.transformOrigin = s > 0 ? "15% 50%" : "85% 50%";
            from = `perspective(6em) translateZ(-.65em) rotateY(${f * 65}deg) rotateZ(${k * 26}deg)`;
            over = `perspective(6em) translateZ(.28em) rotateY(${-f * 20}deg) rotateZ(${-k * 6}deg)`;
          } else if (n === 2) {
            // A traveling ribbon, with depth tied to the same wave as height.
            from = `perspective(7em) translate3d(${k * 0.32}em,${wave * 0.4}em,${-1.15 * wave}em) rotateX(${wave * 52}deg) rotateZ(${k * -19}deg)`;
            over = `translateY(${-wave * 0.13}em) rotateZ(${k * 7}deg)`;
          } else if (n === 3) {
            // Split along the cap line and snap opposing faces back together.
            from = `perspective(6em) translate3d(${f * 0.21}em,${f * 0.49}em,-.28em) rotateX(${f * 54}deg) skewX(${f * 23}deg)`;
            over = `translateY(${-f * 0.075}em) skewX(${-f * 9}deg) scaleY(1.12)`;
          } else {
            // Pull from both poles, compress at impact, then spring apart.
            from = `translate(${k * 0.64}em,${f * 0.22}em) rotate(${k * flip * 33}deg) scale(.72)`;
            over = `translateX(${-k * 0.115}em) rotate(${-k * flip * 6}deg) scale(1.09)`;
          }
          part.animate(
            [
              { transform: from, easing: "cubic-bezier(.18,.68,.26,1)" },
              { transform: over, offset: 0.5, easing: "ease-out" },
              { transform: "none" },
            ],
            {
              duration: duration * (0.69 + 0.31 * (n === 4 ? Math.abs(x) : (i + 1) / chars.length)),
            },
          );
          return part;
        }),
      );
    }
    // created by prism.macroworks.co.uk
    // One continuous camera for every look. Keep the wobble phase on the
    // transport, not the word index, so fast verses don't reverse it.
    function wobblePose(time, progress, energy, strength) {
      const { sin, cos, PI } = Math;
      const turn = time * 2.16,
        rise = sin(PI * progress) ** 2;
      const drive = strength * (0.78 + 0.22 * energy);
      return {
        dx: drive * (2.42 * sin(turn) + 0.54 * sin(turn * 1.73)),
        dy: drive * (1.74 * cos(turn * 1.14) - 1.18 * rise - 0.68 * energy),
        z: strength * (10 * sin(turn * 0.76) + 23 * energy),
        rx: drive * (8.8 * cos(turn * 1.14) + 4.1 * energy),
        ry: drive * (12.7 * sin(turn) + 2.35 * sin(turn * 1.73)),
        rz: drive * (4.2 * sin(turn * 0.81) + 1.35 * cos(turn * 1.34)),
        zoom: 1 + strength * (0.047 * rise + 0.029 * energy + 0.013 * cos(turn)),
      };
    }
    // created by prism.macroworks.co.uk
    // Anchor the dolly to one detected drop, even across word and scene changes.
    function dropFlight(age, power, period) {
      const end = Math.min(0.96, Math.max(0.6, period * 1.55));
      if (age <= 0 || age >= end || !power) return 0;
      const peak = end * 0.16;
      const u = age < peak ? age / peak : (end - age) / (end - peak);
      return power * u * u * (3 - 2 * u);
    }
    let wordFraction = 1;
    // Select a paired camera and background move on the cut. The duration
    // follows a measured beat but stays bounded on very slow or rapid tracks.
    function scoreCut(hit, bass, drop, impact, period, previous, index) {
      const weight = Math.min(1, Math.max(drop, impact * 0.93, bass * (0.52 + 0.48 * hit)));
      const tier = weight >= 0.74 ? 2 : weight >= 0.44 || hit > 0.52 ? 1 : 0;
      const pair = [
        ["float", "tide"],
        ["sweep", "hinge"],
        ["split", "portal"],
      ][tier];
      const kind = previous === pair[0] ? pair[1] : previous === pair[1] ? pair[0] : pair[index % 2];
      const beat = period >= 0.28 && period <= 0.92 ? period : 0.5;
      return {
        kind,
        weight,
        dir: index % 2 ? 1 : -1,
        duration: Math.round(Math.max(330, Math.min(690, beat * 1000 * [1.14, 0.88, 1.03][tier]))),
      };
    }
    let cut = null,
      previousMove = "",
      camera = null,
      origin = null,
      cutAt = 0,
      cameraScene = "",
      cameraTrack = "",
      pulse = 0,
      pulseTime = -1;
    function poseWord(motion, time, progress, energy, w, h, strength, flight = 0, portraitMode = false) {
      const enabled = !soft;
      const dt = time - pulseTime;
      if (!enabled || dt < 0 || dt > 0.32 || cameraTrack !== uri) pulse = enabled ? energy : 0;
      else pulse += (energy - pulse) * (1 - Math.exp(-dt / (energy > pulse ? 0.042 : 0.119)));
      pulseTime = time;
      const target = wobblePose(time, progress, pulse, enabled ? strength : 0);
      target.lens = Math.max(1.34 * h, 1.14 * w);
      target.sleeve = !portraitMode && sceneName === "sleeve" && theme === "prism" && enabled ? 20 : 0;
      target.tail = motion >= 0 ? 0 : 1;
      const now = performance.now();
      if (!enabled || cameraTrack !== uri) {
        origin = null;
        camera = null;
      } else if (camera && cameraScene !== sceneName) {
        origin = camera;
        cutAt = now;
      }
      cameraTrack = uri;
      cameraScene = enabled ? sceneName : "";
      if (origin) {
        const u = Math.min(1, Math.max(0, (now - cutAt) / (cut?.duration || 440)));
        if (u < 1) {
          const mix = u * u * (3 - 2 * u);
          for (const k in origin) target[k] = origin[k] + (target[k] - origin[k]) * mix;
          if (cut) {
            const lift = Math.sin(Math.PI * u) ** 2 * (0.52 + 0.48 * cut.weight) * strength;
            const curve = cut.dir * lift;
            switch (cut.kind) {
              case "float":
                target.dy -= 1.55 * lift;
                target.rx += 4 * lift;
                break;
              case "tide":
                target.dx += curve * 1.7;
                target.rz -= curve * 3;
                break;
              case "sweep":
                target.dx += curve * 2.9;
                target.ry += curve * 9;
                break;
              case "hinge":
                target.rx += curve * 12;
                target.dy += curve * 1.6;
                break;
              case "split":
                target.rz += curve * 5;
                target.zoom -= lift * 0.088;
                break;
              case "portal":
                target.zoom += lift * 0.075;
                target.ry += curve * 7;
                break;
            }
          }
        } else origin = null;
      }
      camera = enabled ? target : null;
      const lens = enabled ? Math.round(target.lens) + "px" : "";
      if (stage.style.perspective !== lens) stage.style.perspective = lens;
      const offset = portraitMode
        ? 0
        : target.sleeve - (enabled && theme === "prism" && sceneName === "sleeve" ? 20 : 0);
      stage.style.translate = offset ? offset + "vw" : "";
      let { dx, dy, rx, ry, rz, z } = target;
      if (enabled && flight > 0) {
        // Apply after the cut blend so the outgoing camera never inherits a second push.
        const side = target.sleeve / 20;
        const room = portraitMode ? (motion >= 0 ? 0.64 : 0.7) : motion >= 0 ? 0.69 : 0.775;
        const gain =
          1 +
          flight *
            Math.max(
              0.05,
              Math.min(
                (portraitMode && sceneName === "sleeve"
                  ? 0.34
                  : portraitMode && (sceneName === "supernova" || sceneName === "echo")
                    ? 0.46
                    : motion >= 0
                      ? 0.52
                      : 0.81) -
                  0.52 * side,
                (room - (room - 0.44) * side) / wordFraction - 1,
              ),
            );
        z += (target.lens - z) * (1 - 1 / gain);
        const center = 1 - 0.72 * flight;
        dx *= center;
        dy *= center;
        ry *= center;
        rx *= center;
        rz *= center;
      }
      const zoom = target.zoom * (1 - Math.max(0, offset) * (motion >= 0 ? 0.011 : 0.017));
      if (portraitMode) {
        dx *= 0.72;
        dy *= sceneName === "sleeve" ? 0.24 : 0.46;
      }
      line.style.transform = `translate3d(${(dx * w) / 100}px,${(dy * h) / 100}px,${z}px) rotateZ(${rz}deg) rotateY(${ry}deg) rotateX(${rx}deg) scale(${zoom})`;
      return target.tail;
    }
    const dissolve = document.createElement("canvas"),
      wing = document.createElement("canvas");
    dissolve.className = wing.className = "prism-blend";
    cv.after(dissolve);
    dissolve.after(wing);
    // Keep the next scene live underneath. Only split moves need a second
    // texture; neither transition captures lyrics, controls or artwork text.
    function blendScene(move) {
      if (!cv.width || !cv.height || soft || !sceneName || el.hidden || theme !== "prism") return;
      const w = Math.min(1280, cv.width),
        h = Math.round((cv.height * w) / cv.width);
      const { kind, dir, weight, duration } = move || {
        kind: "float",
        dir: 1,
        weight: 0,
        duration: 300,
      };
      const power = 0.55 + 0.45 * weight;
      for (const layer of [dissolve, wing]) layer.getAnimations().forEach((anim) => anim.cancel());
      function play(layer, frames) {
        if (layer.width !== w) layer.width = w;
        if (layer.height !== h) layer.height = h;
        const context = layer.getContext("2d");
        context.clearRect(0, 0, w, h);
        context.drawImage(layer === wing ? dissolve : cv, 0, 0, w, h);
        layer.animate(frames, { duration, easing: "cubic-bezier(.32,0,.56,1)" });
      }
      const base = { opacity: 0.96, transform: "none" };
      if (kind === "split" || kind === "hinge") {
        for (const sign of [-1, 1]) {
          const horizontal = kind === "hinge";
          const clipPath = horizontal
            ? sign < 0
              ? "polygon(0 0,100% 0,100% 49%,0 51%)"
              : "polygon(0 51%,100% 49%,100% 100%,0 100%)"
            : sign < 0
              ? "polygon(0 0,60% 0,40% 100%,0 100%)"
              : "polygon(60% 0,100% 0,100% 100%,40% 100%)";
          const transform = horizontal
            ? `perspective(105vh) translateY(${sign * power * 35}%) rotateX(${sign * dir * power * 58}deg)`
            : `translate(${sign * power * 47}%,${sign * power * 10}%) rotate(${sign * dir * power * 12}deg) scale(1.12)`;
          play(sign < 0 ? dissolve : wing, [
            { ...base, clipPath },
            { opacity: 0.75, offset: 0.37 },
            { clipPath, transform, opacity: 0 },
          ]);
        }
      } else if (kind === "portal") {
        // Peel the old scene outwards around a growing central aperture.
        const mask = (r) =>
          `polygon(evenodd,0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,50% ${50 - r}%,${50 + r}% 50%,50% ${50 + r}%,${50 - r}% 50%,50% ${50 - r}%)`;
        play(dissolve, [
          { ...base, clipPath: mask(0) },
          { opacity: 0.82, offset: 0.36 },
          { opacity: 0, transform: `scale(1.42) rotate(${dir * 19}deg)`, clipPath: mask(90) },
        ]);
      } else if (kind === "sweep") {
        const edge = (x) => `polygon(${x - 16}% 0%,${x + 116}% 0%,${x + 96}% 100%,${x - 36}% 100%)`;
        play(dissolve, [
          { ...base, clipPath: edge(4) },
          { opacity: 0.68, offset: 0.44 },
          {
            opacity: 0,
            transform: `translateX(${dir * power * 19}%) skewX(${-dir * 8}deg) scale(1.1)`,
            clipPath: edge(dir * 108),
          },
        ]);
      } else {
        const transform =
          kind === "tide"
            ? `translateX(${dir * 6}%) rotate(${dir * 4}deg) scale(1.14)`
            : "translateY(-4%) scale(1.1)";
        play(dissolve, [base, { opacity: 0, transform }]);
      }
    }

    // Infer a short-lived pulse only after four consistent onsets.
    // Pause, seek, silence and a change of recording all invalidate the estimate.
    function makePulse() {
      let times = [],
        period = 0,
        anchor = -1,
        previous = -1,
        lastHit = 0,
        key = "",
        lastSeq;
      // Fit a beat grid to recent attacks. A fill or an offbeat should not reset
      // the phase. Require several actual hits and coast for at most two beats.
      function fit() {
        let best = 0,
          pick;
        const end = times.at(-1);
        for (let i = times.length - 1; i >= Math.max(3, times.length - 4); i--) {
          const base = times[i];
          for (let j = 0; j < i; j++) {
            const gap = base.t - times[j].t;
            for (
              let n = Math.max(2, Math.ceil(gap / 0.96));
              n <= Math.min(12, Math.floor(gap / 0.295));
              n++
            ) {
              const step = gap / n;
              if (end.t - base.t > step * 1.35) continue;
              let score = 0,
                support = 0,
                min = 0,
                max = 0,
                correction = 0;
              for (const event of times) {
                const k = Math.round((event.t - base.t) / step);
                const error = event.t - base.t - k * step;
                const accuracy = 1 - Math.abs(error) / Math.min(0.06, step * 0.14);
                if (accuracy <= 0) continue;
                support++;
                correction += error;
                min = Math.min(min, k);
                max = Math.max(max, k);
                score +=
                  (0.55 + 0.45 * event.power) *
                  (0.45 + 0.55 * accuracy) *
                  Math.exp((event.t - end.t) * 0.18);
              }
              if (support < 4 || support / (max - min + 1) < 0.55) continue;
              score *= support / (max - min + 1);
              if (Math.abs(step - period) < 0.026) score *= 1.1;
              if (score > best) {
                best = score;
                pick = { step, phase: base.t + max * step + correction / support };
              }
            }
          }
        }
        if (pick) {
          period = pick.step;
          anchor = pick.phase;
        }
      }
      return function pulse(id, t, live, level, hit, seq, playing) {
        if (id !== key || t < previous - 0.06 || t - previous > 0.35 || !playing || !live) {
          times = [];
          period = 0;
          anchor = -1;
          lastHit = 0;
          lastSeq = seq;
          key = id;
        }
        previous = t;
        if (!playing || !live) return 0;
        const onset = seq != null ? seq !== lastSeq : hit > 0.28 && hit - lastHit > 0.12;
        lastSeq = seq;
        lastHit = hit;
        const age = t - (times.at(-1)?.t ?? -10);
        if (onset && age > 0.14) {
          if (age > 1.85) {
            times = [];
            period = 0;
          }
          times.push({ t, power: hit });
          while (times.length > 18 || t - times[0].t > 6.4) times.shift();
          if (times.length >= 4) fit();
        }
        if (!period || level < 0.04 || t - anchor > period * 2.26 || t - anchor < period - 0.02)
          return 0;
        return 0.8 * Math.exp(-14 * ((t - anchor + 0.02) % period));
      };
    }

    const predict = makePulse();
    function makeDirector() {
      const order = [
        "slipstream",
        "corona",
        "iris",
        "sleeve",
        "helix",
        "ripple",
        "canyon",
        "parallax",
        "shatter",
        "facet",
        "loom",
        "poster",
        "aurora",
        "prism",
        "flight",
        "eclipse",
        "fold",
        "echo",
        "magnet",
        "orbit",
      ];
      let key,
        lastT = -1,
        lastBass = 0,
        lastHit = 0,
        lastDrop = 0,
        lastAttack = -10,
        period = 0.5,
        lastGrid = -1,
        lastCut = 0,
        power = 0,
        dropPeriod = 0.5,
        peak = -20;
      let count = 0,
        index = 0,
        scene = order[0],
        baseline = 0,
        quiet = 0,
        priorLine,
        armed = false;
      let resumeUntil = -1;
      return function step({
        uri,
        t,
        dt,
        bass,
        hit,
        drop,
        level,
        grid,
        playing,
        soft,
        row,
        live,
        sleeve,
      }) {
        if (key !== uri || t < lastT - 0.06 || t - lastT > 0.65) {
          key = uri;
          lastCut = t;
          peak = -20;
          resumeUntil = -1;
          lastAttack = -10;
          period = 0.5;
          lastGrid = -1;
          count = index = 0;
          lastHit = lastDrop = lastBass = quiet = baseline = 0;
          index = (Array.from(uri || "").reduce((v, x) => (v * 31 + x.charCodeAt(0)) >>> 0, 0) % 3) * 3;
          scene = order[index];
          priorLine = row;
          armed = false;
        }
        lastT = t;
        // Adopt the cover as a real shot, preserving the sequence index for the next cut.
        if (sleeve) {
          scene = "sleeve";
          lastCut = t;
          resumeUntil = t + 1.65;
          count = 0;
          peak = -20;
          priorLine = row;
        }
        if (!playing)
          return {
            scene,
            impact: 0,
            punch: 0,
            flight: soft ? 0 : dropFlight(t - peak, power, dropPeriod),
          };
        const elapsed = t - lastCut;
        const rising = hit > 0.25 && hit > lastHit + 0.09;
        const thump = bass > 0.28 && bass > lastBass + 0.095 && bass > baseline * 1.32;
        const marker = grid != null && grid !== lastGrid && t - grid < 0.1;
        if (grid != null) lastGrid = grid;
        const attack = t - lastAttack > 0.17 && (marker || (live && (rising || (thump && hit > 0.1))));
        const fresh = row !== priorLine && !!row;
        if (attack) {
          const interval = t - lastAttack;
          if (interval >= 0.28 && interval <= 0.92) period += 0.32 * (interval - period);
          lastAttack = t;
          count++;
        }
        if (bass < 0.22) quiet += dt;
        else if (bass > 0.36) {
          if (quiet > 0.48) armed = true;
          quiet = 0;
        }
        const surge = live && bass > 0.52 && bass > baseline * 1.5 + 0.08 && (armed || hit > 0.66);
        const burst = t - peak > 5.2 && ((drop > 0.38 && drop > lastDrop + 0.08) || surge);
        if (bass > 0.52 || quiet > 0.25) armed = false;
        baseline += (bass - baseline) * (1 - Math.exp(-dt / 0.92));
        lastBass = bass;
        lastHit = hit;
        lastDrop = drop;
        priorLine = row;
        if (burst) {
          peak = t;
          power = soft ? 0 : Math.min(1, 0.48 + 0.52 * Math.max(bass, drop));
          dropPeriod = period;
        }
        const age = t - peak;
        const impact = soft ? 0 : Math.max(drop * 0.6, Math.exp(-age / 0.86));
        if (!soft && burst && t >= resumeUntil) {
          scene = "supernova";
          count = 0;
          lastCut = t;
        } else if (scene === "supernova" && (soft || (elapsed > 1.8 && attack) || elapsed > 3.7)) {
          scene = "orbit";
          lastCut = t;
          count = 0;
        } else if (
          scene !== "supernova" &&
          (elapsed > (soft ? 9 : scene === "sleeve" ? 4.25 : 5.5) ||
            (attack &&
              elapsed > (soft ? 5 : 1.65) &&
              (count >= (soft ? 8 : 4) || fresh || elapsed > 3.8)) ||
            (!live && fresh && elapsed > (soft ? 7 : 4.5) && t - lastAttack > 1.3))
        ) {
          do {
            index = (index + 1) % order.length;
          } while (order[index] === scene);
          scene = order[index];
          lastCut = t;
          count = 0;
        }
        return {
          scene,
          period,
          flight: soft ? 0 : dropFlight(age, power, dropPeriod),
          impact,
          punch: soft ? 0 : Math.max(hit, 0.66 * Math.exp(-(t - lastAttack) * 10)),
        };
      };
    }
    const director = makeDirector(),
      views = [
        "Auto",
        "Helix",
        "Slipstream",
        "Shatter",
        "Ripple",
        "Iris",
        "Aurora",
        "Facet",
        "Magnet",
        "Corona",
        "Canyon",
        "Loom",
        "Prism",
        "Eclipse",
        "Waves",
        "Sleeve",
        "Orbit",
        "Poster",
        "Fold",
        "Echo",
        "Parallax",
      ];
    let view = views.includes(localStorage.getItem("prism5-view"))
      ? localStorage.getItem("prism5-view")
      : "Auto";
    let sceneName = "",
      transition = 0;
    // created by prism.macroworks.co.uk
    // Perspective light trails. Keep the centre open for the current word.
    function seasons(canvas) {
      const c = canvas.getContext("2d"),
        { sin, cos, PI } = Math,
        T = 2 * PI;
      let time = 0,
        seed = 372,
        mode = "",
        key = "",
        bursts = [],
        last = -10,
        beat = -2,
        energy = 0,
        wind = 0,
        sequence = 0;
      const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
      const stars = Array.from({ length: 350 }, () => [rand(), rand(), rand(), rand() * T]);
      const flakes = Array.from({ length: 380 }, () => [rand(), rand(), rand(), rand() * T]);
      const gold = "#ffda82",
        snow = "#fff9ed",
        dark = "#081d38";
      let sky = scratchCanvas(),
        g = sky.getContext("2d"),
        W,
        H = 900;
      function rect(x, y, w, h, col) {
        g.fillStyle = col;
        g.fillRect(x, y, w, h);
      }
      function dot(x, y, r, col) {
        g.fillStyle = col;
        g.beginPath();
        g.arc(x, y, r, 0, T);
        g.fill();
      }
      function line(x, y, u, v, col, l = 1) {
        g.strokeStyle = col;
        g.lineWidth = l;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(u, v);
        g.stroke();
      }
      function poly(col, ...v) {
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(v[0], v[1]);
        for (let i = 2; i < v.length; i += 2) g.lineTo(v[i], v[i + 1]);
        g.closePath();
        g.fill();
      }
      function glow(x, y, r, col) {
        const f = g.createRadialGradient(x, y, 0, x, y, r);
        f.addColorStop(0, col);
        f.addColorStop(1, col.slice(0, 7) + "00");
        dot(x, y, r, f);
      }
      function twinkle(x, y, r, col) {
        poly(
          col,
          x,
          y - r,
          x + r * 0.15,
          y - r * 0.15,
          x + r * 0.76,
          y,
          x + r * 0.15,
          y + r * 0.15,
          x,
          y + r,
          x - r * 0.15,
          y + r * 0.15,
          x - r * 0.76,
          y,
          x - r * 0.15,
          y - r * 0.15,
        );
      }
      function tree(x, y, r, lit) {
        g.save();
        g.translate(x, y);
        g.scale(r, r);
        rect(-4, -26, 8, 26, "#122134");
        for (let j = 0; j < 5; j++) {
          const w = 27 - j * 4.2,
            h = -7 - j * 16;
          poly(
            j % 2 ? "#093947" : "#125058",
            -w,
            h,
            0,
            h - 40,
            w,
            h,
            w * 0.24,
            h - 3,
            0,
            h + 3,
            -w * 0.33,
            h - 3,
          );
          poly(
            j % 2 ? "#a3cee2" : "#d3edff",
            -w,
            h,
            0,
            h - 40,
            w * 0.6,
            h - 16,
            1,
            h - 25,
            -w * 0.19,
            h - 17,
            -w * 0.38,
            h - 19,
          );
          if (lit)
            for (let i = -2; i < 3; i++) {
              let X = w * i * 0.35,
                Y = h - 4 - i * i;
              dot(X, Y, 1.5, [gold, "#ff5964", "#7bffdc"][(i + 2 + j) % 3]);
            }
        }
        if (lit) {
          glow(0, -108, 17, "#ffb539aa");
          twinkle(0, -108, 9, gold);
        }
        g.restore();
      }
      function backdrop(w, h, xmas) {
        sky.width = w;
        sky.height = h;
        g = sky.getContext("2d");
        g.scale(h / H, h / H);
        seed = 365;
        const grad = g.createLinearGradient(0, 0, 0, H);
        const colors = xmas
          ? ["#031332", "#0a3b59", "#33788a", "#95bfce"]
          : ["#04051b", "#180f37", "#47274d", "#070b27"];
        colors.forEach((v, i) => grad.addColorStop([0, 0.44, 0.78, 1][i], v));
        rect(0, 0, W, H, grad);
        for (const [x, y, z] of stars) dot(x * W, y * H * 0.85, 0.45 + z, "#ecf5ffaa");
        if (xmas) {
          const mx = 0.76 * W;
          glow(mx, 202, 202, "#ffe6a557");
          glow(mx, 202, 105, "#fff6c97a");
          dot(mx, 202, 64, "#fff3cb");
          for (let k = 0; k < 3; k++) {
            for (let j = -130; j < W + 160; j += 144) {
              const top = 538 + k * 50 + rand() * 65;
              poly(["#2b506f", "#22435e", "#173c53"][k], j - 190, 790, j, top, j + 168, 790);
              poly(
                "#a2ccde80",
                j - 79,
                top + (790 - top) * 0.42,
                j,
                top,
                j + 52,
                top + (790 - top) * 0.32,
                j + 13,
                top + 27,
                j - 3,
                top + 44,
                j - 18,
                top + 38,
              );
            }
          }
          rect(0, 712, W, 188, "#c8e7f5");
          for (let j = 0; j < W + 80; j += 19) tree(j, 739 + rand() * 16, 0.36 + rand() * 0.66, false);
          for (let j = 35; j < W + 70; j += 82 + rand() * 65) {
            const y = 741 + rand() * 47,
              roof = y - 47 - rand() * 25;
            rect(j - 32, roof, 64, y - roof, "#553139");
            rect(j + 13, roof - 35, 9, 32, "#532633");
            poly("#a83234", j - 43, roof + 4, j, roof - 36, j + 43, roof + 4);
            poly(
              "#fffcf2",
              j - 46,
              roof + 5,
              j,
              roof - 43,
              j + 46,
              roof + 5,
              j + 32,
              roof,
              j,
              roof - 32,
              j - 38,
              roof + 5,
            );
            for (const dx of [-17, 14]) {
              rect(j + dx - 7, roof + 15, 14, 17, gold);
              glow(j + dx, roof + 24, 29, "#ffb64275");
              line(j + dx, roof + 15, j + dx, roof + 32, dark);
              line(j + dx - 7, roof + 23, j + dx + 7, roof + 23, dark);
            }
          }
          for (let i = 0; i < 3; i++)
            for (let j = 0; j < W; j += 3)
              rect(
                j,
                767 + 35 * i + 16 * sin(j * 0.008 + i * 3),
                4.5,
                180,
                ["#f6fdff", "#b9daef", "#6899bb"][i],
              );
          for (let i = 0; i < 4; i++)
            for (const d of [1, -1])
              tree((d === 1 ? 0 : W) + d * (i * 51 + 10), 851 + i * 14, 3.25 - i * 0.59, true);
        } else {
          glow(W * 0.5, 685, 490, "#f69e503f");
          for (let j = 0; j < 3; j++)
            for (let x = 0; x < W;) {
              const w = 20 + rand() * 51,
                y = 665 + j * 55 - rand() * 148 - (Math.abs(x / W - 0.5) > 0.32 ? rand() * 112 : 0),
                col = ["#292444", "#171633", "#090d24"][j];
              rect(x, y, w, 822 - y, col);
              if (rand() > 0.4) {
                rect(x + 0.18 * w, y - 16, 0.64 * w, 18, col);
                line(x + w * 0.5, y - 43, x + w * 0.5, y, col, 3);
                dot(x + w * 0.5, y - 42, 2, "#f6817a");
              }
              for (let yy = y + 7; yy < 801; yy += 10)
                for (let xx = x + 4; xx < x + w - 5; xx += 8)
                  if (rand() > 0.55) rect(xx, yy, 3, 5, rand() > 0.5 ? "#ffcf788e" : "#bbddff73");
              x += w + 2;
            }
          rect(0, 804, W, 96, "#060820");
          for (let j = 0; j < 1800; j++)
            rect(
              rand() * W,
              805 + rand() * 94,
              rand() * 26,
              1.3,
              rand() > 0.4 ? "#dc9c543d" : "#8597ff47",
            );
        }
        glow(W / 2, 443, W * 0.39, "#040519cc");
      }
      function sleigh(x, y, u) {
        g.save();
        g.translate(x, y);
        g.scale(Math.min(1.24, W / 1200), Math.min(1.24, W / 1200));
        g.rotate(0.055 * cos(u));
        for (let i = 0; i < 39; i++)
          dot(-60 - i * 5, 15 + sin(i * 0.4 + u * 4) * i * 0.47, 1.8 - i * 0.035, "#ffe7a5bb");
        for (const [dx, dy, col] of [
          [-49, -20, "#068168"],
          [-31, -32, "#b93239"],
          [-17, -24, "#608544"],
        ]) {
          rect(dx, dy, 22, 26, col);
          rect(dx + 8, dy, 4, 26, gold);
          rect(dx, dy + 5, 22, 3, gold);
        }
        dot(13, -12, 18, "#b8112e");
        dot(16, -34, 11, "#ffd0a4");
        dot(21, -27, 10, snow);
        poly("#e52533", 2, -40, 12, -54, 27, -40, -6, -43);
        dot(-7, -43, 4, snow);
        line(5, -41, 26, -41, snow, 5);
        poly("#d61633", -63, -19, -44, -5, 34, -5, 54, -17, 43, 12, -48, 12);
        line(-53, 5, 43, 5, gold, 3);
        line(-32, 11, -35, 20, gold, 3);
        line(23, 11, 19, 20, gold, 3);
        g.strokeStyle = gold;
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(-60, 20);
        g.lineTo(44, 20);
        g.quadraticCurveTo(66, 19, 59, 4);
        g.stroke();
        let px = 30,
          py = -17;
        for (let i = 0; i < 3; i++) {
          const X = 97 + i * 77,
            Y = -9 - 11 * i + 6 * sin(u * 6 + i);
          g.beginPath();
          g.moveTo(px, py);
          g.quadraticCurveTo(X - 32, Y + 10, X + 13, Y - 6);
          g.strokeStyle = "#f4cc80";
          g.lineWidth = 1.3;
          g.stroke();
          const fur = "#9c522d",
            darkFur = "#613225";
          for (const side of [-1, 1])
            for (const leg of [-1, 1]) {
              const f = side * sin(u * 7 + i) * 12,
                l = X + leg * 12;
              line(l, Y, l + leg * 7 + f * 0.7, Y + 12, side > 0 ? fur : darkFur, 4);
              line(l + leg * 7 + f * 0.7, Y + 12, l + leg * 14 + f, Y + 19, side > 0 ? fur : darkFur, 3);
            }
          g.fillStyle = fur;
          g.beginPath();
          g.ellipse(X, Y, 20, 9, -0.1, 0, T);
          g.fill();
          line(X + 10, Y, X + 20, Y - 17, fur, 11);
          dot(X + 22, Y - 18, 8, fur);
          dot(X + 29, Y - 16, 5, fur);
          line(X + 11, Y - 10, X + 19, Y - 4, "#f43339", 4);
          dot(X + 19, Y - 4, 2.7, gold);
          dot(X + 24, Y - 20, 1.5, dark);
          for (const d of [-1, 1]) {
            line(X + 20, Y - 22, X + 15 + d * 8, Y - 34, "#f2b76a", 2);
            line(X + 17 + d * 4, Y - 29, X + 18 + d * 5, Y - 38, "#f2b76a", 2);
          }
          if (i === 2) {
            glow(X + 33, Y - 16, 14, "#ff2911ec");
            dot(X + 33, Y - 16, 3, "#ff4b44");
          }
          px = X + 20;
          py = Y - 6;
        }
        g.restore();
      }
      // created by prism.macroworks.co.uk
      function evergreen(x, y, h, u, k) {
        g.save();
        g.translate(x, y);
        g.scale(h / 500, h / 500);
        rect(-15, -110, 30, 110, "#442432");
        for (let j = 7; j >= 0; j--) {
          const r = 42 + j * 17,
            b = -388 + j * 48;
          for (let m = 0; m < 3; m++) {
            const z = b - m * 10,
              w = r - m * 4;
            const f = g.createLinearGradient(-w, 0, w, 0);
            f.addColorStop(0, "#0b2736");
            f.addColorStop(0.65, m === 2 ? "#338370" : "#154f47");
            f.addColorStop(1, "#09263a");
            const p = [0, z - 109];
            for (let l = 0; l <= 24; l++) {
              const q = l / 12 - 1;
              p.push(q * w, z - 22 * q * q + (l % 2 ? 0 : 12));
            }
            poly(f, ...p);
          }
          for (let i = 0; i < 19; i++) {
            const q = i / 9 - 1,
              X = q * r * 0.83,
              Y = b - 21 - q * q * 28 + sin(j) * q * 16;
            const col = ["#ffd688", "#ff5062", "#a4ebef", "#f8a641"][(i + j) % 4];
            if (i) line(X - r * 0.093, Y + q * 5, X, Y, "#f4b759", 1.7);
            if (i % 3 === 1) {
              dot(X, Y, 7, col);
              dot(X - 2, Y - 2, 2, "#fffce2");
            } else dot(X, Y, 2 + 2 * k, "#fff3b3");
            if (sin(i * 21 + j + u * 3) > 0.58) glow(X, Y, 18 + k * 12, col + "94");
          }
        }
        glow(0, -493, 92 + k * 30, "#ffc443cb");
        const v = [];
        for (let j = 0; j < 10; j++) {
          const r = j % 2 ? 14 : 35;
          v.push(r * sin((j * PI) / 5), -493 - r * cos((j * PI) / 5));
        }
        poly("#ffefaa", ...v);
        for (let j = 0; j < 7; j++) {
          const X = -143 + j * 39,
            Y = -44 - 17 * sin(j * 8);
          rect(X, Y, 39, -Y, ["#ba2640", "#ecbc65", "#337d87"][j % 3]);
          rect(X + 16, Y, 6, -Y, gold);
          rect(X, Y + 8, 39, 4, gold);
          for (const s of [-1, 1]) dot(X + 19 + s * 6, Y - 4, 6, gold);
        }
        g.restore();
      }
      function express(u, k, style) {
        const speed = 132,
          front = ((u * speed + W * 0.7) % (W + 1390)) - 110;
        const road = (x) => 792 + 32 * sin(x * 0.003 + style * 0.32);
        for (let i = 0; i < W + 8; i += 12) {
          const y = road(i);
          rect(i, y, 13, 140, "#305475");
          rect(i, y, 13, 7, "#f9faf7");
          if (i % 96 === 0) {
            rect(i, y + 10, 75, 120, "#142d52");
            dot(i + 37, y + 44, 37, "#142d52");
          }
        }
        for (let j = 6; j >= 0; j--) {
          const x = front - j * 179;
          if (x < -130 || x > W + 180) continue;
          g.save();
          g.translate(x, road(x));
          g.rotate(0.096 * cos(x * 0.003 + style * 0.32));
          rect(-96, -24, 185, 9, "#171c2c");
          const body = j % 2 ? "#86273b" : "#164447";
          rect(-81, -81, j ? 165 : 65, 58, body);
          rect(-84, -87, j ? 171 : 71, 10, "#081628");
          rect(-84, -90, j ? 171 : 71, 5, snow);
          for (let l = 0; l < (j ? 6 : 2); l++) {
            const X = -72 + l * 26;
            rect(X, -70, 18, 28, "#ffbb52");
            rect(X + 2, -69, 14, 19, "#fff2b6");
            rect(X + 8, -70, 2, 28, body);
            glow(X + 9, -58, 28, "#ffb64666");
          }
          if (!j) {
            rect(-19, -60, 93, 36, "#172439");
            rect(46, -87, 17, 32, "#162237");
            rect(41, -91, 27, 8, "#b93940");
            for (let n = 0; n < 4; n++) rect(n * 24 - 12, -60, 4, 36, gold);
            poly("#fff3b739", 73, -53, 270, -98, 270, -14, 73, -40);
            glow(77, -47, 69, "#ffb135be");
            dot(76, -47, 9, snow);
            for (let n = 0; n < 19; n++) {
              const f = (u * 0.64 + n / 19) % 1;
              g.globalAlpha = (1 - f) * 0.45;
              dot(53 - 222 * f, -96 - 135 * f + 9 * sin(f * 21 + u), 8 + f * 44, "#dfebfc");
            }
            g.globalAlpha = 1;
          }
          rect(-81, -32, 160, 4, gold);
          for (const X of [-57, -22, 21, 56]) {
            dot(X, -13, 15, "#142337");
            dot(X, -13, 11, "#b2383d");
            dot(X + 7 * cos(u * 10), -13 + 7 * sin(u * 10), 3, gold);
          }
          line(
            -57 + 7 * cos(u * 10),
            -13 + 7 * sin(u * 10),
            56 + 7 * cos(u * 10),
            -13 + 7 * sin(u * 10),
            gold,
            3,
          );
          g.restore();
        }
      }
      function wheel(x, y, r, u, k, variant) {
        g.save();
        g.translate(x, y);
        for (const s of [-1, 1]) {
          line(0, 0, s * r * 0.55, r * 1.45, "#171329", 16);
          line(0, 0, s * r * 0.55, r * 1.45, gold, 2);
        }
        for (const size of [0.22, 0.89, 0.94, 1]) {
          g.beginPath();
          g.arc(0, 0, r * size, 0, T);
          g.strokeStyle = size === 1 ? "#ffe9b5" : "#df8b8299";
          g.lineWidth = 2;
          g.stroke();
        }
        for (let i = 0; i < 32; i++) {
          const a = (T * i) / 32 + u * 0.096,
            X = cos(a) * r,
            Y = sin(a) * r,
            col = ["#ffbf69", "#ff78bb", "#7becff", "#fff3af"][(i + variant) % 4];
          line(0, 0, X, Y, col + "88", 1.4);
          line(X, Y, r * 0.89 * cos(a + 0.196), r * 0.89 * sin(a + 0.196), "#ffdcb277", 1);
          if (i % 2 === 0) {
            rect(X - 9, Y, 18, 13, "#2c163e");
            rect(X - 7, Y + 2, 14, 6, col);
            rect(X - 10, Y - 2, 20, 3, gold);
          }
          for (let n = 1; n < 9; n++)
            dot((X * n) / 9, (Y * n) / 9, 1.6, sin(a * 4 - u * 3 + n) > 0.1 ? col : "#786385");
          glow(X, Y, 16 + k * 18, col + "a0");
          dot(X, Y, 3, snow);
        }
        glow(0, 0, 55, "#ffbd7499");
        dot(0, 0, 12, gold);
        g.restore();
      }
      const water = scratchCanvas();
      const surface = water.getContext("2d");
      function harbour(u, k, variant, soft) {
        const col = ["#f5b56a", "#ff73ac", "#64cfff", "#caa8ff"][variant % 4];
        for (let i = 0; i < 6; i++) {
          const x = ((i + 0.5) * W) / 6,
            dx = sin(u * 0.45 + i) * 290;
          const f = g.createLinearGradient(0, 127, 0, 710);
          f.addColorStop(0, col + "00");
          f.addColorStop(1, col + "52");
          poly(f, x, 745, x + dx - 92, 115, x + dx + 92, 115);
        }
        wheel(W * (0.16 + 0.018 * sin(u * 0.23)), 608, Math.min(W * 0.139, 179), u, k, variant);
        for (let j = 0; j < 5; j++) {
          const x = W * 0.854 + (j - 2) * 41,
            y = 352 + Math.abs(j - 2) * 88;
          rect(x - 20, y, 40, 808 - y, "#100f28");
          for (let i = 0; i < 4; i++)
            line(x - 17 + i * 11, y + 12, x - 17 + i * 11, 799, i % 3 ? col + "70" : gold, 2);
          for (let l = 0; l < 5; l++) rect(x - 22 + l * 3, y - l * 8, 44 - l * 6, 4, gold);
          line(x, y - 32, x, y - 90, gold, 2);
          glow(x, y - 90, 21 + 12 * k, col + "95");
        }
        if (!soft)
          for (let j = 0; j < 8; j++) {
            const base = W * (0.06 + 0.125 * j);
            for (let n = 0; n < 30; n++) {
              const f = (u * 0.76 + n * 0.618 + j * 0.11) % 1,
                h = (120 + 130 * sin(j * 3 + variant) ** 2 + 80 * k) * (1 - (2 * f - 1) ** 2);
              const x = base + (sin(n * 9) * 67 + 38 * cos(j)) * f;
              line(x, 806 - h, x + 1, 810 - h + 8 * (1 - 2 * f), n % 3 ? gold : col, 1.9);
            }
          }
        // Reflect the actual skyline, fireworks and moving wheel in broken strips.
        const scale = g.canvas.height / H;
        if (water.width !== Math.min(960, g.canvas.width) || water.height !== 96) {
          water.width = Math.min(960, g.canvas.width);
          water.height = 96;
        }
        surface.drawImage(g.canvas, 0, 330 * scale, g.canvas.width, 480 * scale, 0, 0, water.width, 96);
        for (let i = 0; i < 32; i++) {
          const offset = sin(i * 2 + u * 3) * (2 + i * 0.39);
          g.globalAlpha = 0.51 - i * 0.012;
          g.drawImage(water, 0, 93 - i * 3, water.width, 3, offset, 805 + i * 3, W, 3.4);
        }
        g.globalAlpha = 1;
      }
      function lanterns(u, k, variant) {
        for (let i = 0; i < 24; i++) {
          const [x, y, z, a] = stars[60 + i],
            X = (x * W + sin(u * 0.45 + a) * 56 + W) % W,
            Y = 855 - ((y * 900 + u * (17 + z * 35)) % 950);
          if (X > W * 0.26 && X < W * 0.74 && Y > 260 && Y < 640) continue;
          g.save();
          g.translate(X, Y);
          g.rotate(0.14 * sin(u + a));
          g.scale(0.24 + z * 0.8, 0.24 + z * 0.8);
          const c = variant % 2 ? "#f28345" : "#ed4862";
          glow(0, 0, 62 + k * 15, "#ff90344f");
          poly(c, -14, -19, 14, -19, 10, 13, -10, 13);
          glow(0, 6, 18, "#fff7a4ed");
          rect(-8, 12, 16, 3, gold);
          g.restore();
        }
      }

      function xmas(u, k, sub) {
        const x = ((u * 0.057 + 0.26) % 1) * (W + 680) - 360;
        g.save();
        g.globalCompositeOperation = "lighter";
        for (let band = 0; band < 3; band++) {
          const f = g.createLinearGradient(0, 40, 0, 330);
          const tint = ["#38d9a0", "#5799ed", "#a15dff"][band];
          f.addColorStop(0, tint + "00");
          f.addColorStop(0.65, tint + "36");
          f.addColorStop(1, tint + "00");
          g.beginPath();
          g.moveTo(0, 0);
          for (let j = 0; j <= W + 16; j += 16)
            g.lineTo(
              j,
              196 +
                band * 36 +
                47 * sin(j * 0.006 + u * 0.6) +
                23 * sin(j * 0.013 + u + band * 0.7) +
                sub * 19 * sin(j * 0.017 - u),
            );
          g.lineTo(W, 0);
          g.fillStyle = f;
          g.fill();
        }
        g.restore();
        sleigh(x, 210 + sin(u * 0.8) * 35, u);
        for (let i = 0; i <= 48; i++) {
          const X = (W * i) / 48,
            Y = 11 + 46 * Math.abs(sin((i * PI) / 12)),
            col = ["#ffe78c", "#ff5260", "#64ffb5", "#ffdf95"][i % 4];
          if (i) line(X - W / 48, 11 + 46 * Math.abs(sin(((i - 1) * PI) / 12)), X, Y, "#0a172e", 3);
          glow(X, Y, 13 + 9 * k + 4 * cos(u * 5 + i), col + "8b");
          dot(X, Y, 4 + 1.5 * k, col);
        }
        for (const [fx, fy, z, angle] of flakes) {
          const x = (fx * W + W + 24 * sin(u + angle) + wind * (0.4 + z)) % W,
            y = (fy * 930 + u * (23 + z * z * 87) + z * wind) % 930;
          g.globalAlpha =
            (y > 308 && y < 578 && Math.abs(x - W / 2) < W * 0.36 ? 0.16 : 0.75) * (0.33 + 0.67 * z);
          if (z > 0.95 && fx > 0.5) {
            g.save();
            g.translate(x, y);
            g.rotate(angle + u * 0.65);
            const r = 6 + sub * 4;
            for (let j = 0; j < 6; j++) {
              g.rotate(PI / 3);
              line(0, 0, r, 0, snow, 1.5);
              line(r * 0.5, 0, r * 0.75, 3, snow);
              line(r * 0.5, 0, r * 0.75, -3, snow);
            }
            g.restore();
          } else dot(x, y, 0.6 + z * z * 2.65, snow);
        }
        g.globalAlpha = 1;
      }

      function midnight(u, k, sub, soft) {
        g.save();
        g.translate(W / 2, 422);
        const radius = Math.min(267, W * 0.32);
        for (let j = 0; j < 3; j++) {
          g.strokeStyle = ["#ffd78766", "#ffe6a433", "#ffe6a460"][j];
          g.lineWidth = j === 0 ? 2 : 1;
          g.beginPath();
          g.arc(0, 0, radius + 8 * j, 0, T);
          g.stroke();
        }
        for (let j = 0; j < 60; j++) {
          g.rotate(T / 60);
          line(
            0,
            -radius,
            0,
            -radius + (j % 5 ? 8 : 19),
            j % 5 ? "#fbe7c65c" : "#ffdf96",
            j % 5 ? 1 : 3,
          );
        }
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.font = "bold 28px Georgia";
        g.fillStyle = "#ffe3a1";
        ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((v, i) =>
          g.fillText(v, sin((i * T) / 12) * (radius - 43), -cos((i * T) / 12) * (radius - 43)),
        );
        const now = new Date(),
          sec = now.getSeconds() + now.getMilliseconds() / 1000,
          min = now.getMinutes() + sec / 60;
        for (const [angle, len, width, color] of [
          [(now.getHours() + min / 60) / 12, 0.49, 8, "#ffcb77"],
          [min / 60, 0.73, 5, "#fff4c8"],
          [sec / 60, 0.85, 2, "#ff688f"],
        ]) {
          g.save();
          g.rotate(T * angle);
          line(0, 12, 0, -radius * len, color, width);
          g.restore();
        }
        g.restore();
        if (!soft && ((time - last > 0.25 && k > 0.5) || time - last > 0.93)) {
          last = time;
          const big = sub > 0.52;
          const colors = ["#ffbb52", "#ff6aab", "#72ecff", "#ffdf8b", "#b9a1ff"];
          for (let n = 0; n < (big ? 3 : 1); n++) {
            const x = (++sequence % 2 ? 0.12 + rand() * 0.17 : 0.71 + rand() * 0.17) * W,
              y = 118 + rand() * 278;
            bursts.push({
              x,
              y,
              start: time + 0.08 * n,
              color: colors[sequence % 5],
              size: (86 + rand() * 95) * (big ? 1.42 : 1),
              type: sequence % 3,
            });
          }
        }
        bursts = bursts.filter((v) => time - v.start < 2).slice(-11);
        g.globalCompositeOperation = "lighter";
        for (const v of bursts) {
          const age = time - v.start;
          if (age < 0) continue;
          if (age < 0.23) {
            const y = v.y + (786 - v.y) * (1 - age / 0.23) ** 2;
            line(v.x, y, v.x + 3, y + 57, gold, 2);
            glow(v.x, y, 16, "#ffde87aa");
            continue;
          }
          const f = (age - 0.23) / 1.77;
          glow(v.x, v.y, 125, v.color + (f < 0.12 ? "4c" : "12"));
          for (let ring = 0; ring < 2; ring++) {
            const scale = v.size * (ring ? 0.56 : 1),
              count = ring ? 31 : 67;
            g.beginPath();
            for (let j = 0; j < count; j++) {
              const angle = (j * T) / count + v.x,
                dx = cos(angle) * scale,
                dy = sin(angle) * scale * (v.type === 1 ? 0.66 : 1);
              const at = (p) => {
                const m = (1 - Math.exp(-5 * p)) * (v.type === 0 ? 1 : 0.85 + 0.15 * sin(j * 57));
                return [v.x + dx * m, v.y + dy * m + 140 * p * p];
              };
              g.moveTo(...at(f));
              g.lineTo(...at(Math.max(0, f - 0.051 - 0.026 * sin(j * 93))));
            }
            g.strokeStyle = ring ? snow : v.color;
            g.lineWidth = 2.4 - f;
            g.globalAlpha = (1 - f) ** 1.3;
            g.stroke();
          }
          g.globalAlpha = 1;
        }
        g.globalCompositeOperation = "source-over";
        for (const [fx, fy, z, a] of flakes.slice(0, 130)) {
          const y = (fy * 980 + u * (39 + 85 * z) + wind * 0.8) % 980,
            x = fx * W + sin(a + u) * 21;
          g.save();
          g.translate(x, y);
          g.rotate(u + a);
          g.globalAlpha = 0.24 + 0.57 * z;
          rect(
            0,
            0,
            (3 + 4 * z) * cos(a + u * 4),
            4 + 8 * z,
            z > 0.63 ? "#ffd381" : z > 0.34 ? "#ffe8db" : "#f48c93",
          );
          g.restore();
        }
      }
      return function drawSeason(theme, { dt, hit, bass, impact, soft, uri, playing, name }) {
        const w = canvas.width,
          h = canvas.height;
        if (!w || !h) return;
        const xmasMode = theme === "christmas";
        W = (w * H) / h;
        if (mode !== theme || sky.width !== w || sky.height !== h) {
          mode = theme;
          backdrop(w, h, xmasMode);
          bursts = [];
          last = -10;
        }
        if (key !== uri) {
          key = uri;
          last = -10;
          bursts = [];
          energy = 0;
        }
        const d = playing ? dt : 0;
        time += d * (soft ? 0.14 : 1);
        wind += d * (soft ? 0 : 14 + 92 * bass + 115 * impact);
        energy = Math.max(soft ? 0 : hit, energy * Math.exp(-d * 8));
        g = c;
        g.save();
        try {
          g.setTransform(1, 0, 0, 1, 0, 0);
          g.drawImage(sky, 0, 0);
          g.scale(h / H, h / H);

          const variant =
            [
              "helix",
              "slipstream",
              "shatter",
              "corona",
              "canyon",
              "loom",
              "prism",
              "eclipse",
              "flight",
              "sleeve",
              "orbit",
              "poster",
              "fold",
              "echo",
              "parallax",
              "supernova",
            ].indexOf(name) + 1;
          const pulse = soft ? 0 : Math.min(1, energy + impact * 0.5);
          if (xmasMode) {
            express(time, pulse, 0);
            evergreen(W * 0.115, 882, Math.min(557, W * 0.39), time, pulse);
            evergreen(W * 0.924, 902, Math.min(390, W * 0.29), time, pulse);
            if (variant % 4 === 1 || variant % 4 === 3) lanterns(time, pulse, variant);
            xmas(time, energy, soft ? 0 : bass);
          } else {
            midnight(time, energy, soft ? 0 : impact, soft);
            harbour(time, pulse, variant, soft);
            if (variant % 3 === 1) lanterns(time, pulse, variant);
          }
          for (let i = 0; i < 45; i++) {
            const [x, y, z, a] = stars[i];
            twinkle(
              x * W,
              y * H * 0.7,
              (2 + 3 * z) * (1 + 0.6 * sin(time * 2 + a) + energy),
              i % 2 ? snow : gold,
            );
          }
        } finally {
          g.restore();
        }
      };
    }

    const dial = document.createElement("time");
    dial.className = "prism-count";
    el.append(dial);
    let dialSecond = -1;
    function clockLabel(date) {
      const left = Math.ceil((new Date(date.getFullYear() + 1, 0, 1) - date) / 1000);
      const pad = (n) => String(n).padStart(2, "0");
      return (
        [date.getHours(), date.getMinutes(), date.getSeconds()].map(pad).join(":") +
        "   ·   " +
        Math.floor(left / 86400) +
        "d " +
        [Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60].map(pad).join(":") +
        " to " +
        (date.getFullYear() + 1)
      );
    }
    const seasonDraw = seasons(cv);
    // created by prism.macroworks.co.uk
    // Both paths run the same scene code. Only the main thread handles the
    // playback clock, lyrics, controls, WebGL lighting and transitions.
    function renderScene(context, draw, arena, depth, seasonDraw, opt) {
      if (opt.theme !== "prism") return seasonDraw(opt.theme, opt);
      if (kineticFrame(context, opt)) return;
      if (opt.name !== "helix" && opt.name !== "slipstream" && opt.name !== "shatter" && !arena(opt))
        draw(opt);
      depth(opt);
    }
    function runPainter() {
      const canvas = new OffscreenCanvas(1, 1),
        context = canvas.getContext("2d");
      const waves = makeWaves(canvas),
        arena = makeArena(canvas),
        depth = makeDepth(canvas),
        season = seasons(canvas);
      self.onmessage = ({ data }) => {
        const { w, h, opt, epoch } = data;
        if (canvas.width !== w) canvas.width = w;
        if (canvas.height !== h) canvas.height = h;
        renderScene(context, waves, arena, depth, season, opt);
        const bitmap = canvas.transferToImageBitmap();
        self.postMessage({ epoch, bitmap }, [bitmap]);
      };
      self.postMessage({ ready: true });
    }
    function makePainter() {
      let worker,
        ready = false,
        busy = false,
        disabled = false,
        epoch = 0,
        latest = null,
        watchdog;
      function stop() {
        clearTimeout(watchdog);
        worker?.terminate();
        worker = null;
        ready = busy = false;
        latest = null;
        epoch++;
      }
      function fallback() {
        stop();
        disabled = true;
        lastDraw = -1;
      }
      function submit(job) {
        busy = true;
        sentAt = performance.now();
        worker.postMessage(job);
      }
      function start() {
        if (
          disabled ||
          worker ||
          typeof Worker === "undefined" ||
          typeof OffscreenCanvas === "undefined" ||
          !OffscreenCanvas.prototype.transferToImageBitmap
        )
          return;
        try {
          // Only bundled functions and static scene names enter the worker.
          const source = [
            '"use strict";const kinetic=' + JSON.stringify(kinetic) + ";",
            scratchCanvas,
            makeWaves,
            makeArena,
            makeDepth,
            kineticFrame,
            seasons,
            renderScene,
            runPainter,
            "runPainter();",
          ].join("\n");
          const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
          try {
            worker = new Worker(url, { name: "Prism visuals" });
          } finally {
            URL.revokeObjectURL(url);
          }
          const owner = worker;
          watchdog = setInterval(() => {
            if (busy && performance.now() - sentAt > 1700) fallback();
          }, 900);
          owner.onerror = owner.onmessageerror = () => {
            if (owner === worker) fallback();
          };
          owner.onmessage = ({ data }) => {
            if (owner !== worker) {
              data.bitmap?.close();
              return;
            }
            if (data.ready) {
              ready = true;
              return;
            }
            const bitmap = data.bitmap;
            try {
              if (
                !el.hidden &&
                data.epoch === epoch &&
                bitmap.width === cv.width &&
                bitmap.height === cv.height
              ) {
                ctx.save();
                try {
                  ctx.setTransform(1, 0, 0, 1, 0, 0);
                  ctx.globalCompositeOperation = "copy";
                  ctx.drawImage(bitmap, 0, 0);
                  painted = true;
                } finally {
                  ctx.restore();
                }
              }
              busy = false;
              if (latest) {
                const next = latest;
                latest = null;
                submit(next);
              }
            } catch {
              fallback();
            } finally {
              bitmap.close();
            }
          };
        } catch {
          fallback();
        }
      }
      let sentAt = 0;
      return {
        start,
        stop,
        reset() {
          epoch++;
          latest = null;
        },
        render(opt) {
          if (!ready) return false;
          const job = { w: cv.width, h: cv.height, opt, epoch };
          // Keep at most one frame in flight. Replace obsolete inputs while
          // retaining elapsed time and short percussion peaks.
          if (busy) {
            if (latest) {
              opt.dt = Math.min(0.09, opt.dt + latest.opt.dt);
              opt.hit = Math.max(opt.hit, latest.opt.hit);
              opt.impact = Math.max(opt.impact, latest.opt.impact);
            }
            latest = job;
          } else {
            try {
              submit(job);
            } catch {
              fallback();
              return false;
            }
          }
          return true;
        },
      };
    }
    const painter = makePainter();
    const themePicker = document.createElement("select");
    themePicker.className = "prism-themes";
    themePicker.setAttribute("aria-label", "Fullscreen theme");
    for (const [id, label] of [
      ["prism", "Prism"],
      ["christmas", "Christmas"],
      ["newyear", "New Year’s Eve"],
    ]) {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = label;
      themePicker.append(opt);
    }
    const chooser = document.createElement("label");
    chooser.className = "season-choice";
    chooser.textContent = "Theme";
    chooser.append(themePicker);
    q("footer").insertBefore(chooser, look);
    // created by prism.macroworks.co.uk
    // Recover a temporary EQ left behind if an older session ended during an update.
    async function recoverLegacyEQ() {
      const key = "prism-surprise-eq-v1";
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const saved = JSON.parse(raw),
        api = S.Platform?.EqualizerAPI;
      if (
        !api?.isSupported?.() ||
        !Array.isArray(saved.gains) ||
        saved.gains.length !== 6 ||
        !Array.isArray(saved.keys) ||
        saved.keys.length !== 6 ||
        typeof saved.active !== "boolean" ||
        !saved.gains.every((g) => Number.isFinite(g) && Math.abs(g) <= 12)
      )
        return;
      const list = await api.getFilters();
      const matchesDevice = () => saved.device === (api.gains?.resolvedDeviceId ?? null);
      if (!matchesDevice() || api.state?.initialized === false || localStorage.getItem(key) !== raw)
        return;
      const bands = [60, 150, 400, 1000, 2400, 15000].map((f) => list.find((b) => b.frequency === f));
      if (bands.some((b, i) => !b?.key || b.key !== saved.keys[i] || !Number.isFinite(b.gain))) return;
      const matches = (v, g) => Number.isFinite(v) && Math.abs(v - g) < 0.02;
      // Leave manual changes alone, including the enabled switch.
      if (
        !bands.every((b, i) =>
          [saved.gains[i], saved.next?.[i], saved.last?.[i]].some((g) => matches(g, b.gain)),
        )
      )
        return;
      if (!saved.active) await api.setEnabledState(false);
      for (const [i, band] of bands.entries()) {
        if (!matchesDevice()) return;
        if (!matches(saved.gains[i], band.gain)) await api.setFilterGain(band.key, saved.gains[i]);
      }
      if (localStorage.getItem(key) === raw) localStorage.removeItem(key);
    }
    recoverLegacyEQ().catch(() => {});
    let theme = localStorage.getItem("prism-season14");
    if (!["prism", "christmas", "newyear"].includes(theme)) theme = "prism";
    function selectTheme(value) {
      painter.reset();
      cut = null;
      theme = themePicker.value = value;
      el.dataset.theme = value;
      camera = origin = null;
      sceneName = "";
      sizeKey = "";
      lastDraw = -1;
      oldRow = null;
      look.hidden = false;
      layout();
      el.dataset.edit = "";
      for (const node of [cv, stage, hero, cover, shutter, deck])
        node.getAnimations().forEach((x) => x.cancel());
      echoes.forEach((x) => x.remove());
      echoes = [];
      stage.style.transform = "none";
    }
    themePicker.onchange = () => {
      selectTheme(themePicker.value);
      localStorage.setItem("prism-season14", theme);
      wake();
      themePicker.blur();
    };
    css.textContent += `
@media(max-width:930px){#prism footer{flex-wrap:wrap!important;justify-content:center}#prism .season-choice{font-size:0!important;padding:0 7px!important;gap:0!important}#prism .prism-themes{max-width:104px!important}}
#prism .season-choice{display:flex;align-items:center;gap:8px;padding:0 13px;border-radius:23px;background:#ffffff12;border:1px solid #ffffff33;font:600 12px 'Segoe UI',sans-serif;color:#cdd4e5}
#prism .prism-themes{max-width:140px;cursor:pointer;appearance:auto;border:0;color:#fff;background:transparent;color-scheme:dark;font:700 13px 'Segoe UI',sans-serif;height:39px}
#prism .prism-themes option{background:#111626;color:white}
#prism .season-choice:focus-within{outline:2px solid rgb(var(--ice))}
#prism[data-theme=christmas]{--ice:255,218,142;--ink:183,26,51}
#prism[data-theme=newyear]{--ice:254,210,126;--ink:154,91,44}
#prism:not([data-theme=prism]) :is(.mist,.light,.halo,.shutter,.deck,.guide,.ghost,.tail){display:none!important}
#prism:not([data-theme=prism]) canvas:not(.light){opacity:1;mix-blend-mode:normal!important;background:none;filter:none}
#prism:not([data-theme=prism]) .scene{inset:0!important}
#prism:not([data-theme=prism]) .hero{font-style:normal!important;letter-spacing:-.035em!important}
#prism[data-theme=christmas] .hero{font-family:Georgia,serif!important;color:#fff8df!important;text-shadow:0 .027em #dd4243,0 .055em #87283c,0 .08em .18em #001122}
#prism[data-theme=newyear] .hero{font-family:'Segoe UI',sans-serif!important;font-weight:900;color:#ffebba!important;text-shadow:0 .023em #cd8740,0 .046em #6b3425,0 0 .2em #1b0b22}
#prism:not([data-theme=prism]) .caption{background:#030d21aa;border-radius:16px;padding:.36em .65em;left:18%;right:18%;top:68%;bottom:auto;color:#fff}
#prism[data-theme=christmas] footer{background:#06222ef0;border-color:#ffe5ad70}
#prism[data-theme=newyear] footer{background:#100f24ed;border-color:#e8b95980}
`;

    const mist = q(".mist"),
      modeReadout = q(".mode"),
      ghosts = el.querySelectorAll(".ghost");
    const stage = q(".scene");
    const cover = document.createElement("div");
    cover.className = "halo";
    el.insertBefore(cover, stage);

    // created by prism.macroworks.co.uk
    // Share the Sleeve artwork and wave renderer without moving the playback camera.
    const rest = document.createElement("div");
    rest.className = "prism-rest";
    rest.setAttribute("aria-hidden", "true");
    rest.innerHTML =
      '<div class="rest-stack"><div class="rest-title"></div><div class="rest-bars"><i></i><i></i></div></div>';
    el.append(rest);
    rest.addEventListener("transitionend", (e) => {
      if (e.target === rest && !resting) el.classList.remove("from-rest");
    });
    const restTitle = rest.querySelector(".rest-title");
    const resumed = document.createElement("div");
    resumed.className = "prism-resumed";
    resumed.setAttribute("aria-hidden", "true");
    resumed.innerHTML =
      '<svg viewBox="0 0 48 56" width="100%" height="100%"><defs><linearGradient id="prism-play-fill" x2="0.35" y2="1"><stop stop-color="rgb(var(--ice))"/><stop offset="1" stop-color="rgb(var(--ink))"/></linearGradient></defs><path fill="url(#prism-play-fill)" d="M3 5Q3 0 8 3L45 25Q49 28 45 31L8 53Q3 56 3 51Z"/></svg>';
    el.append(resumed);
    let playFlash;
    function showResume() {
      const box = rest.querySelector(".rest-bars").getBoundingClientRect();
      resumed.style.left = box.left + box.width / 2 + "px";
      resumed.style.top = box.top + box.height / 2 + "px";
      playFlash = resumed.animate([{ opacity: 0.72 }, { opacity: 0.26, offset: 0.44 }, { opacity: 0 }], {
        duration: 300,
      });
    }
    let pausedAt = null,
      resting = false;
    function pauseScreen(requested, now) {
      // Buffering can stop the transport while playback is still requested.
      if (requested) pausedAt = null;
      else pausedAt ??= now;
      const show = pausedAt !== null && now - pausedAt >= 1000;
      if (show === resting) return;
      resting = show;
      rest.classList.toggle("visible", show);
    }
    const deck = document.createElement("div");
    deck.className = "deck";
    deck.innerHTML = "<i></i><i></i><i></i><i></i>";
    el.insertBefore(deck, stage);
    const shutter = document.createElement("div");
    shutter.className = "shutter";
    el.append(shutter);
    const guide = document.createElement("div");
    guide.className = "guide";
    el.append(guide);
    const dock = document.createElement("span");
    dock.className = "look-dock";
    look.before(dock);
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "auto-reset";
    reset.title = "Return to Auto";
    reset.setAttribute("aria-label", reset.title);
    reset.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>';
    dock.append(look, reset);
    reset.onclick = (e) => {
      e.stopPropagation();
      if (view !== "Auto") cycle(-views.indexOf(view));
      look.focus();
    };
    css.textContent += `
#prism .look-dock{position:relative;display:inline-flex;align-items:center;flex:none}
#prism .look-dock .look{padding-right:38px!important}
#prism .look-dock .auto-reset{position:absolute;right:5px;top:50%;transform:translateY(-50%);display:grid;place-items:center;border:1px solid #ffffff33;background:rgba(var(--ice),.14);border-radius:50%;padding:0!important;height:25px;width:25px;min-width:0;color:rgb(var(--ice));transition:background .16s}

#prism .prism-rest{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .18s ease-out,visibility 0s .18s}
#prism .prism-rest.visible{visibility:visible;opacity:1;transition:opacity .48s ease-in-out}
#prism.from-rest :is(.scene,.caption,.ghost){transition:opacity .18s ease-out}
#prism.coasting :is(.scene,.caption,.ghost),#prism.at-rest :is(.scene,.caption,.ghost){opacity:0!important;transition:opacity .34s ease-in}
#prism .rest-stack{position:absolute;left:45%;right:5%;top:50%;transform:translateY(-50%);text-align:center;color:white}
#prism .rest-title{font:italic 1000 5.8vw/1.03 "Arial Black",Arial,sans-serif;letter-spacing:-.05em;text-transform:uppercase;text-wrap:balance;overflow-wrap:anywhere;text-shadow:0 .045em rgb(var(--ink)),0 .08em .22em #0008,0 0 .46em rgba(var(--ice),.36);display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;padding:.12em}
#prism .rest-bars{display:flex;justify-content:center;gap:1.15vmin;margin-top:3.6vmin;transform:skewX(-10deg)}
#prism .rest-bars i{width:1.45vmin;height:5.6vmin;border-radius:.35vmin;background:linear-gradient(155deg,white -28%,rgb(var(--ice)) 44%,rgb(var(--ink)) 120%);box-shadow:0 .35vmin 0 rgba(var(--ink),.7),0 0 2vmin rgba(var(--ice),.55)}
#prism[data-edit=sleeve] .halo,#prism.at-rest .halo{width:min(32vw,54vh);height:min(32vw,54vh)}
#prism.at-rest:not([data-theme=prism]) .halo{display:block!important;left:25%;border-radius:4px}
#prism[data-edit=sleeve] .halo.empty,#prism.at-rest .halo.empty{background:linear-gradient(140deg,rgb(var(--ink)),#0d1022)}
@media(prefers-reduced-motion:no-preference){
#prism[data-edit=sleeve] .halo,#prism.at-rest .halo{animation:prism-drift 13s ease-in-out infinite}
@keyframes prism-drift{
0%,100%{transform:translate(-50%,-50%) perspective(105vmin) rotateZ(-12deg) rotateY(0deg) rotateX(0deg) scale(calc(.95 + var(--kick)*.105))}
32%{transform:translate(-49%,-52%) perspective(105vmin) rotateZ(-9deg) rotateY(7deg) rotateX(-4deg) scale(calc(.96 + var(--kick)*.105))}
69%{transform:translate(-51%,-49%) perspective(105vmin) rotateZ(-13deg) rotateY(-6deg) rotateX(4deg) scale(calc(.95 + var(--kick)*.105))}
}}
@media(max-aspect-ratio:4/5){
#prism.at-rest .halo{left:50%;top:34%;width:min(55vw,34vh);height:min(55vw,34vh)}
#prism .rest-stack{left:7%;right:7%;top:67%}
}
#prism:not(.developer) .options .cap-row{display:none}
#prism .cap-row select{font:600 13px system-ui;color:rgb(var(--ice));background:#101420;border:1px solid rgba(var(--ice),.35);border-radius:9px;padding:5px 8px;color-scheme:dark}
@media(prefers-reduced-motion:no-preference){
#prism .visible .rest-title{animation:prism-breathe 9s ease-in-out infinite}
#prism .visible .rest-bars i{animation:prism-bar-float 3.7s ease-in-out infinite}
#prism .visible .rest-bars i+i{animation-delay:-1.45s;animation-duration:4.2s}
@keyframes prism-breathe{0%,100%{transform:perspective(95vw) translateY(0) rotateY(0)}35%{transform:perspective(95vw) translateY(-.48vh) rotateY(-2deg)}70%{transform:perspective(95vw) translateY(.28vh) rotateY(1.6deg)}}
@keyframes prism-bar-float{0%,100%{transform:translateY(-.18vmin) scaleY(.95)}50%{transform:translateY(.18vmin) scaleY(1.05)}}
}
#prism .prism-fps{display:none;position:absolute;left:2vw;bottom:3vh;z-index:11;pointer-events:none;padding:6px 10px;border-radius:9px;color:rgb(var(--ice));background:#080913cf;border:1px solid rgba(var(--ice),.34);font:600 13px/1.2 Consolas,monospace}
#prism.developer .prism-fps{display:block}
#prism .prism-resumed{position:absolute;z-index:3;opacity:0;pointer-events:none;width:4.8vmin;height:5.6vmin;transform:translate(-50%,-50%) skewX(-10deg);filter:drop-shadow(0 2px 3px #0009) drop-shadow(0 0 1vmin rgba(var(--ice),.5))}
#prism.from-rest .rest-bars{visibility:hidden}
#prism .prism-volume-toast{position:absolute;left:50%;top:14%;z-index:12;pointer-events:none;display:flex;align-items:center;gap:13px;color:rgb(var(--ice));padding:12px 18px;border-radius:32px;border:1px solid rgba(var(--ice),.38);background:linear-gradient(115deg,rgba(var(--ink),.24),transparent),#090b16eb;box-shadow:0 6px 26px #0005;opacity:0;transform:translate(-50%,-6px);transition:opacity .16s,transform .16s}
#prism .prism-volume-toast.show{opacity:1;transform:translate(-50%,0)}
#prism .prism-volume-toast div{background:#ffffff28;height:6px;width:min(28vw,124px);border-radius:8px}
#prism .prism-volume-toast i{display:block;border-radius:inherit;height:100%;width:var(--amount);background:linear-gradient(90deg,rgb(var(--ink)),rgb(var(--ice)));box-shadow:0 0 10px rgba(var(--ice),.6);transition:width .09s}
#prism .prism-volume-toast span{color:white;text-align:right;width:42px;font:700 15px system-ui;font-variant-numeric:tabular-nums}
#prism .look-dock .auto-reset:hover{background:rgba(var(--ice),.32)}
#prism .auto-reset:disabled{opacity:.45;cursor:default}
#prism .auto-reset:focus-visible{outline:2px solid white}
`;
    function layout() {
      reset.disabled = view === "Auto";

      look.textContent = "Look · " + view;
      look.title = "Cycle looks · right click for previous";
      wake();
    }
    look.oncontextmenu = (e) => {
      e.preventDefault();
      cycle(-1);
    };
    look.onclick = () => cycle(1);
    function cycle(direction) {
      view = views[(views.indexOf(view) + direction + views.length) % views.length];
      localStorage.setItem("prism5-view", view);
      layout();
    }
    layout();
    function cutTo(name, impact, hit, t, bass, drop, period) {
      const activeLook = currentLook();
      const next = resting
        ? "sleeve"
        : activeLook === "Auto"
          ? name
          : activeLook === "Waves"
            ? "flight"
            : activeLook.toLowerCase();
      if (theme !== "prism") {
        if (sceneName !== next) lastDraw = -1;
        sceneName = next;
        return;
      }
      if (sceneName !== next) {
        cut =
          sceneName && !soft
            ? scoreCut(hit, bass, drop, impact, period, previousMove, transition)
            : null;
        if (cut) previousMove = cut.kind;
        if (lastDraw >= 0) blendScene(cut);
        lastDraw = -1;
        painter.reset();
        sceneName = next;
        transition++;
        el.dataset.edit = next;
        if (resting && !soft && next === "sleeve")
          cover.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 440, easing: "ease-in-out" });
        oldWord = undefined;
        sizeKey = "";
        if (!soft) {
          for (const layer of [stage, shutter, deck, cv])
            layer.getAnimations().forEach((x) => x.cancel());
        }
      }
      if (next === "parallax")
        Array.from(deck.children).forEach(
          (item, i) =>
            (item.style.transform =
              "translateY(" +
              (soft ? 0 : Math.sin(t * 1.43 + i * 2) * 6 + hit * 3 * (i % 2 ? 1 : -1)) +
              "%) scale(1.12)"),
        );
      if (next === "sleeve" || next === "poster" || next === "orbit")
        cover.style.setProperty("--kick", (next === "sleeve" ? coverKick : hit).toFixed(3));
      mist.style.setProperty("--blast", impact.toFixed(3));
    }

    css.textContent +=
      "#prism .line{transform-style:preserve-3d}#prism .hero{transform-origin:50% 55%;will-change:transform}#prism .tail{pointer-events:none}#prism:is([data-edit=helix],[data-edit=slipstream],[data-edit=shatter]) .hero{text-shadow:0 2px 0 rgb(var(--ice)),0 5px 0 rgb(var(--ink)),0 9px 0 rgba(var(--ink),.55),0 16px 28px #030311,0 0 56px rgba(var(--ice),.33)}";
    q(".sync").onclick = () =>
      library10.stage(
        uri,
        {
          title,
          artist: nowItem()?.metadata?.artist_name,
          isrc: nowItem()?.metadata?.isrc,
          duration: durationMs() / 1000,
        },
        true,
      );
    const badge = document.createElement("span");
    badge.className = "cue-status";
    badge.setAttribute("role", "status");
    q("header strong").parentElement.after(badge);
    css.textContent +=
      "#prism .cue-status{flex:none;font:700 11px/1.2 system-ui;letter-spacing:.04em;color:#d8deeb;background:#0a0d1fc9;border:1px solid #ffffff35;border-radius:20px;padding:6px 10px;white-space:nowrap}#prism .cue-status[data-type=words]{color:#91ffda;border-color:#54ebbd66}#prism .cue-status[data-type=lines]{color:#ffda98;border-color:#ffcf8066}";
    let badgeRows;
    css.textContent += `
      #prism:is([data-edit=ripple],[data-edit=iris],[data-edit=aurora],[data-edit=facet],[data-edit=magnet]) .scene{perspective:none}
      #prism:is([data-edit=ripple],[data-edit=iris],[data-edit=aurora],[data-edit=facet],[data-edit=magnet]) .line:not(.phrase) {
        font-family:Impact,"Arial Black",sans-serif;letter-spacing:.005em;
      }
      #prism:is([data-edit=ripple],[data-edit=iris],[data-edit=aurora],[data-edit=facet],[data-edit=magnet]) .line:not(.phrase) .hero {
        letter-spacing:inherit;text-shadow:0 .022em rgba(var(--ice),.86),0 .048em rgba(var(--ink),.85),0 .067em #09091e,0 .08em .14em #050616cb,0 0 .27em rgba(var(--ink),.68)
      }
      #prism:is([data-edit=ripple],[data-edit=magnet]) .line:not(.phrase){font-style:italic}
      #prism:is([data-edit=ripple],[data-edit=magnet]) .line:not(.phrase) .hero{color:color-mix(in srgb,rgb(var(--ice)) 78%,white)}
      #prism[data-edit=iris] .line:not(.phrase) .hero{color:color-mix(in srgb,rgb(var(--ice)) 38%,white)}
      #prism[data-edit=aurora] .line:not(.phrase) .hero span:nth-child(3n+1){color:color-mix(in srgb,rgb(var(--ice)) 54%,white)}
      #prism[data-edit=aurora] .line:not(.phrase) .hero span:nth-child(3n+2){color:color-mix(in srgb,rgb(var(--ink)) 40%,white)}
      #prism[data-edit=facet] .line:not(.phrase) .hero span:nth-child(even){color:color-mix(in srgb,rgb(var(--ice)) 70%,white)}
    `;
    let lastStack = -Infinity,
      stackUntil = 0;
    function showWords(time, hit, drop, w, h, flight) {
      if (badgeRows !== lyrics) {
        badgeRows = lyrics;
        const type = lyrics.some((r) => r.slots?.length) ? "words" : lyrics.length ? "lines" : "none";
        badge.dataset.type = type;
        badge.textContent = { words: "Word sync", lines: "Line sync", none: "No lyrics" }[type];
      }
      const row = at(lyrics, time);
      const label = source
        ? (row?.slots ? "Word sync" : "Line sync") + " · " + source
        : "Prism unavailable";
      if (modeReadout.textContent !== label) modeReadout.textContent = label;
      if (row !== oldRow || sizeKey !== w + "x" + h) {
        oldRow = row;
        sizeKey = w + "x" + h;
        oldWord = undefined;
        seq = row?.text && row.text !== "♪" ? cue(row) : [];
        caption.replaceChildren();
        caption.style.removeProperty("--creator-caption");
        const i = lyrics.indexOf(row);
        q(".up").textContent = lyrics[i - 1]?.text || "";
        q(".down").textContent = lyrics[i + 1]?.text || "";
        if (!soft && theme === "prism")
          for (const ghost of ghosts)
            ghost.animate(
              [
                { transform: "translateY(60px)", opacity: 0 },
                { transform: "translateY(0)", opacity: 0.28 },
              ],
              { duration: 340, easing: "ease-out" },
            );
        for (const s of seq) {
          s.node = document.createElement("span");
          s.node.textContent = s.word;
          caption.append(s.node, " ");
        }
        if (creator && row?.slots?.length) {
          const size = Math.min(
            38,
            Math.max(14, Math.floor(310 / Math.sqrt(Math.max(1, row.text.length)))),
          );
          caption.style.setProperty("--creator-caption", size + "px");
        }
      }
      const focus = row?.text ? at(seq, time) : null;
      const s =
        focus &&
        time < Math.max(focus.end, Math.min(focus.start + 0.12, seq[focus.j + 1]?.start ?? Infinity))
          ? focus
          : null;
      const gap = !s && !!row?.text && time < (row.end ?? seq.at(-1)?.end ?? 0) + 0.38;
      // Keep instrumental gaps clear instead of flashing a miniature title between cues.
      const word =
        s?.word ||
        (gap || (creator && lyrics.length && (S.creatorHost || time >= lyrics[0].start)) ? "" : title || "Prism");
      if (oldWord !== s || hero.textContent !== word) {
        const newCue = hero.textContent !== word || hero.dataset.cue !== String(s?.start);
        hero.dataset.cue = String(s?.start);
        if (newCue) {
          for (const x of echoes) x.remove();
          echoes = [];
          hero.getAnimations().forEach((x) => x.cancel());
        }
        if (oldWord?.node) oldWord.node.className = "";
        if (s) s.node.className = "current";
        oldWord = s;
        caption.hidden = (!s && !gap) || !!s?.line;
        line.classList.toggle("phrase", !!s?.line);
        const cut = (Math.floor(row?.start || 0) + (s?.j || 0)) % 4;
        line.dataset.cut = soft ? "" : String(cut);
        // Show the full glyph at the cue. Only its outline has a long travel path.
        if (!soft && s && newCue && !s.line) {
          const remaining = Math.min(s.end, seq[s.j + 1]?.start ?? Infinity) - time;
          const ms = Math.min(65, remaining * 300);
          if (ms > 12)
            hero.animate([{ transform: "scale(1.045)" }, { transform: "none" }], {
              duration: ms,
              easing: "ease-out",
            });
        }
        hero.dataset.echo = hero.textContent = tail.textContent = word;
        const baseSize = creator
          ? s?.line
            ? 100
            : sceneName === "sleeve"
              ? 112
              : sceneName === "supernova" || sceneName === "echo"
                ? 145
                : 163
          : Math.min(h * 0.218, w * 0.151);
        line.style.fontSize = baseSize + "px";
        const width = Math.max(1, hero.offsetWidth);
        const ratio = Math.min(
          1,
          (w *
            (creator
              ? s?.line
                ? 0.78
                : kinetic.includes(sceneName)
                  ? 0.55
                  : 0.62
              : sceneName === "sleeve"
                ? 0.413
                : theme === "prism" && !soft && s && !s.line && kinetic.includes(sceneName)
                  ? 0.54
                  : 0.665)) /
            width,
          (h * 0.37) / Math.max(1, hero.offsetHeight),
        );
        wordFraction = (width * ratio) / w;
        if (ratio < 1) line.style.fontSize = baseSize * ratio + "px";
        if (s && !s.line)
          typeMotion(
            hero,
            word,
            sceneName,
            Math.min(s.end, seq[s.j + 1]?.start ?? Infinity) - time,
            newCue,
          );
        if (s?.line) {
          let size = parseFloat(getComputedStyle(line).fontSize);
          while (
            hero.offsetHeight > h * (creator ? (sceneName === "sleeve" ? 0.105 : 0.18) : 0.39) &&
            size > 16
          ) {
            size *= 0.87;
            line.style.fontSize = size + "px";
          }
        }
      }

      const side = ((s?.j || 0) + Math.floor(row?.start || 0)) % 2 ? 1 : -1;
      const energy = soft ? 0 : Math.min(1, 0.58 * hit + 0.8 * drop);
      const motion = !soft && theme === "prism" && s && !s.line ? kinetic.indexOf(sceneName) : -1;
      let progress = 0;
      if (s && !s.line) {
        const span = Math.max(0.085, Math.min(s.end, seq[s.j + 1]?.start ?? Infinity) - s.start);
        progress = Math.min(1, Math.max(0, (time - s.start) / span));
        stackUntil = span * (1 - progress);
      }
      const trail = poseWord(
        motion,
        time,
        progress,
        energy,
        w,
        h,
        s?.line ? 0.46 : s ? 1 : 0.62,
        s && !s.line ? flight : 0,
        creator,
      );
      stage.style.transform = soft ? "none" : `scale(${1 + 0.024 * pulse})`;
      line.style.opacity = 1;
      hero.style.filter = soft
        ? "none"
        : "drop-shadow(" +
          side * (Math.round((hit * 3 + drop * 6) * 4) / 4) +
          "px 0 rgba(" +
          a +
          ",.56)) drop-shadow(" +
          -side * (Math.round((drop * 5 + hit * 2) * 4) / 4) +
          "px 0 rgba(" +
          b +
          ",.52))";
      tail.style.opacity = soft ? 0 : trail * Math.min(0.58, hit * 0.28 + drop * 0.4);
      tail.style.transform =
        "translateZ(-115px) scale(" + (1.22 + 0.39 * energy) + ") rotateZ(" + side * energy * 7 + "deg)";
    }
    // Use one transport for beats and words. Interpolate only while Spotify's
    // progress sample is unchanged, never through a pause, seek or buffer event.
    let transportClock = {};
    function position(now, playing) {
      const c = transportClock;
      let state, raw;
      try {
        state = P.origin?._state;
        raw = P.getProgress() / 1000;
      } catch {}
      const pos = state?.positionAsOfTimestamp / 1000;
      const valid = Number.isFinite(pos) && (!state.item?.uri || state.item.uri === uri);
      const buffering = valid && (state.isBuffering === true || state.isLoading === true);
      const changed = c.key !== uri;
      if (!Number.isFinite(raw)) raw = valid ? pos : changed ? 0 : c.raw;
      raw = Math.max(0, raw);
      // A play notification can precede the first advancing position by hundreds
      // of milliseconds. Never extrapolate a frozen pause position during that gap.
      const pending = !changed && playing && !buffering && !c.running && raw === c.raw;
      const hold = buffering || pending;
      const running = playing && !hold;
      if (!changed && running !== c.running) oldRow = null;
      let observed = now,
        t = buffering ? Math.max(0, pos) : raw;
      if (!changed && running && c.running) {
        const elapsed = (now - c.now) / 1000;
        if (raw === c.raw) {
          observed = c.observed;
          const coast =
            typeof document !== "undefined" && document.hidden && recording?.start && !recording.saving
              ? 1.25
              : 0.32;
          t = Math.max(c.t, raw + Math.min(coast, Math.max(0, (now - observed) / 1000)));
        } else if (raw >= c.raw - 0.04 && raw >= c.t - 0.16 && raw <= c.t + elapsed + 0.085) {
          t = raw < c.t - 0.045 ? raw : Math.max(c.t, raw);
        }
        if (Math.abs(t - c.t - elapsed) > 0.24) oldRow = null;
      }
      transportClock = { key: uri, t, raw, now, observed, running, hold };
      return t;
    }

    let echoes = [],
      lastBurst = -Infinity;
    function wordWake(now, impact, hit) {
      if (kinetic.includes(sceneName)) {
        // Keep the stacked outline for spaced-out accents on sustained words.
        if (
          soft ||
          !oldWord ||
          oldWord.line ||
          !hero.textContent ||
          stackUntil < 0.24 ||
          now - lastStack < 8500 ||
          now - lastBurst < 1300 ||
          (impact < 0.72 && hit < 0.88)
        )
          return;
        lastStack = lastBurst = now;
        for (const x of echoes) x.remove();
        echoes = [];
        for (const sign of [-1, 1]) {
          const outline = document.createElement("div");
          outline.className = "prism-wake";
          outline.textContent = hero.textContent;
          outline.setAttribute("aria-hidden", "true");
          outline.style.webkitTextStroke = "1.8px rgb(var(" + (sign < 0 ? "--ice" : "--ink") + "))";
          line.insertBefore(outline, hero);
          echoes.push(outline);
          const animation = outline.animate(
            [
              { opacity: 0, transform: "scale(.88)" },
              {
                opacity: 0.68,
                offset: 0.24,
                transform: "translateY(" + sign * 84 + "%) scale(.91) skewX(-8deg)",
              },
              {
                opacity: 0.43,
                offset: 0.69,
                transform: "translateY(" + sign * 94 + "%) scale(.87) skewX(-8deg)",
              },
              { opacity: 0, transform: "translateY(" + sign * 108 + "%) scale(.8) skewX(-8deg)" },
            ],
            { duration: Math.min(620, stackUntil * 980), easing: "ease-out", fill: "both" },
          );
          animation.onfinish = () => outline.remove();
        }
        return;
      }
      if (
        soft ||
        !hero.textContent ||
        line.classList.contains("phrase") ||
        now - lastBurst < 1050 ||
        (impact < 0.7 && hit < 0.86)
      )
        return;
      lastBurst = now;
      echoes.forEach((x) => x.remove());
      echoes = [];
      const big = impact > 0.7;
      const count = big ? 4 : 2;
      const direction = transition % 2 ? 1 : -1;
      for (let i = 0; i < count; i++) {
        const x = document.createElement("div");
        x.className = "prism-wake";
        x.textContent = hero.textContent;
        x.style.webkitTextStroke = "1.6px rgb(var(" + (i % 2 ? "--ice" : "--ink") + "))";
        line.insertBefore(x, hero);
        echoes.push(x);
        const end =
          "translate3d(" +
          direction * (i % 2 ? -1 : 1) * (big ? 19 : 7) +
          (creator ? "cqw," : "vw,") +
          (i % 2 ? 1 : -1) * (big ? 12 : 4) +
          (creator ? "cqh,0) rotate(" : "vh,0) rotate(") +
          direction * (i % 2 ? -1 : 1) * (big ? 16 : 7) +
          "deg) scale(" +
          (big ? 1.83 : 1.35) +
          ")";
        const anim = x.animate(
          [
            { opacity: 0, transform: "scale(.98)" },
            { opacity: big ? 0.57 : 0.38, offset: 0.16 },
            { opacity: 0, transform: end },
          ],
          {
            duration: big ? 285 : 195,
            delay: i * 17,
            easing: "cubic-bezier(.2,.59,.22,1)",
            fill: "both",
          },
        );
        anim.onfinish = () => x.remove();
      }
    }
    css.textContent +=
      "#prism .prism-wake{position:absolute;inset:0;pointer-events:none;color:transparent;opacity:0;white-space:nowrap;text-shadow:none;letter-spacing:inherit}#prism:is([data-edit=helix],[data-edit=shatter],[data-edit=slipstream]) canvas:not(.light){opacity:.98}#prism:is([data-edit=helix],[data-edit=shatter],[data-edit=slipstream]) .light{opacity:.65}";
    // Pace against animation timestamps. Keep fractional intervals across refresh rates.
    function frameDeadline(stamp, deadline, cap) {
      const step = 1000 / cap;
      if (stamp + 0.3 < deadline) return deadline;
      return (deadline === 0 || stamp - deadline >= step ? stamp : deadline) + step;
    }
    const rates = [30, 60, 90, 120, 144, 165, 180, 240];
    const savedRate = Number(localStorage.getItem("prism-fps-cap"));
    let cap = rates.includes(savedRate) ? savedRate : 240,
      deadline = 0,
      callbacks = 0;
    const fpsLabel = document.createElement("div");
    fpsLabel.className = "prism-fps";
    fpsLabel.textContent = "— FPS";
    el.append(fpsLabel);
    let hostPeak = 0,
      painted = false,
      sampleStart = 0,
      samples = 0,
      low = 0,
      highRate = 0;
    // Count distinct display intervals with an actual canvas commit, including worker frames.
    function measureFrames(now) {
      if (!sampleStart || document.hidden || now - sampleStart > 1800) {
        sampleStart = now;
        hostPeak = 0;
        callbacks = samples = low = highRate = 0;
        painted = false;
        return;
      }
      callbacks++;
      if (painted) samples++;
      painted = false;
      const elapsed = now - sampleStart;
      if (elapsed < 1000) return;
      const fps = Math.round((samples * 1000) / elapsed);
      const host = Math.round((callbacks * 1000) / elapsed);
      callbacks = 0;
      if (dev.checked) fpsLabel.textContent = fps + " FPS · Host " + host + " · Cap " + cap;
      sampleStart = now;
      samples = 0;
      // Remember brief throughput dips without permanently targeting a previous display.
      hostPeak = Math.max(host, hostPeak * 0.84);
      const target = Math.min(cap, Math.max(60, hostPeak));
      low = fps < target * 0.93 ? low + 1 : 0;
      highRate = fps >= target * 0.985 ? highRate + 1 : 0;
      if (low >= 2 || (low && fps < target * 0.8)) {
        quality = Math.max(0.55, quality - (fps < target * 0.68 ? 0.16 : 0.08));
        low = 0;
      } else if (highRate >= 12) {
        quality = Math.min(1, quality + 0.05);
        highRate = 0;
      }
    }
    let motionTime = 0,
      motionSpeed = 1,
      visualTrack = "",
      failures = 0;
    const energyTail = { hit: 0, bass: 0, drop: 0, high: 0, level: 0 };
    let coverKick = 0,
      lastPunch = 0,
      lastImpact = 0;
    function render(stamp = performance.now()) {
      if (el.hidden) return;
      frame = requestAnimationFrame(render);
      measureFrames(stamp);
      const next = frameDeadline(stamp, deadline, cap);
      if (next === deadline) return;
      deadline = next;
      try {
        renderFrame();
        failures = 0;
      } catch (error) {
        if (!failures++) console.warn("Prism frame", error);
        if (failures === 3) {
          transportClock = {};
          sceneName = "";
          oldRow = null;
          sizeKey = "";
          lastDraw = -1;
          quality = 0.67;
          ctx.reset?.();
        }
      }
    }
    function renderFrame(backgroundTick = false) {
      if (recording?.limit) watchQueue(recording);
      const now = performance.now(),
        dt = Math.max(0, Math.min(0.08, (now - prev) / 1000));
      if (P.data?.item?.uri && P.data.item.uri !== uri) track();
      const requested = isRunning(),
        playTime = S.creatorHost ? P.getProgress()/1000 : position(now, requested),
        playing = requested && !transportClock.hold;
      const capturing = !!recording?.start && !recording.saving;
      if (capturing && recording.ws.readyState === 1 && !!recording.suspended !== !playing) {
        recording.suspended = !playing;
        if (!playing) {
          recording.freezeAt = playTime;
          recording.freezeKey = uri;
          recording.ws.send("suspend");
        } else {
          // The first advancing position can already include a whole transport tick.
          const advanced = (playTime - recording.freezeAt) * 1000;
          const lead =
            uri === recording.freezeKey && advanced > 0 && advanced <= 180 ? Math.round(advanced) : 0;
          recording.ws.send("resume:" + lead);
        }
        if (playing) {
          recording.time = -Infinity;
          oldRow = null;
          oldWord = undefined;
        }
      }
      prev = now;
      const wasResting = resting;
      el.classList.toggle(
        "coasting",
        !requested &&
          pausedAt !== null &&
          now - pausedAt > 700 &&
          !resting &&
          sceneName !== "sleeve" &&
          !soft,
      );
      pauseScreen(requested || capturing, now);
      if (wasResting !== resting) {
        playFlash?.cancel();
        if (requested && !capturing) showResume();
        el.classList.toggle("at-rest", resting);
        el.classList.toggle("from-rest", !resting);
      }
      connect();
      const w = creator ? 1080 : innerWidth,
        h = creator ? 1920 : innerHeight,
        t = playTime;
      if (!w || !h) return;

      // The visual clock coasts across a pause. Cues and beat positions still use Spotify time.
      if (visualTrack !== uri) {
        visualTrack = uri;
        motionTime = t;
        motionSpeed = 1;
        coverKick = lastPunch = lastImpact = 0;
        for (const key in energyTail) energyTail[key] = 0;
      } else {
        motionSpeed += ((requested ? 1 : 0.42) - motionSpeed) * (1 - Math.exp(-dt / 0.32));
        if (!capturing || playing) motionTime += dt * motionSpeed;
      }
      const scale = creator ? 1 : quality * Math.min(1, 1800 / w, 1120 / h);
      const cw = Math.round(w * scale),
        ch = Math.round(h * scale);
      if (cv.width !== cw || cv.height !== ch) {
        if (lastDraw >= 0) blendScene();
        painter.reset();
        if (cv.width !== cw) cv.width = cw;
        if (cv.height !== ch) cv.height = ch;
        lastDraw = -1;
      }
      const beat = at(beats, t),
        seg = at(segments, t);
      if(S.creatorHost){const v=S.creatorHost.levels(t);if(levels.seq!=null&&levels.seq!==v.seq)lastOnset=now;levels=v;stamp=now;}
const live = now - stamp < 125;
      const grid = beat ? Math.exp(-11 * (t - beat.start)) : 0;
      const energy = seg ? Math.min(1, Math.max(0, 1 + seg.loudness_max / 35)) : 0;
      const inferred = predict(uri, t, live, levels.level, levels.hit, levels.seq, playing);
      const v = live
        ? {
            ...levels,
            hit: Math.max(
              levels.hit,
              grid * 0.9,
              inferred,
              0.71 * Math.exp(-Math.max(0, now - lastOnset) / 78),
            ),
          }
        : { hit: grid, level: energy, bass: energy * 0.55, drop: 0, high: grid * 0.6 };
      const decay = Math.exp(-dt / 0.17);
      for (const key in energyTail) energyTail[key] = playing ? v[key] : energyTail[key] * decay;
      const { hit, bass, drop, high, level } = energyTail;
      const name = live ? "LIVE AUDIO" : beats.length ? "BEAT GRID" : "AMBIENT";
      if (signal.textContent !== name) signal.textContent = name;
      signal.classList.toggle("live", live);
      if (dev.checked) signal.style.setProperty("--pulse", (0.2 + 0.8 * bass).toFixed(2));
      controls(playing, t, now);
      if (theme === "newyear" && dialSecond !== Math.floor(Date.now() / 1000)) {
        dialSecond = Math.floor(Date.now() / 1000);
        dial.textContent = clockLabel(new Date());
        lastDraw = -1;
      }
      const vocalTime = t;
      settleCues(t);
      const fx = director({
        uri,
        t,
        dt,
        bass,
        hit,
        drop,
        level,
        sleeve: theme === "prism" && currentLook() === "Auto" && (resting || wasResting),
        grid: beat?.start,
        playing,
        soft,
        row: at(lyrics, vocalTime),
        live,
      });
      if (!playing) {
        fx.punch = lastPunch * decay;
        fx.impact = lastImpact * decay;
      }
      lastPunch = fx.punch;
      lastImpact = fx.impact;
      coverKick += (fx.punch - coverKick) * (1 - Math.exp(-dt / (fx.punch > coverKick ? 0.05 : 0.14)));
      cutTo(fx.scene, fx.impact, fx.punch, motionTime, bass, drop, beat?.duration ?? fx.period);
      if (sceneName === "orbit") cover.style.setProperty("--turn", (soft ? 0 : motionTime * 23) + "deg");
      if (
        (recording?.start && !recording.saving && !recording.opt) ||
        !soft ||
        requested ||
        active ||
        lastDraw !== t ||
        last !== a
      ) {
        last = a;
        const motionDt = dt * motionSpeed;
        const background = sceneName;
        try {
          const opt = {
            name: background,
            key: uri,
            uri,
            t: motionTime,
            dt: motionDt,
            bass,
            hit: fx.punch,
            high,
            level,
            impact: fx.impact,
            a,
            b,
            soft,
          };
          opt.theme = resting ? "prism" : theme;
          opt.playing = playing || !soft;
          opt.drop = soft ? 0 : drop;
          opt.intense = background === "supernova";
          if (recording?.start && !recording.saving) recording.opt = { ...opt, a: [...a], b: [...b] };
          if (!backgroundTick) {
            if (theme === "prism" && now >= paintRetry) {
              try {
                paint(cw, ch, motionDt, bass, fx.punch, fx.impact, high, soft, background, a, b);
              } catch {
                paintRetry = now + 3000;
              }
            }
            if (!painter.render(opt)) {
              renderScene(ctx, draw, arena, depth, seasonDraw, opt);
              painted = true;
            }
            lastDraw = t;
          }
        } catch (err) {
          ctx.reset?.();
          lastDraw = -1;
          quality = 0.67;
        }
      }
      if (resting && now - pausedAt > 1500) {
        if (capturing && playing) capturePortrait();
        active = false;
        return;
      }
      // Sample after the canvas work so a slow effect cannot leave an expired cue visible.
      let displayTime = vocalTime;
      if (playing) {
        try {
          const fresh = P.getProgress() / 1000;
          if (Number.isFinite(fresh) && fresh >= vocalTime && fresh - vocalTime < 0.25)
            displayTime = fresh;
          else if (fresh === transportClock.raw)
            displayTime = Math.max(
              displayTime,
              Math.min(
                transportClock.raw + 0.32,
                displayTime + Math.min(0.04, (performance.now() - now) / 1000),
              ),
            );
        } catch {}
      }
      const forWords =
        badgeRows === lyrics ? badge.dataset.type === "words" : lyrics.some((r) => r.slots?.length);
      if (!S.creatorHost && playing && forWords) displayTime += Math.min(0.014, dt * 0.55);
      settleCues(displayTime);
      showWords(displayTime, fx.punch, fx.impact, w, h, fx.flight);
      if (playing && theme === "prism") wordWake(now, fx.impact, fx.punch);
      if (capturing && playing) capturePortrait(displayTime);
      active = playing;
    }
    const icons = {
      prev: "M5 4h3v16H5zM20 4v16L8 12z",
      next: "M16 4h3v16h-3zM4 4l12 8-12 8z",
      play: "M6 3.8a1 1 0 0 1 1.5-.86l13 8.2a1 1 0 0 1 0 1.72l-13 8.2A1 1 0 0 1 6 20.2z",
      pause: "M5 4h5v16H5zM14 4h5v16h-5z",
      close: "M6 6l12 12M6 18L18 6",
      volume: "M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14",
      gear: "M4 7h4m4 0h8M4 17h8m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    };
    function glyph(k) {
      const outline = ["gear", "volume", "close"].includes(k);
      return (
        '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" ' +
        (outline
          ? 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"'
          : 'fill="currentColor"') +
        '><path d="' +
        icons[k] +
        '"/></svg>'
      );
    }
    function icon(node, id, title) {
      node.innerHTML = glyph(id);
      node.setAttribute("aria-label", title);
      node.title = title;
    }
    icon(buttons[0], "prev", "Previous");
    icon(buttons[2], "next", "Next");
    icon(q(".prefs"), "gear", "Settings");
    icon(q(".exit"), "close", "Close Prism");
    q(".volumeIcon").innerHTML = glyph("volume");
    const panel = q(".options"),
      dev = q(".debugToggle"),
      seek = q(".seek"),
      volume = q(".volume");
    let dragging = false,
      volUntil = 0,
      transport = "",
      lastUI = -1;
    function menu(open) {
      panel.hidden = !open;
      q(".prefs").setAttribute("aria-expanded", String(open));
      wake();
    }
    q(".prefs").onclick = () => menu(panel.hidden);
    let tap = null;
    const controlsSelector =
      "button,input,select,textarea,label,a,footer,.options,.creator-tools,.prism-release,[role=button],.sync,.mode";
    el.addEventListener("click", (e) => {
      const start = tap;
      tap = null;
      if (
        !start ||
        el.hidden ||
        e.defaultPrevented ||
        e.target.closest(controlsSelector) ||
        Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12
      )
        return;
      P.togglePlay();
      wake();
    });
    el.addEventListener("pointercancel", () => {
      tap = null;
    });
    el.addEventListener("pointerdown", (e) => {
      tap =
        e.isPrimary && e.button === 0 && panel.hidden && !e.target.closest(controlsSelector)
          ? { x: e.clientX, y: e.clientY }
          : null;
      if (!panel.hidden && !e.target.closest(".prefs,.options")) menu(false);
    });
    // created by prism.macroworks.co.uk
    // All scene layers share one 9:16 coordinate system. Only the preview is scaled.
    const portrait = document.createElement("div");
    portrait.className = "creator-frame";
    portrait.hidden = true;
    const promo = document.createElement("div");
    promo.className = "creator-copy";
    // created by prism.macroworks.co.uk
    /* GitHub mark from Primer Octicons (mark-github-16.svg)
MIT License

Copyright (c) 2026 GitHub Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
    */
    promo.innerHTML = `
      <div class="creator-top">
        <div class="creator-mark">PRISM</div>
        <div class="creator-head"><div></div><em></em></div>
      </div>
      <div class="creator-bottom">
        <div class="creator-github"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656"/></svg>Free on GitHub</div>
        <div class="creator-site"><u>prism.macroworks.co.uk</u><span>A mod for your existing Spotify</span></div>
      </div>`;
    const creatorDefaults = {
      line: true,
      mark: true,
      headline: true,
      github: true,
      site: true,
      first: "I gave Spotify",
      second: "3D lyrics.",
      accent: "Ice",
      look: "",
    };
    const creatorColors = {
      Ice: "#91ecff",
      Album: "color-mix(in srgb, rgb(var(--ice)) 74%, white)",
      Lilac: "#d0b8ff",
      Mint: "#8affd4",
      White: "#fff",
    };
    const creatorKey = "prism-creator-options";
    const creatorOptions = { ...creatorDefaults };
    try {
      const saved = JSON.parse(localStorage.getItem(creatorKey));
      for (const key of Object.keys(creatorDefaults)) {
        if (typeof saved?.[key] === typeof creatorDefaults[key])
          creatorOptions[key] = typeof saved[key] === "string" ? saved[key].slice(0, 32) : saved[key];
      }
    } catch {}
    if (!views.includes(creatorOptions.look)) creatorOptions.look = "";
    if (!Object.hasOwn(creatorColors, creatorOptions.accent)) creatorOptions.accent = "Ice";
    const overlays = document.createElement("div"),
      stylePanel = document.createElement("div");
    overlays.className = "creator-tools creator-left";
    stylePanel.className = "creator-tools creator-right";
    overlays.innerHTML =
      '<div class="creator-eyebrow">CREATOR MODE</div><div class="creator-label">Overlays</div>';
    stylePanel.innerHTML =
      '<div class="creator-eyebrow">9:16 &nbsp; / &nbsp; 1080 × 1920</div><div class="creator-label">Style</div>';
    el.append(overlays, stylePanel);
    const creatorFields = {};
    function creatorField(key, label, choices) {
      const check = typeof creatorDefaults[key] === "boolean";
      const row = document.createElement("label"),
        field = document.createElement(choices ? "select" : "input");
      row.textContent = label;
      field.name = key;
      creatorFields[key] = field;
      if (choices) {
        for (const [value, text] of choices) {
          const option = document.createElement("option");
          option.value = value;
          option.textContent = text;
          field.append(option);
        }
      } else if (check) field.type = "checkbox";
      else {
        field.type = "text";
        field.maxLength = 32;
        field.spellcheck = false;
        field.onkeydown = (e) => {
          if (e.key === "Enter" && !e.isComposing) {
            e.preventDefault();
            field.blur();
          }
        };
      }
      field.addEventListener(check || choices ? "change" : "input", () => {
        creatorOptions[key] = check ? field.checked : field.value;
        if (choices || check) field.blur();
        refreshCreator(true);
      });
      row.append(field);
      (check ? overlays : stylePanel).append(row);
    }
    for (const [key, label] of [
      ["line", "Full lyric line"],
      ["mark", "Prism logo"],
      ["headline", "Headline"],
      ["github", "GitHub badge"],
      ["site", "Website link"],
    ])
      creatorField(key, label);
    creatorField("first", "Headline");
    creatorField("second", "Accent line");
    creatorField(
      "accent",
      "Colour",
      Object.keys(creatorColors).map((name) => [name, name]),
    );
    creatorField("look", "Effect", [["", "Use current look"], ...views.map((name) => [name, name])]);
    const resetCreator = document.createElement("button");
    resetCreator.textContent = "Reset Creator settings";
    resetCreator.onclick = () => {
      Object.assign(creatorOptions, creatorDefaults);
      refreshCreator(true);
    };
    overlays.append(resetCreator);
    // created by prism.macroworks.co.uk
    const exportFPS = 60;
    const recordButton = document.createElement("button"),
      recordInfo = document.createElement("div");
    recordButton.className = "creator-record";
    recordButton.textContent = "Record MP4";
    recordInfo.className = "creator-status";
    recordInfo.setAttribute("role", "status");
    recordInfo.textContent = "1080 × 1920 · Offline render · Spotify audio · Up to 3 min";
    const songRow = document.createElement("label"),
      songCount = document.createElement("input");
    songRow.className = "creator-songs";
    songRow.textContent = "Songs to record";
    songCount.type = "number";
    songCount.min = 1;
    songCount.max = 99;
    songCount.step = 1;
    songCount.placeholder = "Manual";
    songRow.append(songCount);
    const rateLabel = document.createElement("label"),
      exportRate = document.createElement("select");
    rateLabel.textContent = "Export frame rate";
    exportRate.add(new Option("60 fps · Social", "60"));
    exportRate.add(new Option("90 fps · Smooth", "90"));
    rateLabel.append(exportRate);
    overlays.append(rateLabel, songRow, recordButton, recordInfo);
    const manualHint = recordInfo.textContent;
    songCount.oninput = () => {
      recordInfo.textContent = songCount.value
        ? "Current song first · One MP4 per song · 60 min total"
        : manualHint;
    };
    let recording = null;
    function queueStatus(r) {
      return r.limit ? "Song " + (r.clips.length + 1) + " / " + r.limit + " · " : "";
    }
    // Store compact, independent animation chunks. Decode only the next
    // few seconds during export, even for a long queue.
    function packSamples(r) {
      if (!r.samples.length) return;
      const raw = JSON.stringify(r.samples.map(({ art, ...sample }) => sample));
      const packed = new Response(
        new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip")),
      ).blob();
      packed.catch(() => {
        if (recording === r) {
          r.error = "Could not buffer animation.";
          r.ws.close();
        }
      });
      r.parts.push(packed);
      r.samples = [];
    }
    function closeClip(r) {
      packSamples(r);
      r.tagged=false;r.clips.push({ parts: r.parts, album: r.album || { cover: "none" } });
      r.parts = [];
      r.samples = [];
      r.art = undefined;
      r.album = null;
      r.opt = null;
      r.time = -Infinity;
      r.second = -1;
    }
    async function unpack(r) {
      const blob = await r.clip.parts[r.part++];
      const batch = JSON.parse(
        await new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).text(),
      );
      for (const sample of batch) sample.art = r.clip.album;
      return batch;
    }
    function stopRecording(auto = false) {
      const r = recording;
      if (!r || r.saving) return;
      clearInterval(r.monitor);
      r.saving = true;
      if (auto && isRunning())
        try {
          Promise.resolve(P.pause()).catch(() => {});
        } catch {}
      recordButton.disabled = true;
      recordButton.textContent = "Finishing…";
      if (r.start && r.ws.readyState === 1) {
        if (r.limit && (r.parts.length || r.samples.length)) closeClip(r);
        r.ws.send("stop");
      } else {
        r.error = "Recording cancelled.";
        r.ws.close();
      }
    }
    // A local helper tick is independent of Chromium's display refresh. Use it
    // only when the normal preview stops delivering frames. Never queue work
    // for old ticks if the renderer was busy.
    function recordTick(r, elapsed) {
      if (r.saving || !r.ready || r !== recording || !creator || el.hidden) return;
      const now = performance.now();
      if (Number.isFinite(elapsed)) {
        const candidate = now - elapsed;
        r.epoch = Math.min(r.epoch ?? candidate, candidate);
      }
      if (r.limit) watchQueue(r);
      if (!r.start || now - prev < 12) return;
      try {
        renderFrame(true);
      } catch (err) {
        if (!r.reported) {
          r.reported = true;
          console.warn("Prism recording clock", err);
        }
      }
    }
    const hiddenAnimations = new WeakMap();
    function advanceHiddenAnimation(anim, now) {
      if(S.creatorHost)return;
if (!document.hidden) {
        hiddenAnimations.delete(anim);
        return;
      }
      if (anim.playState === "finished" || anim.playState === "idle") return;
      let start = hiddenAnimations.get(anim);
      if (start === undefined) {
        start = now - (Number(anim.currentTime) || 0);
        hiddenAnimations.set(anim, start);
      }
      const end = anim.effect.getComputedTiming().endTime;
      anim.currentTime = Math.min(end, now - start);
    }
    function watchQueue(r) {
      if (recording !== r || r.saving || !r.ready || r.ws.readyState !== 1) return;
      const item = P.data?.item,
        playing = isRunning();
      const id = item?.uri;
      let pos;
      try {
        pos = Number(P.getProgress());
      } catch {
        pos = NaN;
      }
      if (!r.start) {
        if (!id || !playing) return;
        r.ws.send("begin");
        r.start = r.epoch = performance.now();
        r.id = id;
        r.uid = item.uid;
        r.position = pos;
        recordButton.dataset.live = "true";
        recordButton.textContent = "Stop & save";
        recordInfo.textContent = queueStatus(r) + "Recording";
      }
      if (!r.limit) return;
      const length = durationMs();
      const changed =
        id &&
        (id !== r.id ||
          (item.uid && r.uid && item.uid !== r.uid) ||
          (r.length > 1000 && r.position > r.length - 500 && pos < 300 && r.position - pos > 500));
      if (changed && performance.now() - r.start < 60) return;
      if (changed) {
        if (r.clips.length + 1 >= r.limit) return stopRecording(true);
        if (!r.samples.length && !r.parts.length) {
          r.id = id;
          r.uid = item.uid;
          r.position = pos;
          r.length = length;
          return;
        }
        closeClip(r);
        r.ws.send("mark");
        r.start = performance.now();
        r.cut = r.start - r.epoch;
        r.id = id;
        r.uid = item.uid;
        r.pausedAt = 0;
        r.length = r.position = 0;
        r.settle = performance.now() + 180;
        return;
      }
      if (!playing) {
        r.pausedAt ||= performance.now();
        if (r.length > 0 && r.position >= r.length - 500 && performance.now() - r.pausedAt > 1600)
          return stopRecording();
        return;
      }
      r.pausedAt = 0;
      if (!id || !Number.isFinite(pos) || performance.now() < r.settle) return;
      r.position = pos;
      if (length > 0) r.length = length;
      if (r.clips.length + 1 === r.limit && length > 0 && pos >= length - 25 && pos <= length + 200)
        return stopRecording(true);
    }
    recordButton.onclick = (event) => {
      if (!event.isTrusted) return;
      if (recording?.saving) {
        recording.error = "Export cancelled.";
        recording.ws.close();
        return;
      }
      if (recording) return stopRecording();
      if (!songCount.reportValidity()) return;
      const limit = Number(songCount.value);
      exportRate.disabled = songCount.disabled = true;
      recordButton.blur();
      const ws = new WebSocket("ws://127.0.0.1:17866/record");
      const r = (recording = {
        ws,
        fps: exportRate.value === "90" ? 90 : exportFPS,
        limit,
        clips: [],
        parts: [],
        index: 0,
        start: 0,
        second: -1,
      });
      recordButton.textContent = "Cancel";
      recordInfo.textContent = "Connecting to Prism…";
      const timeout = setTimeout(() => {
        if (!r.ready) ws.close();
      }, 10000);
      ws.onopen = () => ws.send((limit ? "queue" : "start") + (r.fps === 90 ? "90" : ""));
      ws.onerror = () => {};
      ws.onclose = () => {
        clearTimeout(timeout);
        clearInterval(r.monitor);
        r.drain?.();
        exportRate.disabled = songCount.disabled = false;
        if (recording !== r) return;
        recording = null;
        recordButton.disabled = false;
        recordButton.textContent = "Record MP4";
        delete recordButton.dataset.live;
        recordInfo.textContent = r.error || r.result || "Recorder disconnected. Start Spotify + Prism.";
      };
      ws.onmessage = ({ data }) => {
        if (data.startsWith("clock:")) {
          const elapsed = Number(data.slice(6));
          recordTick(r, elapsed >= 0 ? elapsed : null);
          return;
        }
        if (data.startsWith("cut:")) {
          r.cut = (Number(data.slice(4)) * 1000) / r.fps;
          return;
        }
        if (data.startsWith("timeline:")) {
          r.timeline = JSON.parse(data.slice(9));
          return;
        }
        if (data.startsWith("encoder:")) {
          r.encoder = data.slice(8);
          return;
        }
        if (data.startsWith("ack:")) {
          r.ack = Number(data.slice(4));
          r.drain?.();
          return;
        }
        if (data === "limit") {
          stopRecording(true);
          return;
        }
        if (data.startsWith("saved:")) {
          r.timeline = [];
          r.clips[r.index++] = null;
          return;
        }
        if (data.startsWith("render:")) {
          clearInterval(r.monitor);
          r.sent = r.ack = 0;
          if (r.limit) {
            r.clip = r.clips[r.index];
            r.part = 0;
          }
          r.saving = true;
          recordButton.textContent = "Cancel export";
          recordButton.disabled = false;
          recordInfo.textContent = "Rendering " + r.fps + " fps · 0%";
          exportPortrait(r, Number(data.slice(7))).catch((err) => {
            if (r.error || recording !== r) return;
            console.error("Prism export", err);
            r.error = "Render failed.";
            ws.close();
          });
          return;
        }
        if (data !== "ready") {
          if (data === "Encoding MP4…") {
            r.saving = true;
            recordButton.disabled = true;
            recordButton.textContent = data;
          } else r.result = data;
          recordInfo.textContent = data;
          return;
        }
        r.ready = true;
        if (r.limit) {
          recordInfo.textContent = "Armed · Press Play to start";
          r.monitor = setInterval(() => watchQueue(r), 25);
        } else {
          r.start = r.epoch = performance.now();
          recordButton.dataset.live = "true";
          recordButton.textContent = "Stop & save";
        }
        r.samples = [];
        r.ack = r.sent = 0;
initPortrait(r);
      };
    };
    // Only the portrait subtree is serialized. Skip the desktop skin and keyframes
    // (animated styles have already been sampled) on every SVG decode.
    function initPortrait(r){
        r.style =
          portraitStyles() +
          " #prism.creator, #prism.creator .creator-frame{position:absolute!important;inset:0!important;transform:none!important;background:transparent!important} #prism *{animation:none!important;transition:none!important;will-change:auto!important} #prism .hero{text-rendering:geometricPrecision} #prism .mist{display:none!important}";
        r.prefix =
          "data:image/svg+xml;charset=utf-8," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><foreignObject width="1080" height="1920"><div xmlns="http://www.w3.org/1999/xhtml"><style><![CDATA[' +
              r.style +
              "]]></style>",
          );
}
function portraitStyles() {
      if (!css.sheet) return css.textContent;
      return Array.from(css.sheet.cssRules)
        .filter(
          (rule) =>
            !(rule instanceof CSSKeyframesRule) &&
            (!rule.selectorText ||
              !(rule.selectorText.includes("#main") && !rule.selectorText.includes("#prism"))),
        )
        .map((rule) => rule.cssText)
        .join("\n");
    }
    // Serialize only Prism's own foreground. The preview scale, controls, desktop
    // and any other applications are outside the exported image.
    function capturePortrait(displayTime) {
      const r = recording;
      if (!r?.opt || r.saving || r.ws.readyState !== 1 || (r.limit && r.id !== r.opt.key)) return;
      const sampledAt = performance.now();
      const time = Math.max(0, sampledAt - r.epoch - (r.cut || 0));
      if (time - r.time < 700 / r.fps && r.lastCue === oldWord?.start && r.lastWord === hero.textContent)
        return;
      r.lastCue = oldWord?.start;
      r.lastWord = hero.textContent;
      r.time = time;
      try {
        const seconds = Math.floor(time / 1000);
        if (seconds !== r.second) {
          r.second = seconds;
          recordInfo.textContent =
            queueStatus(r) +
            Math.floor(seconds / 60) +
            ":" +
            String(seconds % 60).padStart(2, "0") +
            " · Recording Spotify audio";
        }
        if (r.art !== art) {
          r.art = art;
          const album = (r.album = { cover: "none" });
          if (art) {
            const image = new Image();
            image.crossOrigin = "anonymous";
            image.src = q("img").src;
            image.onload = () => {
              if (recording !== r || image.src !== q("img").src) return;
              try {
                const tile = document.createElement("canvas");
                tile.width = tile.height = Math.min(1080, image.naturalWidth);
                const artCtx = tile.getContext("2d");
                artCtx.imageSmoothingQuality = "high";
                artCtx.drawImage(image, 0, 0, tile.width, tile.height);
                album.cover = "url(" + tile.toDataURL("image/jpeg", 0.98) + ")";
              } catch {}
            };
          }
        }
        const wrapper = el.cloneNode(false),
          frame = portrait.cloneNode(false);
        wrapper.append(frame);
        for (const key of ["--ice", "--ink"])
          wrapper.style.setProperty(key, root.style.getPropertyValue(key));
        wrapper.style.setProperty("--art", "none");
        if (!r.brand) {
          const shell = wrapper.cloneNode(false);
          shell.append(frame.cloneNode(false));
          shell.firstElementChild.append(promo.cloneNode(true));
          r.brand = new XMLSerializer().serializeToString(shell) + "</div></foreignObject></svg>";
        }
        for (const layer of portrait.children) {
          if (layer === promo) continue;
          if (layer.matches(".mist")) continue;
          if (!(layer instanceof HTMLCanvasElement)) {
            const copy = layer.cloneNode(true);
            frame.append(copy);
            for (const anim of layer.getAnimations({ subtree: true })) {
              advanceHiddenAnimation(anim, sampledAt);
              const node = anim.effect?.target;
              if (!node || !node.isConnected) continue;
              const indices = [];
              let current = node;
              while (current && current !== layer) {
                indices.push(Array.prototype.indexOf.call(current.parentNode.children, current));
                current = current.parentNode;
              }
              if (!current) continue;
              const clone = indices.reverse().reduce((p, i) => p.children[i], copy);
              const computed = getComputedStyle(node);
              for (const prop of ["opacity", "transform", "filter"])
                clone.style.setProperty(prop, computed[prop], "important");
            }
          }
        }

        const svg = new XMLSerializer().serializeToString(wrapper) + "</div></foreignObject></svg>";
        const style = getComputedStyle(cv),
          light = q(".light");
        r.samples.push({
          time,
          svg,
          word: hero.textContent,
          cue: oldWord?.start,
          onset:
            Number.isFinite(oldWord?.start) && Number.isFinite(displayTime)
              ? time - 1000 * (displayTime - oldWord.start)
              : null,
          art: r.album || { cover: "none" },
          opt: r.opt,
          opacity: Number(style.opacity),
          screen: style.mixBlendMode === "screen",
          light: light ? Number(getComputedStyle(light).opacity) : 0,
        });
        if (!r.offline && !r.tagged && /^spotify:track:[A-Za-z0-9]{22}$/.test(uri)){r.ws.send("track:"+uri.slice(14)+":"+Math.max(0,Math.round((displayTime||0)*1000-time)));r.tagged=true;}
if (r.limit && r.samples.length >= 60) packSamples(r);
      } catch {
        r.error = "Unable to sample the portrait.";
        r.ws.close();
      }
    }
    // Interpolate only CSS motion inside identical elements. Never blend lyric
    // strings, timestamps, SVG artwork, or two different scenes together.
    function selectOverlay(x, y, ms, mix, interpolate) {
      if (x === y || x.opt.key !== y.opt.key) return x.svg;
      if (x.word !== y.word || x.cue !== y.cue) {
        // Use the same cue boundary the player used, including repeated words.
        // After seeks or gaps the midpoint avoids a systematic one-frame delay.
        const at =
          Number.isFinite(y.onset) && y.onset >= x.time - 2 && y.onset <= y.time
            ? y.onset
            : (x.time + y.time) / 2;
        return ms >= at ? y.svg : x.svg;
      }
      if (
        x.svg !== y.svg &&
        mix >= 0.5 &&
        x.svg.replace(/<[^>]+>/g, "") !== y.svg.replace(/<[^>]+>/g, "")
      )
        return y.svg;
      return interpolate(mix);
    }
    // Symmetric filtering in transform space removes one-frame camera spikes
    // without blending pixels or shifting word boundaries. Never average across
    // a pause, a change of word, or a cut to another look.
    function stablePose(prev, sample, next) {
      if (
        !prev ||
        !next ||
        prev.cue !== sample.cue ||
        next.cue !== sample.cue ||
        prev.word !== sample.word ||
        next.word !== sample.word
      )
        return sample.svg;
      if (
        [prev, next].some(
          (p) =>
            p.opt.name !== sample.opt.name ||
            p.opt.theme !== sample.opt.theme ||
            p.opt.key !== sample.opt.key,
        )
      )
        return sample.svg;
      const span = next.time - prev.time;
      if (span <= 0 || span > 52 || prev.time >= sample.time || next.time <= sample.time)
        return sample.svg;
      const t = (sample.time - prev.time) / span;
      const pattern =
        /transform: translate3d\([^;"]+?\) rotateZ\([^;"]+?\) rotateY\([^;"]+?\) rotateX\([^;"]+?\) scale\([^;"]+?\)/;
      const a = prev.svg.match(pattern)?.[0],
        b = sample.svg.match(pattern)?.[0],
        c = next.svg.match(pattern)?.[0];
      if (!a || !b || !c) return sample.svg;
      const number = /-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi;
      const left = a.match(number).map(Number),
        right = c.match(number).map(Number);
      let k = 0;
      const stable = b.replace(number, (n) => {
        const expected = left[k] * (1 - t) + right[k] * t;
        k++;
        return Number.isFinite(expected) ? String(+n + (expected - n) * 0.42) : n;
      });
      return sample.svg.replace(b, stable);
    }
    function motionPair(left, right) {
      if (left === right) return () => left;
      // Match properties inside each element. When a letter finishes its animation
      // it loses its inline matrix, but its neighbours must keep moving.
      const parts = (s) => s.split(/(<[^>]+>)/g);
      const a = parts(left),
        b = parts(right);
      if (a.length !== b.length) return (t) => (t < 0.5 ? left : right);
      const number = /-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi;
      const property = /((?:transform|opacity|filter|--kick|--blast|--turn):\s*[^;"]+)/g;
      const edits = [];
      for (let i = 1; i < a.length; i += 2) {
        if (a[i] === b[i]) continue;
        const identity = (tag) => tag.replace(/ style="[^"]*"/g, "");
        if (identity(a[i]) !== identity(b[i])) continue;
        const tokens = a[i].split(property),
          target = b[i].split(property);
        for (let j = 1; j < tokens.length; j += 2) {
          const start = tokens[j],
            key = start.slice(0, start.indexOf(":") + 1);
          let to = target.find((item, k) => k % 2 && item.startsWith(key));
          if (start === to) continue;
          if (!to && a[i].startsWith("<span") && key === "transform:") {
            if (start.includes("matrix3d("))
              to = "transform: matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1) !important";
            else if (start.includes("matrix(")) to = "transform: matrix(1,0,0,1,0,0) !important";
          }
          const shape = (v) => v.replace(number, "#").replace(/\s/g, "");
          if (!to || shape(start) !== shape(to)) continue;
          const end = to.match(number)?.map(Number);
          if (end) edits.push({ i, j, tokens, start, end });
        }
      }
      return (mix) => {
        if (mix <= 0) return left;
        if (mix >= 1) return right;
        for (const { i, j, tokens, start, end } of edits) {
          let k = 0;
          tokens[j] = start.replace(number, (n) => String(+n + (end[k++] - n) * mix));
          a[i] = tokens.join("");
        }
        return a.join("");
      };
    }
    // created by prism.macroworks.co.uk
    // Keep one ordered simulation per clip. Paint ahead while Chromium lays out
    // the lyrics and the encoder consumes earlier frames.
    function portraitBackground(W, H) {
      const scene = new OffscreenCanvas(W, H),
        context = scene.getContext("2d"),
        waves = makeWaves(scene),
        field = makeArena(scene),
        space = makeDepth(scene),
        season = seasons(scene),
        light = new OffscreenCanvas(W, H),
        frozen = new OffscreenCanvas(W, H),
        output = new OffscreenCanvas(W, H),
        ctx = output.getContext("2d", { alpha: false });
      let shader,
        last,
        change = -Infinity;
      try {
        shader = makeLight(light);
      } catch {}
      return {
        draw({ o, ms, opacity, screen, glow }) {
          if (last && last !== o.name) {
            const f = frozen.getContext("2d");
            f.clearRect(0, 0, W, H);
            f.drawImage(scene, 0, 0);
            change = ms;
          }
          last = o.name;
          ctx.fillStyle = "#08091a";
          ctx.fillRect(0, 0, W, H);
          if (shader && o.theme === "prism" && glow) {
            shader(W, H, o.dt, o.bass, o.hit, o.impact, o.high, o.soft, o.name, o.a, o.b);
            ctx.globalAlpha = glow;
            ctx.drawImage(light, 0, 0, W, H);
          }
          renderScene(context, waves, field, space, season, o);
          ctx.globalAlpha = opacity;
          ctx.globalCompositeOperation = screen ? "screen" : "source-over";
          ctx.drawImage(scene, 0, 0);
          if (ms - change < 260) {
            ctx.globalAlpha = opacity * (1 - (ms - change) / 260);
            ctx.drawImage(frozen, 0, 0);
          }
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = 1;
          return output.transferToImageBitmap();
        },
        close() {
          light.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
        },
      };
    }
    function exportWorker() {
      let painter;
      self.onmessage = ({ data }) => {
        painter ??= portraitBackground(data.w, data.h);
        const bitmap = painter.draw(data);
        self.postMessage(bitmap, [bitmap]);
      };
    }
    function exportPainter(w, h) {
      let worker, local, watch;
      const waiting = [];
      function fallback() {
        clearTimeout(watch);
        worker?.terminate();
        worker = null;
        for (const { resolve, reject, data } of waiting.splice(0)) {
          try {
            local ??= portraitBackground(w, h);
            resolve(local.draw(data));
          } catch (error) {
            reject(error);
          }
        }
      }
      function watchdog() {
        clearTimeout(watch);
        if (waiting.length) watch = setTimeout(fallback, 8000);
      }
      try {
        const source = [
          '"use strict";const kinetic=' + JSON.stringify(kinetic) + ";",
          scratchCanvas,
          makeWaves,
          makeArena,
          makeDepth,
          kineticFrame,
          seasons,
          renderScene,
          makeLight,
          portraitBackground,
          exportWorker,
          "let randomSeed=42;Math.random=()=>((randomSeed=Math.imul(1664525,randomSeed)+1013904223>>>0)/4294967296);exportWorker();",
        ].join("\n");
        const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
        try {
          worker = new Worker(url, { name: "Prism offline effects" });
        } finally {
          URL.revokeObjectURL(url);
        }
        worker.onmessage = ({ data }) => {
          const item = waiting.shift();
          if (item) item.resolve(data);
          else data.close();
          watchdog();
        };
        worker.onerror = worker.onmessageerror = fallback;
      } catch {
        fallback();
      }
      return {
        draw(data) {
          return new Promise((resolve, reject) => {
            waiting.push({ data, resolve, reject });
            if (!worker) return fallback();
            if (waiting.length === 1) watchdog();
            try {
              worker.postMessage({ ...data, w, h });
            } catch {
              fallback();
            }
          });
        },
        close() {
          clearTimeout(watch);
          worker?.terminate();
          local?.close();
          for (const item of waiting.splice(0)) item.reject(Error("Export closed"));
        },
      };
    }
    // Keep the rendered surface on the GPU when the embedded browser supports H.264.
    // The first real frame doubles as the hardware test. Before it succeeds we can
    // safely switch to the FFmpeg path without losing a frame.
    async function creatorEncoder(r, width, height) {
      const fps = r.fps || exportFPS;
      if (!globalThis.VideoEncoder || !globalThis.VideoFrame) return null;
      const config = {
        codec: r.fps === 90 ? "avc1.640033" : "avc1.64002A",
        width,
        height,
        framerate: fps,
        bitrate: r.fps === 90 ? 87000000 : 58000000,
        bitrateMode: "constant",
        hardwareAcceleration: "prefer-hardware",
        latencyMode: "realtime",
        avc: { format: "annexb" },
      };
      let encoder,
        failure,
        delivered = 0;
      const timestamp = (i) => Math.round((i * 1000000) / fps);
      try {
        if (!(await VideoEncoder.isConfigSupported(config)).supported) return null;
        encoder = new VideoEncoder({
          error: (e) => {
            failure = e;
          },
          output: (chunk) => {
            if (failure) return;
            if (chunk.timestamp !== timestamp(delivered) || r.ws.readyState !== 1) {
              failure = new Error("Missing or reordered export frame");
              return;
            }
            const packet = new Uint8Array(chunk.byteLength);
            chunk.copyTo(packet);
            r.ws.send(packet);
            delivered++;
          },
        });
        encoder.configure(config);
      } catch {
        return null;
      }
      return {
        async write(canvas, i) {
          const frame = new VideoFrame(canvas, {
            timestamp: timestamp(i),
            duration: timestamp(i + 1) - timestamp(i),
            alpha: "discard",
          });
          try {
            encoder.encode(frame, { keyFrame: i % (2 * fps) === 0 });
          } finally {
            frame.close();
          }
          if (i === 0 || encoder.encodeQueueSize >= 12 || i - delivered >= 16) {
            await encoder.flush();
            if (delivered !== i + 1) throw Error("Incomplete video input");
          }
          if (failure) throw failure;
        },
        async finish(n) {
          await encoder.flush();
          if (failure || delivered !== n) throw failure || Error("Incomplete export");
        },
        close() {
          if (encoder.state !== "closed") encoder.close();
        },
      };
    }
    // Both sides refer to the same sample cuts, with no cumulative frame rounding.
    function replayClock(timeline) {
      let next = 0,
        offset = 0;
      return (elapsed) => {
        while (next < timeline.length && elapsed >= timeline[next][0]) {
          const [at, resume] = timeline[next++];
          offset = resume - at;
        }
        return elapsed + offset;
      };
    }
    async function exportPortrait(r, total) {
      if (r.limit) r.samples = await unpack(r);
      if (!r.samples.length || !Number.isInteger(total) || total < 1 || total > 3605 * r.fps)
        throw Error();
      const sourceAt = replayClock(r.timeline || []);
      const W = 1080,
        H = 1920,
        effects = exportPainter(W, H);
      const badge = new OffscreenCanvas(W, H);
      const brand = new Image();
      brand.src = r.prefix + encodeURIComponent(r.brand);
      const brandReady = brand.decode().then(() => badge.getContext("2d").drawImage(brand, 0, 0));
      brandReady.catch(() => {});
      let gpu = r.preview||r.software ? null : await creatorEncoder(r,W,H);
      const buffers = Array.from({ length: 9 }, () => new OffscreenCanvas(W, H));
      const jobs = [];
      let visualTime, priorSource, priorSample, nextSample, nextSvg;
      let cursor = 0,
        previous = -1,
        foreground;
      let lastCover, encodedCover, cachedOverlay, cachedSVG;
      async function composite(canvas, svg, cover, background,frameIndex) {
        if (lastCover !== cover) {
          lastCover = cover;
          cachedSVG = null;
          encodedCover = encodeURIComponent("--art: " + cover + ";");
        }
        if (cachedSVG !== svg || !cachedOverlay) {
          cachedSVG = svg;
          const image = new Image();
          image.src =
            r.prefix + encodeURIComponent(svg).replace("--art%3A%20none%3B", () => encodedCover);
          cachedOverlay = image.decode().then(() => image);
        }
        const cachedOverlayForFrame = cachedOverlay;
        cachedOverlayForFrame.catch(() => {});
        const bitmap = await background;
        try {
          const ctx = canvas.getContext("2d", { alpha: false });
          ctx.drawImage(bitmap, 0, 0);
          const overlay = await cachedOverlayForFrame;
          ctx.drawImage(overlay, 0, 0);
          await brandReady;
          ctx.drawImage(badge, 0, 0);
if(r.offline&&!r.preview){S.creatorHost.inspect(canvas,frameIndex);r.maps??=[];r.maps[frameIndex]=canvas.signature;}
        } finally {
          bitmap.close();
        }
        return gpu || r.preview ? canvas : canvas.convertToBlob({ type: "image/jpeg", quality: 0.97 });
      }
      const send = async () => {
        let frame = await jobs.shift();if(r.preview){r.preview.show(frame);return;}if(r.offline){r.ws.send(r.maps[r.sent]);delete r.maps[r.sent]}
        if (!frame || r.ws.readyState !== 1) throw Error();
        while (r.ws.bufferedAmount > 4000000 || r.sent - r.ack >= 12) {
          await new Promise((done) => {
            const timer = setTimeout(done, 8);
            r.drain = () => {
              clearTimeout(timer);
              done();
            };
          });
          r.drain = null;
          if (r.ws.readyState !== 1) throw Error();
        }
        if (gpu) {
          try {
            await gpu.write(frame, r.sent);
          } catch (error) {
            if (r.sent || r.ws.readyState !== 1) throw error;
            gpu.close();
            gpu = null;
          }
        }
        if (!gpu) {
          if (frame instanceof OffscreenCanvas)
            frame = await frame.convertToBlob({ type: "image/jpeg", quality: 0.97 });
          r.ws.send(frame);
        }
        r.sent++;
        if (r.sent % 6 === 0 || r.sent === total)
          recordInfo.textContent =
            (r.limit ? "Song " + (r.index + 1) + " / " + r.clips.length + " · " : "") +
            ((r.encoder || "Rendering") + " · " + r.fps + " fps · ") +
            Math.floor((r.sent * 100) / total) +
            "%";
      };
      try {
        for (let i = 0; i < total; i++) {
          if (r.ws.readyState !== 1) throw Error();
          if(r.offline&&i>0)r.step(i);
const elapsed = r.preview?r.preview.ms:(i * 1000) / r.fps,
            ms = sourceAt(elapsed);
          while (
            r.limit &&
            r.part < r.clip.parts.length &&
            (cursor >= r.samples.length - 2 || r.samples.at(-1).time <= ms)
          ) {
            if (cursor) priorSample = r.samples[cursor - 1];
            r.samples = r.samples.slice(cursor).concat(await unpack(r));
            cursor = 0;
            previous = -1;
          }
          // The live DOM is sampled after transport updates. Use the nearest sample for hard cuts.
          while (cursor + 1 < r.samples.length && r.samples[cursor + 1].time <= ms) cursor++;
          const x = r.samples[cursor],
            y = r.samples[cursor + 1] || x;
          const same =
            y.time - x.time < 160 &&
            x.opt.key === y.opt.key &&
            x.opt.name === y.opt.name &&
            x.opt.theme === y.opt.theme;
          const mix =
            x === y || !same
              ? 0
              : Math.min(1, Math.max(0, (ms - x.time) / Math.max(0.01, y.time - x.time)));
          if (r.offline || cursor !== previous) {
            previous = cursor;
            const left =
              nextSample === x ? nextSvg : stablePose(r.samples[cursor - 1] || priorSample, x, y);
            nextSample = y;
            nextSvg = stablePose(x, y, r.samples[cursor + 2]);
            foreground = motionPair(left, same ? nextSvg : left);
          }
          const o = { ...x.opt, dt: 1 / r.fps };
          for (const key of ["bass", "hit", "high", "level", "impact", "drop"])
            o[key] += (y.opt[key] - o[key]) * mix;
          o.t +=
            same && x !== y && Math.abs(y.opt.t - o.t) < 0.5
              ? (y.opt.t - o.t) * mix
              : (ms - x.time) / 1000;
          // Drive the camera on the export clock. A pause, seek or slow UI callback
          // cannot send the background backwards or produce a one-frame fast forward.
          if (visualTime === undefined) visualTime = o.t;
          else {
            const delta = o.t - priorSource;
            const speed = Math.abs(delta - o.dt) < o.dt * 0.7 ? delta : o.dt;
            visualTime += 0.8 * o.dt + 0.2 * speed;
          }
          priorSource = o.t;
          o.t = visualTime;
          const canvas = buffers[i % buffers.length];
          const svg = selectOverlay(x, y, ms, mix, foreground);
          const cover =
            ["parallax", "sleeve", "poster", "orbit"].includes(o.name) || svg.includes("at-rest")
              ? x.art.cover
              : "none";
          const background = effects.draw({
            o,
            ms: elapsed,
            opacity: x.opacity,
            screen: x.screen,
            glow: x.light,
          });
          const job = composite(canvas,svg,cover,background,i);
          job.catch(() => {});
          jobs.push(job);
          if (jobs.length === buffers.length) await send();
        }
        while (jobs.length) await send();
        if (gpu) await gpu.finish(total);
      } finally {
        gpu?.close();
        effects.close();
      }
    }

    function refreshCreator(save = false) {
      const o = creatorOptions;
      for (const [key, field] of Object.entries(creatorFields)) {
        if (field.type === "checkbox") field.checked = o[key];
        else if (field.value !== o[key]) field.value = o[key];
      }
      for (const key of ["mark", "github", "site"])
        promo.querySelector(".creator-" + key).hidden = !o[key];
      portrait.classList.toggle("no-line", !o.line);
      const head = promo.querySelector(".creator-head");
      head.hidden = !o.headline;
      promo.style.setProperty("--creator-accent", creatorColors[o.accent]);
      for (const [index, copy] of [o.first, o.second].entries()) {
        const node = head.children[index];
        node.textContent = copy;
        node.style.fontSize = (index ? 108 : 85) + "px";
        if (creator && o.headline && node.scrollWidth > node.clientWidth && node.clientWidth) {
          node.style.fontSize =
            Math.floor(((index ? 108 : 85) * (node.clientWidth - 36)) / (node.scrollWidth - 36)) + "px";
        }
      }
      if (save)
        try {
          localStorage.setItem(creatorKey, JSON.stringify(o));
        } catch {}
    }
    function currentLook() {
      return (creator && creatorOptions.look) || view;
    }
    const leaveCreator = document.createElement("button");
    leaveCreator.className = "leave-creator";
    leaveCreator.textContent = "Exit Creator · C";
    leaveCreator.onclick = () => setCreator(false);
    el.append(portrait, leaveCreator);
    const creatorRow = document.createElement("label");
    creatorRow.innerHTML = 'Creator Mode · 9:16<input class="creator-switch" type="checkbox">';
    panel.prepend(creatorRow);
    const creatorSwitch = creatorRow.querySelector("input");
    creatorSwitch.onchange = () => setCreator(creatorSwitch.checked);
    let creator = false;
    function fitCreator() {
      if (!creator) return;
      const scale = Math.min(innerWidth / 1080, innerHeight / 1920);
      portrait.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
      leaveCreator.hidden = innerWidth - 1080 * scale < 320;
    }
    window.addEventListener("resize", fitCreator);
    function setCreator(enabled) {
      if (creator === enabled) return;
      if (!enabled) stopRecording();
      menu(false);
      creator = creatorSwitch.checked = enabled;
      creatorSwitch.blur();
      el.classList.toggle("creator", enabled);
      portrait.hidden = !enabled;
      if (enabled) {
        const layers = Array.from(el.children).filter((node) =>
          node.matches(
            ".mist,canvas,.scene,.caption,.ghost,.halo,.deck,.shutter,.guide,.prism-rest,.prism-count",
          ),
        );
        portrait.append(...layers, promo);
        refreshCreator();
        fitCreator();
      } else {
        promo.remove();

        el.prepend(...portrait.children);
      }
      for (const layer of [wing, dissolve]) layer.getAnimations().forEach((x) => x.cancel());
      camera = origin = null;
      sizeKey = "";
      oldWord = undefined;
      lastDraw = -1;
      painter.reset();
      wake();
    }
    css.textContent += `
#prism .leave-creator,#prism .creator-frame[hidden]{display:none!important}
#prism.creator{background:#070810!important;cursor:default}
#prism.creator.idle{cursor:none}
#prism.creator:not(.idle) .leave-creator:not([hidden]){position:absolute;display:block!important;top:18px;left:15px;z-index:12;padding:9px 13px;color:white;background:#161821;border:1px solid #ffffff32;border-radius:22px;font:600 13px Arial}
#prism.creator :is(header,footer,.prism-brand,.prism-offline,.prism-release,.prism-resumed,.prism-volume-toast,.prism-fps){display:none!important}
#prism .creator-frame{position:absolute;left:50%;top:50%;width:1080px;height:1920px;overflow:hidden;isolation:isolate;container-type:size;transform-origin:center;background:#050610}
#prism .creator-tools{display:none}
#prism.creator{--gutter:calc((100vw - 56.25vh)/2);background:radial-gradient(ellipse at 50% 45%,#171a2c,#090a10 75%)!important}
#prism.creator .creator-tools{position:absolute;z-index:14;top:50%;transform:translate(-50%,-50%);box-sizing:border-box;width:min(290px,calc(var(--gutter) - 36px));padding:clamp(16px,1.6vw,26px);max-height:calc(100vh - 126px);overflow-y:auto;color:#e5e7f2;background:linear-gradient(145deg,#191c28,#11131c);border:1px solid #ffffff17;box-shadow:0 24px 64px #0003;border-radius:22px;font:500 14px/1.4 "Segoe UI",sans-serif;text-align:left;cursor:auto}
@media(min-aspect-ratio:10/9) and (min-width:760px){#prism.creator .creator-tools{display:block}}
#prism.creator .creator-left{left:calc(var(--gutter)/2)}
#prism.creator .creator-right{left:calc(100% - var(--gutter)/2)}
#prism.creator .creator-eyebrow{font:750 10px/1.4 "Segoe UI",sans-serif;letter-spacing:1.7px;color:#9ce8ff}
#prism.creator .creator-label{font:750 24px/1.3 "Segoe UI",sans-serif;color:white;letter-spacing:-.7px;margin:4px 0 18px}
#prism.creator .creator-tools label{cursor:pointer;display:block}
#prism.creator .creator-left label{display:flex;gap:10px;justify-content:space-between;align-items:center;min-height:45px;border-top:1px solid #ffffff12}
#prism.creator .creator-tools input[type=checkbox]{appearance:auto;accent-color:#8be5ff;width:18px;height:18px;cursor:pointer;margin:0}
#prism.creator .creator-right label{margin-top:12px;color:#bdc2d6;font-size:12px;font-weight:600}
#prism.creator .creator-tools :is(input[type=text],select){display:block;box-sizing:border-box;width:100%;min-width:0;font:500 14px "Segoe UI",sans-serif;padding:9px 10px;background:#090b13;color:#fff;border:1px solid #ffffff24;border-radius:10px;margin-top:5px;color-scheme:dark;user-select:text}
#prism.creator .creator-tools :focus-visible{outline:2px solid #92ecff;outline-offset:2px}
#prism.creator .creator-tools button{width:100%;background:#ffffff0a;border:1px solid #ffffff1f;padding:10px 4px;font:600 12px "Segoe UI",sans-serif;color:#cdd2e5;border-radius:10px;margin-top:14px}
#prism.creator .creator-tools button:hover{background:#ffffff19;color:white}
#prism .creator-copy{position:absolute;inset:0;z-index:20;pointer-events:none;text-align:center;color:white;font-family:Arial,sans-serif;text-shadow:0 5px 26px #030316b0,0 1px 5px #03031688;background:linear-gradient(#06081752,transparent 28%,transparent 70%,#06081759)}
#prism .creator-copy [hidden],#prism.creator .creator-frame.no-line .caption{display:none!important}
#prism .creator-top,#prism .creator-bottom{position:absolute;left:6%;width:88%;display:flex;align-items:center;flex-direction:column}
#prism .creator-top{top:7%;gap:31px}
#prism .creator-mark{display:flex;align-items:center;gap:14px;font-size:32px;font-weight:900;line-height:1;letter-spacing:6px}
#prism .creator-mark svg{width:56px;height:56px;filter:drop-shadow(0 4px 14px #0005)}
#prism .creator-head{width:100%;line-height:1.02;letter-spacing:-.045em;font-weight:900;white-space:nowrap}
#prism .creator-head div,#prism .creator-head em{display:block;letter-spacing:-.045em;padding:0 18px}
#prism .creator-head em{color:var(--creator-accent);font-style:italic}
#prism .creator-bottom{top:80.5%;gap:14px}
#prism .creator-github{font-size:51px;font-weight:850;letter-spacing:-1.6px;line-height:1.1;display:flex;align-items:center;gap:18px}
#prism .creator-github svg{width:61px;height:61px;fill:currentColor;filter:drop-shadow(0 3px 9px #0006)}

#prism .creator-site{color:var(--creator-accent);font:700 45px/1.2 Arial,sans-serif;letter-spacing:-.8px;text-shadow:0 2px 9px #000,0 2px 25px #0007}
#prism .creator-site u{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:8px}
#prism .creator-site span{display:block;margin-top:20px;font:600 32px/1.15 Arial,sans-serif;letter-spacing:-.4px;color:#fffffff0}
#prism.creator .creator-tools .creator-record{background:#fafaff;color:#181925;border:0;font-size:14px;display:flex;justify-content:center;align-items:center;gap:9px;margin-top:12px}
#prism.creator .creator-record:before{content:"";width:10px;height:10px;border-radius:50%;background:#ed2952}
#prism.creator .creator-tools .creator-record[data-live]{background:#db1746;color:white}
#prism.creator .creator-record[data-live]:before{background:white;border-radius:2px}
#prism.creator .creator-tools .creator-record:hover{filter:brightness(.92)}
#prism .creator-songs{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:16px 0 2px;font:600 13px "Segoe UI",sans-serif;color:#e3e9ff;flex-wrap:wrap}
#prism .creator-songs input{width:82px;box-sizing:border-box;padding:7px 5px 7px 9px;color:white;background:#090d19;border:1px solid #ffffff32;border-radius:9px;font:600 13px "Segoe UI",sans-serif;color-scheme:dark}
#prism .creator-songs input::placeholder{color:#aeb6ce}
#prism .creator-status{font:500 12px/1.45 "Segoe UI",sans-serif;color:#bcc2d9;overflow-wrap:anywhere;text-align:center;margin-top:8px}

#prism.creator .creator-frame .prism-count{top:3%!important}
    #prism.creator .creator-frame .scene{inset:0!important}
#prism.creator .creator-frame .line.phrase{width:76cqw!important;white-space:normal;text-wrap:balance;overflow-wrap:anywhere}
#prism.creator .creator-frame .caption{box-sizing:border-box;top:61.8%!important;bottom:auto!important;left:7%!important;right:7%!important;width:auto!important;text-align:center;font:750 var(--creator-caption,38px)/1.24 Arial,sans-serif!important;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;max-height:none;transform:none;padding:8px 12px}
#prism.creator .creator-frame .line.phrase .hero:before,#prism.creator .creator-frame .line.phrase .hero:after{display:none!important}
#prism.creator:is([data-edit=echo],[data-edit=supernova]) .creator-frame .scene{inset:-5% 0 0!important}
#prism.creator .creator-frame .caption{overflow-wrap:anywhere!important;white-space:normal!important}
#prism.creator:is([data-edit=echo],[data-edit=supernova]) .creator-frame .caption{top:64%!important}
#prism.creator .creator-frame .ghost{display:none}
#prism.creator .creator-frame .guide{box-shadow:inset 0 0 12cqw #0006}
#prism.creator .creator-frame .prism-count{top:8%;bottom:auto;font-size:30px}
#prism.creator .creator-frame .halo{width:80cqw;height:80cqw}
#prism.creator[data-edit=poster] .creator-frame .halo{width:77cqw;height:96cqw}
#prism.creator[data-edit=sleeve] .creator-frame .halo,#prism.creator.at-rest .creator-frame .halo{width:32cqw;height:32cqw;left:50%;top:36%;box-shadow:0 24px 74px #0008,14px 14px rgba(var(--ink),.6),28px 28px rgba(var(--ice),.2)}
#prism.creator[data-edit=sleeve] .creator-frame .scene{inset:9% 0 0!important}
#prism.creator .creator-frame .rest-stack{left:8%;right:8%;top:56%}
#prism.creator .creator-frame .rest-title{font-size:var(--portrait-title,66px)!important}
#prism.creator .rest-bars{gap:12px;margin-top:32px}
#prism.creator .rest-bars i{width:16px;height:60px}
#prism.creator .creator-frame .deck{inset:0!important}
`;
    const capRow = document.createElement("label");
    capRow.className = "cap-row";
    capRow.textContent = "FPS cap";
    const capPicker = document.createElement("select");
    capPicker.setAttribute("aria-label", "FPS cap");
    for (const rate of rates) {
      const option = document.createElement("option");
      option.value = String(rate);
      option.textContent = rate + " FPS";
      capPicker.append(option);
    }
    capPicker.value = String(cap);
    capPicker.onchange = () => {
      cap = Number(capPicker.value);
      deadline = sampleStart = 0;
      localStorage.setItem("prism-fps-cap", String(cap));
      capPicker.blur();
      wake();
    };
    capRow.append(capPicker);
    panel.append(capRow);
    function refreshDev() {
      el.classList.toggle("developer", dev.checked);
    }
    dev.checked = false;
    refreshDev();
    dev.onchange = () => {
      refreshDev();
    };
    function fmt(ms) {
      let s = Math.max(0, Math.floor(ms / 1000) || 0);
      return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    }
    function fillRange(node) {
      node.style.setProperty("--fill", (100 * node.value) / Math.max(1, node.max) + "%");
    }
    seek.oninput = () => {
      dragging = true;
      fillRange(seek);
      q(".elapsed").textContent = fmt(+seek.value);
      wake();
    };
    seek.onchange = () => {
      dragging = false;
      P.seek(Math.max(1, +seek.value));
      wake();
    };
    seek.onpointercancel = seek.onblur = () => {
      dragging = false;
    };
    let displayedVolume = -1;
    function displayVolume(n) {
      if (displayedVolume === n && +volume.value === n) return;
      displayedVolume = n;
      volume.value = n;
      fillRange(volume);
      q(".percent").textContent = Math.round(n) + "%";
    }
    function setVol(n) {
      const v = Math.min(100, Math.max(0, n));
      volUntil = performance.now() + 550;
      displayVolume(v);
      P.setVolume(v / 100);
      wake();
    }
    const toast = document.createElement("div");
    toast.className = "prism-volume-toast";
    toast.setAttribute("role", "status");
    toast.innerHTML = glyph("volume") + "<div><i></i></div><span></span>";
    el.append(toast);
    let toastTimer;
    function stepVolume(delta) {
      let n = displayedVolume;
      if (performance.now() >= volUntil) {
        const value = P.getVolume();
        if (Number.isFinite(value)) n = Math.round(value * 100);
      }
      if (n < 0) return;
      setVol(n + delta);
      const label = displayedVolume + "%";
      toast.querySelector("span").textContent = label;
      toast.style.setProperty("--amount", label);
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 1050);
    }
    volume.oninput = () => setVol(+volume.value);
    q(".volbox").addEventListener(
      "wheel",
      (e) => {
        if (el.hidden || !e.deltaY) return;
        e.preventDefault();
        e.stopPropagation();
        setVol(+volume.value - Math.sign(e.deltaY) * 2);
      },
      { passive: false },
    );
    function controls(playing, t, now) {
      const id = playing ? "pause" : "play";
      if (id !== transport) {
        transport = id;
        icon(buttons[1], id, playing ? "Pause" : "Play");
      }
      if (now - lastUI < 75 || (el.classList.contains("idle") && now - lastUI < 500)) return;
      lastUI = now;
      const length = durationMs() || 0;
      if (!dragging) {
        seek.max = Math.max(1, length);
        seek.value = Math.round(t * 1000);
        fillRange(seek);
        if (q(".elapsed").textContent !== fmt(t * 1000)) q(".elapsed").textContent = fmt(t * 1000);
        if (q(".duration").textContent !== fmt(length)) q(".duration").textContent = fmt(length);
        seek.setAttribute("aria-valuetext", fmt(t * 1000) + " of " + fmt(length));
      }
      if (now > volUntil)
        try {
          const v = P.getVolume();
          if (Number.isFinite(v)) displayVolume(Math.round(v * 100));
        } catch {}
    }
    function wake() {
if(S.creatorHost)return;
      el.classList.remove("idle");
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (
          document.activeElement !== themePicker &&
          panel.hidden &&
          !dragging &&
          !q("footer").matches(":hover") &&
          !q(".prism-full").matches(":hover,:focus-within")
        )
          el.classList.add("idle");
      }, 3300);
    }
    const expand = document.createElement("button");
    expand.className = "prism-expand";
    expand.hidden = true;
    expand.textContent = "Enter fullscreen";
    expand.onclick = () => el.requestFullscreen?.().catch(() => {});
    q(".exit").before(expand);
    function toggle() {
      expand.hidden = true;
      if (!el.hidden) {
        if (creator) setCreator(false);
        echoes.forEach((x) => x.remove());
        echoes = [];
        menu(false);
        if (priority <= 1) loaded = null;
        disconnect();
        retry = 0;
        el.hidden = true;
        playFlash?.cancel();
        pauseScreen(true, 0);
        toast.classList.remove("show");
        el.classList.remove("at-rest", "from-rest", "coasting");
        painter.stop();
        camera = origin = null;
        cancelAnimationFrame(frame);
        if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {});
        full = false;
        return;
      }
      el.hidden = false;
      deadline = 0;
      sampleStart = 0;
      fpsLabel.textContent = "— FPS";
      painter.start();
      lastDraw = -1;
      wake();
      track();
      data(uri);
      last = null;
      if (el.requestFullscreen)
        el.requestFullscreen().catch(() => {
          // Native fullscreen can require a fresh user gesture after a restart.
          if (!el.hidden) expand.hidden = false;
        });
      render();
    }
    document.addEventListener("fullscreenchange", () => {
      if (document.fullscreenElement === el) {
        full = true;
        expand.hidden = true;
      } else if (full && !el.hidden) {
        if (recording && creator) {
          full = false;
          expand.hidden = false;
          return;
        }
        toggle();
      }
    });
    el.onpointerdown = wake;
    el.onmousemove = wake;
    q(".exit").onclick = toggle;
    buttons[0].onclick = () => P.back();
    buttons[1].onclick = () => P.togglePlay();
    buttons[2].onclick = () => P.next();
    window.addEventListener(
      "keydown",
      (e) => {
        if (
          !el.hidden &&
          e.code === "KeyC" &&
          !e.altKey &&
          !e.metaKey &&
          !e.ctrlKey &&
          !e.shiftKey &&
          !e.target?.isContentEditable &&
          !e.target?.closest?.("textarea,select,input[type=text]")
        ) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (!e.repeat) setCreator(!creator);
          return;
        }
        if (!el.hidden && !panel.hidden && e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          menu(false);
          return;
        }
        if (
          !el.hidden &&
          !e.altKey &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.shiftKey &&
          !e.isComposing &&
          !e.target?.isContentEditable &&
          !e.target?.closest?.("select,textarea,input:not([type=range]),[role=textbox]") &&
          (e.code === "Space" ||
            e.key === " " ||
            e.key === "ArrowLeft" ||
            e.key === "ArrowRight" ||
            e.key === "ArrowUp" ||
            e.key === "ArrowDown")
        ) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            stepVolume(e.key === "ArrowUp" ? 5 : -5);
            return;
          }
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            const ms = P.getProgress(),
              end = durationMs();
            if (Number.isFinite(ms) && end > 0)
              P.seek(Math.max(0, Math.min(end, ms + (e.key === "ArrowRight" ? 10000 : -10000))));
          } else if (!e.repeat) P.togglePlay();
          wake();
          return;
        }
        if ((e.altKey && e.code === "KeyG") || (!el.hidden && e.key === "Escape")) {
          e.preventDefault();
          e.stopPropagation();
          if (!e.repeat) toggle();
        }
      },
      true,
    );
    // Local library. No music requests, uploads or playback commands.
    const warning = document.createElement("div");
    warning.setAttribute("role", "status");
    warning.className = "prism-offline";
    warning.hidden = true;
    warning.textContent =
      "Word timing offline · For word-by-word lyrics, open Spotify + Prism on your desktop.";
    el.append(warning);
    css.textContent +=
      "#prism .prism-offline:not([hidden]){position:absolute;z-index:10;top:1%;left:50%;transform:translateX(-50%);max-width:94%;width:max-content;text-align:center;background:#261c15f7;border:1px solid #ffbd6366;border-radius:16px;padding:4px 12px;font:600 clamp(10px,1vw,14px) system-ui;color:#ffdda5}";
    let disconnectedAt = Date.now();
    // created by prism.macroworks.co.uk
    const releaseLabel = "Prism 17.4 · ",
      releaseVersion = releaseLabel.split(" ")[1];
    // created by prism.macroworks.co.uk
    // Only a confirmed in-app update can arm this short-lived, single-use handoff.
    const resumeKey = "prism-update-return";
    const songId = /^spotify:track:[a-zA-Z0-9]{22}$/;
    let pendingVersion = "",
      captureTimer;
    function captureReturn() {
      if (!pendingVersion) return;
      try {
        const id = nowItem()?.uri;
        const saved = { version: pendingVersion, at: Date.now(), fullscreen: !el.hidden };
        const position = songId.test(id) ? P.getProgress() : null;
        if (Number.isFinite(position) && position >= 0) {
          saved.id = id;
          saved.position = Math.round(position);
          saved.playing = !!P.isPlaying();
        }
        localStorage.setItem(resumeKey, JSON.stringify(saved));
      } catch {}
    }
    function updateReturn(state) {
      if (!pendingVersion) return;
      if (state === "installing") {
        captureReturn();
        clearInterval(captureTimer);
        const started = Date.now();
        captureTimer = setInterval(() => {
          if (Date.now() - started > 30000) clearInterval(captureTimer);
          else captureReturn();
        }, 250);
      } else if (["failed", "idle", "ready", "checking", "offline", "current"].includes(state)) {
        clearInterval(captureTimer);
        pendingVersion = "";
        if (state !== "current")
          try {
            localStorage.removeItem(resumeKey);
          } catch {}
      }
    }
    function restoreReturn() {
      let saved;
      try {
        const raw = localStorage.getItem(resumeKey);
        if (!raw) return;
        localStorage.removeItem(resumeKey);
        saved = JSON.parse(raw);
      } catch {
        return;
      }
      const age = Date.now() - saved?.at;
      if (saved?.version !== releaseVersion || !Number.isFinite(age) || age < 0 || age > 180000) return;
      if (saved.fullscreen === true && el.hidden) toggle();
      if (
        !songId.test(saved.id) ||
        !Number.isSafeInteger(saved.position) ||
        saved.position < 0 ||
        typeof saved.playing !== "boolean"
      )
        return;
      const start = performance.now();
      let opened = false;
      // Prefer Spotify's own loaded item so playlist context and queue survive.
      const stop = () => {
        clearInterval(timer);
        window.removeEventListener("pointerdown", cancel, true);
        window.removeEventListener("keydown", cancel, true);
      };
      function cancel(e) {
        if (e.isTrusted) stop();
      }
      const timer = setInterval(() => {
        const elapsed = performance.now() - start;
        if (elapsed > 18000) {
          stop();
          return;
        }
        try {
          const current = P.data?.item?.uri || P.origin?._state?.item?.uri;
          if (current !== saved.id) {
            if (elapsed < 3500 || opened || !P.playUri || P.origin?._state?.isLoading) return;
            if (current && (!songId.test(current) || P.isPlaying())) {
              stop();
              return;
            }
            opened = true;
            Promise.resolve(
              P.playUri(saved.id, { seekTo: saved.position, paused: !saved.playing }),
            ).catch(stop);
            return;
          }
          const duration = durationMs();
          if (!duration || P.origin?._state?.isLoading || P.origin?._state?.isBuffering) return;
          const pos = Math.min(saved.position, duration - 1);
          const now = P.getProgress(),
            running = P.isPlaying();
          if (!Number.isFinite(now)) return;
          stop();
          if (!saved.playing && running) P.pause();
          if (Math.abs(now - pos) > 150) P.seek(pos);
          if (saved.playing && !running) P.play();
        } catch {}
      }, 160);
      window.addEventListener("pointerdown", cancel, true);
      window.addEventListener("keydown", cancel, true);
    }

    // Share a single pending release between the playbar, fullscreen and settings.
    const updatesUI = (() => {
      const labels = {
        idle: "Connect Prism",
        checking: "Checking…",
        current: "Up to date",
        offline: "Check again",
        ready: "Update",
        starting: "Preparing…",
        downloading: "Downloading…",
        verifying: "Verifying…",
        installing: "Installing and restarting…",
        failed: "Retry",
      };
      let state = "idle",
        version = "",
        later = "";
      const icon =
        '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>';
      function control(where) {
        const wrap = document.createElement("span");
        wrap.className = "prism-release " + where;
        wrap.hidden = true;
        const action = document.createElement("button");
        action.type = "button";
        action.className = "prism-upgrade";
        action.innerHTML = icon + "<span></span>";
        action.onclick = (e) => {
          e.stopPropagation();
          if (!e.isTrusted || action.disabled) return;
          if (state === "ready" || state === "failed") {
            later = "";
            if (library10.update({ op: "update-install", version })) {
              pendingVersion = version;
              set({ state: "starting", version });
            } else set({ state: "idle" });
          } else if (where === "prism-settings") library10.update({ op: "update-status", check: true });
        };
        wrap.append(action);
        return { wrap, action, label: action.querySelector("span") };
      }
      const bar = control("prism-bar"),
        full = control("prism-full"),
        settings = control("prism-settings");
      const hide = document.createElement("button");
      hide.type = "button";
      hide.className = "prism-later";
      hide.title = "Remind me next time Spotify opens";
      hide.setAttribute("aria-label", hide.title);
      hide.innerHTML =
        '<svg aria-hidden="true" width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 3l8 8M3 11l8-8"/></svg>';
      hide.onclick = (e) => {
        e.stopPropagation();
        later = version;
        paint();
      };
      full.wrap.append(hide);
      full.wrap.addEventListener("focusin", wake);
      q(".prefs").before(full.wrap);
      panel.append(settings.wrap);
      function set(message) {
        if (!Object.hasOwn(labels, message.state)) return;
        const was = state;
        state = message.state;
        updateReturn(state);
        // A successful in-place update keeps the library connection alive.
        // Only reload after this UI actually observed installation finish.
        if (was === "installing" && state === "current") {
          window.location.reload();
          return;
        }
        version = /^\d+\.\d+(?:\.\d+)?$/.test(message.version || "") ? message.version : "";
        paint();
        if (!el.hidden && was !== state && ["ready", "failed"].includes(state)) wake();
      }
      function paint() {
        const canInstall = !!version && (state === "ready" || state === "failed");
        const busy = ["starting", "downloading", "verifying", "installing"].includes(state);
        const visible = busy || (canInstall && later !== version);
        const title = canInstall
          ? (state === "failed" ? "Update failed. Retry" : "Update") +
            " Prism " +
            version +
            ". Settings and lyrics stay saved. Spotify restarts automatically."
          : state === "idle"
            ? "Start Spotify + Prism to check for updates"
            : busy
              ? "Prism " + version + " · " + labels[state]
              : "Check GitHub for Prism updates";
        for (const item of [bar, full, settings]) {
          item.wrap.hidden = item !== settings && !visible;
          item.wrap.classList.toggle("busy", busy || state === "checking");
          item.wrap.classList.toggle("failed", state === "failed");
          item.action.toggleAttribute("data-check", item === settings && !version);
          item.action.title = title;
          item.action.setAttribute("aria-label", title);
          item.action.disabled =
            !canInstall && !(item === settings && ["current", "offline"].includes(state));
          item.label.textContent =
            (item === settings && !version ? releaseLabel : "") +
            labels[state] +
            (canInstall && item !== bar ? " " + version : "");
        }
        hide.hidden = busy;
      }
      paint();
      return {
        bar: bar.wrap,
        installing: () => state === "installing",
        set,
        closed() {
          if (state !== "installing") set({ state: "idle" });
        },
      };
    })();
    const library10 = (() => {
      const ids = /^spotify:track:([A-Za-z0-9]{22})$/,
        status = new Map(),
        prepared = new Map(),
        buttons = new Map();
      let ws,
        serial = 0,
        lastNext = "",
        lastCurrent = "",
        reconnect = 0;
      const notify = (t) => S.showNotification?.("Prism · " + t);
      const send = (d) => {
        if (ws?.readyState !== 1) return false;
        ws.send(JSON.stringify(d));
        return true;
      };
      const idOf = (k) => ids.exec(k)?.[1];
      function meta(item) {
        const m = item?.metadata || {},
          v = Number(
            item?.duration?.milliseconds ??
              item?.duration?.totalMilliseconds ??
              m.duration ??
              item?.duration,
          );
        return {
          title: m.title || item?.name || "",
          artist: m.artist_name || item?.artists?.[0]?.name || "",
          duration: v > 1000 ? v / 1000 : v > 0 ? v : 0,
          isrc: m.isrc || item?.external_ids?.isrc || "",
        };
      }
      function summary(s) {
        return (
          s.status +
          (s.total ? " · " + s.done + "/" + s.total + " lines with word cues" : "") +
          (s.source ? " · " + s.source : "")
        );
      }
      function labelFor(d) {
        return d.status === "Word synced"
          ? "✓ Word sync"
          : d.status === "Checking…"
            ? d.status
            : "Prism unavailable";
      }
      function apply(e) {
        if (uri !== "spotify:track:" + e.id) return;
        if (e.duration && durationMs() > 0 && Math.abs(durationMs() / 1000 - e.duration) > 2) return;
        if (!e.rows?.length) {
          if (e.lines) accept(uri, e.lines, "LRCLIB", 1);
          return;
        }

        // The refreshed cache can win on timing even with the same provider score.
        const refresh = !!e.fresh;
        e.fresh = false;
        accept(uri, e.rows, e.source, e.rank, refresh);
      }
      function local(e) {
        const k = "spotify:track:" + e.id;
        try {
          const text = JSON.parse(localStorage.getItem("prism-lrc:" + k) || "null");
          const rows = text
            ? enhanced(text, (e.duration || 7200) * 1000)
            : timedRows(
                JSON.parse(localStorage.getItem("lyrics-plus:local-lyrics") || "{}")[k]?.karaoke,
              );
          if (!rows.length) return false;
          if (rows.some((r) => /[\p{L}\d]/u.test(r.text) && !r.slots?.length)) return false;
          Object.assign(e, { rows, rank: text ? 5 : 4, source: text ? "Your LRC" : "Lyrics Plus" });
          const done = rows.filter((r) => r.slots).length;
          status.set(e.id, { status: "Word synced", done, total: rows.length, source: e.source });
          apply(e);
          return true;
        } catch {
          return false;
        }
      }
      async function stage(k, info = {}, manual = false) {
        const id = idOf(k);
        if (!id) return;
        const old = prepared.get(id);
        if (
          old &&
          !manual &&
          (!info.duration || (old.duration && Math.abs(info.duration - old.duration) <= 2)) &&
          (!info.title || old.title) &&
          (!info.artist || old.artist) &&
          (!info.isrc || old.isrc)
        ) {
          apply(old);
          return;
        }
        if (old && !manual && old.rows) apply(old);
        const entry = { ...info, id, manual, token: ++serial };
        prepared.set(id, entry);
        if (prepared.size > 16)
          for (const key of prepared.keys())
            if (key !== id && key !== idOf(uri) && key !== idOf(lastNext)) {
              prepared.delete(key);
              break;
            }
        if (local(entry)) return;
        if (ws?.readyState !== 1) {
          prepared.delete(id);
          if (manual) notify("Start Spotify + Prism to check published timings");
          return;
        }
        status.set(id, { status: "Checking…" });
        if (!info.duration || !info.title || !info.artist) {
          if (!manual)
            send({ op: "lookup", id, token: entry.token, localOnly: true, duration: info.duration });
          try {
            const track = await Promise.race([
              S.CosmosAsync.get("https://api.spotify.com/v1/tracks/" + id),
              new Promise((resolve) => setTimeout(resolve, 2500)),
            ]);
            if (track?.id === id && track.duration_ms > 0)
              info = {
                title: track.name,
                artist: track.artists?.[0]?.name,
                duration: track.duration_ms / 1000,
                isrc: track.external_ids?.isrc,
              };
          } catch {}
          if (prepared.get(id) !== entry) return;
          Object.assign(entry, info);
        }
        send({
          op: "lookup",
          id,
          token: entry.token,
          title: info.title,
          artist: info.artist,
          isrc: info.isrc,
          duration: info.duration,
          force: manual,
          lr: localStorage.getItem("lyrics-plus:provider:lrclib:on") !== "false",
          red: localStorage.getItem("lyrics-plus:provider:lrcred:on") !== "false",
        });
      }
      setInterval(() => {
        if (ws?.readyState === 1) {
          warning.hidden = true;
          disconnectedAt = 0;
        } else {
          if (!disconnectedAt) disconnectedAt = Date.now();
          warning.hidden = updatesUI.installing() || Date.now() - disconnectedAt < 5500;
        }
      }, 500);
      function connect() {
        if ((ws && ws.readyState < 2) || Date.now() < reconnect) return;
        reconnect = Date.now() + 3500;
        const sock = (ws = new WebSocket("ws://127.0.0.1:17864/library"));
        sock.onclose = () => {
          if (ws === sock) updatesUI.closed();
          if (ws === sock && !disconnectedAt) disconnectedAt = Date.now();
        };
        sock.onopen = () => {
          if (ws !== sock) return;
          disconnectedAt = 0;
          warning.hidden = true;
          lastNext = lastCurrent = "";
          prepared.clear();
          send({ op: "update-status" });
          send({ op: "list" });
          poll();
        };
        sock.onmessage = (ev) => {
          if (ws !== sock) return;
          try {
            const d = JSON.parse(ev.data),
              e = prepared.get(d.id);
            if (d.op === "update") {
              updatesUI.set(d);
              return;
            }
            if (!d.op) {
              if (!e) status.set(d.id, d);
              return;
            }
            if (!e || e.token !== d.token) return;
            if (d.op === "lines") {
              e.lines = d.rows;
              if (uri === "spotify:track:" + d.id) accept(uri, d.rows, "LRCLIB", 1);
              return;
            }
            if (d.op === "result") {
              const { rows, ...brief } = d;
              if (!d.words || d.done !== d.total) {
                status.set(d.id, { status: "No complete word timing" });
                return;
              }
              localStorage.removeItem("prism-missing:" + d.id);
              status.set(d.id, brief);
              Object.assign(e, {
                rows,
                fresh: d.fresh,
                rank: d.words ? 2 + Math.min(1.9, d.score / 100) : 1.25,
                source: d.source,
              });
              apply(e);
              if (e.manual && d.final) notify(summary(d));
            } else if (d.op === "empty") {
              if (d.conflict) {
                e.rows = null;
                if (
                  uri === "spotify:track:" + e.id &&
                  (pendingCues?.rank ?? priority) > 1.5 &&
                  priority < 4
                ) {
                  priority = 0;
                  pendingCues = null;
                  lyrics = [];
                  source = "";
                  oldRow = null;
                  if (reference) accept(uri, reference, "Spotify", 1.5);
                  else if (e.lines) accept(uri, e.lines, "LRCLIB", 1);
                }
              }
              const statusText = d.conflict
                ? "Timing mismatch"
                : d.errors
                  ? "Provider offline"
                  : "No word timing";
              localStorage.setItem("prism-missing:" + d.id, String(Date.now() + 3600000));
              status.set(d.id, { status: statusText });
              if (e.manual)
                notify(
                  d.errors
                    ? "A timing provider did not respond. Try again."
                    : "No matching word cues found for this recording.",
                );
            }
          } catch {}
        };
      }
      function poll() {
        if (ws?.readyState !== 1) return;
        const current = nowItem(),
          info = meta(current);
        if (current?.uri === uri) {
          info.duration = durationMs() / 1000 || info.duration;
          const signature = uri + "|" + info.duration + "|" + info.title + "|" + info.artist;
          if (signature !== lastCurrent) {
            lastCurrent = signature;
            stage(uri, info);
          }
        }
        const q = S.Queue || P.origin?._queue?._state || P.origin?._state?.queue;
        const item = q?.nextTracks?.[0] ?? q?.queued?.[0] ?? q?.nextUp?.[0];
        const next =
          typeof item === "string" ? { uri: item } : item?.contextTrack || item?.track || item;
        if (next?.uri) {
          const m = meta(next),
            key = next.uri + "|" + m.title + "|" + m.duration + "|" + m.artist;
          if (key !== lastNext) {
            lastNext = key;
            stage(next.uri, m);
          }
        }
      }
      function rowInfo(row) {
        const t = row.querySelector(
          '.main-trackList-rowTitle,[data-testid="internal-track-link"],a[href*="/track/"]',
        );
        const title = Array.from(t?.childNodes || [])
            .filter((n) => !n.classList?.contains("prism-analyse"))
            .map((n) => n.textContent)
            .join("")
            .trim(),
          artist = row.querySelector('a[href*="/artist/"]')?.textContent?.trim();
        const clock = row.innerText
          ?.match(/(?:^|\s)(\d{1,3}):([0-5]\d)(?=\s|$)/g)
          ?.at(-1)
          ?.trim()
          .split(":");
        return { title, artist, duration: clock ? Number(clock[0]) * 60 + Number(clock[1]) : 0 };
      }
      function identify(row) {
        const anchor = row.querySelector('a[href*="/track/"]');
        const match = anchor?.getAttribute("href")?.match(/\/track\/([a-zA-Z0-9]{22})/);
        if (match) return "spotify:track:" + match[1];
        let node = row[Object.keys(row).find((k) => k.startsWith("__reactFiber$"))];
        for (let i = 0; node && i < 14; i++, node = node.return) {
          const p = node.memoizedProps;
          const k = p?.uri || p?.track?.uri || p?.item?.uri || p?.data?.uri;
          if (idOf(k)) return k;
        }
      }
      function paintTiming(b, id, s) {
        const label = s
          ? labelFor(s)
          : Number(localStorage.getItem("prism-missing:" + id)) > Date.now()
            ? "Prism unavailable"
            : "Find timing";
        if (b.textContent !== label) b.textContent = label;
        b.dataset.unavailable = String(label === "Prism unavailable");
        b.dataset.ready = String(s?.status === "Word synced");
        b.title = (s ? summary(s) + " · " : "") + "Check published word timings";
      }
      const currentButton = document.createElement("button");
      currentButton.className = "prism-analyse prism-current";
      currentButton.type = "button";
      currentButton.onmousedown = currentButton.ondblclick = (e) => e.stopPropagation();
      currentButton.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const item = nowItem();
        if (!idOf(item?.uri)) return;
        const info = meta(item);
        info.duration = durationMs() / 1000 || info.duration;
        stage(item.uri, info, true);
        syncCurrent();
      };
      function syncCurrent() {
        const item = nowItem(),
          id = idOf(item?.uri);
        const host =
          document.querySelector('.main-nowPlayingBar-left [data-testid="now-playing-widget-v2"]') ||
          document.querySelector(
            '[data-testid="now-playing-widget-v2"],[data-testid="now-playing-widget"],.main-nowPlayingWidget-nowPlaying',
          ) ||
          document.querySelector(".main-nowPlayingBar-left .main-nowPlayingWidget-trackInfo")
            ?.parentElement;
        if (!host || !id) {
          currentButton.remove();
          return;
        }
        if (currentButton.parentElement !== host) host.append(currentButton);
        paintTiming(currentButton, id, status.get(id));
        currentButton.setAttribute(
          "aria-label",
          currentButton.textContent + " · " + (item?.metadata?.title || "Current track"),
        );
      }
      function scan() {
        for (const [row, b] of buttons) if (!row.isConnected || !b.isConnected) buttons.delete(row);
        for (const row of document.querySelectorAll(
          '[data-testid="tracklist-row"],.main-trackList-trackListRow',
        )) {
          const k = identify(row),
            id = idOf(k),
            s = status.get(id);
          let b = buttons.get(row);
          if (!id) {
            b?.remove();
            buttons.delete(row);
            continue;
          }
          if (!b) {
            const col =
              row.querySelector('[aria-colindex="2"]') ||
              row.querySelector('[data-testid="internal-track-link"]')?.parentElement ||
              row.querySelector(".main-trackList-rowTitle")?.parentElement;
            if (!col || col.closest("a,button")) continue;
            b = document.createElement("button");
            b.className = "prism-analyse";
            b.type = "button";
            b.onmousedown = b.ondblclick = (e) => e.stopPropagation();
            b.onclick = (e) => {
              e.stopPropagation();
              e.preventDefault();
              const track = identify(row);
              const title = row.querySelector(
                '.main-trackList-rowTitle,[data-testid="internal-track-link"]',
              )?.textContent;
              const artist = row.querySelector('a[href*="/artist/"]')?.textContent;
              stage(track, rowInfo(row), true);
            };
            col.append(b);
            buttons.set(row, b);
          }
          paintTiming(b, id, s);
        }
      }
      const style = document.createElement("style");
      style.textContent =
        ".prism-analyse{display:inline-flex;align-items:center;flex:none;align-self:center;white-space:nowrap;cursor:pointer;color:#a9ceff;background:#182532;border:1px solid #a9ceff40;border-radius:16px;font:600 11px/1.4 system-ui;padding:3px 9px;margin-inline:7px;z-index:2}.prism-analyse:hover{color:white;background:#34547d}.prism-analyse[data-ready=true]{background:#15372b;color:#85f1bd}";
      style.textContent +=
        ".prism-analyse[data-unavailable=true]{color:#ffb5bc!important;background:#551722!important;border-color:#ff536a!important}";
      style.textContent += `
        .main-nowPlayingBar-left :has(> .prism-current) {
          display:flex!important;flex-flow:row nowrap!important;align-items:center;min-width:0
        }
        .main-nowPlayingBar-left .prism-current {margin:0 2px 0 4px;line-height:16px}
        @container now-playing-bar-left-container (max-width: 330px) {
          .main-nowPlayingBar-left .prism-current {font-size:0;width:23px;height:23px;justify-content:center;padding:0}
          .prism-current::before {content:"♪";font:700 13px system-ui}
          .prism-current[data-ready=true]::before {content:"✓"}
          .prism-current[data-unavailable=true]::before {content:"!"}
        }
      `;
      document.head.append(style);
      try {
        new S.ContextMenu.Item(
          "Find word timings with Prism",
          (uris) => {
            const k = uris[0],
              row = [...buttons.keys()].find((r) => identify(r) === k);
            stage(k, row ? rowInfo(row) : k === uri ? meta(nowItem()) : {}, true);
          },
          (uris) => uris.length === 1 && !!idOf(uris[0]),
        ).register();
      } catch {}

      setInterval(() => {
        try {
          connect();
          poll();
          syncCurrent();
          if (el.hidden) scan();
        } catch {}
      }, 1000);
      try {
        connect();
      } catch {}
      return {
        stage,
        syncCurrent,
        update: send,
        original(k) {
          return prepared.get(idOf(k))?.rows;
        },
        flagMismatch(k) {
          const id = idOf(k),
            e = prepared.get(id);
          if (e && !e.repaired && reference && ws?.readyState === 1) {
            e.repaired = true;
            e.rows = null;
            e.token = ++serial;
            const anchors = reference
              .filter((r) => Number.isFinite(r.start) && r.text)
              .slice(0, 400)
              .map((r) => ({ start: r.start, text: r.text.slice(0, 100) }));
            send({
              op: "lookup",
              id,
              token: e.token,
              title: e.title,
              artist: e.artist,
              isrc: e.isrc,
              duration: e.duration || durationMs() / 1000,
              force: true,
              lr: localStorage.getItem("lyrics-plus:provider:lrclib:on") !== "false",
              red: localStorage.getItem("lyrics-plus:provider:lrcred:on") !== "false",
              anchors,
            });
          }
          status.set(idOf(k), { status: "Timing mismatch" });
          syncCurrent();
        },
      };
    })();
    css.textContent = css.textContent.replace(
      /#main\b(?! button\.prism-launch)/g,
      "html.prism-desktop #main",
    );
    css.textContent +=
      "#prism .prism-count{display:none}#prism[data-theme=newyear] .prism-count{display:block;position:absolute;top:15%;left:50%;transform:translateX(-50%);font:600 clamp(11px,1.1vw,20px) Segoe UI,sans-serif;font-variant-numeric:tabular-nums;white-space:pre;letter-spacing:.045em;color:#ffe1a3;background:#100b20cb;border:1px solid #efbc6444;border-radius:30px;padding:.42em 1em;pointer-events:none;z-index:6}.prism-skin{cursor:pointer;accent-color:#81deff;width:14px;height:14px;margin:0 5px;flex:none}";
    const signature = document.createElement("a");
    signature.href = "https://prism.macroworks.co.uk/";
    signature.target = "_blank";
    signature.rel = "noopener noreferrer";
    signature.title = "Visit Prism";
    signature.className = "prism-brand";
    signature.innerHTML =
      "<span>prism.macroworks.co.uk</span>" +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">\n <defs>\n  <linearGradient id="gem" x1="0" y1="0" x2="0.8" y2="1">\n   <stop stop-color="#9efffa"/><stop offset=".31" stop-color="#24ddfa"/><stop offset=".60" stop-color="#6782ff"/><stop offset="1" stop-color="#de42fa"/>\n  </linearGradient>\n  <clipPath id="face"><circle cx="128" cy="128" r="123"/></clipPath>\n </defs>\n <g clip-path="url(#face)">\n  <path fill="url(#gem)" d="M0 0H256V256H0Z"/>\n  <path fill="#feffff" opacity=".34" d="M-12 72 143 -20 57 91 0 153Z"/>\n  <path fill="#4c41dd" opacity=".38" d="M0 153 57 91 129 256H0Z"/>\n  <path fill="#55f9ff" opacity=".32" d="M57 91 140 -12 190 114 130 254Z"/>\n  <path fill="#f5cdff" opacity=".35" d="M140 -12 256 85 190 114Z"/>\n  <path fill="#601cdc" opacity=".36" d="M190 114 256 85 248 210 129 256Z"/>\n  <path fill="#f66aff" opacity=".55" d="M129 256 190 114 229 202Z"/>\n  <path fill="none" stroke="#f6ffff" stroke-width="2" opacity=".4" d="M4 155 138 -8 190 114 251 83M57 91 129 256 190 114"/>\n  <g fill="none" stroke-linecap="round" stroke="#0b0a29">\n   <path stroke-width="23" d="M48 92Q137 58 209 104"/>\n   <path stroke-width="20" d="M58 135Q128 109 193 146"/>\n   <path stroke-width="17" d="M69 175Q127 155 177 185"/>\n  </g>\n </g>\n <circle cx="128" cy="128" r="121" fill="none" stroke="#edffff" stroke-opacity=".37" stroke-width="3"/>\n</svg>';
    el.append(signature);
    const creatorLogo = signature.querySelector("svg").cloneNode(true);
    for (const node of creatorLogo.querySelectorAll("[id]")) node.id = "creator-" + node.id;
    for (const node of creatorLogo.querySelectorAll("[fill],[clip-path]")) {
      for (const attr of ["fill", "clip-path"]) {
        const value = node.getAttribute(attr);
        if (value?.startsWith("url(#")) node.setAttribute(attr, value.replace("url(#", "url(#creator-"));
      }
    }
    promo.querySelector(".creator-mark").prepend(creatorLogo);
    css.textContent +=
      '\n#prism .prism-brand{display:flex;align-items:center;gap:9px;position:absolute;bottom:2.1%;right:2%;font:600 clamp(10px,.76vw,14px) system-ui;letter-spacing:.03em;color:#ffffffcd;z-index:5;text-shadow:0 1px 6px #000;pointer-events:none;transition:opacity .25s}\n#prism .prism-brand svg{width:clamp(26px,2.4vw,48px);height:auto;filter:drop-shadow(0 2px 8px #08092288)}\n#prism.idle .prism-brand{opacity:0}\n@media(max-width:1550px),(max-height:830px){#prism .prism-brand{bottom:.5%;font-size:10px}#prism .prism-brand svg{width:22px}}\n#prism canvas.prism-blend:not(.light){pointer-events:none;opacity:0;mix-blend-mode:normal;background:none;filter:none}\n#prism:not([data-theme=prism]) .prism-blend{display:none}\n#prism[data-theme=prism]{background:radial-gradient(ellipse at top left,rgba(var(--ice),.26),transparent 70%),radial-gradient(ellipse at bottom right,rgba(var(--ink),.38),transparent 70%),#0e0b21}\nhtml input.prism-skin{appearance:none!important;box-sizing:border-box;width:31px;height:17px;padding:2px;display:inline-flex;align-items:center;border-radius:20px;border:1px solid #ffffff45;background:#141928;cursor:pointer;transition:background .2s}\nhtml input.prism-skin:before{content:"";width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #14102766;transition:transform .2s}\nhtml input.prism-skin:checked{background:linear-gradient(120deg,#35d4ec,#8063ff);box-shadow:0 0 10px #55baff5c}\nhtml input.prism-skin:checked:before{transform:translateX(14px)}\nhtml input.prism-skin:focus-visible{outline:2px solid #86dfff;outline-offset:2px}\n';
    css.textContent += `
#prism a.prism-brand{pointer-events:auto;text-decoration:none;cursor:pointer}
#prism a.prism-brand:is(:hover,:focus-visible) span{text-decoration:underline;text-underline-offset:3px}
#prism.idle a.prism-brand{pointer-events:none;visibility:hidden}
`;
    css.textContent += `
/* created by prism.macroworks.co.uk */
html .prism-release{display:inline-flex;align-items:center;flex:none;gap:0;border-radius:30px;vertical-align:middle}
html .prism-release[hidden],#prism .prism-later[hidden]{display:none!important}
html .prism-release .prism-upgrade,#prism .prism-release .prism-upgrade{
 display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:none;width:auto;min-width:0;
 height:31px;box-sizing:border-box;padding:0 12px;border-radius:30px;cursor:pointer;
 border:1px solid #ffffff4d;background:linear-gradient(115deg,#95f3ff,#b8baff 72%,#d4b9ff);
 font:700 12px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.01em;color:#10102a;
 box-shadow:inset 0 1px 0 #ffffff50,0 3px 15px #6764ff36;transition:filter .17s,transform .17s;
}
html .prism-release svg{flex:none;pointer-events:none}
html .prism-release .prism-upgrade:enabled:hover,#prism .prism-release .prism-upgrade:enabled:hover{filter:brightness(1.13);transform:translateY(-1px)}
html .prism-release button:focus-visible,#prism .prism-release button:focus-visible{outline:2px solid white;outline-offset:3px}
html .prism-release button:disabled,#prism .prism-release button:disabled{cursor:default}
#prism header .prism-full{
 padding:3px;gap:1px;border-radius:26px;border:1px solid rgba(var(--ice),.58);
 background:linear-gradient(120deg,rgba(var(--ice),.16),rgba(var(--ink),.18)),#080b16db;
 box-shadow:0 8px 28px #0004,inset 0 1px #ffffff12;backdrop-filter:blur(20px);
}
#prism:not(.developer) header .prism-full{margin-left:auto}
#prism:not(.developer) .prism-full:not([hidden])+.prefs{margin-left:0}
#prism header .prism-full .prism-upgrade{
 height:34px;padding:0 13px;font-size:13px;
 background:linear-gradient(120deg,color-mix(in srgb,rgb(var(--ice)) 47%,white),color-mix(in srgb,rgb(var(--ink)) 38%,white));
 box-shadow:0 2px 12px rgba(var(--ice),.19);
}
#prism header button.prism-later{padding:0;width:29px;height:29px;border:none;background:transparent;display:grid;place-items:center;color:#ffffffad}
#prism header button.prism-later:hover{color:white;background:#ffffff1c}
#prism .prism-settings{display:flex;margin-top:16px}
#prism .prism-settings .prism-upgrade{height:36px;width:100%;font-size:12px;padding:0 6px}
#prism .prism-settings:not(.busy) .prism-upgrade:disabled,#prism .prism-settings .prism-upgrade[data-check]{color:#e1e6fa;background:#ffffff0a;border-color:#ffffff22;box-shadow:none}
#prism .prism-settings .prism-upgrade[data-check] svg{display:none}
#prism .prism-release.failed .prism-upgrade,html .prism-release.failed .prism-upgrade{background:linear-gradient(110deg,#ffdeba,#ffaeb8)}
html .prism-release.busy .prism-upgrade svg{box-sizing:border-box;border:2px solid #13142f50;border-top-color:#11132e;border-radius:50%;animation:prism-install-spin .8s linear infinite}
html .prism-release.busy .prism-upgrade path{visibility:hidden}
@keyframes prism-install-spin{to{transform:rotate(360deg)}}
#prism.idle header .prism-full{pointer-events:none}
#prism .prism-expand[hidden]{display:none!important}
@media(max-width:1440px){html .prism-bar .prism-upgrade{padding:0;width:30px;height:30px}html .prism-bar .prism-upgrade span{display:none}}
@media(max-width:720px){#prism header .prism-full .prism-upgrade{font-size:12px;padding:0 9px}#prism header .prism-full{padding:2px}}
@media(prefers-reduced-motion:reduce){html .prism-release.busy .prism-upgrade svg{animation:none}}
`;
// created by prism.macroworks.co.uk
// Use the same director, cue layout, WebGL, typography and encoder as the extension.
// A separate document owns each job. No timers drive this clock.
if (S.creatorHost) {
 const host=S.creatorHost;
 host.ready(async (job,ws,preview)=>{
 const {fps,options,levels}=job;
 uri=P.data.item.uri;title=job.title;el.hidden=false;
 palette(...job.colors);
 lyrics=job.rows;source="Creator";priority=5;
 Object.assign(creatorOptions,options);
 selectTheme(options.theme);
 setCreator(true);
 const r=recording={fps,start:1,epoch:1000,ws,ack:0,sent:0,samples:[],time:-Infinity,preview,offline:true,software:!!job.software};
 host.ack=n=>{r.ack=n;r.drain?.()};initPortrait(r);
 r.art=art=job.art||"";
 r.album={cover:art?"url("+art+")":"none"};
 cover.classList.toggle("empty",!art);
 prev=1000;
 r.step=i=>{
 const ms=i*1000/fps;
 host.tick(ms);
 r.samples.length=0;
 renderFrame(true);
 if(!r.samples.length)throw Error("No offline frame at "+i);
 const sample=r.samples[0];
 if(oldWord?.word&&sample.word!==oldWord.word)throw Error("Missing visible cue at "+i);
 return sample;
 };
 r.step(0);
 await exportPortrait(r,preview?1:Math.ceil(job.duration*fps));
 },views);
 return;
}
    selectTheme(theme);
    track();
    P.addEventListener("songchange", track);
    setInterval(track, 1500);
    const launch = new S.Playbar.Button(
      "Prism • Fullscreen",
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12v1m4-6v10m4-14v18m4-13v8m4-11v14m4-8v2"/></svg>',
      toggle,
    );
    launch.element.classList.add("prism-launch");
    launch.element.querySelector("svg")?.classList.add("prism-icon");
    const skin = document.createElement("input");
    skin.type = "checkbox";
    skin.className = "prism-skin";
    skin.checked = localStorage.getItem("prism-desktop") === "on";
    skin.title = "Style Spotify with Prism";
    skin.setAttribute("aria-label", skin.title);
    function toggleSkin() {
      root.classList.toggle("prism-desktop", skin.checked);
    }
    skin.onchange = () => {
      toggleSkin();
      localStorage.setItem("prism-desktop", skin.checked ? "on" : "off");
    };
    toggleSkin();
    function mountSkin() {
      if (launch.element.isConnected && launch.element.nextElementSibling !== skin)
        launch.element.after(skin);
      if (skin.isConnected && skin.nextElementSibling !== updatesUI.bar) skin.after(updatesUI.bar);
    }
    mountSkin();
    setInterval(mountSkin, 1500);
    restoreReturn();
  }
})();
// created by prism.macroworks.co.uk
