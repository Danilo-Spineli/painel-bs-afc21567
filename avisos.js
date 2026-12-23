// Avisos no celular: a pessoa ativa uma vez, com o nome, e o celular se cadastra sozinho na planilha (Apps Script).
// A cada dia de uso o app confere o cadastro e refaz se tiver expirado. O envio é feito pelo GitHub (avisar.js).
(function(){
 const CHAVE='BMo96EQtufIs-vg4sDDIBWDQuaDr5kEUqqvjPc8U19JUFKmJJerboaepEKSy7wzeAUgOIipC3BoAWq0dPxUgbB0';
 const URL_API=window.AVISOS_API||'https://script.google.com/macros/s/AKfycbytyjpKrhUHOWg0bydsm9Ye-FALr2pzOIz5Ajzj2qF6KVOVixZaZQqXrBte3pcdNnMtAQ/exec';
 const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
 const le=k=>{try{return localStorage.getItem('avisos_'+k)||''}catch(e){return ''}}, poe=(k,v)=>{try{v?localStorage.setItem('avisos_'+k,v):localStorage.removeItem('avisos_'+k)}catch(e){}};
 const suporta=('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window);
 const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const hoje=()=>new Date().toLocaleDateString('sv');
 const manda=c=>fetch(URL_API,{method:'POST',body:JSON.stringify(c)}).then(r=>r.json());
 const assina=async()=>{const reg=await navigator.serviceWorker.ready;return await reg.pushManager.getSubscription()||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(CHAVE)})};
 // cadastra na planilha; se ela disser que este endereço expirou, pede um novo ao celular e cadastra de novo
 async function cadastra(nome){
  let sub=await assina(), antigo=le('end');
  let r=await manda({tipo:'cadastrar',nome,sub:sub.toJSON(),antigo:antigo!==sub.endpoint?antigo:''});
  if(r.ok&&r.expirou){antigo=sub.endpoint;await sub.unsubscribe();sub=await assina();r=await manda({tipo:'cadastrar',nome,sub:sub.toJSON(),antigo})}
  if(!r.ok)throw new Error(r.erro||'erro');
  poe('end',sub.endpoint);poe('dia',hoje());if(nome)poe('nome',nome);poe('off','');
 }
 async function ativa(nome){
  if(await Notification.requestPermission()!=='granted')return false;
  await cadastra(nome);
  try{const reg=await navigator.serviceWorker.ready;await reg.showNotification('Fazenda Boa Sorte',{body:'Avisos ativados neste celular ✓',icon:new URL('icone-192.png',reg.scope).href,badge:new URL('badge.png',reg.scope).href,tag:'fbs-ativou',data:{url:'./'}})}catch(e){}
  return true;
 }
 // "não quero receber": tira da planilha, desliga neste celular e não lembra mais (dá para ativar de novo no menu)
 async function desliga(){
  let end=le('end');poe('off','1');poe('visto','1');
  try{const s=await(await navigator.serviceWorker.ready).pushManager.getSubscription();if(s){end=end||s.endpoint;await s.unsubscribe()}}catch(e){}
  poe('end','');if(end)try{await manda({tipo:'sair',endpoint:end})}catch(e){}
 }
 const css=document.createElement('style');
 css.textContent=`.avbox{display:grid;gap:8px;margin-top:10px}.avbox .t{font-weight:700}
 .av input{font:inherit;font-size:1.05rem;padding:12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--fg);width:100%;box-sizing:border-box}
 .av button{font:700 1rem var(--body);padding:12px 16px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg);cursor:pointer}
 .av button.pri{background:var(--accent);border-color:var(--accent);color:var(--surface)}.av button:disabled{opacity:.6}
 .av button.avnunca{border:0;background:none;color:var(--muted);font-weight:600;text-decoration:underline;padding:6px}
 .av button.fino{font-weight:600;font-size:.9rem;padding:6px 12px;color:var(--muted)}
 .avfundo{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.5);display:grid;place-items:center;padding:18px}
 .avcartao{background:var(--surface);color:var(--fg);border-radius:16px;padding:22px 20px;max-width:420px;width:100%;box-sizing:border-box;display:grid;gap:12px;box-shadow:0 12px 40px rgba(0,0,0,.35)}
 .avcartao h2{margin:0;font-size:1.45rem}.avcartao p{margin:0;line-height:1.4}.avcartao ul{margin:0;padding-left:20px;line-height:1.55}
 .avfaixa{display:flex;align-items:center;gap:8px;margin-top:12px;padding:8px 8px 8px 12px;border-radius:10px;background:var(--warn-bg);color:var(--fg);font-size:.95rem}.avfaixa span{flex:1}
 .avfaixa button{padding:8px 12px;font-size:.95rem}`;
 document.head.appendChild(css);
 const campo=()=>`<label style="display:grid;gap:4px"><span class="note">Seu nome</span><input class="avnome" maxlength="40" autocomplete="given-name" value="${esc(le('nome')||(()=>{try{const n=localStorage.getItem('lacto_nome')||'';return n==='Espectador'?'':n}catch(e){return ''}})())}"></label>`;
 // liga o botão "Ativar avisos" de um bloco (cartão ou menu)
 const liga=(el,feito)=>{const b=el.querySelector('.avon'),n=el.querySelector('.avnome'),m=el.querySelector('.avmsg');
  b.onclick=async()=>{const nome=n.value.trim();if(!nome){m.textContent='Escreva seu nome para ativar.';n.focus();return}
   b.disabled=true;b.textContent='Ativando…';m.textContent='';
   try{feito(await ativa(nome))}catch(e){b.disabled=false;b.textContent='Ativar avisos';m.textContent='Não consegui ativar. Confira a internet e tente de novo.'}}};
 window.addEventListener('DOMContentLoaded',async()=>{
  const inn=document.querySelector('#sheet .in'), main=document.querySelector('main');
  const box=document.createElement('div');box.className='avbox av';if(inn)inn.appendChild(box);
  let faixa=null;const tiraFaixa=()=>{if(faixa){faixa.remove();faixa=null}};
  const menu=()=>{
   const T='<div class="t">Avisos</div>';
   if(!suporta){box.innerHTML=T+'<p class="note">Este navegador não aceita avisos.</p>';return}
   if(!app){box.innerHTML=T+'<p class="note">Instale o app na tela inicial para receber avisos.</p>';return}
   if(Notification.permission==='denied'){box.innerHTML=T+'<p class="note">Os avisos estão bloqueados neste celular. Segure o ícone do app, toque em ⓘ (Informações do app), depois em Notificações, e ligue.</p>';return}
   if(Notification.permission==='granted'&&le('end')&&!le('off')){
    box.innerHTML=T+`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span class="note">Ativos neste celular ✓${le('nome')?' · '+esc(le('nome')):''}</span><button class="fino avoff">Desligar</button></div>`;
    box.querySelector('.avoff').onclick=async e=>{if(!confirm('Desligar os avisos neste celular?'))return;e.target.disabled=true;await desliga();menu()};return}
   box.innerHTML=T+'<p class="note">Véspera de secagem e de Lactotropin: 12h. No dia: Lactotropin às 6h, secagem e parto às 7h.</p>'+campo()+'<button class="pri avon">Ativar avisos</button><p class="note avmsg" role="status" style="margin:0"></p>';
   liga(box,()=>{menu();tiraFaixa();mostraFaixa()});
  };
  const mostraFaixa=()=>{ // lembrete fino no topo; some de vez no "Não quero"
   if(!main||faixa||!suporta||!app||le('off')||(Notification.permission==='granted'&&le('end')))return;
   const bloq=Notification.permission==='denied';
   faixa=document.createElement('div');faixa.className='avfaixa av';
   faixa.innerHTML=`<span>${bloq?'Avisos bloqueados neste celular.':'Avisos desligados neste celular.'}</span><button class="pri">${bloq?'Como ligar':'Ativar'}</button><button class="nq">Não quero</button>`;
   const[a,x]=faixa.querySelectorAll('button');
   a.onclick=()=>{document.getElementById('sheet').hidden=false;box.scrollIntoView({block:'end'})};
   x.onclick=async()=>{tiraFaixa();await desliga();menu()};
   main.prepend(faixa)};
  const cartao=()=>{
   const f=document.createElement('div');f.className='avfundo av';f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.setAttribute('aria-label','Avisos da fazenda');
   f.innerHTML='<div class="avcartao"><h2>Receba os avisos da fazenda</h2><ul><li><b>Secagem:</b> na véspera às 12h e no dia às 7h</li><li><b>Parto previsto:</b> no dia, às 7h</li><li><b>Lactotropin:</b> na véspera às 12h e no dia às 6h</li></ul>'+campo()+'<button class="pri avon">Ativar avisos</button><button class="avnao">Agora não</button><button class="avnunca">Não quero receber</button><p class="note avmsg" role="status"></p></div>';
   document.body.appendChild(f);const fim=()=>{poe('visto','1');f.remove();menu();mostraFaixa()};
   liga(f,fim);f.querySelector('.avnao').onclick=fim;f.querySelector('.avnunca').onclick=async()=>{f.remove();await desliga();menu()}};
  // quem já recebia antes de o app pedir o nome: pergunta uma vez
  const pedeNome=()=>{
   const f=document.createElement('div');f.className='avfundo av';f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.setAttribute('aria-label','Seu nome');
   f.innerHTML='<div class="avcartao"><h2>De quem é este celular?</h2><p>Os avisos da fazenda já estão ativos aqui. Falta só o seu nome.</p>'+campo()+'<button class="pri avon">Salvar</button><button class="avnao">Agora não</button><button class="avnunca">Não quero receber</button><p class="note avmsg" role="status"></p></div>';
   document.body.appendChild(f);const fim=()=>{poe('visto','1');f.remove();menu()};
   const b=f.querySelector('.avon'),n=f.querySelector('.avnome'),m=f.querySelector('.avmsg');f.querySelector('.avnao').onclick=fim;f.querySelector('.avnunca').onclick=async()=>{f.remove();await desliga();menu()};
   b.onclick=async()=>{const nome=n.value.trim();if(!nome){m.textContent='Escreva seu nome.';n.focus();return}b.disabled=true;try{await cadastra(nome);fim()}catch(e){b.disabled=false;m.textContent='Não consegui salvar. Confira a internet e tente de novo.'}}};
  menu();
  if(!suporta||!app)return;
  const perm=Notification.permission;
  if(perm==='granted'&&!le('off')){
   // já ativo: confere o cadastro uma vez por dia (e na primeira vez, para quem ativou na versão antiga)
   try{const s=await(await navigator.serviceWorker.ready).pushManager.getSubscription();
    if(!s||s.endpoint!==le('end')||le('dia')!==hoje()){if(!navigator.onLine)return;await cadastra(le('nome'));menu()}
    if(!le('nome')&&!le('visto'))pedeNome();
   }catch(e){}
   return}
  if(perm==='default'&&!le('visto')&&!le('off'))cartao();else mostraFaixa();
 });
})();
