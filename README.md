# Painel de controle leiteiro

Versões e o que mudou em cada uma: `CHANGELOG.md` (formato maior.média.menor). A cada mudança, acrescente a linha e atualize "Versão atual".

Site estático (GitHub Pages) instalado como app no celular.

## Atualizar com um controle novo
1. Substitua **só** `dados.json` pelos dados do controle novo (mesmo formato; `cfg.data_iso` = data do controle).
2. Rode `python3 arquivar.py` antes do commit. Ele guarda a cópia em `controles/AAAA-MM-DD.json` e refaz `controles/lista.json`, que alimenta o menu ☰ de controles antigos.
   (O workflow `.github/workflows/arquivar.yml` faz o mesmo automaticamente se alguém esquecer.)
3. Vaca ordenhada sem registro completo (ex.: manhã em branco) vai em `sem_reg` (`v`, `l`, `m`, `t`, `n`; turno faltando = null), não em `vac`: fica fora das médias, mas conta como ordenhada nas outras telas e nos avisos.
4. Não mexa em `index.html` para trocar dados. Ele lê tudo dos JSON.
5. Commits sem nome nem e-mail pessoal (autor `Painel <painel@users.noreply.github.com>` ou `Claude <noreply@anthropic.com>`).

6. **A cada versão publicada, suba os dois números juntos**: `painel-vN` no `sw.js` e `const VERSAO=N` no `index.html`. É assim que o app descobre que há versão nova e se atualiza sozinho; se só um subir, ele não atualiza.

