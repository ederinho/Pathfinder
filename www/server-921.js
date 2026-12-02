// Private Android transport settings. No API keys or bearer tokens in localStorage.
export const LOCAL='http://127.0.0.1:8787';
const KEY='pathfinder-server-origin-v1';
export function normalizeOrigin(raw){
 const s=String(raw).trim();if(s===LOCAL)return LOCAL;
 if(!/^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.up\.railway\.app\/?$/i.test(s))throw Error('invalid_origin');
 return new URL(s).origin;
}
export function activeOrigin(){try{return normalizeOrigin(localStorage.getItem(KEY)||LOCAL)}catch{return LOCAL}}
export function scopedVault(cap,origin){
 const plugin=cap.Plugins?.PathfinderDevToken||cap.registerPlugin?.('PathfinderDevToken');
 const scope=normalizeOrigin(origin);
 return {readToken:()=>plugin.readToken({scope}),saveToken:({token})=>plugin.saveToken({scope,token}),forgetToken:()=>plugin.forgetToken({scope})};
}
const temporaryTokens=new Map();

export async function consultationToken(cap,origin) {
 const token=temporaryTokens.get(origin);
 if(token){temporaryTokens.delete(origin);return token;}
 return (await scopedVault(cap,origin).readToken()).token||'';
}

export function openServerSettings(host){
 if(!host&&document.querySelector('[aria-label="Połączenie AI i autoryzacja"][open]'))return;
 const el=(tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;return e};
 const d=el(host?'div':'dialog'),s=el('section'),input=el('input'),status=el('p'),token=el('input'),remember=el('input');
 d.className='consultation-editor';
 d.setAttribute('aria-label','Połączenie AI i autoryzacja');
 input.type='url';input.value=activeOrigin()===LOCAL?'':activeOrigin();input.placeholder='https://twoj-serwer.up.railway.app';input.autocomplete='off';input.spellcheck=false;
 token.type='password';token.maxLength=64;token.autocomplete='off';token.spellcheck=false;
 remember.type='checkbox';
 status.setAttribute('role','status');
 const cap=window.Capacitor;
 const button=(t,fn)=>{const b=el('button',t);b.type='button';b.onclick=fn;return b};
 const label=(text,control)=>{const l=el('label',text);l.append(control);return l;};
 let checking=false;
 function save(origin){
  if(checking)return;
  try{localStorage.setItem(KEY,origin);token.value=''; status.textContent='Zapisano połączenie: '+origin;}
  catch{status.textContent='Nie udało się zapisać ustawień.';}
 }
 const originPage=el('div'),authPage=el('div');
 const https=button('Zapisz HTTPS',()=>{
  try{const origin=normalizeOrigin(input.value);if(origin===LOCAL)throw Error();
   if(confirm('Czy to Twój własny serwer? '+origin))save(origin);}
  catch{status.textContent='Podaj adres HTTPS w domenie up.railway.app, bez ścieżki.';}
 });
 const actions=(...buttons)=>{
  const row=el('div');
  row.className='server-settings-actions';
  row.append(...buttons);
  return row;
 };
 originPage.append(el('p','Wybierz własny serwer Railway lub połączenie lokalne USB.'),label('Adres HTTPS',input),actions(https,button('Używaj lokalnego USB',()=>save(LOCAL))));
 const verify=button('Sprawdź i użyj tokenu',async()=>{
  if(checking)return;
  const t=token.value.trim(),origin=activeOrigin();
  if(!/^[a-f0-9]{64}$/i.test(t)){status.textContent='Podaj 64-znakowy token Dev.';return;}
  const persist=remember.checked;
  checking=true;verify.disabled=forget.disabled=token.disabled=remember.disabled=true;
  try{
   const response=await cap.Plugins.CapacitorHttp.request({
    url:origin+'/v1/dev/status',method:'GET',headers:{Authorization:'Bearer '+t},
    connectTimeout:3000,readTimeout:5000,disableRedirects:true,responseType:'json',
   });
   const result=typeof response.data==='string'?JSON.parse(response.data):response.data;
   if(response.status!==200||result?.ok!==true||result.service!=='pathfinder'||!['mock','openai'].includes(result.mode))throw Error('status');
   if(persist){await scopedVault(cap,origin).saveToken({token:t});temporaryTokens.delete(origin);}
   else temporaryTokens.set(origin,t);
   token.value='';
   status.textContent='Autoryzacja OK · '+result.mode.toUpperCase()+(persist?' · zapisano w Keystore':' · na najbliższą rozmowę');
   if(result.usage)status.textContent+=' · próby: '+result.usage.attempts+'/100';
  }catch{status.textContent='Autoryzacja nieudana. Sprawdź adres i token.';}
  finally{checking=false;verify.disabled=forget.disabled=token.disabled=remember.disabled=false;}
 });
 const forget=button('Usuń zapisany token',async()=>{
  if(checking||!confirm('Usunąć zapisany token dla bieżącego połączenia?'))return;
  checking=true;verify.disabled=forget.disabled=true;
  try{const origin=activeOrigin();temporaryTokens.delete(origin);await scopedVault(cap,origin).forgetToken();token.value='';status.textContent='Token usunięty.';}
  catch{status.textContent='Nie udało się usunąć tokenu.';}
  finally{checking=false;verify.disabled=forget.disabled=false;}
 });
 authPage.append(label('Token Dev (64 znaki)',token),label('Zapamiętaj w Keystore',remember),actions(verify,forget));
 const show=auth=>{originPage.hidden=auth;authPage.hidden=!auth;};
 const tabs=el('div');
 tabs.className='server-settings-actions';
 tabs.append(button('Połączenie',()=>show(false)),button('Autoryzacja',()=>show(true)));
 if(!host){
  const header=el('header');
  header.append(el('h3','Połączenie AI i autoryzacja'),button('Zamknij',()=>{if(!checking)d.close();}));
  s.append(header);
 }
 s.append(tabs,originPage,authPage,status);
 d.append(s);
 show(false);
 if(host){
  host.append(d);
 }else{
  document.body.append(d);
  d.oncancel=event=>{if(checking)event.preventDefault();};
  d.onclose=()=>{token.value='';d.remove();};
  d.showModal();
 }
}
