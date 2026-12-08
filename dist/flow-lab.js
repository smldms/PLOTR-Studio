const lineFields=[['interference','Interférences'],['vortex','Vortex'],['saddle','Selle'],['classic','Classic'],['curl','Curl noise'],['laminar','Laminaire'],['orbit','Orbites fluides'],['wave','Vagues convergentes'],['dipole','Multipolaire orbital'],['radial','Multipolaire radial'],['quad','Quadrupôle'],['shear','Cisaillement']];
const linePresets=[
 ['Marées croisées',0,7,.35,4,2.5],['Archipel',8,6,.28,7,2],['Champ de limaille',9,5,.12,8,2],
 ['Quatre vents',10,7,.18,4,3],['Sillage',11,4,.24,4,1.75],['Œil du cyclone',1,3,.18,4,2.25],
 ['Drapé',5,0,.32,4,2],['Faille',2,11,.45,4,3.5]
];
/* Independent mathematical constructions. All geometry is explicit pen paths. */
const flowModes=[['classic','Vortex & attracteurs'],['curl','Curl noise'],['laminar','Courants laminaires'],['orbit','Orbites fluides'],['saddle','Champ hyperbolique'],['wave','Vagues convergentes'],['dipole','Champs magnétiques'],['dots','Particules / Plexus'],['poles','Aiguilles du champ'],['flowdots','Flow Dot · trame fluide'],['streamlines','Flow Lines · lignes équidistantes']];
const pulsarModes=[['peaks','Pulsar / Unknown waves'],['dunes','Dunes'],['strata','Strates fracturées'],['echo','Échos harmoniques'],['mesh','Maille de relief']];
const pulsarDefaults={mode:'peaks',density:70,amplitude:32,frequency:5,roughness:55,width:65,center:50,depth:75,coherence:70,peaks:3,samples:280,occlusion:true};
function lineControlsHTML(p){
 const fields=lineFields.map(([,label],i)=>[i,label]);
 return choice('linePreset','Appliquer un preset',[['','Choisir…'],...linePresets.map(([label],i)=>[i,label])],'')+
 choice('flowArithmetic','Champ A',fields,p.fieldKind)+choice('flowSecondary','Champ B',fields,p.fieldB??1);
}
function bindLineControls(){
 for(const [id,key] of [['flowArithmetic','fieldKind'],['flowSecondary','fieldB']]){
   const el=$(id);if(el)el.onchange=()=>{s.params[key]=Number(el.value);controls();schedule()};
 }
 for(const el of document.querySelectorAll('[data-param="fieldMix"],[data-number="fieldMix"]'))el.addEventListener('change',()=>{controls();schedule()});
 const preset=$('linePreset');if(preset)preset.onchange=()=>{
   if(!preset.value)return;
   const [,fieldKind,fieldB,fieldMix,poleCount,lineGap]=linePresets[Number(preset.value)];
   Object.assign(s.params,{fieldKind,fieldB,fieldMix,poleCount,lineGap});controls();schedule();
 };
}
function registerFlowLab(){Object.assign(defaults.flow,{flowMode:'classic',spacing:2,angle:0,separation:0,markLength:2,distortion:.45,noiseScale:2.4,poleCount:4,plexus:0,linkMin:.8,linkMax:5,neighbors:3,dotSize:.22,combCount:55,dotPitch:2.5,opening:18,drift:70,lineGap:2.5,lineLimit:180,fieldKind:0,fieldB:1,fieldMix:0,fieldScale:2.8});defaults.pulsar={...pulsarDefaults};specs.pulsar=[['density','Lignes de profondeur',12,160,1],['amplitude','Hauteur du relief (mm)',0,75,1],['frequency','Fréquence du relief',1,14,.2],['roughness','Détail / rugosité (%)',0,100,1],['width','Largeur du massif (%)',15,100,1],['center','Position du massif (%)',15,85,1],['depth','Profondeur occupée (%)',25,100,1],['coherence','Continuité entre strates (%)',0,100,1],['peaks','Massifs',1,7,1],['samples','Résolution horizontale',80,480,10]];names.pulsar='PULSAR';titles.pulsar='Le son devient paysage.';}
function plexusSpecs(p){return [['plexus','Liaisons Plexus · 0 non / 1 oui',0,1,1],...(p.plexus?[['linkMin','Distance minimale des liens (mm)',0,10,.25],['linkMax','Distance maximale des liens (mm)',1,20,.25],['neighbors','Liens maximum par point',1,8,1]]:[])]}
function flowLabSpecs(p){const mode=p.flowMode||'classic';if(mode==='classic')return specs.flow;
 if(mode==='flowdots')return [['combCount','Colonnes de points',12,120,1],['dotPitch','Pas vertical des points (mm)',1,8,.25],['dotSize','Diamètre des points (mm)',.1,1,.05],['frequency','Fréquence des ondulations',.3,6,.1],['drift','Déviation de la trame (%)',0,100,1],['opening','Grille calme en tête (%)',0,60,1],...plexusSpecs(p)];
 if(mode==='streamlines'){
   const mix=p.fieldMix||0;
   const active=[...(mix<1?[p.fieldKind]:[]),...(mix>0?[p.fieldB]:[])];
   const uses=(...ids)=>active.some(id=>ids.includes(id));
   const controls=[['lineGap','Écart entre lignes (mm)',1,7,.25],['lineLimit','Nombre maximal de lignes',30,350,1],['fieldMix','Fusion A → B',0,1,.01],['fieldScale','Échelle du champ',.6,6,.1],['angle','Rotation du champ (°)',-180,180,1]];
   if(uses(8,9))controls.push(['poleCount','Nombre de pôles',2,12,1]);
   if(uses(3,4,5,7,11))controls.push(['frequency','Fréquence',.3,6,.1],['amplitude','Amplitude',.2,4,.1]);
   if(uses(3,6,8))controls.push(['force','Force radiale',-3,3,.1]);
   if(uses(6,8))controls.push(['distortion','Distorsion orbitale',0,2,.05]);
   return controls;
 }
 const base=specs.flow.filter(v=>['density','frequency','amplitude','length'].includes(v[0]));if(['orbit','saddle','dipole'].includes(mode))base.splice(1,2,['force','Intensité du champ',.2,3,.1]);
 if(['orbit','dipole'].includes(mode)){base.push(['distortion','Distorsion par le bruit',0,2,.05]);if(p.distortion>0)base.push(['noiseScale','Fréquence de distorsion',.3,6,.1]);}if(mode==='dipole')base.push(['poleCount','Nombre de pôles',2,7,1]);
 if(mode==='poles')return [['spacing','Pas de la grille (mm)',2,12,.25],['markLength','Longueur des aiguilles (mm)',.5,10,.25],['frequency','Fréquence du champ',.3,6,.1],['amplitude','Turbulence',.2,4,.1]];
 if(mode==='dots')base.push(['spacing','Pas entre particules (mm)',1,8,.25],['dotSize','Diamètre des points (mm)',.1,1,.05],...plexusSpecs(p));if(['curl','laminar','wave','dots'].includes(mode))base.push(['angle','Direction (°)',-180,180,1]);if(mode!=='dots')base.push(['separation','Distance entre trajectoires (mm)',0,3,.25]);return base;}
