/* smldms asyncCurves adaptation: deterministic noise-driven controls and accumulated rotation.
   No clocks, missing globals, fills or blend modes are required for SVG plotting. */
function registerShapeLab(){
 shapeCatalog.push(['noise-circle','Noise Circle','organic'],['async-curves','Async Curves · smldms','radial'],['async-rosette','Rosette de Béziers','radial'],['dear-lorenz','Dear Lorenz · smldms','organic']);Object.assign(shapeDefaults,{asyncFrames:500,asyncFactor:.0618,asyncSpeed:.5,asyncTurn:1,asyncStart:0,asyncTemplate:0,asyncBrush:1,lorenzFrames:250,lorenzStride:5,lorenzSigma:10,lorenzRho:28,lorenzBeta:2.6667,lorenzDrift:1,lorenzSpin:1,lorenzZoom:20,lorenzMode:0,lorenzPlane:0,noiseAmount:12,noiseFrequency:2.5,coherence:80,curveDrift:30,curveTurn:137.5,curveTension:65,curveStart:0});
 shapeCapabilities.orbit.push('noiseAmount','noiseFrequency','coherence');shapeCapabilities['noise-circle']=['noiseAmount','noiseFrequency','coherence'];shapeCapabilities['async-rosette']=['curveDrift','curveTurn','curveTension','curveStart'];
 specs.shapes.push(['noiseAmount','Distorsion noise (%)',0,45,1],['noiseFrequency','Fréquence du noise',.3,8,.1],['coherence','Cohérence des contours (%)',0,100,1],['curveDrift','Dérive des points de contrôle (%)',0,100,1],['curveTurn','Rotation entre courbes (°)',1,180,.5],['curveTension','Ouverture des courbes (%)',5,100,1],['curveStart','Instant de départ',0,100,1]);
 const original=shapeLines;shapeLines=function(p,W,H,seed){const R=Math.min(W,H)*.44,cx=W/2,cy=H/2,n=noiseFactory(seed);if(p.shape==='async-curves')return asyncOriginalLines(p,W,H,seed);if(p.shape==='dear-lorenz')return dearLorenzLines(p,W,H,seed);if(p.shape==='async-rosette'){const curves=[],drift=p.curveDrift/100,tension=p.curveTension/100;for(let k=0;k<p.density*5;k++){const t=p.curveStart*.05+k*.024*drift,angle=k*p.curveTurn*Math.PI/180,co=Math.cos(angle),si=Math.sin(angle),controls=[[.84+n(t,11)*.35*drift,-.15+n(t*.96,33)*drift],[-.8*tension+n(t*.5,22)*drift,-1.1*tension+n(t*1.32,44)*drift],[-.8*tension+n(t*.532,55)*drift,1.1*tension+n(t,66)*drift],[.84+n(t*.04,77)*.35*drift,.15+n(t*2,88)*drift]];curves.push(Array.from({length:91},(_,j)=>{const u=j/90,v=1-u,c=[v*v*v,3*v*v*u,3*v*u*u,u*u*u],x=controls.reduce((z,p,i)=>z+p[0]*c[i],0)*R,y=controls.reduce((z,p,i)=>z+p[1]*c[i],0)*R;return[cx+x*co-y*si,cy+x*si+y*co]}))}return curves}
 if(p.shape==='noise-circle'){return Array.from({length:p.density},(_,i)=>{const t=(i+1)/p.density,base=R*(.08+.92*t);return Array.from({length:241},(_,j)=>{const a=j/240*Math.PI*2,noise=n(Math.cos(a)*p.noiseFrequency+t*(1-p.coherence/100)*5,Math.sin(a)*p.noiseFrequency+seed%37),rad=base*(1+noise*p.noiseAmount/100*1.8);return[cx+rad*Math.cos(a),cy+rad*Math.sin(a)]})})}
 const lines=original(p,W,H,seed);if(p.shape!=='orbit'||!p.noiseAmount)return lines;return lines.map((line,i)=>line.map(([x,y])=>{let dx=x-cx,dy=y-cy,a=Math.atan2(dy,dx),v=n(Math.cos(a)*p.noiseFrequency+i/lines.length*(1-p.coherence/100)*5,Math.sin(a)*p.noiseFrequency+seed%37)*p.noiseAmount/100;return[cx+dx*(1+v),cy+dy*(1+v)]}));};
}

