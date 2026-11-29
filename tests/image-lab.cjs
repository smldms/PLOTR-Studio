// Original Image Lab: vector-only tonal rendering, repeatability and footprint tests.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ctx=vm.createContext({performance,atob,btoa,structuredClone,console,document:{getElementById:()=>({checked:true}),querySelectorAll:()=>[],addEventListener(){}},localStorage:{getItem:()=>null},requestAnimationFrame(){}}),run=c=>vm.runInContext(c,ctx);
for(const file of ['font-data','typography','poster','geometry-engines','creative-engines','image-engine','studio-next','image-lab','app'])run(fs.readFileSync('dist/'+file+'.js','utf8').replace('controls();showFavs();bindPosterUI();render();',''));
run("registerStudioModel();normalizeState();s.engine='image';s.format='square';s.margin=16;s.poster.enabled=false;");
const w=64,h=64,asset={w,h,pixels:Buffer.from(Array.from({length:w*h},(_,i)=>i%w<32?20:255)).toString('base64')};ctx.asset=asset;run('s.imageAsset=asset;');
const modes=Array.from(run('imageLabStyles.map(v=>v[0])'));
for(const mode of modes){run(`s.params={...imageDefaults,mode:'${mode}',pitch:stylePitch['${mode}'],auto:false,soft:0,edge:0};generate();`);const paths=run('paths'),before=run('JSON.stringify(paths)');assert(paths.length>0,mode+' has ink');assert(paths.every(p=>p.points.length>1&&p.weight===undefined),mode+' fixed pen');assert(paths.every(p=>p.points.every(([x,y])=>Number.isFinite(x+y)&&x>=16-.001&&x<=194+.001&&y>=16-.001&&y<=194+.001)),mode+' bounds');run('generate()');assert.equal(run('JSON.stringify(paths)'),before,mode+' repeatable');const svg=run('svgExport()');assert(!/<image|data:image|<text|NaN|Infinity|"pixels":/.test(svg),mode+' pure SVG');console.log(mode,paths.length,'paths');
 // Full-white inputs are blank; full-black inputs must carry meaningful drawn length.
 for(const lum of [255,0]){ctx.asset={w,h,pixels:Buffer.alloc(w*h,lum).toString('base64')};run('s.imageAsset=asset;generate();');if(lum===255)assert.equal(run('paths.length'),0,mode+' white paper');else assert(run('paths.length>0'),mode+' black draws')}
 ctx.asset=asset;run('s.imageAsset=asset;');
}
// Verify own numeric knobs on textured image; avoid flat image ambiguity.
run('s.imageAsset={demo:true};');
for(const mode of modes){run(`s.params={...imageDefaults,mode:'${mode}',pitch:stylePitch['${mode}']};generate();`);const before=run('JSON.stringify(paths)');for(const spec of run(`imageLabSpecs['${mode}']`)){const [key,,min,max,step]=spec,old=run('s.params.'+key);run(`s.params.${key}=${old===max?min:max};generate();`);assert(run('JSON.stringify(paths)')!==before,mode+' active '+key);run(`s.params.${key}=${old};`)} }
run("s.params={...imageDefaults,mode:'tonalRings',pitch:2.6};s.poster.enabled=true;s.poster.effect='reserve';generate()");assert(run('paths.some(p=>p.layer===palette().length)'),'poster text retained');
console.log('Image Lab: 5 original techniques, active knobs, repeatability, physical paths, white/black tonality, poster compatibility OK');