// Dots are real circular paths, not an SVG fill or a thick virtual pen.
function flowDot(point,diameter,layer){const radius=diameter/2;add(Array.from({length:9},(_,i)=>[point[0]+Math.cos(i*Math.PI/4)*radius,point[1]+Math.sin(i*Math.PI/4)*radius]),layer)}
function connectFlowPoints(points,p,colors){if(!p.plexus||p.linkMax<=p.linkMin)return;const stride=Math.max(1,Math.ceil(points.length/6000)),nodes=points.filter((_,i)=>i%stride===0),cells=new Map,degree=new Uint8Array(nodes.length),d=p.linkMax,lo=p.linkMin,cellKey=(x,y)=>x+','+y;
 nodes.forEach((pt,i)=>{const key=cellKey(Math.floor(pt[0]/d),Math.floor(pt[1]/d));if(!cells.has(key))cells.set(key,[]);cells.get(key).push(i)});
 for(let i=0;i<nodes.length;i++){const a=nodes[i],cx=Math.floor(a[0]/d),cy=Math.floor(a[1]/d),near=[];for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const bucket=cells.get(cellKey(cx+dx,cy+dy))||[];for(let k=0;k<bucket.length;k+=Math.max(1,Math.ceil(bucket.length/160))){const j=bucket[k];if(j<=i||degree[j]>=p.neighbors)continue;const b=nodes[j],distance=Math.hypot(a[0]-b[0],a[1]-b[1]);if(distance>=lo&&distance<=d&&distance>.03)near.push({j,distance})}}
 near.sort((a,b)=>a.distance-b.distance||a.j-b.j);for(const {j}of near){if(degree[i]>=p.neighbors)break;if(degree[j]>=p.neighbors)continue;add([a,nodes[j]],i%colors);degree[i]++;degree[j]++;}}
}
function drawFlowDots(p,colors){const [W,H]=dims,m=s.margin,w=W-2*m,h=H-2*m,points=[],rows=Math.floor(h/p.dotPitch),f=p.frequency,calm=p.opening/100,seedWave=random(s.seed),phaseA=seedWave()*Math.PI*2,phaseB=seedWave()*Math.PI*2;
 // Each row keeps its y coordinate: the comb deforms laterally, without random jitter.
 for(let col=0;col<p.combCount;col++){let x=m+(col+.5)*w/p.combCount;for(let row=0;row<=rows;row++){const y=m+row*p.dotPitch;if(x>=m&&x<=W-m){const pt=[x,y];points.push(pt);flowDot(pt,p.dotSize,col%colors)}const substeps=8,dy=p.dotPitch/substeps;for(let k=0;k<substeps;k++){const t=(row*p.dotPitch+k*dy)/h,u=(x-m)/w,envelope=Math.pow(Math.max(0,(t-calm)/(1-calm)),1.4);const velocity=(Math.sin(u*f*6.28+t*2.8+phase+phaseA)+.47*Math.sin(u*f*9.17-t*4.3+phase*.7+phaseB))*p.drift/100*envelope*.55;x+=velocity*dy;}}}connectFlowPoints(points,p,colors);}
