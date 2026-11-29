/* Seeded p5-compatible Perlin noise. Algorithm and constants follow p5.js
 * noise(): 4096-value LCG table, cosine interpolation and octave accumulation.
 * p5.js is LGPL-2.1; https://github.com/processing/p5.js/blob/main/src/math/noise.js
 */
function plotrP5Noise(seed,octaves=4,falloff=.5){
 const table=new Float64Array(4096);let state=seed>>>0;
 for(let i=0;i<table.length;i++){state=(Math.imul(1664525,state)+1013904223)>>>0;table[i]=state/4294967296;}
 const smooth=t=>.5*(1-Math.cos(t*Math.PI));
 return function(x,y=0,z=0){x=Math.abs(x);y=Math.abs(y);z=Math.abs(z);let xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,value=0,amp=.5;
  for(let octave=0;octave<octaves;octave++){
   let offset=xi+(yi<<4)+(zi<<8),rx=smooth(xf),ry=smooth(yf);
   let a=table[offset&4095];a+=rx*(table[(offset+1)&4095]-a);
   let b=table[(offset+16)&4095];b+=rx*(table[(offset+17)&4095]-b);a+=ry*(b-a);
   offset+=256;
   b=table[offset&4095];b+=rx*(table[(offset+1)&4095]-b);
   let c=table[(offset+16)&4095];c+=rx*(table[(offset+17)&4095]-c);b+=ry*(c-b);
   a+=smooth(zf)*(b-a);value+=a*amp;amp*=falloff;
   xi<<=1;xf*=2;yi<<=1;yf*=2;zi<<=1;zf*=2;
   if(xf>=1){xi++;xf--;}if(yf>=1){yi++;yf--;}if(zf>=1){zi++;zf--;}
  }return value;
 };
}
