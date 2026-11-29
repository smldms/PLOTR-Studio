const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx=vm.createContext({performance,atob,btoa,structuredClone,console,document:{getElementById:()=>({checked:true}),querySelectorAll:()=>[],addEventListener(){}},localStorage:{getItem:()=>null},requestAnimationFrame(){}}),run=c=>vm.runInContext(c,ctx);
for(const file of ['p5-noise','font-data','typography','poster','geometry-engines','creative-engines','image-engine','studio-next','flow-lab','explorer','type-lab','app'])run(fs.readFileSync('dist/'+file+'.js','utf8').replace('controls();showFavs();bindPosterUI();render();',''));
run('registerStudioModel();normalizeState();');
// At integer origin each octave addresses the first seeded table value.
assert.equal(run('plotrP5Noise(0)(0)'),1013904223/4294967296*.9375);
assert.equal(run('plotrP5Noise(123)(-2.2,-3.7,-.8)'),run('plotrP5Noise(123)(2.2,3.7,.8)'));
assert.notEqual(run('plotrP5Noise(123)(2.2,3.7,.8)'),run('plotrP5Noise(124)(2.2,3.7,.8)'));
run("s.engine='type';s.poster.enabled=false;s.params={...defaults.type,layout:'compose',font:'archivo',text:'O',size:35,amplitude:0,y:20,texture:'roots',labPointSteps:1};generate();");
const orig=run('typeRaw.map(p=>p.points)'),starts=run('typePointAnchors(typeRaw.map(p=>p.points),s.params.labPointSpacing)'),paths=run('paths');
assert(orig.length>=2,'counter and outer contour');assert(starts.length>100);assert(paths.length>100);
assert(paths.some(p=>p.points.at(-1)[1]<p.points[0][1]),'points may grow upward, not only downward');
assert(paths.some(p=>p.points.at(-1)[1]>p.points[0][1]),'points may grow downward');
assert(paths.every(p=>p.points.length===2),'one-step trails, no filled letter');
run('s.params.labPointShowText=true;generate()');assert(run('paths.length')>paths.length,'optional original letters');
run('s.params.labPointShowText=false;s.params.labPointVariable=true;generate()');assert.notDeepEqual(run('paths'),paths);
console.log('Text2Points: all contours incl counters, multidirectional advection, optional outlines, variable speed, seeded p5 noise passed.');