## Atualizar a reprodução (Prodap)
- Fonte: PDFs mais recentes da pasta do Drive `01_Prodap_Veterinario/Reproducao` ("Matrizes Gestantes" e "Matrizes a secar").
- Substitua `reproducao.json` inteiro (não tem histórico; sempre o Prodap mais recente). Campos: `data`, `gestantes[]` (v, cat, ult, ins, doses, touro, parto, raca, iep, partos), `secar[]` (v, parto, sec), `resumo`, `touros`, `previsao[]` (mês, partos novilhas, partos vacas, total, secagens, matrizes em lactação).
- **Atualize junto o `dados.json`** (a tela principal também mostra Prodap): `cfg.repro`, `proximos_partos`, e em cada `vac` o `parto`, o `sec` (só quem está em "a secar"; senão `-`) e `secou:true` se o Prodap diz seca (ou se o Danilo confirmou; aí também `secou_conf`: a data). Depois rode `arquivar.py`.
- `vac[].pa` em `dados.json` = número de partos. Vem de `gestantes[].partos` do Prodap mais recente em que a vaca aparece, +1 se ela pariu depois desse relatório; lote Primíparas = 1. Sem fonte, não coloque o campo: a ficha diz "nº de partos sem registro". Leve o valor adiante a cada controle novo.
- Regra de `sug` (Danilo, 29/12/2026; `cfg.regra_sug`: 3). Antes de montar, ler o Google Docs `Criterios_de_Decisao_de_Lotes` (Drive, `00_Modelos`): ele manda, inclusive a tabela de decisões tomadas.
  - Leite = (3 × último controle + média de todos os anteriores **desta lactação**) ÷ 4 (Danilo, 29/12/2026; antes usava só o anterior). Controle anterior ao parto não entra (parto = DEL da folha, ou `cfg.prev_parto`). Só Lotes 1, 2 e 3. **Subir**: passou do máximo da faixa do próprio lote e alcança o mínimo do de cima (se couber em mais de um, o mais alto). **Descer**: abaixo do mínimo da própria faixa e não passa do máximo do de baixo.
  - Secagem = 55 dias antes do parto. A 75 dias ou menos do parto (20 para secar) a vaca vai para o L3, ou fica nele, para baixar o leite, mesmo dando muito. No último controle: até 35 L pode secar; de 35 a 40 L é risco; acima de 40 L é risco maior (Danilo, 29/12/2026). A tela calcula sozinha.
  - Águas = dezembro a março (a tela troca pela data): vale `cfg.max_chuva`; no resto do ano, `cfg.max`. Lote 3: 16 nas águas, 32 na seca. Com ele cheio, só desce quem está a 20 dias ou menos de secar, a que dá mais leite primeiro; as outras esperam sobrar vaga. A preferência é sempre o L3; sem vaga, até 35 L pode secar no L2, e acima disso abre vaga extra ou troca por uns dias a 10 dias de secar ("uma semana ou um pouco mais", Danilo; os 10 são leitura nossa). O `avisar.js` põe no "Secar hoje" quem pode descer.
  - Na tela, litros são **sempre** os do último controle (pedido do Danilo, 29/12/2026): a conta 3:1 nunca aparece em litros. A lista de sugestões mostra o ranking (lote e geral, só do último controle) e diz que a ordem é pela conta 3:1; a nota de 0 a 10 fica só no Comparar da ficha. Grupo sem vaca fica escondido, com uma linha avisando; "Saem do pós-parto" aparece sempre. Ele gosta de tela simétrica e que qualquer pessoa da fazenda entenda.
  - Não sugerir subida de vaca a até 90 dias do parto, nem se ela ficaria 21 dias ou menos no lote novo. A tela também filtra isso pela data do dia e monta o quadro "Perto do parto" sozinha (Primíparas: 30 dias antes da secagem).
  - Vaca de 60 a 100 dias com pouco leite não desce: vai para Prioridades. Lote 2 deve ficar com mais vacas que o Lote 1.
  - `cfg.max` e `cfg.max_chuva` = limites por lote. `cfg.recuperar` = vacas com queda brusca que ficam no lote (saem da fila); revisar a cada controle. A fila "quem sai" é calculada na tela.
  - Pós-parto (Danilo, 29/12/2026): ninguém sai só por sair; só quando chega vaca parida e não há vaga, a de DEL mais alto primeiro. `cfg.prev_parto` = data prevista do parto no Prodap, usada só para quem está sem DEL na folha (a tela diz "DEL perto de"); refazer a cada controle e tirar quem ganhar DEL certo.
  - Reserva para subir (Danilo, 29/12/2026): até 2 vacas por lote, logo abaixo das sugeridas, calculadas na tela, para mastite (a vaca vai para o L3) ou outro imprevisto.
  - Carência (Danilo, 01/01/2027; troca a regra de 29/12, que era só mastite): qualquer problema que exige remédio com carência manda a vaca para o L3. A fila vale de um controle ao outro: a 1ª vaca usa a 1ª da fila, a 2ª usa a 2ª, e no controle novo recomeça. `cfg.prox` = data aproximada do próximo controle (opcional). A cada controle, perguntar ao Danilo quem teve carência e quem subiu.
  - Mastite (Danilo, 01/01/2027): a vaca desce para o L3; com o L3 cheio, uma do L3 sobe para o L2 (vaga extra não vale, ela fica uns 20 dias). Do L1: sobe uma do L2 para o L1 e uma do L3 para o L2. Não abrir lance (8 vacas) para uma vaca só.
  - Trocas feitas (Danilo, 01/01/2027): padrão todas feitas; algumas ou nenhuma se marca na tela (`feitas-<data_iso>` no localStorage, só naquele celular). A que ficou de fora passa na frente das reservas, na ordem das sugeridas.
  - 489 saiu de `sug` e ficou como reserva do L1 porque não foi sugerida enquanto estava em `cfg.conferir`.
  - `sem_reg` (vaca ordenhada sem os 3 turnos): preencher também `de`, `pa`, `raca`, `raca_ok` e `rep`. Aparece no lote, na busca, na ficha e na fila do pós-parto, com o turno que faltou; fica fora de médias e rankings (Danilo, 30/12/2026).
  - Saída do pós-parto (Danilo, 30/12/2026): `plano()` prevê, para o dia dos próximos partos (partindo dos lotes de hoje; vaca que seca antes só abre vaga como passo escrito, com a data), quem sai em ordem de DEL, em que lote entra e quem abre a vaga: perto do parto, troca sugerida, reserva e, por fim, a que dá menos leite. A linha "Trocas sugeridas em <data do controle>" diz quais trocas sugeridas entram como feitas.
  - `rebanho.html` (Danilo, 30/12/2026): litro sempre com o DEL do dia da medida, e o de hoje entre parênteses. Só nessa tela; nas outras fica como está.
  - DEL em dois números (Danilo, 30/12/2026): `vac[].de` é sempre o do dia do controle (médias, gráficos, Comparar). A tela soma os dias até hoje e mostra "DEL hoje N" nas listas; a ficha mostra os dois. Vaca que secou e controle antigo: só o do controle.
  - **Leite: só das folhas ou planilhas da fazenda** (Danilo, 30/12/2026). Nunca copiar o leite do Prodap.
  - "Acompanhamento de Rebanho" do Prodap (30/12/2026): data do último parto (dá o DEL na data do controle), nº de partos, "a secar" (secagem = parto - 55 dias) e situação. `vac[].rep` = texto da situação de quem não está prenhe ("inseminada em 02/12, a confirmar" "pariu em 24/10" ou "vazia no Prodap de 30/12"); refazer a cada relatório. No próximo "Matrizes Gestantes", inseminada em 08/11 que não vier confirmada passa a "vazia" (regra do Danilo: se já dava tempo de confirmar e não apareceu, provavelmente está vazia; até hoje o Prodap nunca confirmou com menos de 45 dias). 755: o Prodap zerou o DEL em 08/12 (perdeu a cria), mas aqui segue a contagem antiga, porque não secou.
  - `cfg.descarte` = vacas marcadas para descarte (Prodap ou configuração de lotes). No empate para SUBIR, até 1 L, perdem a vez; isso vem antes do DEL (Danilo, 01/01/2027). Para descer, não vale até ele decidir.
  - `cfg.conferir` = vacas fora das sugestões, reservas e trocas até o veterinário confirmar. Limpar quando ele responder.
  - Número de partos: o "Controle Leiteiro" do Prodap (Drive, `01_Prodap_Veterinario/Controle_Lactacao`) traz "Nº Lac." de todas em leite. Brincos seguem a ordem de nascimento (760 a 799 = 1ª cria em dez/2026), mas estimativa por brinco não entra como registro sem o Danilo confirmar.
  - `so_atual` fica `[]`. Escreva o histórico em `hist`.
