// Chamado todo dia pelo relógio do Google (Apps Script) e, de reserva, pelo do GitHub. Um aviso por assunto.
// Regras do Danilo: secagem -> aviso um dia antes e no dia; parto previsto -> aviso no dia; Lactotropin -> véspera e no dia.
// Horários: 6h Lactotropin do dia (MODO=lacto); 7h secagem e parto do dia (normal); 12h tudo que é de véspera (vespera).
// Vaca que não aparece no último controle não está sendo ordenhada (é dita no aviso, não decide nada).
const fs=require('fs'), webpush=require('web-push');
const R=JSON.parse(fs.readFileSync('reproducao.json','utf8')), D=JSON.parse(fs.readFileSync('dados.json','utf8'));
const hoje=process.env.HOJE?(([d,m,y])=>new Date(y,m-1,d))(process.env.HOJE.split('/').map(Number)):new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));hoje.setHours(0,0,0,0);
const dt=s=>{const[d,m,y]=s.split('/').map(Number);return new Date(y<100?2000+y:y,m-1,d)};
const dif=s=>Math.round((dt(s)-hoje)/864e5);
const ord=new Set([...D.vac,...(D.sem_reg||[])].map(c=>c.v));
const MODO=process.env.MODO||'normal', teste=process.env.TESTE==='1', RESERVA=process.env.RESERVA==='1';
const dia=`${hoje.getFullYear()}-${String(hoje.getMonth()+1).padStart(2,'0')}-${String(hoje.getDate()).padStart(2,'0')}`;
const nota=s=>ord.has(s.v)?s.v:`${s.v} (já fora do controle de ${D.cfg.at})`;
// ---------- mensagens do dia (uma por assunto) ----------
function mensagens(){
 const M=[], T='Fazenda Boa Sorte · ';
 if(process.env.MENSAGEM)return [{title:'Fazenda Boa Sorte',body:process.env.MENSAGEM,url:process.env.PAGINA||'./',tag:'fbs-recado'}];
 let LT=null;try{LT=JSON.parse(fs.readFileSync('lactotropin.json','utf8'))}catch(e){}
 const lac=(k,txt)=>LT&&LT.datas.forEach((d,i)=>{if(dif(d)!==k)return;const n=LT.vacas.filter(v=>ord.has(v[0])&&v[1][i]).length;
  M.push({title:T+'Lactotropin',body:`${txt(d)}: aplicar em ${n} vacas`,url:'lactotropin.html',tag:'fbs-lacto'})});
 if(MODO==='lacto'){lac(0,()=>'Hoje tem Lactotropin');return M}
 const secHoje=R.secar.filter(s=>dif(s.sec)===0), secAmanha=R.secar.filter(s=>dif(s.sec)===1), parHoje=R.gestantes.filter(g=>dif(g.parto)===0);
 const sec=(L,txt)=>L.length&&M.push({title:T+'Secagem',body:txt+L.map(nota).join(', '),url:'reproducao.html#secagens',tag:'fbs-secagem'});
 if(MODO==='vespera'){sec(secAmanha,'Secar amanhã: ');lac(1,d=>`Amanhã (${d.slice(0,5)}) tem Lactotropin`);return M}
 // secou uma do L3 = abriu vaga: diz quem pode descer (a 20 dias ou menos de secar, a que dá mais leite primeiro)
 const abre=secHoje.filter(s=>D.vac.some(c=>c.v===s.v&&c.l==='Lote 3')).length;
 const fila=D.vac.filter(c=>['Lote 1','Lote 2','Primíparas'].includes(c.l)&&c.parto&&!c.secou&&dif(c.parto)>55&&dif(c.parto)<=75).sort((x,y)=>y.tot-x.tot).slice(0,abre).map(c=>c.v);
 sec(secHoje,'Secar hoje: ');
 if(fila.length)M[M.length-1].body+=`. Abre vaga no Lote 3: pode descer ${fila.join(', ')}, se ainda não desceu`;
 if(parHoje.length)M.push({title:T+'Parto',body:'Parto previsto hoje: '+parHoje.map(g=>g.v+(g.cat==='novilha'?' (novilha)':'')).join(', '),url:'reproducao.html#partos',tag:'fbs-parto'});
 return M;
}
// ---------- lista de celulares: planilha (Apps Script) + cadastros antigos dos secrets ----------
const URL_API=process.env.URL_API, SENHA=process.env.SENHA_AVISOS;
const api=async c=>{const r=await fetch(URL_API,{method:'POST',body:JSON.stringify({...c,senha:SENHA}),signal:AbortSignal.timeout(40000)});const j=await r.json();if(!j.ok)throw new Error('planilha: '+(j.erro||r.status));return j};
const tenta=async(f,n=3)=>{for(let i=1;;i++)try{return await f()}catch(e){if(i>=n)throw e;await new Promise(r=>setTimeout(r,+(process.env.PAUSA||10000)))}};
const agoraSP=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));
(async()=>{
 let lista=null;
 if(SENHA&&URL_API)try{lista=await tenta(()=>api({tipo:'lista'}))}catch(e){console.log('::warning::Não li a lista da planilha ('+e.message+'); uso só os cadastros antigos.')}
 if(RESERVA&&lista&&lista.enviados[MODO]===dia){console.log('::notice::O relógio do Google já mandou o aviso de hoje.');return}
 const M=mensagens();
 if(teste&&!M.length)M.push({title:'Fazenda Boa Sorte · Teste',body:'Os avisos estão funcionando. Hoje não há nada para avisar.',url:'./',tag:'fbs-teste'});
 // celulares sem repetir (o mesmo endereço pode estar nos dois lugares)
 const para=(process.env.PARA||'').trim().toLowerCase(), C=new Map();
 ((lista&&lista.celulares)||[]).filter(c=>!para||c.nome.toLowerCase().startsWith(para)).forEach(c=>C.set(c.sub.endpoint,c.sub));
 if(!para)(process.env.ASSINATURAS||'').split(/[\s,]+/).filter(Boolean).forEach(c=>{try{const s=JSON.parse(Buffer.from(c,'base64').toString());if(!C.has(s.endpoint))C.set(s.endpoint,s)}catch(e){console.log('::warning::Um cadastro antigo está ilegível.')}});
 const subs=[...C.values()];
 // o Google chama uns minutos antes; aqui espera dar a hora certa (no máximo 1 hora)
 if(process.env.ESPERAR&&M.length){const[h,m]=process.env.ESPERAR.split(':').map(Number),a=agoraSP(),alvo=new Date(a);alvo.setHours(h,m,0,0);const falta=alvo-a;
  if(falta>0&&falta<=36e5){console.log('Esperando até '+process.env.ESPERAR);await new Promise(r=>setTimeout(r,falta))}}
 console.log(`::notice::${M.length} aviso(s) para ${subs.length} celular(es)`);
 const ok=new Set(), mortos=new Set();
 if(M.length&&subs.length){
  webpush.setVapidDetails('mailto:painel@users.noreply.github.com',process.env.VAPID_PUBLICA,process.env.VAPID_PRIVADA);
  for(const [i,s] of subs.entries()){const r=[];
   for(const m of M){ // cada celular recebe os avisos em ordem; falha passageira tenta de novo uma vez
    if(mortos.has(s.endpoint))break;
    for(let t=0;t<2;t++){try{await webpush.sendNotification(s,JSON.stringify(m),{urgency:'high',TTL:43200});r.push('ok');ok.add(s.endpoint);break}
     catch(e){const c=e&&e.statusCode;if(c===404||c===410){mortos.add(s.endpoint);r.push('expirou');break}if(t){r.push('falhou '+(c||'rede'))}else await new Promise(z=>setTimeout(z,+(process.env.PAUSA||3000)))}}}
   console.log(`::notice::celular ${i+1}: ${r.join(', ')}`)} // sem nomes: este registro é público
 }
 if(lista)try{await tenta(()=>api({tipo:'resultado',ok:[...ok],mortos:[...mortos],...(teste||process.env.MENSAGEM?{}:{modo:MODO,dia})}))}catch(e){console.log('::warning::Não gravei o resultado na planilha ('+e.message+').')}
 if(M.length&&!ok.size){console.log('::error::Nenhum celular recebeu.');process.exitCode=1}
})();
