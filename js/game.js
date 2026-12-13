'use strict';
CanvasRenderingContext2D.prototype.roundRect||(CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)});
const $=s=>document.querySelector(s),cv=$('#c'),ctx=cv.getContext('2d'),ui=$('#ui');
const K=3,W=3200*K,H=2200*K,GS=.2,SUB=14,MG=110,TAU=Math.PI*2,KEY='rallyIsland.v1',GR=300,GW=Math.ceil(W/GR);
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)},dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),fmt=t=>(t/60|0)+':'+(t%60).toFixed(2).padStart(5,'0'),money=n=>'R$ '+n.toLocaleString('pt-BR');
const REG=['Floresta tropical','Montanhas','Região seca','Costa','Zona rural','Zona industrial'],GC=[[47,107,58],[122,116,104],[201,164,95],[217,197,138],[125,163,74],[109,114,122]],GSF=['mud','grass','sand','sand','grass','grass'];
const SF={asphalt:{g:1,d:.12,c:'#cfcfcf'},dirt:{g:.8,d:.3,c:'#a67c52'},grass:{g:.62,d:.75,c:'#6a8f45'},sand:{g:.5,d:1.05,c:'#e0cc92'},mud:{g:.45,d:1.3,c:'#5a3e28'}};
const reg=(x,y)=>(y<H/2?0:3)+(x<W/3?0:x<W*2/3?1:2);
const cars=[{n:'Fox 1.6',c:'#e8452c',pw:640,vm:400,gr:1,br:900,sb:1,dr:'FWD',pr:0},{n:'Sprint RS',c:'#2b7de9',pw:760,vm:440,gr:1.08,br:1000,sb:1.1,dr:'AWD',pr:7500},{n:'Drift GT',c:'#f2c230',pw:900,vm:480,gr:.95,br:1050,sb:.95,dr:'RWD',pr:12000}];
const UPN=['Motor','Pneus','Suspensão','Freios','Transmissão'],UPD=['+potência','+aderência','+estabilidade','+frenagem','+aceleração e vel. máx.'],UPC=[900,700,600,500,800],DN=['Carroceria','Motor','Suspensão','Pneus'],DC=[8,14,10,6],RN=['M. Duarte','L. Okafor','T. Brandt'];
// ---------- save ----------
const mk=()=>({up:[0,0,0,0,0],dmg:[0,0,0,0],fuel:60,tune:0}),def=()=>({money:1500,cur:0,owned:[0],cars:cars.map(mk),unlocked:1,best:{},done:{},found:{},pos:null,ver:2,pts:{},res:{},rr:{},lapB:{},story:{},set:{vol:.6,mute:false,music:true,voice:true}});
let S=def();const has=()=>{try{return!!localStorage.getItem(KEY)}catch(e){return false}};
function load(){try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&typeof j=='object'){S=Object.assign(def(),j);S.set=Object.assign(def().set,j.set)}}catch(e){S=def()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
// ---------- mundo ----------
const cr=(c,closed,sub)=>{const n=c.length,o=[],g=i=>c[closed?(i+n)%n:cl(i,0,n-1)];for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);for(let k=0;k<sub;k++){const t=k/sub,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t2+(3*b[j]-a[j]-3*d[j]+e[j])*t3)))}}if(!closed)o.push(c[n-1]);return o};
const sc=a=>a.map(p=>[p[0]*K,p[1]*K]);
const P=cr(sc([[260,300],[800,220],[1000,650],[1500,300],[1900,700],[2250,350],[2850,500],[2900,1350],[2400,1850],[1700,1500],[1250,1950],[600,1700],[250,1300]]),true,SUB),N=P.length;
const TR=[[[1000,650],[1100,1050],[1000,1450],[1250,1950]],[[1900,700],[2100,1100],[2300,1500],[2400,1850]],[[800,220],[560,760],[250,1300]]].map(t=>cr(sc(t),false,8));
const segs=[];const addR=(pts,closed,fw)=>{const n=pts.length;for(let i=0;i<(closed?n:n-1);i++){const a=pts[i],b=pts[(i+1)%n],t=fw?'dirt':['dirt','asphalt','dirt','asphalt','dirt','asphalt'][reg((a[0]+b[0])/2,(a[1]+b[1])/2)];segs.push({a,b,t,w:fw||(t=='asphalt'?100:84)})}};
addR(P,true);TR.forEach(t=>addR(t,false,60));
const CIR=[];{const ct=[[1600,1650],[4800,1650],[8000,1650],[1600,4950],[4800,4950],[8000,4950]];for(let r=0;r<6;r++){const q=[];for(let k=0;k<24;k++){const a=k/24*TAU,f=cl(.62+.3*Math.sin(k*1.9+r*2.3)*Math.cos(k*.7+r)+.14*Math.sin(k*3.3+r),.3,1);q.push([ct[r][0]+Math.cos(a)*1380*f,ct[r][1]+Math.sin(a)*1420*f])}const s=cr(q,true,8);CIR.push(s);addR(s,true)}}
function surf(x,y){let best=1e9,s=null;for(const g of segs){const dx=g.b[0]-g.a[0],dy=g.b[1]-g.a[1];let t=((x-g.a[0])*dx+(y-g.a[1])*dy)/(dx*dx+dy*dy||1);t=t<0?0:t>1?1:t;const d=Math.hypot(g.a[0]+dx*t-x,g.a[1]+dy*t-y)-g.w/2;if(d<best){best=d;s=g}}return{d:best,s}}
function surfAt(x,y){const r=surf(x,y),n=r.d<0?r.s.t:GSF[reg(x,y)];return Object.assign({name:n,off:r.d>=0},SF[n])}
const POI=sc([[1700,420,'m1','Mirante da Serra',350],[500,1850,'v1','Vilarejo Costeiro',350],[2650,1000,'p1','Posto Solitário',350],[600,500,'s1','Cachoeira secreta',700],[2700,700,'s2','Ruínas do deserto',700],[1500,1750,'f1','Fazenda do Vale',350],[2650,1700,'i1','Pátio Industrial',350],[200,1900,'s3','Farol secreto',700]].map(p=>[p[0],p[1]])).map((p,i)=>{const o=[[1700,420,'m1','Mirante da Serra',350],[500,1850,'v1','Vilarejo Costeiro',350],[2650,1000,'p1','Posto Solitário',350],[600,500,'s1','Cachoeira secreta',700],[2700,700,'s2','Ruínas do deserto',700],[1500,1750,'f1','Fazenda do Vale',350],[2650,1700,'i1','Pátio Industrial',350],[200,1900,'s3','Farol secreto',700]][i];return{x:p[0],y:p[1],id:o[2],n:o[3],rw:o[4]}});
const WS=[3,100,150].map(i=>({x:P[i][0],y:P[i][1]})),AV=POI.concat(WS);
const EV=[{n:'Rali da Floresta',a:0,b:3,sp:235,rw:2000},{n:'Serra Sinuosa',a:3,b:6,sp:245,rw:3000},{n:'Rural-Industrial',a:7,b:10,sp:255,rw:4200},{n:'Circuito da Costa',a:10,b:13,sp:265,rw:6000}];
EV.forEach(e=>{const A=e.a*SUB,B=e.b*SUB;e.pts=[];for(let i=A;i<=B;i++)e.pts.push(P[i%N]);e.len=0;for(let i=1;i<e.pts.length;i++)e.len+=dist(e.pts[i-1],e.pts[i]);e.cps=[];for(let i=A+7;i<B;i+=7)e.cps.push(P[i%N]);e.cps.push(P[B%N]);e.par=e.len/e.sp;e.riv=[.93,1.04,1.17].map(f=>e.par*f)});
const O=[],grid=[],KR=[15,13,0,12,9,0,18],RK=[[0,0,0,0,0,0,1,2],[1,1,1,2,2,2,2,2],[4,4,4,4,2,2,2],[3,3,3,3,3,3,3,2,5],[0,0,0,0,0,6,6,2,5],[5,5,6,6,6,2]],BC=[0,0,0,'#e8d9b5','#a8472f','#8a929c'];
{const pts=P.concat(...TR,...CIR);for(let n=0;n<5400;n++){let x,y;if(n<4600){const p=pts[rnd()*pts.length|0],an=rnd()*TAU,d=rr(70,560);x=p[0]+Math.cos(an)*d;y=p[1]+Math.sin(an)*d}else{x=rr(0,W);y=rr(0,H)}
if(x<MG*2||y<MG*2||x>W-MG*2||y>H-MG*2)continue;const rg=reg(x,y),L=RK[rg],k=L[rnd()*L.length|0];let r=KR[k];if(k==2)r=rr(14,28);if(k==5)r=rr(38,52);
if(surf(x,y).d<r+34||AV.some(q=>Math.hypot(q.x-x,q.y-y)<100))continue;const o={x,y,r,k,s:rnd(),c:k==5?BC[rg]:k==6?(rg==4?'#d9b44a':'#2f78a8'):0};O.push(o);const g=(y/GR|0)*GW+(x/GR|0);(grid[g]||(grid[g]=[])).push(o)}}
const gc=document.createElement('canvas'),mc=document.createElement('canvas');let gx;
{const gw=W*GS|0,gh=H*GS|0;gc.width=gw;gc.height=gh;gx=gc.getContext('2d');const im=gx.createImageData(gw,gh),d=im.data,B=800,wx=[],wy=[];
for(let i=0;i<gw;i++){const x=i/GS,a=1-sm((x-W/3)/B+.5),b=sm((x-W*2/3)/B+.5);wx.push([a,1-a-b,b])}for(let j=0;j<gh;j++)wy.push(sm((j/GS-H/2)/B+.5));
for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const w=wx[i],t=wy[j],o=(j*gw+i)*4,de=Math.min(i,j,gw-1-i,gh-1-j)/GS,n=((i*7+j*13)*2654435761>>>0)%13-6;let r=0,g=0,b=0;
for(let c=0;c<3;c++){const k=w[c];if(k){const A=GC[c],Bc=GC[3+c];r+=k*(A[0]*(1-t)+Bc[0]*t);g+=k*(A[1]*(1-t)+Bc[1]*t);b+=k*(A[2]*(1-t)+Bc[2]*t)}}
if(de<MG*.5){r=24;g=104;b=160}else if(de<MG*1.7){const s=sm((de-MG*.5)/(MG*1.2));r=r*s+232*(1-s);g=g*s+214*(1-s);b=b*s+160*(1-s)}
d[o]=r+n;d[o+1]=g+n;d[o+2]=b+n;d[o+3]=255}gx.putImageData(im,0,0);
mc.width=340;mc.height=234;const c=mc.getContext('2d');c.drawImage(gc,0,0,340,234);c.lineCap='round';for(const g of segs){c.strokeStyle=g.t=='dirt'?'#8a6b45':'#2a2f36';c.lineWidth=g.t=='dirt'?1.6:2.4;c.beginPath();c.moveTo(g.a[0]*340/W,g.a[1]*234/H);c.lineTo(g.b[0]*340/W,g.b[1]*234/H);c.stroke()}}
// ---------- estado ----------
const G={m:'menu',ui:1,t:0,reg:-1},car={x:0,y:0,a:0,vx:0,vy:0,st:0,lean:0,sk:0,br:0},cam={x:P[0][0],y:P[0][1],z:.8},inp={},keys={},tch={};let shake=0,parts=[],dpr=1;
const dmg=(i,v)=>{const d=S.cars[S.cur].dmg;d[i]=Math.min(100,d[i]+v/(cars[S.cur].rs||1))};
function stats(){const c=cars[S.cur],u=S.cars[S.cur].up,d=S.cars[S.cur].dmg;return{pw:c.pw*(1+.1*u[0]+.06*u[4])*(1-.4*d[1]/100),vm:c.vm*(1+.03*u[0]+.04*u[4])*(1-.12*d[0]/100)*(1-.15*d[1]/100),gr:c.gr*(1+.07*u[1])*(1-.35*d[3]/100),br:c.br*(1+.12*u[3]),sb:c.sb*(1+.1*u[2])*(1-.4*d[2]/100)}}
const repCost=()=>Math.round(S.cars[S.cur].dmg.reduce((s,v,i)=>s+v*DC[i],0));
function toast(s,ms=2200){const t=$('#toast');t.textContent=s;t.className='on';clearTimeout(toast.h);toast.h=setTimeout(()=>t.className='',ms)}
function spawn(x,y,vx,vy,l,s,c){if(parts.length<260)parts.push({x,y,vx,vy,l,m:l,s,c})}
function hit(im,o){if(im<60)return;const f=o.k>4?1.4:1;dmg(0,im*.05*f);if(im>160)dmg(1,im*.02*f);dmg(2,im*.012);shake=Math.min(1,im/400);beep(100,.2,'sawtooth',.3);for(let i=0;i<8;i++)spawn(car.x,car.y,rr(-200,200),rr(-200,200),.4,2,'#ffd23f')}
// ---------- física ----------
function upd(dt){const st=stats(),c=car,su=surfAt(c.x,c.y),R=G.race,lock=R&&R.cd>0,th=!lock&&inp.u,br=!lock&&inp.d,hb=!lock&&inp.h;
if(R){R.cd-=dt;if(R.cd>-1&&R.cd<=0&&!R.run){R.run=1;toast('GO!',800)}if(R.run&&!R.fin){R.t+=dt;const e=EV[R.i],p=e.cps[R.cp];if(Math.hypot(c.x-p[0],c.y-p[1])<190){R.cp++;beep(880,.1);if(R.cp>=e.cps.length)finish();else toast('Checkpoint '+R.cp+'/'+e.cps.length,900)}}}
const fx=Math.cos(c.a),fy=Math.sin(c.a),rx=-fy,ry=fx;let vf=c.vx*fx+c.vy*fy,vl=c.vx*rx+c.vy*ry;const sp=Math.abs(vf),dir=vf>=0?1:-1;
c.st+=(((inp.r?1:0)-(inp.l?1:0))*(lock?0:1)-c.st)*Math.min(1,dt*(7+2*st.sb));
c.a+=c.st*dir*2.6*Math.min(1,sp/120)/(1+sp/st.vm*1.2/st.sb)*(hb?1.35:1)*dt;
if(th)vf+=st.pw*Math.max(0,1-Math.max(0,vf)/st.vm)*dt;c.br=br&&vf>15;
if(br){if(vf>15)vf-=st.br*dt;else vf=Math.max(vf-st.pw*.35*dt,-st.vm*.25)}
if(hb)vf-=Math.sign(vf)*Math.min(sp,260*dt);
vf-=vf*su.d*.55*dt+vf*sp*.0002*dt+Math.sign(vf)*Math.min(sp,35*dt);
const dr=cars[S.cur].dr;let gk=su.g*st.gr*(hb?.18:1);if(dr=='RWD'&&th)gk*=1-.32*Math.min(1,sp/st.vm);if(dr=='AWD')gk*=1.08;
vl*=Math.exp(-9*gk*(1-.2*Math.min(1,sp/st.vm))*dt);c.sk=Math.abs(vl);
c.vx=fx*vf+rx*vl;c.vy=fy*vf+ry*vl;c.lean+=(cl(vl/250,-1,1)-c.lean)*Math.min(1,dt*8);c.x+=c.vx*dt;c.y+=c.vy*dt;
if(c.x<MG){c.x=MG;c.vx=Math.abs(c.vx)*.3}if(c.x>W-MG){c.x=W-MG;c.vx=-Math.abs(c.vx)*.3}if(c.y<MG){c.y=MG;c.vy=Math.abs(c.vy)*.3}if(c.y>H-MG){c.y=H-MG;c.vy=-Math.abs(c.vy)*.3}
const gx0=c.x/GR|0,gy0=c.y/GR|0;for(let j=gy0-1;j<=gy0+1;j++)for(let i=gx0-1;i<=gx0+1;i++){const L=grid[j*GW+i];if(!L)continue;for(const o of L){const dx=c.x-o.x,dy=c.y-o.y,d=Math.hypot(dx,dy),m=o.r+14;if(d<m&&d>0){const nx=dx/d,ny=dy/d;c.x+=nx*(m-d);c.y+=ny*(m-d);const vn=c.vx*nx+c.vy*ny;if(vn<0){c.vx-=1.3*vn*nx;c.vy-=1.3*vn*ny;c.vx*=.88;c.vy*=.88;hit(-vn,o)}}}}
if(su.off&&sp>220)dmg(2,dt*.5*sp/st.vm);if(c.sk>90&&sp>60)dmg(3,dt*.9*c.sk/200);
const sl=c.sk>70&&sp>50;if(sp>60&&(su.name!='asphalt'||sl)&&rnd()<dt*40*(.5+sp/st.vm)){const s=rnd()<.5?-1:1;spawn(c.x-fx*18+rx*9*s,c.y-fy*18+ry*9*s,rr(-30,30),rr(-30,30),rr(.5,1),4,su.c)}
if(S.cars[S.cur].dmg[1]>50&&rnd()<dt*12)spawn(c.x+fx*20,c.y+fy*20,rr(-20,20),rr(-20,20),.9,5,'#777');
if(sl){gx.fillStyle='rgba(20,15,10,.3)';for(const s of[-1,1])gx.fillRect((c.x-fx*14+rx*9*s)*GS-.6,(c.y-fy*14+ry*9*s)*GS-.6,1.2,1.2)}
for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.l<=0){parts[i]=parts[parts.length-1];parts.pop()}}
shake=Math.max(0,shake-dt*2.5);const rg=reg(c.x,c.y);if(rg!=G.reg){G.reg=rg;toast('📍 '+REG[rg],1600)}
if(!R)for(const p of POI)if(!S.found[p.id]&&Math.hypot(c.x-p.x,c.y-p.y)<110){S.found[p.id]=1;S.money+=p.rw;save();toast('⭐ '+p.n+'  +'+money(p.rw),3000);beep(990,.25)}
const nw=!R&&sp<140&&WS.some(q=>Math.hypot(c.x-q.x,c.y-q.y)<80);$('#ws').hidden=!nw;
G.sv=(G.sv||0)+dt;if(G.sv>6){G.sv=0;if(!R)S.pos=[c.x,c.y,c.a];save()}
audio(sp,st.vm,th,sl?Math.min(.14,c.sk/1500):0)}
function finish(){const R=G.race,e=EV[R.i];R.fin=1;R.all=[['Você',R.t]].concat(RN.map((n,i)=>[n,e.riv[i]])).sort((a,b)=>a[1]-b[1]);R.pos=R.all.findIndex(a=>a[0]=='Você')+1;
R.rw=Math.round(e.rw*[1,.6,.35,.15][R.pos-1]*(S.done[R.i]?.5:1));S.money+=R.rw;S.done[R.i]=1;if(!S.best[R.i]||R.t<S.best[R.i]){S.best[R.i]=R.t;R.nb=1}if(R.pos<=3)S.unlocked=Math.max(S.unlocked,Math.min(EV.length,R.i+2));save();beep(660,.3);setTimeout(result,900)}
// ---------- áudio ----------
let AC,master,o1,o2,flt,eg,ng;
function audioInit(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.connect(AC.destination);o1=AC.createOscillator();o1.type='sawtooth';o2=AC.createOscillator();o2.type='square';flt=AC.createBiquadFilter();flt.type='lowpass';eg=AC.createGain();eg.gain.value=0;o1.connect(flt);o2.connect(flt);flt.connect(eg);eg.connect(master);o1.start();o2.start();
const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const ns=AC.createBufferSource();ns.buffer=b;ns.loop=true;const nf=AC.createBiquadFilter();nf.type='bandpass';nf.frequency.value=1800;ng=AC.createGain();ng.gain.value=0;ns.connect(nf);nf.connect(ng);ng.connect(master);ns.start();vol()}catch(e){AC=null}}
function vol(){if(master)master.gain.value=S.set.mute?0:S.set.vol}
function audio(sp,vm,th,sk){if(!AC)return;const t=AC.currentTime,g=Math.min(4,sp/vm*5|0),rpm=.25+.75*(sp/vm*5-g)*(g<4?1:.4)+(th?.1:0);o1.frequency.setTargetAtTime(40+rpm*95,t,.05);o2.frequency.setTargetAtTime(20+rpm*48,t,.05);flt.frequency.setTargetAtTime(300+rpm*900+(th?400:0),t,.05);eg.gain.setTargetAtTime(G.m=='play'&&!G.ui?.05+.06*(th?1:.3):0,t,.05);ng.gain.setTargetAtTime(G.m=='play'&&!G.ui?sk:0,t,.05)}
function beep(f,d=.08,ty='square',v=.12){if(!AC||S.set.mute)return;const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(master);o.start();o.stop(AC.currentTime+d)}
// ---------- desenho ----------
const fc=(c,x,y,r)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()},T=(s,x,y,sz,col,al)=>{ctx.font='800 '+sz+'px "Trebuchet MS",sans-serif';ctx.textAlign=al||'left';ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y)};
function dO(o){const{x,y,r,k}=o;switch(k){
case 0:fc('rgba(0,0,0,.25)',x+8,y+9,r*1.5);fc('#5a3b22',x,y,4);fc('#2d7a3f',x,y,r*1.5);fc('#3f9a52',x-3,y-3,r);break;
case 1:fc('rgba(0,0,0,.25)',x+8,y+9,r*1.3);fc('#1b4f33',x,y,r*1.4);fc('#276b43',x,y,r*.95);fc('#34855a',x,y,r*.5);break;
case 2:fc('rgba(0,0,0,.25)',x+5,y+6,r);fc('#6d6f73',x,y,r);fc('#8b8e93',x-r*.25,y-r*.25,r*.65);break;
case 3:fc('rgba(0,0,0,.2)',x+8,y+9,r*1.6);ctx.strokeStyle='#2f8f46';ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<7;i++){const a=i/7*TAU+o.s*6;ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r*2.2,y+Math.sin(a)*r*2.2)}ctx.stroke();fc('#7a5230',x,y,4);break;
case 4:fc('rgba(0,0,0,.2)',x+4,y+5,r);fc('#4f8a3a',x,y,r);fc('#6aa84f',x-2,y-2,r*.55);break;
case 5:ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(x-r+9,y-r*.8+10,2*r,1.6*r);ctx.fillStyle=o.c;ctx.fillRect(x-r,y-r*.8,2*r,1.6*r);ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(x-r,y,2*r,.8*r);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x-r,y-r*.8,2*r,r*.3);break;
case 6:ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-r+5,y-r+6,2*r,2*r);ctx.fillStyle=o.c;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.strokeRect(x-r+3,y-r+3,2*r-6,2*r-6)}}
function drawCar(c,x,y,a,col,st,lean,br,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(4,7+lean*3,26,13,0,0,TAU);c.fill();c.fillStyle='#14171c';
for(const[px,py,f]of[[14,-10,1],[14,10,1],[-14,-10,0],[-14,10,0]]){c.save();c.translate(px,py);if(f)c.rotate(st*.5);c.fillRect(-6,-3,12,6);c.restore()}
c.fillStyle=col;c.beginPath();c.roundRect(-23,-11,46,22,6);c.fill();c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-23,-2,46,4);c.fillStyle='#1b2430';c.beginPath();c.roundRect(-8,-8+lean*2,18,16,4);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-4,-6+lean*2,10,3);
c.fillStyle='#fff7c2';c.fillRect(21,-9,3,5);c.fillRect(21,4,3,5);c.fillStyle=br?'#ff2a2a':'#8a1f1f';c.fillRect(-24,-9,2,5);c.fillRect(-24,4,2,5);c.restore()}
function roads(x0,y0,x1,y1){const v=segs.filter(g=>Math.max(g.a[0],g.b[0])+g.w>x0&&Math.min(g.a[0],g.b[0])-g.w<x1&&Math.max(g.a[1],g.b[1])+g.w>y0&&Math.min(g.a[1],g.b[1])-g.w<y1);ctx.lineCap='round';ctx.lineJoin='round';
const ps=[[g=>g.t=='dirt'?g.w+8:g.w+10,g=>g.t=='dirt'?'#7d6140':'#22262c'],[g=>g.t=='dirt'?g.w:g.w-6,g=>g.t=='dirt'?'#b08a5a':'#c9ced6'],[g=>g.t=='dirt'?g.w*.5:g.w-16,g=>g.t=='dirt'?'#a37f52':'#454b55']];
for(const[wf,cf]of ps)for(const g of v){ctx.lineWidth=wf(g);ctx.strokeStyle=cf(g);ctx.beginPath();ctx.moveTo(g.a[0],g.a[1]);ctx.lineTo(g.b[0],g.b[1]);ctx.stroke()}
ctx.setLineDash([36,44]);ctx.lineWidth=4;ctx.strokeStyle='#f0d36a';for(const g of v)if(g.t=='asphalt'){ctx.beginPath();ctx.moveTo(g.a[0],g.a[1]);ctx.lineTo(g.b[0],g.b[1]);ctx.stroke()}ctx.setLineDash([])}
function chk(p,q,w){const a=Math.atan2(q[1]-p[1],q[0]-p[0]);ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(a);for(let i=0;i<10;i++)for(let j=0;j<2;j++){ctx.fillStyle=(i+j)%2?'#fff':'#111';ctx.fillRect(-14+j*14,-w/2+i*w/10,14,w/10)}ctx.restore()}
function draw(){const w=innerWidth,h=innerHeight,z=cam.z,vw=w/z,vh=h/z,x0=cam.x-vw/2-60,y0=cam.y-vh/2-60,x1=cam.x+vw/2+60,y1=cam.y+vh/2+60,R=G.race;
ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#186aa0';ctx.fillRect(0,0,cv.width,cv.height);const sx=shake?(rnd()-.5)*shake*14:0,sy=shake?(rnd()-.5)*shake*14:0;
ctx.setTransform(dpr*z,0,0,dpr*z,dpr*(w/2-cam.x*z+sx),dpr*(h/2-cam.y*z+sy));
const a0=Math.max(0,x0),b0=Math.max(0,y0),a1=Math.min(W,x1),b1=Math.min(H,y1);if(a1>a0&&b1>b0)ctx.drawImage(gc,a0*GS,b0*GS,(a1-a0)*GS,(b1-b0)*GS,a0,b0,a1-a0,b1-b0);
roads(x0,y0,x1,y1);
for(const q of WS)if(q.x>x0&&q.x<x1&&q.y>y0&&q.y<y1){fc('rgba(40,120,220,.4)',q.x,q.y,75);ctx.strokeStyle='#3d8bff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(q.x,q.y,75,0,TAU);ctx.stroke();T('🔧',q.x,q.y+16,48,'#fff','center')}
for(const p of POI)if(!S.found[p.id]&&p.x>x0&&p.x<x1&&p.y>y0&&p.y<y1){ctx.strokeStyle='#ffd23f';ctx.lineWidth=6;ctx.beginPath();ctx.arc(p.x,p.y,60*(1+.12*Math.sin(G.t*4)),0,TAU);ctx.stroke();T('⭐',p.x,p.y+14,40,'#fff','center')}
if(R&&!R.fin){const e=EV[R.i];if(R.cp==0)chk(e.pts[0],e.pts[1],130);for(let i=R.cp;i<Math.min(R.cp+2,e.cps.length);i++){const p=e.cps[i],n=i==R.cp;ctx.strokeStyle=n?'#ffd23f':'rgba(255,255,255,.5)';ctx.lineWidth=n?10:5;ctx.beginPath();ctx.arc(p[0],p[1],n?150:110,0,TAU);ctx.stroke();if(i==e.cps.length-1)T('🏁',p[0],p[1]+20,60,'#fff','center')}}
const cx0=Math.max(0,x0/GR|0),cx1=Math.min(GW-1,x1/GR|0),cy0=Math.max(0,y0/GR|0),cy1=y1/GR|0;for(let j=cy0;j<=cy1;j++)for(let i=cx0;i<=cx1;i++){const L=grid[j*GW+i];if(L)for(const o of L)dO(o)}
drawCar(ctx,car.x,car.y,car.a,cars[S.cur].c,car.st,car.lean,car.br,1);
for(const p of parts){ctx.globalAlpha=Math.max(0,p.l/p.m*.6);fc(p.c,p.x,p.y,p.s*(1.6-p.l/p.m))}ctx.globalAlpha=1;
if(G.m=='play')hud(w,h)}
function hud(w,h){ctx.setTransform(dpr,0,0,dpr,0,0);const u=cl(h/430,.8,1.35),R=G.race,e=R&&EV[R.i],kmh=Math.hypot(car.vx,car.vy)*.42|0;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=5;
T(money(S.money),14,26*u,18*u,'#ffd23f');T(kmh,14,78*u,52*u);T('km/h',20+String(kmh).length*28*u,78*u,16*u,'#ff8a3d');
const d=S.cars[S.cur].dmg;DN.forEach((n,i)=>{const y=(96+i*15)*u;T(['CAR','MOT','SUS','PNE'][i],14,y+9*u,10*u,'#ddd');ctx.shadowBlur=0;ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(48*u,y,80*u,8*u);ctx.fillStyle=d[i]<35?'#4cc27a':d[i]<70?'#f2b53a':'#e8452c';ctx.fillRect(48*u,y,80*u*(1-d[i]/100),8*u);ctx.shadowBlur=5});
if(R){T(fmt(R.t),w/2,34*u,30*u,'#fff','center');T(e.n+' · CP '+Math.min(R.cp+1,e.cps.length)+'/'+e.cps.length,w/2,54*u,13*u,'#ffd23f','center');ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(w/2-100*u,62*u,200*u,6*u);ctx.fillStyle='#ff6a1a';ctx.fillRect(w/2-100*u,62*u,200*u*R.cp/e.cps.length,6*u);
if(R.cd>0)T(Math.ceil(R.cd),w/2,h/2,120*u,'#ffd23f','center');if(!R.fin){const p=e.cps[R.cp],an=Math.atan2(p[1]-car.y,p[0]-car.x);ctx.save();ctx.translate(w/2+(car.x-cam.x)*cam.z,h/2+(car.y-cam.y)*cam.z);ctx.rotate(an);ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(90,0);ctx.lineTo(66,-12);ctx.lineTo(66,12);ctx.fill();ctx.restore()}}
const mw=170*u,mh=mw*H/W,mx=w-mw-12,my=12;ctx.shadowBlur=0;ctx.globalAlpha=.9;ctx.drawImage(mc,mx,my,mw,mh);ctx.globalAlpha=1;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(mx,my,mw,mh);
const m=(x,y,c,r)=>fc(c,mx+x/W*mw,my+y/H*mh,r*u);WS.forEach(q=>m(q.x,q.y,'#3d8bff',3.5));POI.forEach(q=>S.found[q.id]||m(q.x,q.y,'#ffd23f',2.5));if(R&&!R.fin){const t=e.cps[R.cp];m(t[0],t[1],'#fff',4)}m(car.x,car.y,'#ff6a1a',3.5)}
// ---------- telas ----------
function scr(h){ui.innerHTML='<div class=p>'+h+'</div>';ui.style.display='flex';G.ui=1;$('#ws').hidden=true}
function close(){ui.style.display='none';G.ui=0;G.pz=0}
function menu(){G.m='menu';G.race=null;scr('<h1>RALLY<em>ISLAND</em></h1><p class=sub>Rali arcade em uma ilha com seis regiões</p>'+(has()?'<button class=b data-a=cont>Continuar</button>':'')+'<button class="b'+(has()?' s':'')+'" data-a=new>Novo jogo</button><button class="b s" data-a=champ>Campeonato</button><button class="b s" data-a=garage>Garagem</button><button class="b s" data-a=sett>Configurações</button><button class="b s" data-a=cred>Créditos</button>')}
function champ(){scr('<div class=r><h2>Campeonato</h2><span class=mn>'+money(S.money)+'</span></div><p class=sub>Termine no pódio (top 3) para liberar a próxima prova. Repetir uma prova paga metade.</p>'+EV.map((e,i)=>'<div class=ev><div><b>'+(i+1)+'. '+e.n+'</b><br><small>Referência '+fmt(e.par)+' · Melhor '+(S.best[i]?fmt(S.best[i]):'—')+' · Prêmio até '+money(e.rw)+'</small></div>'+(i<S.unlocked?'<button class=b data-a=ev data-v='+i+'>Largar</button>':'<small>🔒 bloqueada</small>')+'</div>').join('')+'<button class="b s" data-a=back>Voltar</button>')}
function garage(from){G.gf=from;const c=cars[S.cur],cs=S.cars[S.cur],st=stats(),rc=repCost();
scr('<div class=r><h2>Garagem</h2><span class=mn>'+money(S.money)+'</span></div><div class=gr><div><canvas id=pv width=260 height=120 style="width:100%;background:#12161d;border-radius:4px"></canvas><b>'+c.n+'</b> · tração '+c.dr+'<br>Potência '+(st.pw|0)+' cv · Vel. máx. '+(st.vm*.42|0)+' km/h<br>Aderência '+(st.gr*100|0)+'% · Frenagem '+(st.br/10|0)+' · Estabilidade '+(st.sb*100|0)+'%'
+'<h2 style="margin-top:10px">Veículos</h2>'+cars.map((v,i)=>'<div class=r><span>'+v.n+' <small>'+v.dr+'</small></span>'+(S.owned.includes(i)?(i==S.cur?'<small>em uso</small>':'<button class="b s sm" data-a=sel data-v='+i+'>Usar</button>'):'<button class="b sm" data-a=buy data-v='+i+'>'+money(v.pr)+'</button>')+'</div>').join('')
+'</div><div><h2>Condição</h2>'+DN.map((n,i)=>'<div class=r><span>'+n+'</span><div class=bar><i style="width:'+(100-cs.dmg[i])+'%;background:'+(cs.dmg[i]<35?'#4cc27a':cs.dmg[i]<70?'#f2b53a':'#e8452c')+'"></i></div></div>').join('')+'<button class=b data-a=repair'+(rc?'':' disabled')+'>Reparar tudo '+(rc?money(Math.min(rc,S.money))+(S.money<rc?' (parcial)':''):'— sem danos')+'</button>'
+'<h2>Melhorias</h2>'+UPN.map((n,i)=>{const l=cs.up[i],cost=UPC[i]*(l+1);return'<div class=r><span>'+n+' <small>'+UPD[i]+'</small><br>'+'●'.repeat(l)+'○'.repeat(3-l)+'</span>'+(l>=3?'<small>MÁX</small>':'<button class="b sm" data-a=up data-v='+i+'>'+money(cost)+'</button>')+'</div>'}).join('')+'</div></div><button class="b s" data-a=gback>Voltar</button>');
const p=$('#pv');if(p&&p.getContext)drawCar(p.getContext('2d'),130,62,-.35,c.c,0,0,0,2.4)}
function sett(){scr('<h2>Configurações</h2><div class=r><span>Volume</span><input id=vol type=range min=0 max=1 step=.05 value='+S.set.vol+'></div><button class="b s" data-a=mute>Som: '+(S.set.mute?'desligado':'ligado')+'</button><button class="b s" data-a=fs>Tela cheia</button><button class="b s" data-a=resetp>Reiniciar progresso</button><button class=b data-a=back>Voltar</button>')}
function cred(){scr('<h2>Créditos</h2><p>Rally Island — jogo, gráficos procedurais e sons sintetizados em código.<br>Sem assets ou bibliotecas de terceiros nesta versão (veja ASSET_CREDITS.md).</p><button class=b data-a=back>Voltar</button>')}
function result(){const R=G.race;if(!R||G.m!='play')return;const e=EV[R.i],nx=R.pos<=3&&R.i+1<EV.length;scr('<h2>'+e.n+'</h2><p class=pos>'+R.pos+'º lugar</p><div class=r><span>Tempo <b>'+fmt(R.t)+'</b>'+(R.nb?' 🏆 novo recorde':'')+'</span><span class=mn>+'+money(R.rw)+'</span></div><table>'+R.all.map((a,i)=>'<tr'+(a[0]=='Você'?' class=me':'')+'><td>'+(i+1)+'º</td><td>'+a[0]+'</td><td>'+fmt(a[1])+'</td></tr>').join('')+'</table><small>Reparos e melhorias: oficinas (🔧) ou Garagem.</small>'+(nx?'<button class=b data-a=ev data-v='+(R.i+1)+'>Próxima prova</button>':'')+'<button class="b s" data-a=ev data-v='+R.i+'>Tentar de novo</button><button class="b s" data-a=champ>Campeonato</button><button class="b s" data-a=free>Explorar a ilha</button><button class="b s" data-a=exit>Menu</button>')}
function pause(){if(G.m!='play')return;if(G.ui){if(G.pz)close();return}scr('<h2>Pausado</h2><button class=b data-a=res>Continuar</button>'+(G.race?'<button class="b s" data-a=ev data-v='+G.race.i+'>Reiniciar prova</button>':'')+'<button class="b s" data-a=sett>Configurações</button><button class="b s" data-a=exit>Sair para o menu</button>');G.pz=1}
function place(p,q){Object.assign(car,{x:p[0],y:p[1],a:Math.atan2(q[1]-p[1],q[0]-p[0]),vx:0,vy:0,st:0,lean:0});cam.x=p[0];cam.y=p[1];parts=[];G.reg=-1}
function startFree(){G.m='play';G.race=null;audioInit();const q=S.pos;if(q){place([q[0],q[1]],[q[0]+Math.cos(q[2]),q[1]+Math.sin(q[2])])}else place(P[0],P[1]);close();toast('⭐ locais rendem dinheiro · 🔧 oficinas reparam',3500)}
function startRace(i){const e=EV[i];G.m='play';G.race={i,cp:0,t:0,cd:3.99,run:0,fin:0};audioInit();place(e.pts[0],e.pts[1]);close()}
const A={cont:startFree,new(){if(has()&&!confirm('Apagar o progresso salvo e começar de novo?'))return;S=def();save();startFree()},champ,garage:()=>garage('menu'),sett,cred,back(){G.m=='play'?(G.ui=0,pause()):menu()},ev:v=>startRace(+v),free:startFree,exit:menu,res:close,
gback(){G.gf=='play'?close():menu()},sel(v){S.cur=+v;save();garage(G.gf)},buy(v){const c=cars[v];if(S.money<c.pr)return toast('Dinheiro insuficiente');S.money-=c.pr;S.owned.push(+v);S.cur=+v;save();garage(G.gf)},
repair(){const rc=repCost(),f=Math.min(1,S.money/rc);if(!rc||f<=0)return;S.money-=Math.round(rc*f);S.cars[S.cur].dmg=S.cars[S.cur].dmg.map(d=>d*(1-f));save();beep(700,.15);garage(G.gf)},
up(i){const u=S.cars[S.cur].up,c=UPC[i]*(u[i]+1);if(u[i]>=3||S.money<c)return toast('Dinheiro insuficiente');S.money-=c;u[i]++;save();beep(800,.15);garage(G.gf)},
mute(){S.set.mute=!S.set.mute;vol();save();sett()},fs(){try{document.documentElement.requestFullscreen()}catch(e){}},resetp(){if(!confirm('Reiniciar TODO o progresso? Isso não pode ser desfeito.'))return;S=def();save();menu()}};
ui.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){audioInit();beep(520,.05);A[b.dataset.a](b.dataset.v)}});
ui.addEventListener('input',e=>{if(e.target.id=='vol'){S.set.vol=+e.target.value;vol();save()}});
$('#ws').onclick=()=>garage('play');$('#pz').onclick=pause;
// ---------- entrada ----------
const KM={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',Space:'h'};
addEventListener('keydown',e=>{const k=KM[e.code];if(k){keys[k]=1;e.preventDefault();audioInit()}if(e.code=='Escape')pause();if(e.code=='Enter'&&!$('#ws').hidden)$('#ws').click()});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)keys[k]=0});addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
document.querySelectorAll('#touch button').forEach(b=>{const k=b.dataset.k,on=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}tch[k]=1;b.classList.add('on');audioInit()},off=()=>{tch[k]=0;b.classList.remove('on')};b.onpointerdown=on;b.onpointerup=b.onpointercancel=b.onlostpointercapture=off});
document.addEventListener('touchmove',e=>{if(!e.target.closest||!e.target.closest('#ui'))e.preventDefault()},{passive:false});
const touch=matchMedia('(pointer:coarse)').matches||'ontouchstart'in window;if(touch)document.body.classList.add('touch');
addEventListener('pointerdown',function f(){if(!touch)return;removeEventListener('pointerdown',f);try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}});
const por=()=>matchMedia('(orientation:portrait)').matches;
function rs(){dpr=Math.min(devicePixelRatio||1,1.5);cv.width=innerWidth*dpr|0;cv.height=innerHeight*dpr|0}addEventListener('resize',rs);rs();
addEventListener('visibilitychange',()=>{if(document.hidden){save();if(G.m=='play'&&!G.ui)pause()}});
// ---------- loop ----------
let last=performance.now(),mi=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.033,(now-last)/1000);last=now;G.t+=dt;
for(const k of'udlrh')inp[k]=keys[k]||tch[k];document.body.classList.toggle('play',G.m=='play'&&!G.ui);
if(G.m=='play'&&!G.ui&&!por())upd(dt);else if(G.m=='menu'){mi+=dt*1.4;const i=mi|0,f=mi-i,p=P[i%N],q=P[(i+1)%N];car.x=p[0]+(q[0]-p[0])*f;car.y=p[1]+(q[1]-p[1])*f;car.a=Math.atan2(q[1]-p[1],q[0]-p[0]);car.vx=car.vy=0;if(AC)audio(0,1,0,0)}
const sp=Math.hypot(car.vx,car.vy),tz=cl(innerHeight/560,.5,1.1)*(1-.16*Math.min(1,sp/450));cam.z+=(tz-cam.z)*Math.min(1,dt*2);cam.x+=(car.x+car.vx*.3-cam.x)*Math.min(1,dt*6);cam.y+=(car.y+car.vy*.3-cam.y)*Math.min(1,dt*6);
if(!por())draw()}

