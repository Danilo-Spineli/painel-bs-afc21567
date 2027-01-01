# Versões do app (Fazenda Boa Sorte)

Formato **maior.média.menor** (versionamento semântico), só para controle interno; não aparece no app.
- **maior**: o app passa a servir para algo que antes se fazia fora dele, ou o jeito de usar muda.
- **média**: função ou tela nova dentro do que ele já fazia.
- **menor**: correção, texto, visual ou ajuste.
(critério revisto pelo Danilo em 23/12/2026; as versões antigas não foram renumeradas)

O número `painel-vN` do `sw.js` é outra coisa: é o contador da cópia guardada no celular (sobe a cada mudança que o celular precisa baixar).

**Versão atual: 2.17.1** (01/01/2027)

Ideia para depois: o rebanho (bezerras, novilhas e famílias) para a fazenda toda.

## 2.0 · Rebanho do Danilo (23/12)
O app nasceu como controle de leite e foi juntando Reprodução (1.1), Lactotropin (1.4), avisos (1.3 e 1.13) e linhagem (1.10). Com o rebanho, que pela primeira vez traz bezerras, partos e famílias, deixa de ser só de leite.
- 2.17.1 · Logística: no empate para subir (até 1 L), a marcada para descarte perde a vez; só depois decide o DEL.
- 2.17.0 · Rebanho, aba Animais: "Hoje" e "Previsão 2027", com cinco cenários de bezerras (perda de 10%, 15% ou 20%), panorama e partos por família.
- 2.16.0 · Reprodução, Resumo: tocar no touro abre o resumo e as vacas gestantes dele, do parto mais próximo ao mais distante.
- 2.15.0 · "Problema com carência" no lugar de "Deu mastite": vale para mastite ou qualquer remédio com carência. Botões de lote e de 1ª ou 2ª vaca desde o último controle; os passos mudam sozinhos.
- 2.14.1 · "Trocas feitas" virou "Trocas sugeridas em 13/12", com a data do controle, para não confundir com a troca da mastite.
- 2.14.0 · Logística: "Deu mastite: o que fazer" no lugar de "Reserva para subir", com passos numerados para vaca do Lote 1 ou do Lote 2; fila e marcação de trocas ficam em botões. Trocas feitas: todas (padrão), algumas ou nenhuma, e a que ficou de fora passa na frente das reservas; vale também na saída do pós-parto. 489, 559, 737 e 741 voltam para a fila.
- 2.13.4 · Resumo: "Vacas medidas" diz a data do controle e quantas estão tirando leite hoje (medidas + sem registro completo - secas).
- 2.13.3 · Datas de secagem do caderno da fazenda (Drive, 07_Cadernos/Controle_de_Secagem): dia em que secou e diferença para o previsto na ficha; vaca seca sai da aba Lactotropin e conta como seca na Reprodução.
- 2.13.2 · Partos conforme o Acompanhamento de Rebanho de 30/12 (confirmado pelo Danilo): 613 com 4; 755 com 2, DEL contado da perda da cria em 08/12.
- 2.13.1 · Reprodução, aba Vaca: ficha compacta, cabe na tela sem rolar; secagem ao lado do parto (fora da lista do Prodap = parto - 55 dias); Linhagem também para as não gestantes.
- 2.13.0 · Reprodução, aba Vaca: ficha voltada para a gestação também para quem não está prenhe (a confirmar, vazia, não inseminada), leite embaixo, e botão "Ver ficha completa" (index.html#vaca-NNN).
- 2.12.2 · Rebanho do Danilo: litros e DEL (do dia da medida e de hoje) em "O que vem pela frente", DEL médio e leite do dia no topo.
- 2.12.1 · Correção: a saída do pós-parto parte dos lotes como estão hoje (dizia "tem vaga" no Lote 2 com 38 de 36) e mostra cada passo, com a data de quem seca.
- 2.12.0 · Saem do pós-parto: previsão até os próximos partos, com a ordem, o lote de destino e quem abre a vaga lá; com e sem as trocas sugeridas feitas.
- 2.11.5 · Vaca sem um dos turnos (625 e 746) aparece no lote, na busca, na ficha e na saída do pós-parto.
- 2.11.4 · DEL separado: o de hoje (listas e ficha, aumenta sozinho) e o do dia do controle (ficha, médias, gráficos e Comparar).
- 2.11.3 · Ficha: "inseminada em..., a confirmar".
- 2.11.2 · Dados completados com o Acompanhamento de Rebanho do Prodap (30/12): DEL certo do Pós-parto, nº de partos, secagem de 543, 709 e 725, e na ficha "inseminada em..., falta confirmar" ou "vazia". 544 e 741 fora das sugestões.
- 2.11.1 · Cronograma novo de Lactotropin (27/12): aplicações em 26/12 e 07/01.
- 2.11.0 · O app se atualiza sozinho ao abrir ou voltar para ele. Saem do pós-parto: "Ver mais" e quantas vão precisar sair. Texto da ordem das sugestões mais claro.
- 2.10.0 · Ficha: "Anterior" e "Próxima" pelo ranking do lote ou geral. Trocas: ranking no lugar da nota (a nota foi para o Comparar), botões novos com "Saem do pós-parto". Conta 3:1 corrigida: peso 1 é a média de todos os controles anteriores da lactação (entram 728 e 1689, sai 754). Legenda do período de chuva.
- 2.9.1 · 694, 649 e 693 secaram: 3 vagas no Lote 3 para 742, 769 e 762.
- 2.9.0 · Quadro "Reserva para subir": 2 vacas por lote para mastite ou outro imprevisto. "Saída do pós-parto" só indica saída quando falta vaga, na ordem do DEL. Número de partos de mais 27 vacas.
- 2.8.0 · Lote 3 nas águas (dezembro a março): limite 16 (32 na seca), fila de quem desce, próxima vaga, vaga extra ou troca a 10 dias de secar; risco em três níveis (até 35 L, 35 a 40, acima de 40); o aviso de "Secar hoje" diz quem pode descer. Corrige as cores do amarelo no tema escuro.
- 2.7.2 · Perto do parto: a 20 dias de secar a vaca vai para o L3 para baixar o leite; vermelho só acima de 40 L; lista de quem já passou da data de secar.
- 2.7.1 · Trocas sugeridas: nota de 0 a 10 no lugar da conta 3:1; litros na tela são sempre os do último controle.
- 2.7.0 · Logística em nova ordem: vagas por lote, trocas sugeridas por grupo (toca e vê só aquele), e o resto fechado embaixo.
- 2.6.0 · Logística com os critérios fechados em 29/12: quadro "Vagas e quem sai", quadro "Perto do parto" (até 90 dias não sobe) e sugestões com a conta 3:1 (último controle e anterior).
- 2.5.3 · Comparar: "Subiu ou caiu desde...?" em palavras, com a vaca e os grupos na mesma lista.
- 2.5.2 · Logística: subir de lote não tem mais teto e descer não tem mais piso (a 630 ficava de fora por produzir demais); entram 630, 629 e 668. Comparar mostra os dias do DEL parecido.
- 2.5.1 · Dois botões na ficha, "Comparar" e "Gráficos", no lugar do botão único: os gráficos abrem com um toque. Legendas menores e sem os textos repetidos.
- 2.5.0 · Ficha da vaca refeita na ordem produção, DEL, secagem e parto, ranking (lote e geral). Número de partos. Comparação com DEL parecido (até 30 dias), lote e fazenda, em litros, ranking e queda, dentro do botão "Comparar a vaca e ver gráficos".
- 2.4.3 · História sai da ficha do Controle e da Reprodução: fica só na tela do rebanho (trevo).
- 2.4.2 · 281: o recorde de duas ordenhas é definitivo, porque a fazenda passou a três.
- 2.4.1 · Recordes sem ambiguidade: 281 em duas ordenhas (62 L) e 626 em três (91,15 kg). História da 505: filha da 417, que era filha do Quincas (Alta), Girolando 5/8.
- 2.4.0 · Sangue na ficha de cada animal: o do Prodap; bezerra e novilha sem registro pela mãe (pai sempre Holandês PO); e 14 que já saíram pela conta de trás para frente. A ficha avisa quando é calculado. Pendências: 762 (Prodap 27/32 com Gir, mãe 668 com 31/32 sem Gir), que afeta a 903; e 895 (falta o da 520).
- 2.3.1 · Campeãs da fazenda: entram a 348 e a 705 (líder do controle de 05/10/2026, 65,23 L); 846 e 924, filhas da 705, viram destaque em potencial. Histórias da 348, 373 (geradora do ramo puro), 430 e 705, e capítulo da família 245.
- 2.3.0 · Árvore com "Completa" (ramos que ainda têm animal na fazenda) e "Super completa" (as 73, com todas as inativas), na geral, no Girar e por famílias. Aba Leite: a média de todos os controles passa a incluir as que já secaram; a 726 (perdeu a cria) e quem só tem um controle aparecem sem comparação.
- 2.2.0 · Aba Leite refeita para análise: quem está sempre acima, oscila ou sempre abaixo; o que mudou desde o controle anterior; e uma barra por vaca, com a conta controle por controle ao tocar. Corrige a tela que misturava o litro do último controle com a diferença média de todos. Árvore: irmãs e famílias em ordem de nascimento (brinco); a 505 abre a família dela (sai a 417). A 626 ganha o nome Serena IV.
- 2.1.2 · Voltam para "Último parto e cria" as 8 vacas sem filha na lista, com "macho ou fêmea inativa" (não se sabe qual dos dois; inativa = morreu).
- 2.1.1 · História da 872 reescrita com a linha completa e o grau de sangue (255/256 calculado a partir do 127/128 da mãe no Prodap, com pai Holandês puro).
- 2.1.0 · Família: Árvore geral (todas juntas, com botão Girar que abre em tela cheia deitada, mesmo com a rotação do celular travada), Por famílias (Completa / Na fazenda) e Histórias (7 capítulos, texto do Danilo). Tocar num animal acende a linha dele e abre o resumo. Destaques com estrela (torneio, produção, genética, prêmio; o motivo fica na ficha) e estrela vazada para filha de destaque que ainda não pariu. História recolhida também na ficha do Controle e da Reprodução. Correção: a 854 nasceu do parto de 16/01/2026 da 726 (a cria perdida foi a seguinte); 880 morreu depois; some o "cria sem registro".
- 2.0.0 · Tela `rebanho.html`, sem item no menu: abre ao tocar e segurar o trevo do topo (`tema.js`). Resumo (próximas datas, último parto e cria), Animais (em leite, secas, novilhas, bezerras), Leite (qualquer controle; compara com DEL parecido = até 30 dias de diferença, lote e fazenda) e Família (árvore clicável, completa ou só quem está na fazenda; matriarca Serena 38). Dados próprios em `rebanho.json` (nascimento = parto da mãe no Prodap, cria, observações, fase); mãe e situação em `linhagem.json`; lista em `minhas.json`.

## 1.13 · Avisos na hora e cadastro automático (23/12)
- 1.13.0 · Relógio do Google (Apps Script v3) chama o envio; o do GitHub virou reserva. Horários: 6h Lactotropin do dia, 7h secagem e parto do dia, 12h vésperas. Um aviso por assunto. Cartão "Receba os avisos da fazenda" (Ativar / Agora não / Não quero receber) com nome; o celular se cadastra e se recadastra sozinho na aba `avisos` da planilha.

## 1.12 · Menu (23/12)
- 1.12.1 · Média por vaca em cada controle do menu (total ÷ vacas medidas, de `controles/lista.json`).
- 1.12.0 · Botão do Prodap mostra a data ("Prodap de dd/mm/aaaa", lida de `reproducao.json`) nas três telas. Controles antigos recolhidos em "Controles anteriores (N)"; a lista já abre quando se está vendo um controle antigo.

## 1.11 · Controle de 13/12 (23/12)
- 1.11.0 · Controle de 13/12 (132 vacas medidas, 5.962,49 L; transcrito das fotos das folhas, manhã com data de 14/12). 746 e 625 em `sem_reg` (manhã com traço). Vaca sem DEL mostra "-" na saída do pós-parto (antes aparecia "null").

## 1.10 · Linhagem (22/12)
- 1.10.2 · Na linhagem, vaca que está na fazenda é tocável: abre a ficha (ou a Reprodução); sem ficha, abre a linhagem dela.
- 1.10.1 · Tirada a frase do rodapé do painel de linhagem.
- 1.10.0 · "Linhagem ›" na linha da raça, só nas vacas do Danilo: abre painel com a linha das mães e as filhas (`linhagem.js`, `linhagem.json`).

## 1.9 · Prodap de 17/12 e marca particular (22/12)
- 1.9.3 · Marca das vacas do Danilo aparece para todos, sem ativação (lista em `minhas.json`).
- 1.9.2 · Tela principal também usa o Prodap de 17/12 (parto, secagem, "já secou" na ficha, próximos partos). Antes só a Reprodução tinha sido atualizada. Próximos partos e secagens contam 60 dias a partir de hoje (antes, da data do controle).
- 1.9.1 · Correção: o link de ativação da marca não funcionava com o app já aberto.
- 1.9.0 · Reprodução com o Prodap de 17/12 (133 gestantes, 20 a secar). Prodap mais novo que o controle e diz "seca" = seca (16 vacas secaram depois de 16/11). Marca particular (`minhas.js`): borda dourada com cantinho nos quadradinhos da aba Vaca, nos Partos e na ficha aberta, só no celular que ativou.

## 1.8 · Controle de 16/11, Prodap de 21/11, cronograma Lactotropin de 18/11 (21/11)
- 1.8.1 · "O que mudou" passa a comparar com o controle anterior (22/10), não mais com a configuração de 30/09. Linha de resumo vem de `seg_txt`.
- 1.8.0 · Controle de 16/11 (151 vacas medidas, 6.802,37 L; planilha da fazenda, não conferida com o papel; 3 números corrigidos pela leitura mais provável). Reprodução com o Prodap de 21/11 (125 gestantes, 29 a secar). Lactotropin com o cronograma de 18/11 (datas 20/11, 02/12 e 14/12). Novo campo `sem_reg` no `dados.json`: vaca ordenhada sem registro completo do dia (739, manhã em branco) conta como ordenhada na Reprodução, no Lactotropin e nos avisos, mas fica fora das médias.

## 1.7 · Prodap de 28/10 (29/10)
- 1.7.0 · Reprodução com o Prodap de 28/10 (121 gestantes, 18 a secar). Cada quadro do Resumo mostra discreto o valor do Prodap anterior; no quadro Gestantes, um toque abre a divisão lactação/secas/novilhas do anterior.

## 1.6 · Lactotropin por lance (25/10)
- 1.6.3 · Painel: sempre abre no Resumo (antes voltava para a última aba aberta, ex.: Vaca).
- 1.6.2 · Lactotropin: "Lote N" voltou a se chamar "Primíparas".
- 1.6.1 · Correção: marcando rápido, o lance "voltava" vacas já liberadas ou sumia com vacas por um instante (leitura velha da planilha chegando depois do envio). Agora uma leitura por vez, leitura antiga é descartada e o que já foi enviado fica guardado até a planilha confirmar.
- 1.6.0 · Toque na vaca põe ela no lance (faixa no topo, compartilhada entre os celulares); "Liberar" manda o lance para conferidas, com desfazer. Na 12ª vaca pergunta se é o mesmo lance ou se trocou. Aviso de último lance sem liberar. Aba Todas: conferidas por lance, com etiqueta amarela na vaca de outro lote. Legenda SIM = aplicar / NÃO = não aplicar. "Faltam" só no botão do lote e na linha fina. Atualiza a cada 5 s com lance aberto. Planilha ganhou a aba "lance" (precisa do Apps Script novo).

## 1.5 · Avisos do Lactotropin (24/10)
- 1.5.12 · Lactotropin: "aplicada" virou "recebeu ✓" (aviso: "recebeu dose").
- 1.5.11 · Lactotropin: tirado o nome de quem marcou de baixo da vaca (continua na planilha).
- 1.5.10 · Lactotropin: no lugar de "passou", vaca SIM fica "aplicada ✓" e vaca NÃO fica "conferida, sem dose" (só texto; planilha igual).
- 1.5.9 · Lactotropin: botões de lote grandes de novo (arrastando), com "faltam" embaixo; Primíparas = "Lote N".
- 1.5.8 · Lactotropin: os 6 lotes numa linha só (Todas, L1, L2, L3, PP, N) com "faltam".
- 1.5.7 · Texto do menu Avisos inclui o Lactotropin.
- 1.5.6 · Fora do dia da aplicação, pergunta "tem certeza?" na 1ª vaca toda vez que a tela abre.
- 1.5.5 · "Sair" apaga as confirmações de fora do dia.
- 1.5.4 · Título dos avisos: "Fazenda Boa Sorte".
- 1.5.3 · Teste manual do modo lacto manda o aviso real da próxima aplicação ("daqui N dias").
- 1.5.2 · Título sem "FBS"; ícones do aviso com endereço completo (trevo no lugar do sino/"D").
- 1.5.1 · Véspera às 7h e no dia às 6h; texto "aplicar em N vacas".
- 1.5.0 · Aviso do Lactotropin na véspera.

## 1.4 · Lactotropin (24/10)
- 1.4.7 · Pergunta "tem certeza?" em qualquer dia que não seja o da aplicação.
- 1.4.6 · Tela fica na aplicação até 3 dias depois; depois passa para a próxima.
- 1.4.5 · Confirmação na 1ª vaca fora do período.
- 1.4.4 · Entrada (nome e código) vale por aplicação: desconecta na troca.
- 1.4.3 · Seção "Manejo · equipe" no menu e menu próprio na tela.
- 1.4.2 · Só marca com nome e código; descarta marcações sem nome.
- 1.4.1 · Modo "só acompanhar" com o código, sem enviar nada.
- 1.4.0 · Tela de aplicação do Lactotropin com marcação compartilhada (planilha Google).

## 1.3 · Avisos no celular (24/10)
- 1.3.7 · Próximos partos: vaca fora do controle aparece como seca.
- 1.3.6 · Tira o botão "Refazer cadastro" (toque acidental).
- 1.3.5 · Aviso volta para a versão que funcionava.
- 1.3.4 · Aviso sem trevo repetido e com vibração própria; aviso novo sempre toca.
- 1.3.3 · Aviso abre direto em Secagens ou Partos; teste pode simular uma data.
- 1.3.2 · Ícone da barra de notificação: silhueta do trevo; avisos compactos no menu.
- 1.3.1 · Prioridade alta; disparo manual e teste.
- 1.3.0 · Avisos às 7h: secagem (véspera e dia) e parto previsto (dia).

## 1.2 · Aparência (24/10)
- 1.2.0 · Menu com Sistema, Claro e Escuro; claro em off-white.

## 1.1 · Reprodução (23/10)
- 1.1.6 · Touro em destaque na ficha e nos partos; ficha em 4 quadros.
- 1.1.5 · Previsão por mês cabe na tela.
- 1.1.4 · Aviso de instalação conforme o navegador.
- 1.1.3 · Busca da reprodução com largura total; atenção mais discreta.
- 1.1.2 · Atenção para parto atrasado.
- 1.1.1 · Cruza com o controle: fora do controle = não ordenhada.
- 1.1.0 · Tela de Reprodução (Prodap 06/10) e menu com Controles e Reprodução.

## 1.0 · Painel do controle leiteiro (23/10)
- 1.0.2 · Funciona sem internet; corrige cópia offline.
- 1.0.1 · Ícone nítido; menu de controles antigos; controle 14/09 no histórico.
- 1.0.0 · Painel com os controles de 05/10 e 22/10.
