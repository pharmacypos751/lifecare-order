/* Firebase ki 2 cheezein yahan aayengi */
const FB={key:'',db:''};
(()=>{const ADM=window.ADMIN,ls=localStorage;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const B=(p,x,f,c)=>{const b=E('button',c,x);b.type='button';b.onclick=f;p.append(b);return b};
document.head.append(E('style','',`.ab{margin:12px;padding:12px;border-radius:14px;background:#fff;color:#0c4a6e;font:600 15px system-ui;text-align:center;box-shadow:0 2px 10px #0002}.ab button,.cb button,#chb{border:0;border-radius:20px;padding:10px 16px;margin:5px 3px;background:#0284c7;color:#fff;font:600 14px system-ui;width:auto}#chb{position:fixed;right:12px;bottom:140px;z-index:60}.cb{position:fixed;inset:0;z-index:1500;background:#f0f9ff;color:#111;display:flex;flex-direction:column;padding:10px;font:15px system-ui}.cm{flex:1;overflow:auto;display:flex;flex-direction:column}.cm p{max-width:80%;padding:8px 12px;border-radius:14px;background:#fff;margin:4px 0;align-self:flex-start;white-space:pre-wrap}.cm p.me{align-self:flex-end;background:#bae6fd}.cb input{font:inherit;padding:10px;width:100%;box-sizing:border-box}`));
let A=null;
async function post(u,b){const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}),j=await r.json();if(!r.ok)throw Error(j.error&&j.error.message);return j}
const ID='https://identitytoolkit.googleapis.com/v1/accounts:',K=ADM?'fb_admin':'fb_user';
async function token(){if(A&&A.until>Date.now())return A;const rt=ls.getItem(K);let j;
 if(rt){j=await post('https://securetoken.googleapis.com/v1/token?key='+FB.key,{grant_type:'refresh_token',refresh_token:rt});j={idToken:j.id_token,localId:j.user_id,refreshToken:j.refresh_token}}
 else if(ADM){const pw=adminPass;if(!pw)throw Error('login');j=await post(ID+'signInWithPassword?key='+FB.key,{email:'admin@lifecare.app',password:pw,returnSecureToken:true})}
 else j=await post(ID+'signUp?key='+FB.key,{returnSecureToken:true});
 ls.setItem(K,j.refreshToken);return A={t:j.idToken,id:j.localId,until:Date.now()+3e6}}
async function db(path,method,body){const a=await token(),r=await fetch(FB.db.replace(/\/$/,'')+'/'+path+'.json?auth='+a.t,{method:method||'GET',body:body&&JSON.stringify(body)});if(!r.ok)throw Error('db '+r.status);return r.json()}
const me=async()=>'chats/'+(await token()).id;
function room(title,path){const w=E('div','cb'),top=E('div'),m=E('div','cm'),i=E('input');i.placeholder='Type a message';i.maxLength=500;
 B(top,'← Back',()=>{clearInterval(tm);w.remove()});top.append(E('b','',' '+title));w.append(top,m,i);
 let n=-1;const load=async()=>{try{const l=Object.values(await db(path+'/msgs')||{});if(l.length==n)return;n=l.length;m.textContent='';for(const x of l)m.append(E('p',!!x.a==!!ADM?'me':'',x.t));m.scrollTop=m.scrollHeight}catch(e){m.textContent='Check your internet ('+e.message+')'}};
 B(w,'Send',async()=>{const t=i.value.trim();if(!t)return;try{await db(path+'/msgs','POST',{t,a:!!ADM,at:Date.now()});i.value='';if(!ADM){let c={};try{c=JSON.parse(ls.getItem('cust'))||{}}catch(e){}await db(path,'PATCH',{name:c.name||'Customer',phone:c.phone||''})}load()}catch(e){alert('Message not sent')}});
 document.body.append(w);load();const tm=setInterval(load,4000)}
let adminPass='';
if(ADM){const box=E('div','ab','Customer chats'),p=E('input'),l=E('div');p.type='password';p.placeholder='Chat password';box.append(p);
 B(box,'View chats',async()=>{if(!FB.key)return l.textContent='Chat is not set up yet';adminPass=p.value;try{const all=await db('chats')||{};p.value='';l.textContent='Followers: '+Object.values(all).filter(c=>c.follow).length;for(const[id,c]of Object.entries(all))if(c.msgs){const d=E('div');B(d,(c.follow?'⭐ ':'')+(c.name||'Customer')+' '+(c.phone||''),()=>room(c.name||'Customer','chats/'+id));l.append(d)}}catch(e){ls.removeItem(K);A=null;l.textContent='Login failed: '+e.message}});
 box.append(l);document.body.prepend(box);return}
const box=E('div','ab');box.append(E('div','nm','👤 AHAD BUTT'),E('div','ph','📞 WhatsApp: 03167633140'));
const f=B(box,'',()=>follow(ls.getItem('follow')!='1')),ask=B(box,'Not now',()=>{ls.setItem('follow','0');draw()});
function draw(){const v=ls.getItem('follow');f.textContent=v=='1'?'✓ Following':'+ Follow';ask.hidden=v!==null}
async function follow(on){ls.setItem('follow',on?'1':'0');draw();if(FB.key)try{await db(await me(),'PATCH',{follow:on})}catch(e){}}
draw();document.querySelector('header').append(box);
const c=B(box,'💬 Chat',async()=>{if(!FB.key)return window.open('https://wa.me/923167633140?text='+encodeURIComponent('Hello AHAD BUTT'),'_blank','noopener');try{room('AHAD BUTT',await me())}catch(e){alert('Check your internet')}});c.id='chb'})();