- Regra do Danilo: vaca que não aparece no último controle de leite não está sendo ordenhada (tratar como seca). A tela cruza isso sozinha com `dados.json`.
- Antes de substituir, copie do `reproducao.json` atual para o campo `anterior` do novo: `data`, `total`, `lactacao`, `secas`, `novilhas`, `is_geral`, `iep_medio`, `partos_medio` (aparece discreto embaixo de cada número do Resumo; a divisão lactação/secas/novilhas fica escondida, abre com um toque).
- Confira: total de gestantes, contagem por categoria e por touro iguais ao PDF.

## Regras do Danilo (valem para toda atualização)
1. Vaca que não aparece no controle de leite não está sendo ordenhada: tratar como seca.
2. Parto previsto já passou e a vaca não tem medida no último controle: ATENÇÃO (pode estar atrasada e não ter parido). Aparece no topo do Resumo da Reprodução.
3. Não inventar critérios (ex.: limites de DEL para trocar de lote). Critérios novos vêm dele.
4. "O que mudou" compara o controle anterior com o atual (lote de cada vaca nas folhas dos dois controles), nunca uma configuração de lotes antiga. `cfg.conf` = data do controle anterior; o resumo vai em `seg_txt` (ex.: "Ficaram no mesmo lote de 22/10: 123 vacas."). Pedido do Danilo em 21/11/2026.
5. Prodap mais novo que o controle e diz "seca": a vaca é tratada como seca, mesmo tendo medida no último controle (`emLeite` em `reproducao.html`). Aprovado pelo Danilo em 22/12/2026.

