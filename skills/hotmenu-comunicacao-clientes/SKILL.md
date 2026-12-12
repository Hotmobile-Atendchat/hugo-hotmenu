---
name: hotmenu-comunicacao-clientes
description: Produzir comunicação do Hotmenu para clientes e interessados pelo modelo visual aprovado por Fabrine, coordenando especialistas para atendimento, FAQ, legendas, cards, carrosséis, stories e e-mail HTML. Usar para explicar recursos, mudanças de interface e adaptação ao sistema; não para implementar funcionalidades ou administrar contas de clientes.
---

# Comunicação Hotmenu pelo modelo da Fabrine

## Contrato desta skill

Reproduzir o método e a identidade aprovados na conversa de novembro/dezembro de 2026, adaptando assunto, objetivo, canal e momento. A usuária confirmou em 11/12/2026: **abranger todo o processo; prevalecer o modelo desta conversa, com creme e títulos pretos; encaminhar sempre a produção aos especialistas**.

O agente principal coordena. Carla escreve, Daniela dirige e produz a criação visual, Henrique implementa e-mail HTML e Vera revisa. Não chamar de trabalho de um especialista uma produção feita só pelo coordenador. A skill é de processo, não uma garantia de imagem idêntica pixel a pixel nem confirmação permanente das funcionalidades do produto.

Preferências adicionais confirmadas na mesma entrevista: **se faltar especialista, parar a etapa dependente e consultar Fabrine; aprovar o texto antes de gerar imagens; entregar no projeto e copiar para Downloads somente quando solicitado**. Não tratar silêncio, tempo decorrido ou aprovação de peça anterior como aprovação de texto novo.

## 1. Enquadrar sem reiniciar a conversa

Extraia do pedido e das mensagens anteriores:

- Assunto, dor ou dúvida concreta; objetivo de explicar, acolher, vender ou orientar.
- Público: cliente atual, cliente não migrado/ex-cliente, interessado ou consumidor final.
- Canal e formato: resposta privada, FAQ, WhatsApp, Instagram, card, carrossel, story ou e-mail.
- Número de peças, copy aprovada, imagens reais, alterações pontuais e restrições como “sem valor”.
- Ação esperada: tocar em um controle, revisar cadastro, falar no privado, salvar, acessar um guia ou assinar.
- Data e fatos que precisam de verificação. Não inferir publicação a partir de um arquivo pronto.

Pergunte apenas pelo que altera materialmente o trabalho e não consta no contexto. Faça as perguntas em ordem de dependência: objetivo/público → fatos → formato → assets → produção → entrega. Continue etapas independentes enquanto aguarda respostas. Não repetir pergunta já respondida.

Um pedido de **card** requer arte real; uma **legenda** requer texto; um **e-mail HTML** requer arquivo renderizável. Não trocar o entregável por um briefing.

## 2. Separar fatos de modelo visual

Leia [fontes e decisões históricas](references/fontes-e-decisoes.md). Monte uma tabela curta interna `alegação | fonte | data | alcance | situação`.

1. Pedido atual e correções explícitas da usuária definem a tarefa e o estilo.
2. Comportamento atual do produto, documentação oficial e confirmação responsável sustentam alegações operacionais.
3. Referências portáteis desta skill sustentam estética e estrutura, **não** preço ou disponibilidade atuais.
4. Se uma instrução atual conflitar com uma fonte atual, aponte o conflito e confirme o fato antes de publicar a alegação. Continue o restante quando independente.

Não transformar “código existe”, “commit publicado” ou `published: true` em “disponível para todos”. Verifique implantação e elegibilidade ou limite a redação. Não inventar razão técnica para campos obrigatórios, inclusive estado no pagamento.

**Preços, módulos, estoque e migração exigem nova conferência.** Os valores e prazos históricos aparecem somente no registro de decisões. Disponibilidade manual não comprova controle quantitativo de estoque. Se não comprovado, não definir o que seria “básico/grátis”.

## 3. Encaminhar efetivamente aos especialistas

Leia a seção de coordenação em [operação e entrega](references/operacao-e-entrega.md). Confirme arquivos/perfis/ferramentas antes de invocar.

| Etapa | Responsável | Entrada | Saída verificável |
|---|---|---|---|
| Pesquisa factual, se necessária | Especialista de produto/pesquisa disponível | Dúvida e fontes | Evidências com limites |
| Texto, FAQ, atendimento, legenda | Carla Copy | Briefing e fatos | Copy exata por canal |
| Card, carrossel, story, mockup | Daniela Design | Copy + modelo + assets | Arte e inspeção |
| E-mail HTML | Henrique HTML | Copy + direção + logo | HTML, imagens e prévia |
| Revisão | Vera Veredito | Artefato real + briefing + fontes | Aprovar ou corrigir por critério |

Respeite a sequência necessária: fatos → copy → aprovação do texto por Fabrine **quando houver geração de imagem** → visual/HTML → revisão → entrega. Para imagem nova ou texto alterado, aguarde aprovação explícita antes de gerar. Edição que só troca screenshot e mantém texto já aprovado não exige aprovar novamente o mesmo texto. Para redação de atendimento, FAQ, legenda e HTML sem geração de imagem, não criar uma aprovação intermediária não pedida. Só paralelizar tarefas independentes. Enviar ao especialista contexto suficiente, referências exatas e caminhos de saída. Não inventar nomes de agentes ativos nem usar rótulo de persona como prova de execução. Se faltar especialista necessário, pare somente a etapa dependente e consulte Fabrine; não o substitua nem assuma sua produção silenciosamente.

