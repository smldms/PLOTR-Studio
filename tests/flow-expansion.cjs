const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx=vm.createContext({performance,atob,btoa,structuredClone,console,document:{getElementById:()=>({checked:true}),querySelectorAll:()=>[],addEventListener(){}},localStorage:{getItem:()=>null},requestAnimationFrame(){}}),run=c=>vm.runInContext(c,ctx);
for(const file of ['font-data','typography','poster','geometry-engines','creative-engines','image-engine','studio-next','flow-lab','explorer','app'])run(fs.readFileSync('dist/'+file+'.js','utf8').replace('controls();showFavs();bindPosterUI();render();',''));
run('registerStudioModel();normalizeState();s.poster.enabled=false;s.engine="flow";');
for(const mode of ['orbit','dipole','dots','flowdots','streamlines']){run(`s.params={...defaults.flow,flowMode:'${mode}'};generate()`);assert(run('paths.length>0'),mode);assert(run('paths.every(p=>p.points.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=s.margin-.001&&x<=dims[0]-s.margin+.001&&y>=s.margin-.001&&y<=dims[1]-s.margin+.001))'),mode+' finite clipped');const baseline=run('JSON.stringify(paths)');run('generate()');assert.equal(run('JSON.stringify(paths)'),baseline,mode+' deterministic');console.log(mode,run('paths.length'));}
run('s.params={...defaults.flow,flowMode:"orbit",distortion:0};generate()');const orbit=run('JSON.stringify(paths)');run('s.params.distortion=1;generate()');assert.notEqual(run('JSON.stringify(paths)'),orbit);assert(!run('flowLabSpecs({...s.params,distortion:0}).some(x=>x[0]==="noiseScale")'));
run('s.params={...defaults.flow,flowMode:"dots",density:70,length:100,spacing:3,plexus:0};generate()');const dotPaths=run('paths.length');run('s.params.plexus=1;generate()');assert(run('paths.length')>dotPaths);assert(run('paths.filter(p=>p.points.length===2).every(p=>Math.hypot(p.points[1][0]-p.points[0][0],p.points[1][1]-p.points[0][1])<=s.params.linkMax+.001)'));assert(!run('flowLabSpecs({...s.params,plexus:0}).some(x=>x[0]==="linkMax")'));
run('s.params={...defaults.flow,flowMode:"flowdots",drift:0,combCount:20,dotPitch:4};generate()');const calm=run('JSON.stringify(paths)');run('s.params.drift=90;generate()');assert.notEqual(run('JSON.stringify(paths)'),calm);run('s.params={...defaults.flow,flowMode:"streamlines",lineLimit:30};generate()');assert(run('paths.length<=30'));const lines=run('JSON.stringify(paths)');run('s.params.fieldKind=2;generate()');assert.notEqual(run('JSON.stringify(paths)'),lines);
for(const mode of ['streamlines','flowdots','dots']){const start=performance.now();run(`s.params={...defaults.flow,flowMode:'${mode}',lineGap:1,lineLimit:350,combCount:120,dotPitch:1,density:360,length:360,spacing:1,plexus:1};generate()`);assert(run('paths.every(p=>p.points.every(v=>v.every(Number.isFinite)))'));console.log(mode+' stress '+Math.round(performance.now()-start)+'ms / '+run('paths.length')+' paths')}
console.log('Flow expansion: deterministic clipped paths, Plexus distances, orbit noise, comb deformation, distinct arithmetic fields and stress bounds OK');
const signature = () => require('node:crypto').createHash('sha256').update(run('JSON.stringify(paths)')).digest('hex');
for(let fieldKind=0;fieldKind<12;fieldKind++){
  run(`s.params={...defaults.flow,flowMode:'streamlines',fieldKind:${fieldKind},lineLimit:8};generate()`);
  const original=signature();
  assert(run('paths.length>0 && paths.every(p=>p.points.flat().every(Number.isFinite))'));
  run(`Object.assign(s.params,{fieldKind:0,fieldB:${fieldKind},fieldMix:1});generate()`);
  assert.equal(signature(),original);
  run('s.params.fieldMix=.42;generate()');
  const blended=signature();
  run('generate()');
  assert.equal(signature(),blended);
}

// Test the sample-to-sample exclusion radius used by the native RK2 tracer.
run("s.params={...defaults.flow,flowMode:'streamlines',fieldKind:8,fieldB:4,fieldMix:.35,lineGap:3,lineLimit:25};generate()");
const cells=new Map(), gap=3;
for(const {points} of run('paths')){
  for(const [x,y] of points){
    const col=Math.floor(x/gap),row=Math.floor(y/gap);
    for(let i=col-1;i<=col+1;i++)for(let j=row-1;j<=row+1;j++){
      for(const [px,py] of cells.get(i+','+j)||[])assert(Math.hypot(x-px,y-py)>=gap*.78-1e-8);
    }
  }
  for(const point of points){
    const key=point.map(v=>Math.floor(v/gap)).join(',');
    if(!cells.has(key))cells.set(key,[]);
    cells.get(key).push(point);
  }
}
