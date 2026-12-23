// Linhagem materna das vacas do Danilo: link discreto na linha da raça, abre um painel por baixo. Dados em linhagem.json.
(()=>{
 let L={}, CT=new Set(), GE=new Set(); // CT: vacas do controle; GE: gestantes (têm ficha na Reprodução)
 const REP=!!document.getElementById('ficha');
 const mostra=v=>{const q=document.getElementById('q');q.value=v;q.dispatchEvent(new Event('input'));const t=document.querySelector('[role=tab][data-tab="vaca"]')||[...document.querySelectorAll('[role=tab]')].find(x=>/Vaca/.test(x.textContent));if(t)t.click();scrollTo({top:0});const h=document.querySelector('#cow h3,#ficha h3');return !!h&&h.textContent.trim()===v};
 // toque numa vaca da linhagem: abre a ficha; se ela ainda não tem ficha no app, abre a linhagem dela
 const vai=v=>{document.querySelectorAll('.lin').forEach(x=>x.remove());
  if(window.abreFicha&&(CT.has(v)||GE.has(v)))return window.abreFicha(v); // tela do rebanho
  if((CT.has(v)||REP&&GE.has(v))&&mostra(v))return;
  if(!REP&&GE.has(v)){try{sessionStorage.setItem('abre_vaca',v)}catch(e){}location.href='reproducao.html#vaca';return}
  abre(v)};
 const num=(k,eu)=>{const e=L[k];return e&&e[1]&&k!==eu?`<button class="vai" data-k="${k}">${k} ›</button>`:`<b>${k}</b>`};
 const st=document.createElement('style');
 st.textContent=`.cow .hs,.ficha .hs{border-radius:9px;background:#a87a1f1a;font-size:.95rem;line-height:1.4}.cow .hs summary,.ficha .hs summary{list-style:none;display:flex;justify-content:space-between;padding:10px 12px;font-weight:700;color:#a87a1f;cursor:pointer}.hs summary::-webkit-details-marker{display:none}.cow .hs summary::after,.ficha .hs summary::after{content:'▾'}.cow .hs p,.ficha .hs p{margin:0;padding:0 12px 8px}
:root[data-theme="dark"] .hs summary{color:#d4a94e!important}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .hs summary{color:#d4a94e!important}}
.lin-b{font:inherit;font-weight:700;color:#a87a1f;background:none;border:0;padding:8px 6px;margin:-8px 0;cursor:pointer;white-space:nowrap}
:root[data-theme="dark"] .lin-b{color:#d4a94e}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lin-b{color:#d4a94e}}
.lin{position:fixed;inset:0;z-index:35;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}
.lin .in{background:var(--bg);width:min(560px,100%);max-height:82vh;overflow-y:auto;border-radius:16px 16px 0 0;border-top:3px solid #a87a1f;padding:16px 18px calc(env(safe-area-inset-bottom,0px) + 22px)}
.lin .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.lin h2{margin:0}
.lin ol{list-style:none;margin:0;padding:0}.lin li{position:relative;display:grid;grid-template-columns:86px 1fr;gap:10px;align-items:center;padding:9px 0 9px 22px}
.lin li::before{content:"";position:absolute;left:4px;top:50%;width:9px;height:9px;margin-top:-5px;border-radius:50%;background:#a87a1f}
.lin li::after{content:"";position:absolute;left:8px;top:50%;height:100%;width:1.5px;background:#a87a1f;opacity:.5}.lin li:last-child::after{display:none}
.lin li.fora::before{background:var(--bg);box-shadow:inset 0 0 0 2px #a87a1f}
.lin small{color:var(--muted);font-size:.92rem}.lin b{font:700 1.2rem var(--display)}.lin i{font-style:normal;color:var(--muted);font-size:.92rem;margin-left:8px}
.lin .vai{font:700 1.2rem var(--display);color:#a87a1f;background:none;border:0;padding:8px 10px 8px 0;margin:-8px 0;min-height:40px;cursor:pointer}
:root[data-theme="dark"] .lin .vai{color:#d4a94e}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lin .vai{color:#d4a94e}}
.lin li{min-height:48px}.lin .fi{margin-top:12px;padding-top:12px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;align-items:center}`;
 document.head.append(st);
 const G=['','Mãe','Avó','Bisavó','Trisavó','5ª geração','6ª geração','7ª geração','8ª geração','9ª geração'];
 const abre=v=>{const c=[];let x=v;while(x&&c.length<12&&!c.includes(x)){c.push(x);x=L[x]&&L[x][0]}
  const f=Object.keys(L).filter(k=>L[k][0]===v).sort((a,b)=>a-b);
  const d=document.createElement('div');d.className='lin';d.setAttribute('role','dialog');d.setAttribute('aria-label','Linhagem da '+v);
  d.innerHTML=`<div class="in"><div class="hd"><h2>Linhagem da ${v}</h2><button class="menubtn" aria-label="Fechar">✕</button></div><ol>${c.map((k,i)=>{const e=L[k];return `<li class="${e&&e[1]?'':'fora'}"><small>${i?G[i]||i+'ª geração':'Ela'}</small><span>${num(k,v)}<i>${[e&&e[2],e&&!e[1]?'saiu':''].filter(Boolean).join(' · ')}</i></span></li>`}).join('')}</ol>${f.length?`<div class="fi"><small>Filhas</small>${f.map(k=>`<span>${num(k,v)}${L[k][1]?'':'<i style="margin-left:4px">saiu</i>'}</span>`).join('')}</div>`:''}</div>`;
  const fecha=()=>d.remove();d.onclick=e=>{const k=e.target.closest('.vai');if(k)return vai(k.dataset.k);if(e.target===d||e.target.closest('.menubtn'))fecha()};document.body.append(d)};
 // História (rebanho.json) recolhida na ficha da vaca do Danilo
 let HI={};const hist=()=>['cow','ficha'].forEach(id=>{const f=document.getElementById(id);if(!f||f.querySelector('.hs'))return;const h=f.querySelector('h3'),v=h&&h.textContent.trim();if(!v||!HI[v])return;
  const d=document.createElement('details');d.className='hs';d.innerHTML='<summary>História</summary>'+HI[v].map(x=>`<p>${x}</p>`).join('');const p=[...f.querySelectorAll('p.note')].find(x=>x.textContent.startsWith('Raça:'));p?p.after(d):f.append(d)});
 window.abreLinhagem=abre;
 const poe=()=>['cow','ficha'].forEach(id=>{const f=document.getElementById(id);if(!f||f.querySelector('.lin-b'))return;const h=f.querySelector('h3'),v=h&&h.textContent.trim();if(!v||!L[v]||!L[v][1])return;
  const p=[...f.querySelectorAll('p.note')].find(x=>x.textContent.startsWith('Raça:'));if(!p)return;const b=document.createElement('button');b.className='lin-b';b.textContent='Linhagem ›';b.onclick=()=>abre(v);p.append(' ',b)});
 const pega=(u,f)=>fetch(u,{cache:'no-store'}).then(r=>r.json()).then(f).catch(()=>{});
 Promise.all([pega('dados.json',d=>[...d.vac,...(REP?d.sem_reg||[]:[])].forEach(c=>CT.add(c.v))),pega('reproducao.json',d=>d.gestantes.forEach(g=>GE.add(g.v)))]).then(()=>{let v='';try{v=sessionStorage.getItem('abre_vaca')||'';sessionStorage.removeItem('abre_vaca')}catch(e){}
  if(v&&!window.abreFicha){let n=0;const t=setInterval(()=>{if(document.querySelector('#ficha h3,#cow h3')||++n>40){clearInterval(t);mostra(v)}},100)}});
 if(document.getElementById('cow')||REP)pega('rebanho.json',j=>{HI=j.hist||{};new MutationObserver(hist).observe(document.querySelector('main'),{childList:true,subtree:true});hist()});
 fetch('linhagem.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{L=j;new MutationObserver(poe).observe(document.querySelector('main'),{childList:true,subtree:true});poe()}).catch(()=>{});
})();