## Vacas do Danilo (`minhas.js` + `minhas.json`)
- Borda dourada com DS na aba Vaca e nos Partos, e "Danilo" na ficha aberta. Aparece para todos, sem ativação (decisão do Danilo, 22/12/2026).
- `minhas.json` = brincos com Situação "Na fazenda" da planilha `Rebanho_Danilo` (Drive, `00_Modelos`). Atualizar a cada Prodap ou controle novo, ou quando ele avisar. Não colocar o endereço da planilha aqui.
- Não aparece em Lotes, Prioridades, Logística, gráficos e Lactotropin.
- Linhagem (`linhagem.js` + `linhagem.json`): `{brinco:[mãe, 1 = na fazenda / 0 = saiu, nome opcional]}`, da mesma planilha (todas as linhas, inclusive "Saiu"). Atualizar junto com `minhas.json`. Só lado materno.

- Previsão do ano (Danilo, 01/01/2027): `rebanho.json` > `prev`. `partos` = `[brinco, parto previsto, touro, doses, 1 se novilha]`, lista congelada: quem pare sai das gestantes do Prodap, mas fica aqui. `n` = tamanho do rebanho na data da base.
  - **Pariu:** pôr em `prev.res` `"brinco": {"r":"F"|"M"|"P", "d":"dd/mm/aaaa", "b":"brinco da bezerra"}` (F fêmea, M macho, P perda; `d` e `b` opcionais), além de `cria`/`nasc` e `minhas.json` como sempre.
  - **Prenhez nova confirmada com parto no ano** (625, 716, 728 e 838 estavam sem confirmar): acrescentar em `partos`.
  - Chance de fêmea: 50%; novilha com menos de 3 doses, 90% (sexado, regra dele, a confirmar com o Renner). Nada de venda ou dinheiro nesta tela.

## Avisos no celular (regras do Danilo)
- Horários: 6h Lactotropin do dia (`modo=lacto`); 7h secagem e parto previsto do dia (`normal`); 12h vésperas de secagem e de Lactotropin (`vespera`). Um aviso por assunto. Sem nada no dia, não envia.
- Quem chama na hora: Apps Script da planilha `Lactotropin_Marcacoes` (`avisoDas6`, `avisoDas7`, `avisoDas12`), 15 a 45 min antes, com `origem=relogio` e `esperar=hh:mm`; `avisar.js` espera dar a hora. O `schedule` do `avisos.yml` (6h30, 7h30, 12h30) é reserva: só envia se a planilha disser que o relógio não mandou.
- Celulares: aba `avisos` da planilha (nome, situação, último aviso). `avisos.js` cadastra ao ativar, confere uma vez por dia e recadastra se expirou. 404/410 no envio vira "expirou". "Não quero receber" e "Desligar" marcam "desligou".
- Segredos do GitHub: `VAPID_PRIVADA`, `SENHA_AVISOS` (lê a lista; igual à propriedade do script) e `ASSINATURAS` (cadastros antigos, até todos estarem na planilha). Propriedades do script: `CHAVE_GITHUB` (token só com Actions deste repositório, sem validade) e `SENHA_AVISOS`. Nunca escrever os valores aqui.
- O registro do Actions é público: não imprimir nomes nem endereços.
- Mudar horário: Apps Script (`chamarEnvio`, `atHour`/`nearMinute`, rodar `instalarRelogio`), `cron` de reserva e textos do `avisos.js`.
- Teste: função `testarAviso` do Apps Script (só para o nome Danilo) ou Run workflow com `para`, `data`, `modo`. Recado livre: `mensagem` e `pagina`.