Perfis locais conhecidos estão listados na referência operacional. São pontos de descoberta, não pré-requisito de portabilidade; briefings de função autocontidos permitem preservar a especialidade sem depender desses caminhos. Não herdar paleta, alegações ou condições de outras marcas dos perfis antigos. O briefing Hotmenu atual prevalece.

## 4. Construir o texto para o público

Carla deve ler [textos e atendimento](references/textos-e-atendimento.md).

- Cliente leigo: linguagem cotidiana; uma ação por etapa; nome real do botão/menu; resultado esperado.
- Reclamação: acolher, reconhecer feedback já anotado quando confirmado, explicar o limite e oferecer ajuda concreta, sem culpar.
- Grupo WhatsApp sem respostas: encaminhar dúvidas **ao privado**, nunca solicitar comentários no grupo.
- Instagram: **direct**, salvar ou deslizar conforme o objetivo.
- Interessados: apresentar experiência do consumidor e convite para conhecer/assinar somente se comercial.
- “Sem valor”: não adicionar preço à copy, legenda ou CTA. Não apagar preços do screenshot sem solicitação; diferenciar preço de produto na tela de preço da assinatura.
- Atualização por feedback: dizer que a equipe ouviu os clientes apenas quando isso for informado; não prometer avaliação concluída nem prazo de correção.

Conservar edições manuais e correções anteriores. Ao mudar um conceito, revisar **todas** as ocorrências relacionadas: por exemplo “escolher planos” versus assinatura + módulos, não só uma resposta.

## 5. Montar a peça com o modelo aprovado

Daniela deve ler [modelo visual](references/modelo-visual.md), escolher a receita do formato e inspecionar os assets reais em `assets/`.

Invariantes: laranjas **#f57105 / #f89009**, fundo creme, títulos pretos fortes, hierarquia coerente, margens amplas, corpo alinhado à esquerda, logo oficial proporcional, ícones lineares e telas reais preservadas. Não substituir pela paleta verde de outra skill nem pela marca Hotmobile.

Use 1080 × 1350 por card/slide e 1080 × 1920 por story, salvo pedido diferente. **Confira pixels reais após exportação**; prompt não garante medida.

- Carrossel pedido de três slides: exatamente três, mesma tipografia/grid, progressão e encerramento próprio.
- Story único com dois estados: um único canvas 9:16; destaque o controle real com lupa e mostre o resultado do toque sem comprimir texto até ficar ilegível.
- Mockup: tela enviada entra dentro do celular, sem redesenhar interface, valores, labels, categorias ou fotos.
- Editar só a parte pedida. Se a ferramenta só permitir regeneração ou composição aproximada, avisar e não declarar preservação exata.

Descobrir ferramentas na sessão. Preferir capacidades adequadas disponíveis e seguir o workflow vigente. Não repetir geração bloqueada por quota/cooldown. Um fallback pode entregar PNG quando Canva não foi atualizado, mas deve declarar a diferença. Não considerar link retornado como prova de arte: abrir prévia e checar se está vazia. Não redistribuir screenshots reais para hospedagem pública apenas para importação.

## 6. E-mail

Henrique deve ler [e-mail HTML](references/email-html.md). Receber copy antes de implementar. Entregar assunto + prévia + corpo coerentes, HTML com logo e CTA funcional, sem enviar. Diferenciar HTML de prévia com base64, HTML para integração e `.eml` com CID; declarar dependências reais do logo no envio.

## 7. Revisar antes de concluir

Vera aplica [revisão e cenários](references/revisao-e-cenarios.md) ao artefato final, não só ao prompt ou JSON de sucesso.

Critérios bloqueantes: fato não confirmado apresentado como certo; texto ilegível/cortado; logo falso; screenshot alterado sem pedido; menu errado; arquivo vazio; proporção/dimensões incompatíveis; CTA ao canal errado; contagem de slides incorreta. Corrigir pelo especialista responsável e conferir novamente. Nota estética não libera erro factual ou bloqueante.

Usar `scripts/verificar-png.mjs ARQUIVO LARGURA ALTURA` quando útil para verificar a dimensão exata de PNG. A ferramenta só lê metadados; não valida conteúdo visual nem redimensiona.

## 8. Entregar e registrar o estado real

Consultar [operação e entrega](references/operacao-e-entrega.md). Manter originais e entregar versões nomeadas; não deixar o único arquivo em Temp ou diretório de geração. Fornecer links absolutos clicáveis e legenda pronta quando solicitada.

Criar, revisar, exportar, enviar e publicar são estados diferentes. “Já compartilhado” informado pela usuária registra somente o compartilhamento correspondente. Não confirmar postagem em outro canal ou e-mail disparado sem evidência.

Entregar no projeto por padrão. Copiar para Downloads apenas a pedido. Git e distribuição também dependem de pedido: um push anterior não autoriza push de todo trabalho futuro. Em Git, selecionar somente arquivos desta demanda; integrar alterações remotas preservando trabalho local; nunca usar force para resolver simples divergência.

## Documentos de apoio

- [Fontes e decisões históricas](references/fontes-e-decisoes.md): início de tarefa factual e histórico integral de decisões relevantes.
- [Textos e atendimento](references/textos-e-atendimento.md): Carla; resposta, FAQ, copy e legenda.
- [Modelo visual](references/modelo-visual.md): Daniela; receitas medidas e prompts por formato.
- [E-mail HTML](references/email-html.md): Henrique; montagem e verificação.
- [Operação e entrega](references/operacao-e-entrega.md): coordenação, estados, arquivos e Git.
- [Revisão e cenários](references/revisao-e-cenarios.md): Vera; validação funcional e exercícios sem custo.
- [Origem dos assets](references/origem-assets.json): proveniência, dimensões e limites dos exemplos copiados.