// Abstract Sentiment / SVG-ASYNC-CURVES by smldms, CC BY 4.0.
// Geometry follows the supplied 500-frame SVG setup. p5 resets its transform each frame.
function asyncOriginalLines(p,W,H,seed){
 const rng=random(seed),n=plotrP5Noise(seed),off=Array.from({length:8},()=>rng()),out=[];
 const mirror=+p.asyncTemplate===1,rate=mirror?[.1,.048,.025,.033,.0266,.05,.02,.05]:[.025,.024,.0125,.033,.0133,.025,.001,.05];
 const at=(frame)=>Array.from({length:4},(_,j)=>{const xx=n((off[j*2]+rate[j*2]*frame*p.asyncSpeed*(mirror?2:1))*p.asyncFactor),yy=n((off[j*2+1]+rate[j*2+1]*frame*p.asyncSpeed*(mirror?2:1))*p.asyncFactor*(mirror?(j===3?10:1):5));return mirror?[xx*W,yy*H]:[(xx-.5)*W,(yy-.5)*H]});
 const bezier=c=>Array.from({length:81},(_,j)=>{const t=j/80,u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];return[0,1].map(ax=>c.reduce((z,v,k)=>z+v[ax]*b[k],0))});
 for(let k=0;k<p.asyncFrames;k++){const frame=k+p.asyncStart,c=at(frame),a=(frame+1)*p.asyncTurn*Math.PI/180,co=Math.cos(a),si=Math.sin(a);let lines=[];
  if(+p.asyncBrush===1)lines=[bezier(c)];
  else if(+p.asyncBrush===0)lines=[[...c,c[0]],c.map(([x,y])=>[mirror?W-x:-x*.5,mirror?H-y:-y*.5])];
  else if(+p.asyncBrush===4)lines=[[c[0],c[1],c[2],c[0]]];
  else if(+p.asyncBrush===2){const start=c[2][0]*960/W*Math.PI/180,stop=c[2][1]*960/W*Math.PI/180;let sweep=((stop-start)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);lines=[Array.from({length:65},(_,j)=>[c[0][0]+Math.abs(c[1][0])/2*Math.cos(start+sweep*j/64),c[0][1]+Math.abs(c[1][1])/2*Math.sin(start+sweep*j/64)])];}
  else {const virtualMillis=(frame+1)*1000/60,tight=n(virtualMillis*.0000002)*10-5,cs=[[n((frame+1)*.00001)*W,n((frame+1)*.02)*W],c[0],c[1],c[2],[n(virtualMillis*.001)*W,n(virtualMillis*.02)*W]],line=[];for(let q=0;q<cs.length-3;q++){const b=[cs[q+1],[0,1].map(ax=>cs[q+1][ax]+(1-tight)*(cs[q+2][ax]-cs[q][ax])/6),[0,1].map(ax=>cs[q+2][ax]-(1-tight)*(cs[q+3][ax]-cs[q+1][ax])/6),cs[q+2]];line.push(...bezier(b).slice(q?1:0))}lines=[line];}
  for(const line of lines){if(mirror){out.push(line);if([1,4].includes(+p.asyncBrush))out.push(line.map(([x,y])=>[W-x,H-y]));}else out.push(line.map(([x,y])=>[W/2+x*co-y*si,H/2+x*si+y*co]));}
 }return out;
}
// Dear Lorenz, smldms CC BY 4.0. Stored vertices drift after each redraw;
// fixed virtual milliseconds replace the original machine-dependent draw clock.
function dearLorenzLines(p,W,H,seed){const r=random(seed),n=plotrP5Noise(seed),points=[],out=[];let x=r(),y=0,z=0,off=.01;const dt=.01,scale=p.lorenzZoom*Math.min(W,H)/1024;
 for(let f=1;f<=p.lorenzFrames;f++){const ms=f*1000/60,angle=(Math.cos(ms*(.0001+(.000025-.0001)*n(ms)))*Math.PI*2+ms*.000005)*p.lorenzSpin,co=Math.cos(angle),si=Math.sin(angle);
 for(let sign of [1,-1]){points.push([x,y,z]);const dx=p.lorenzSigma*(y-x),dy=x*(p.lorenzRho-z)-y,dz=x*y-p.lorenzBeta*z;x+=dx*dt;y+=dy*dt;z+=dz*dt;
 if((+p.lorenzMode===0&&(f%p.lorenzStride===0||f===p.lorenzFrames))||(+p.lorenzMode===1&&f===p.lorenzFrames)){const axes=+p.lorenzPlane===1?[0,2]:+p.lorenzPlane===2?[1,2]:[0,1];out.push(points.map(v=>{const a=v[axes[0]]*sign*scale,b=(v[axes[1]]-(axes[1]===2?25:0))*sign*scale;return[W/2+a*co-b*si,H/2+a*si+b*co]}));}
 for(const v of points){const a=r()*Math.PI*2,d=(.001+.049*n(off))*p.lorenzDrift;v[0]+=Math.cos(a)*d;v[1]+=Math.sin(a)*d;off+=.001;}
 }}return out.filter(v=>v.length>1);
}
function shapeLabParameterSpecs(p){const common=[['scale','Échelle (%)',20,220,1],['rotation','Rotation (°)',-180,180,1]];
 if(p.shape==='async-curves')return [['asyncFrames','Nombre de courbes / images',20,1500,10],['asyncFactor','Fréquence du noise',.005,.2,.0001],['asyncSpeed','Vitesse d’évolution',.05,3,.05],...(p.asyncTemplate==0?[['asyncTurn','Rotation par image (°)',0,8,.1]]:[]),['asyncStart','Première image',0,2000,10],...common];
 if(p.shape==='dear-lorenz')return [['lorenzFrames','Durée de simulation (images)',30,500,10],...(p.lorenzMode==0?[['lorenzStride','Une empreinte toutes les N images',1,25,1]]:[]),['lorenzSigma','Sigma · convection',7,15,.1],['lorenzRho','Rho · attraction',23,50,.1],['lorenzBeta','Bêta · dissipation',1.6,2.7,.01],['lorenzDrift','Dérive des trajectoires',0,4,.1],['lorenzSpin','Rotation temporelle',0,3,.05],['lorenzZoom','Amplitude du portrait',10,33,.5],...common];return null;
}
function shapeLabControlsHTML(p){if(p.shape==='async-curves')return choice('asyncTemplate','Composition',[['0','Rotation · setup SVG'],['1','Duo en miroir']],String(p.asyncTemplate))+choice('asyncBrush','Geste',[['1','Béziers'],['0','Quadrilatères'],['2','Arcs'],['3','Courbes libres'],['4','Triangles']],String(p.asyncBrush))+'<p class="tip">Ton setup SVG : 500 images, facteur 0,0618, vitesse 0,5 et rotation de 1° par image. Chaque courbe suit les points de contrôle bruités.</p>';
 if(p.shape==='dear-lorenz')return choice('lorenzMode','Empreintes',[['0','Accumulation · original'],['1','Trajectoire finale']],String(p.lorenzMode))+choice('lorenzPlane','Projection',[['0','XY'],['1','XZ'],['2','YZ']],String(p.lorenzPlane))+'<p class="tip">Les deux trajectoires miroir sont redessinées et dérivent à chaque étape. Le pas des empreintes allège les superpositions pour la plume.</p>';return '';}
function bindShapeLabControls(){for(const key of ['asyncTemplate','asyncBrush','lorenzMode','lorenzPlane'])if($(key))$(key).onchange=e=>{s.params[key]=+e.target.value;controls();schedule()};}
