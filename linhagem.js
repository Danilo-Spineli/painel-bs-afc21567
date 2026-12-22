// Linhagem materna das vacas do Danilo: link discreto na linha da raça, abre um painel por baixo. Dados em linhagem.json.
(()=>{
 let L={};
 const st=document.createElement('style');
 st.textContent=`.lin-b{font:inherit;font-weight:700;color:#a87a1f;background:none;border:0;padding:8px 6px;margin:-8px 0;cursor:pointer;white-space:nowrap}
:root[data-theme="dark"] .lin-b{color:#d4a94e}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lin-b{color:#d4a94e}}
.lin{position:fixed;inset:0;z-index:35;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}
.lin .in{background:var(--bg);width:min(560px,100%);max-height:82vh;overflow-y:auto;border-radius:16px 16px 0 0;border-top:3px solid #a87a1f;padding:16px 18px calc(env(safe-area-inset-bottom,0px) + 22px)}
.lin .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.lin h2{margin:0}
.lin ol{list-style:none;margin:0;padding:0}.lin li{position:relative;display:grid;grid-template-columns:86px 1fr;gap:10px;align-items:center;padding:9px 0 9px 22px}
.lin li::before{content:"";position:absolute;left:4px;top:50%;width:9px;height:9px;margin-top:-5px;border-radius:50%;background:#a87a1f}
.lin li::after{content:"";position:absolute;left:8px;top:50%;height:100%;width:1.5px;background:#a87a1f;opacity:.5}.lin li:last-child::after{display:none}
.lin li.fora::before{background:var(--bg);box-shadow:inset 0 0 0 2px #a87a1f}
.lin small{color:var(--muted);font-size:.92rem}.lin b{font:700 1.2rem var(--display)}.lin i{font-style:normal;color:var(--muted);font-size:.92rem;margin-left:8px}
.lin .fi{margin-top:12px;padding-top:12px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;align-items:center}`;
 document.head.append(st);
 const G=['','Mãe','Avó','Bisavó','Trisavó','5ª geração','6ª geração','7ª geração','8ª geração','9ª geração'];
 const abre=v=>{const c=[];let x=v;while(x&&c.length<12&&!c.includes(x)){c.push(x);x=L[x]&&L[x][0]}
  const f=Object.keys(L).filter(k=>L[k][0]===v).sort((a,b)=>a-b);
  const d=document.createElement('div');d.className='lin';d.setAttribute('role','dialog');d.setAttribute('aria-label','Linhagem da '+v);
  d.innerHTML=`<div class="in"><div class="hd"><h2>Linhagem da ${v}</h2><button class="menubtn" aria-label="Fechar">✕</button></div><ol>${c.map((k,i)=>{const e=L[k];return `<li class="${e&&e[1]?'':'fora'}"><small>${i?G[i]||i+'ª geração':'Ela'}</small><span><b>${k}</b><i>${[e&&e[2],e&&!e[1]?'saiu':''].filter(Boolean).join(' · ')}</i></span></li>`}).join('')}</ol>${f.length?`<div class="fi"><small>Filhas</small>${f.map(k=>`<span><b>${k}</b>${L[k][1]?'':'<i style="margin-left:4px">saiu</i>'}</span>`).join('')}</div>`:''}<p class="note" style="margin-top:12px">Só o lado das mães.</p></div>`;
  const fecha=()=>d.remove();d.onclick=e=>{if(e.target===d||e.target.closest('.menubtn'))fecha()};document.body.append(d)};
 const poe=()=>['cow','ficha'].forEach(id=>{const f=document.getElementById(id);if(!f||f.querySelector('.lin-b'))return;const h=f.querySelector('h3'),v=h&&h.textContent.trim();if(!v||!L[v]||!L[v][1])return;
  const p=[...f.querySelectorAll('p.note')].find(x=>x.textContent.startsWith('Raça:'));if(!p)return;const b=document.createElement('button');b.className='lin-b';b.textContent='Linhagem ›';b.onclick=()=>abre(v);p.append(' ',b)});
 fetch('linhagem.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{L=j;new MutationObserver(poe).observe(document.querySelector('main'),{childList:true,subtree:true});poe()}).catch(()=>{});
})();
