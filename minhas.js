// Vacas do Danilo: borda dourada com DS nos quadradinhos e "Danilo" na ficha aberta. Aparece para todos. Lista em minhas.json.
(()=>{
 let S=new Set();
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
 fetch('minhas.json',{cache:'no-store'}).then(r=>r.json()).then(l=>{S=new Set(l);new MutationObserver(marca).observe(document.querySelector('main'),{childList:true,subtree:true});marca()}).catch(()=>{});
 try{localStorage.removeItem('ds_plan');localStorage.removeItem('ds_lista')}catch(e){}
})();
