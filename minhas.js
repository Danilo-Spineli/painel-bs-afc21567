// Marca particular: borda dourada nas vacas de uma lista que fica SÓ no aparelho de quem ativou (nunca no código, que é público).
// Ativar: abrir o app uma vez com #ds=<id da planilha>. Desativar: #ds=off. A lista é relida da planilha a cada abertura com internet.
(()=>{
 const KP='ds_plan', KL='ds_lista', le=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}}, poe=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
 // link de ativação aberto com o app já aberto: só o # muda, então recarrega para ativar
 addEventListener('hashchange',()=>{if(/^#ds=/.test(location.hash))location.reload()});
 let novo=false;
 const m=location.hash.match(/^#ds=(off|[\w-]{30,60})$/);
 if(m){poe(KL,'');poe(KP,m[1]==='off'?'':m[1]);novo=m[1]!=='off';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(!novo)aviso('Marca desligada neste celular.')}
 const plan=le(KP); let S=new Set((le(KL)||window.DS_PREVIA||'').split(',').filter(Boolean));
 if(!plan&&!S.size)return;
 function aviso(t){const d=document.createElement('div');d.setAttribute('role','status');d.textContent=t;d.style.cssText='position:fixed;left:16px;right:16px;bottom:calc(80px + env(safe-area-inset-bottom,0px));z-index:40;max-width:420px;margin:0 auto;padding:12px 16px;border-radius:10px;background:var(--fg);color:var(--bg);font-weight:600;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),4500)}
 const st=document.createElement('style');
 st.textContent=`:root{--ouro:#a87a1f}
.ds{position:relative;border:1.5px solid var(--ouro)!important;overflow:hidden}
.ds::after{position:absolute;right:0;top:0;content:"DS";font-family:var(--display);font-weight:700;line-height:1;color:#fff;background:var(--ouro);pointer-events:none}
.chipv.ds::after{font-size:9px;letter-spacing:.04em;padding:2px 5px 3px 6px;border-radius:0 0 0 7px}
.tag.ds::after{font-size:8px;letter-spacing:.03em;padding:1.5px 4px 2.5px 5px;border-radius:0 0 0 6px}
.tag.ds{min-height:46px;padding-top:12px}
.panel.ds{border-width:3px!important;padding-top:30px}
.panel.ds::after{content:"Danilo";font-size:14px;letter-spacing:.03em;padding:4px 12px 6px 14px;border-radius:0 0 0 12px}`;
 document.head.append(st);
 const marca=()=>{
  document.querySelectorAll('#grid .tag[data-v],#lpartos .chipv[data-v]').forEach(b=>b.classList.toggle('ds',S.has(b.dataset.v)));
  ['cow','ficha'].forEach(id=>{const f=document.getElementById(id);if(!f)return;const h=f.querySelector('h3');f.classList.toggle('ds',!!h&&S.has(h.textContent.trim()))});
 };
 new MutationObserver(marca).observe(document.querySelector('main'),{childList:true,subtree:true});marca();
 if(!plan)return;
 const falhou=()=>{if(novo)aviso('Não consegui ler a planilha. Abra o app de novo com internet.')};
 window.dsPlanilha=r=>{try{
   if(r.status==='error')return falhou();
   const l=r.table.rows.filter(x=>x.c[0]&&x.c[0].v!=null&&x.c[1]&&x.c[1].v==='Na fazenda').map(x=>String(x.c[0].v).trim().padStart(3,'0'));
   if(!l.length)return falhou();
   S=new Set(l);poe(KL,l.join(','));marca();if(novo)aviso(`Marca ligada neste celular: ${l.length} vacas.`);
  }catch(e){falhou()}};
 const s=document.createElement('script');s.onerror=falhou;
 s.src=`https://docs.google.com/spreadsheets/d/${plan}/gviz/tq?sheet=Rebanho&headers=1&tqx=responseHandler:dsPlanilha&tq=${encodeURIComponent('select A,C')}&v=${Date.now()}`;
 document.head.append(s);
})();
