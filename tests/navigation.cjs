const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx=vm.createContext({performance,atob,btoa,structuredClone,console,document:{getElementById:()=>({checked:true}),querySelectorAll:()=>[],addEventListener(){}},localStorage:{getItem:()=>null},requestAnimationFrame(){}}),run=c=>vm.runInContext(c,ctx);
for(const file of ['font-data','typography','poster','geometry-engines','creative-engines','image-engine','studio-next','app'])run(fs.readFileSync('dist/'+file+'.js','utf8').replace('controls();showFavs();bindPosterUI();render();',''));
run('registerStudioModel();normalizeState();');
const html=fs.readFileSync('dist/index.html','utf8'),buttons=[...html.matchAll(/<button data-engine="([^"]+)"/g)].map(x=>x[1]);assert.equal(buttons.length,10);assert.equal(new Set(buttons).size,10);assert.deepEqual(buttons.sort(),Array.from(run('Object.keys(defaults)')).sort());
run("s.engine='shapes';s.poster.enabled=false;");
let count=0;
for(const shape of run('shapeCatalog.map(v=>v[0])')){run(`s.params={...shapeDefaults,shape:'${shape}'};generate();`);const baseline=run('JSON.stringify(paths)'),active=Array.from(run('availableParameterSpecs().map(v=>v[0])'));
 for(const key of active){run(`s.params={...shapeDefaults,shape:'${shape}'};s.params['${key}']+=${key==='detail'?2:key==='density'?4: key==='rotation'||key==='twist'?17:key==='columns'||key==='rows'?1:10};generate();`);assert.notEqual(run('JSON.stringify(paths)'),baseline,shape+': active '+key);count++}
 for(const key of ['detail','amplitude','twist','columns','rows','variation'].filter(k=>!active.includes(k))){run(`s.params={...shapeDefaults,shape:'${shape}'};s.params['${key}']+=13;generate();`);assert.equal(run('JSON.stringify(paths)'),baseline,shape+': inactive '+key)}
}
assert.deepEqual(Array.from(run("availableParameterSpecs('shapes',{shape:'rays'}).map(x=>x[0])")),['density','amplitude','scale','rotation']);
run("s.engine='flow';s.params={...defaults.flow,density:77};s.points=[{x:50,y:60}];phase=.42;s.poster.enabled=true;s.poster.blocks[0].text='GARDER';restoreEngineSettings('type');s.params.text='MES MOTS';s.params.size=37;restoreEngineSettings('iso');s.params.zoom=140;restoreEngineSettings('image');s.imageAsset={demo:true};s.params.mode='woven';restoreEngineSettings('flow');");
assert(run("s.params.density===77&&s.points[0].x===50&&phase===.42&&s.poster.blocks[0].text==='GARDER'"));run("restoreEngineSettings('type')");assert(run("s.params.text==='MES MOTS'&&s.params.size===37"));run("restoreEngineSettings('image')");assert(run("s.params.mode==='woven'&&s.imageAsset.demo"));
for(const engine of buttons){run(`restoreEngineSettings('${engine}');s.poster.enabled=false;generate()`);assert(run('paths.length>0'),engine+' still generates');}
console.log(`10 unique engines generate; round-trip settings preserved; ${count} visible shape parameters alter geometry; every hidden parameter is inert.`);