function posterFlowDirection(x,y,vx,vy){if(s.poster.enabled&&s.poster.effect==='repel'){let f=textForce(x,y);vx+=f[0]*s.poster.strength;vy+=f[1]*s.poster.strength}let d=Math.hypot(vx,vy)||1;return[vx/d,vy/d]}
function flowFieldSampler(p,mode,noise,a){
 const count=mode==='quad'?4:p.poleCount;
 const poleSeed=random(s.seed+901);
 const poles=Array.from({length:count},(_,i)=>{
   const angle=i*Math.PI*2/count+.35;
   const radius=()=>mode==='quad' ? .26 : .22+poleSeed()*.08;
   return [Math.cos(angle)*radius(),Math.sin(angle)*radius(),i%2?1:-1];
 });
 return (u,v)=>{const k=p.frequency,nn=noise(u*k+phase*.12,v*k);let vx,vy;
 if(mode==='orbit'){const d=Math.hypot(u,v)+.01;vx=-v/d+p.force*u*.6;vy=u/d+p.force*v*.6}
 else if(mode==='saddle'){vx=u*p.force+.12;vy=-v*p.force}
 else if(mode==='shear'){vx=1;vy=Math.tanh(v*k*4)*p.amplitude}
 else if(mode==='radial'||mode==='quad'){vx=0;vy=0;for(const [cx,cy,sign] of poles){const dx=u-cx,dy=v-cy,gain=sign/(dx*dx+dy*dy+.014);vx+=dx*gain;vy+=dy*gain}}
 else if(mode==='dipole'){vx=.2;vy=.1;for(const [cx,cy,sign]of poles){let dx=u-cx,dy=v-cy,d=dx*dx+dy*dy+.014;vx+=(-dy+dx*sign*.24*p.force)/d;vy+=(dx+dy*sign*.24*p.force)/d}}
 else if(mode==='curl'){const e=.006,dx=(noise(u*k+e+phase*.12,v*k)-noise(u*k-e+phase*.12,v*k))/(2*e),dy=(noise(u*k+phase*.12,v*k+e)-noise(u*k+phase*.12,v*k-e))/(2*e);vx=dy*p.amplitude+Math.cos(a)*.4;vy=-dx*p.amplitude+Math.sin(a)*.4}
 else{let theta=a+(mode==='laminar'?nn*.7:mode==='wave'?Math.sin(u*k*6+phase)*Math.cos(v*k*2)*.6:nn*Math.PI)*p.amplitude;vx=Math.cos(theta);vy=Math.sin(theta)}
 if(['orbit','dipole'].includes(mode)&&p.distortion){const angle=Math.atan2(vy,vx)+noise(u*p.noiseScale+phase*.12,v*p.noiseScale)*p.distortion*2.8;vx=Math.cos(angle);vy=Math.sin(angle)}
return [vx,vy]}}
function drawEvenFlowLines(p,colors){const [W,H]=dims,m=s.margin,w=W-2*m,h=H-2*m,gap=p.lineGap,step=Math.min(.55,gap*.3),cells=new Map,r=random(s.seed),rotation=p.angle*Math.PI/180,co=Math.cos(rotation),si=Math.sin(rotation),cellKey=(x,y)=>x+','+y;
 // Legacy coordinates span three field units per scale step. At the default
 // scale, sample the native FLOW fields over their original paper extent.
 const nativeScale=3*defaults.flow.fieldScale;
 const makeSampler=kind=>{
   if(kind<3)return (X,Y)=>{let a;if(kind===1)a=Math.atan2(Y,X)+Math.PI/2+.35*Math.sin(Math.hypot(X,Y)*1.8+phase);else if(kind===2)a=Math.atan2(-Y+.15*Math.sin(X*2+phase),X+.16);else a=Math.atan2(Math.cos(Math.cos(Y)-X*Y+phase),X*.7)+.28*Math.sin(Y*1.4);a+=rotation;return [Math.cos(a),Math.sin(a)]};
   const mode=lineFields[kind][0],noise=noiseFactory(s.seed);
   const classic=mode==='classic' && classicFlowField(p,W,H,noise);
   const sample=classic? (u,v)=>classic(W/2+u*w,H/2+v*h):flowFieldSampler(p,mode,noise,0);
   return (X,Y)=>{const [x,y]=sample(X/nativeScale,Y/nativeScale),len=Math.hypot(x,y)||1;return [(co*x-si*y)/len,(si*x+co*y)/len]};
 };
 const mix=p.fieldMix||0,first=makeSampler(p.fieldKind),second=mix && makeSampler(p.fieldB??1);
 const field=(x,y)=>{
   const u=(x-W/2)/w*p.fieldScale*3,v=(y-H/2)/h*p.fieldScale*3,X=u*co+v*si,Y=-u*si+v*co;
   let [vx,vy]=first(X,Y);
   if(mix){const [bx,by]=second(X,Y);vx=vx*(1-mix)+bx*mix;vy=vy*(1-mix)+by*mix}
   return posterFlowDirection(x,y,vx,vy);
 };
 const near=(pt,distance)=>{let cx=Math.floor(pt[0]/gap),cy=Math.floor(pt[1]/gap);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(const q of cells.get(cellKey(cx+dx,cy+dy))||[])if(Math.hypot(pt[0]-q[0],pt[1]-q[1])<distance)return true;return false};
 const inside=pt=>pt[0]>=m&&pt[0]<=W-m&&pt[1]>=m&&pt[1]<=H-m;
 let queue=[[W/2+(r()-.5)*w*.16,H/2+(r()-.5)*h*.16]],cursor=0,count=0,attempts=0;const maxSteps=Math.ceil(Math.hypot(w,h)*2/step),limit=Math.round(p.lineLimit);
 while(count<limit&&attempts<limit*18){if(cursor>=queue.length){const source=posterSource(r);queue.push(source||[m+r()*w,m+r()*h])}const seed=queue[cursor++];attempts++;if(!inside(seed)||near(seed,gap*.95))continue;
 const trace=sign=>{const line=[],visited=new Map;let pt=seed;for(let j=0;j<maxSteps;j++){if(!inside(pt)||near(pt,gap*.78))break;const k=cellKey(Math.floor(pt[0]/step),Math.floor(pt[1]/step)),seen=visited.get(k);if(seen!==undefined&&j-seen>8)break;visited.set(k,j);line.push(pt);const v=field(...pt),mid=[pt[0]+v[0]*sign*step*.5,pt[1]+v[1]*sign*step*.5],q=field(...mid);pt=[pt[0]+q[0]*sign*step,pt[1]+q[1]*sign*step]}return line};
 const back=trace(-1),forward=trace(1),line=[...back.reverse().slice(0,-1),...forward];if(line.length<6)continue;add(line,count%colors);count++;for(let j=0;j<line.length;j++){const pt=line[j],key=cellKey(Math.floor(pt[0]/gap),Math.floor(pt[1]/gap));if(!cells.has(key))cells.set(key,[]);cells.get(key).push(pt);if(j%Math.max(3,Math.round(gap*2/step))===0&&queue.length<limit*60){const v=field(...pt);for(const side of [-1,1])queue.push([pt[0]-v[1]*gap*1.08*side,pt[1]+v[0]*gap*1.08*side])}}}
}
function drawFlowLab(p,colors){if(p.flowMode==='flowdots'){drawFlowDots(p,colors);return}if(p.flowMode==='streamlines'){drawEvenFlowLines(p,colors);return}const [W,H]=dims,m=s.margin,w=W-2*m,h=H-2*m,r=random(s.seed),noise=noiseFactory(s.seed),mode=p.flowMode,a=p.angle*Math.PI/180,occ=new Map,step=.65,dots=[];
 const sample=flowFieldSampler(p,mode,noise,a);
 const field=(x,y)=>posterFlowDirection(x,y,...sample((x-W/2)/w,(y-H/2)/h));
 if(mode==='poles'){for(let y=m+p.spacing/2;y<H-m;y+=p.spacing)for(let x=m+p.spacing/2;x<W-m;x+=p.spacing){let[vx,vy]=field(x,y),l=p.markLength/2;add([[x-vx*l,y-vy*l],[x+vx*l,y+vy*l]],Math.floor((x-m)/p.spacing)%colors)}return}
 for(let i=0;i<p.density;i++){let source=posterSource(r),x=source?.[0]??m+r()*w,y=source?.[1]??m+r()*h,pts=[],local=[];for(let j=0;j<p.length;j++){if(x<m||x>W-m||y<m||y>H-m)break;const sep=mode==='dots'?0:p.separation,gx=Math.floor(x/Math.max(.1,sep)),gy=Math.floor(y/Math.max(.1,sep)),key=gx+','+gy;let near=false;if(sep)for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(const q of occ.get((gx+dx)+','+(gy+dy))||[])if(Math.hypot(x-q[0],y-q[1])<sep)near=true;if(near)break;local.push({key,point:[x,y]});if(mode==='dots'){if(j%Math.max(1,Math.round(p.spacing/step))===0){const pt=[x,y];dots.push(pt);flowDot(pt,p.dotSize,i%colors)}}else pts.push([x,y]);const[vx,vy]=field(x,y);x+=vx*step;y+=vy*step}if(mode!=='dots')add(pts,i%colors);if(pts.length>3)for(const {key,point} of local){if(!occ.has(key))occ.set(key,[]);occ.get(key).push(point)}}if(mode==='dots')connectFlowPoints(dots,p,colors);
}
// Front-to-back horizon clipping: interpolate intersections; hidden parts never enter SVG.
function drawPulsar(p,colors){const [W,H]=dims,m=s.margin,w=W-2*m,h=H-2*m,N=p.samples,r=random(s.seed),n=noiseFactory(s.seed),centers=Array.from({length:p.peaks},(_,i)=>({x:p.center/100+(i-(p.peaks-1)/2)*.13,weight:.6+r()*.4})),horizon=Array(N+1).fill(Infinity),grid=[];
 for(let row=p.density-1;row>=0;row--){const t=row/(p.density-1),base=m+h*(.17+t*p.depth/100*.8),line=[];
 for(let j=0;j<=N;j++){let u=j/N,z=t*(1-p.coherence/100)*9+phase*.15,envelope=0;for(const c of centers)envelope=Math.max(envelope,c.weight*Math.exp(-Math.pow((u-c.x)/(p.width/100*.22),2)*2));let low=n(u*p.frequency,z+5),fine=n(u*p.frequency*4,z*2+9),val;
 if(p.mode==='dunes')val=.55+.4*Math.sin(u*p.frequency*5+t*(1-p.coherence/100)*12+phase)+fine*p.roughness/400;
 else if(p.mode==='strata')val=.15+Math.abs(low)*1.5+Math.abs(fine)*p.roughness/150;
 else if(p.mode==='echo')val=Math.pow((1+Math.sin(u*p.frequency*8+t*(1-p.coherence/100)*15+phase))/2,2)*(.8+fine*p.roughness/300);
 else val=.12+Math.abs(low)*1.4+Math.abs(fine)*p.roughness/130;
 line.push([m+u*w,base-p.amplitude*envelope*val]);}
 grid.push(line);let part=[];const flush=()=>{if(part.length>1)add(part,row%colors);part=[]};for(let j=0;j<N;j++){const a=line[j],b=line[j+1],da=a[1]-horizon[j],db=b[1]-horizon[j+1],va=!p.occlusion||da<=0,vb=!p.occlusion||db<=0;if(va){if(!part.length)part.push(a);if(vb)part.push(b);else{const q=da/(da-db);part.push([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]);flush()}}else if(vb){const q=da/(da-db);part.push([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q],b)}else flush()}flush();for(let j=0;j<=N;j++)horizon[j]=Math.min(horizon[j],line[j][1]);}
 if(p.mode==='mesh'){// Only join samples whose two vertices are visible from the front.
 const seen=Array(N+1).fill(Infinity);for(let i=0;i<grid.length-1;i++){const a=grid[i],b=grid[i+1];for(let j=0;j<=N;j+=Math.max(2,Math.round(N/50))){if(!p.occlusion||(a[j][1]<=seen[j]+.001&&b[j][1]<=a[j][1]))add([a[j],b[j]],i%colors)}for(let j=0;j<=N;j++)seen[j]=Math.min(seen[j],a[j][1]);}}
}