## Lactotropin (aplicação)
- Tela `lactotropin.html`, aberta pelo menu ☰. Lê `lactotropin.json` (cronograma) e o lote de cada vaca de `dados.json` (último controle). Vaca do cronograma que não está no último controle não aparece (tratada como seca).
- Cronograma novo (vem do Renner/Prodap, PDF na pasta do Drive `06_Lactotropin`): substitua `lactotropin.json` inteiro. Campos: `cronograma` (data do PDF), `datas[]` (dd/mm/aaaa), `vacas[]` = [brinco, [true/false por data]] (true = SIM). Confira os totais de SIM por data com o PDF. Atenção: a planilha pode ter um segundo bloco de vacas ao lado (na de 18/11 os brincos 1689 a 1735 ficaram nele e não entraram no app); confira se todos os brincos de 4 dígitos vieram.
- Marcações compartilhadas: planilha Google `Lactotropin_Marcacoes` (Drive `06_Lactotropin`) via Apps Script (URL em `lactotropin.html`, `URL_API`). Desde a 1.6 funciona por lance: aba `lance` (entrou/saiu, quem, seq) e aba `marcacoes` (passou com nº do lance, desfez, voltou, zerou, seq). "Liberar" grava o lance inteiro de uma vez (o nº do lance é dado pelo Apps Script). `seq` é a ordem única entre as duas abas. Código do Apps Script: `Lactotropin_AppsScript.gs` (pasta do Drive). Lance de 11 vacas: na 12ª o app pergunta. A planilha guarda o brinco 060 como 60; a tela corrige.
- Código da fazenda pedido na entrada (o mesmo do Apps Script). Modo "Só acompanhar" não grava nada.
- A tela consulta a planilha a cada 5 s com lance aberto e a cada 15 s sem lance, só com a tela aberta; uma leitura por vez, e leitura que começou antes do último envio é descartada. O `sw.js` não guarda as respostas da planilha.

## Rebanho do Danilo (`rebanho.html`)
Abre ao tocar e segurar o trevo. Para atualizar:
- **Nasceu fêmea:** brinco em `minhas.json`; `[mãe, 1]` em `linhagem.json`; data em `rebanho.json` > `nasc` (a mesma data do último parto da mãe).
- **Macho, natimorta ou perda:** `rebanho.json` > `cria` (brinco da mãe). Vale para o último parto: apagar quando ela parir de novo. Sem saber qual foi: `macho ou fêmea inativa`.
- **Saiu:** tirar de `minhas.json` e pôr `0` em `linhagem.json`.
- **Destaques:** `rebanho.json` > `torneio` (campeã de torneio), `campea` (líder de produção da fazenda no tempo dela), `genetica`, `premio`. Filha de destaque que ainda não pariu vira "em potencial" sozinha. `gemeas` e `sangue` geram as etiquetas (o sangue passa da mãe para as filhas).
- **Aba Leite:** abre na média de todos os controles contra as vacas de DEL parecido (critério do Danilo). O litro da vaca, a média do grupo e a diferença usam sempre os mesmos controles.
- **Fora da comparação de leite:** `rebanho.json` > `nao_compara` (brinco: motivo). Apagar quando ela parir de novo.
- **Sangue:** Prodap primeiro; `rebanho.json` > `raca` (Prodap antigo) e `raca_calc` (que já saíram: [sangue, de onde veio a conta]). Bezerra e novilha sem registro: (mãe + 1) / 2, porque a inseminação é só com Holandês PO.
- **Ordem na árvore:** número do brinco = ordem de nascimento. Nome da vaca = 3º campo no `linhagem.json`; mãe vazia = começo de família.
- **História:** `rebanho.json` > `hist` (por animal) e `capitulos` (aba Histórias). Só na tela do rebanho; não pôr no Controle nem na Reprodução (pedido do Danilo).
- **Observação:** `rebanho.json` > `obs`. Nada de venda ou dinheiro: o app é público.
Espelhar na planilha do Drive.

### Ficha de gestação (Reprodução, aba Vaca)
`reproducao.json` > `sit` guarda, para quem não está prenhe, último parto, inseminação, doses e touro do Acompanhamento de Rebanho (sem leite). `conf:1` = a confirmar. Se confirmar: parto = inseminação + 275 dias; secagem = parto - 55. Atualizar `sit` junto com cada relatório novo.

### Cadernos da fazenda (Drive, `07_Cadernos`)
Fonte oficial da fazenda, a mais atual que existe (Danilo, 30/12/2026): em conflito com o Prodap, vale o caderno. `Controle_de_Secagem` alimenta `reproducao.json` > `secou` (v: dd/mm/aaaa) e, para quem estava no último controle, `dados.json` > `vac[].secou` e `secou_em`. Quando a vaca parir, tirar de `secou`.
