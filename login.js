var LC=(function(){
var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
var H0=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19],W=new Int32Array(64);
function block(h){for(var t=16;t<64;t++){var x=W[t-15],y=W[t-2];W[t]=(W[t-16]+W[t-7]+((x>>>7|x<<25)^(x>>>18|x<<14)^(x>>>3))+((y>>>17|y<<15)^(y>>>19|y<<13)^(y>>>10)))|0}
var a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],k=h[7];
for(t=0;t<64;t++){var p=(k+((e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7))+((e&f)^(~e&g))+K[t]+W[t])|0,q=(((a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10))+((a&b)^(a&c)^(b&c)))|0;k=g;g=f;f=e;e=(d+p)|0;d=c;c=b;b=a;a=(p+q)|0}
h[0]+=a;h[1]+=b;h[2]+=c;h[3]+=d;h[4]+=e;h[5]+=f;h[6]+=g;h[7]+=k}
function sha(bytes){var n=((bytes.length+72)>>6)<<6,m=new Uint8Array(n),v=new DataView(m.buffer),h=new Int32Array(H0);m.set(bytes);m[bytes.length]=128;v.setUint32(n-4,bytes.length*8);
for(var o=0;o<n;o+=64){for(var t=0;t<16;t++)W[t]=v.getInt32(o+t*4);block(h)}return h}
function short(words,h){h.set(H0);W.fill(0,0,16);W.set(words);W[words.length]=0x80000000;W[15]=words.length*32;block(h)}
function kdf(name,id,salt){var s=new Int32Array(4),v=new DataView(salt.buffer);for(var j=0;j<4;j++)s[j]=v.getInt32(j*4);
var k=sha(new TextEncoder().encode(name.trim().toLowerCase()+'\n'+id.trim())),w=new Int32Array(12),h=new Int32Array(8);
for(var r=0;r<60000;r++){w.set(k);w.set(s,8);short(w,h);k.set(h)}return k}
function tag(k){var w=new Int32Array(9),h=new Int32Array(8);w.set(k);w[8]=-1;short(w,h);return h.join('.')}
function crypt(k,data){var w=new Int32Array(9),h=new Int32Array(8);w.set(k);
for(var o=0,c=0;o<data.length;o+=32,c++){w[8]=c;short(w,h);for(var j=0;j<32&&o+j<data.length;j++)data[o+j]^=h[j>>2]>>>(24-(j&3)*8)}return data}
function dec(b){var s=atob(b),a=new Uint8Array(s.length);for(var j=0;j<s.length;j++)a[j]=s.charCodeAt(j);return a}
function enc(a){var s=[];for(var j=0;j<a.length;j+=32766)s.push(btoa(String.fromCharCode.apply(null,a.subarray(j,j+32766))));return s.join('')}
return{kdf:kdf,tag:tag,crypt:crypt,dec:dec,enc:enc}})();
(function(){var Z=new Uint8Array(16);function uid(n){return LC.tag(LC.kdf(n,'',Z))}function pass(n,i){return LC.tag(LC.kdf(n,i,Z))}
var box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:5000;background:linear-gradient(135deg,#0c4a6e,#0284c7);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif';
box.innerHTML='<form style="background:#fff;color:#0c4a6e;border-radius:20px;padding:22px;width:100%;max-width:360px"><h2 style="text-align:center;margin:0 0 6px">LIFE CARE</h2><input placeholder="User name" required style="width:100%;box-sizing:border-box;margin-top:10px;padding:12px;border:1.5px solid #bcd;border-radius:12px;font-size:16px"><input placeholder="User ID" required autocapitalize="off" style="width:100%;box-sizing:border-box;margin-top:10px;padding:12px;border:1.5px solid #bcd;border-radius:12px;font-size:16px"><button style="width:100%;margin-top:14px;padding:13px;border:0;border-radius:30px;background:#0284c7;color:#fff;font-size:16px;font-weight:700">Login</button><p style="text-align:center;margin:10px 0 0"></p></form>';
document.documentElement.append(box);
var f=box.firstChild,n=f.elements[0],i=f.elements[1],b=f.querySelector('button'),m=f.querySelector('p'),who=null;
async function login(){var name=n.value.trim(),id=i.value.trim();b.disabled=true;m.textContent='Please wait...';
try{var r=await fetch('users.json?t='+Date.now(),{cache:'no-store'});if(!r.ok&&r.status!==404)throw 0;var list=r.ok?await r.json():{};
if(list[uid(name)]!==pass(name,id)){m.textContent='Wrong user name or ID.';b.disabled=false;return}
try{localStorage.setItem('lc_login',JSON.stringify([name,id]))}catch(e){}who=[name,id];box.remove()}
catch(e){m.textContent='Check your internet and try again.';b.disabled=false}}
f.onsubmit=function(e){e.preventDefault();login()};
addEventListener('DOMContentLoaded',function(){var old=window.message;if(old)window.message=function(){return'\u{1F464} *User: '+who[0]+'*\n\u{1F194} *ID: '+who[1]+'*\n\n'+old()}});
try{var s=JSON.parse(localStorage.getItem('lc_login'));if(s){n.value=s[0];i.value=s[1];login()}}catch(e){}
})();
