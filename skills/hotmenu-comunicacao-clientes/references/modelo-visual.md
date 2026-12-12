# Modelo visual Hotmenu — receita de reconstrução

## Autoridade e uso

Esta referência pertence ao fluxo de comunicação com clientes criado a partir da conversa de novembro/dezembro de 2026. Na entrevista de 11/12/2026, a usuária escolheu **o modelo aprovado nesta conversa**, com fundo creme e títulos pretos, em vez da outra direção registrada na skill de conteúdo existente. A decisão atual prevalece nesta skill; não altere a identidade global do projeto.

A direção é executada por **Daniela Design**, a partir da copy de Carla, aprovada explicitamente por Fabrine antes de gerar imagens, e dos fatos conferidos pelo coordenador. O coordenador encaminha e consolida; não apresenta uma geração própria como autoria da especialista. O formato pedido, o número de páginas e uma correção pontual não são convites para mudar toda a peça.

Leia os assets quando disponíveis para calibrar, mas esta receita deve permitir reconstruir o resultado sem eles:

- `../assets/modelo-reconstruido-card.png`: exemplo gerado durante a conversa. É referência secundária de composição; não substitui a logo oficial nem o modelo ajustado pela usuária.
- `../assets/carrossel-01.png`, `carrossel-02.png`, `carrossel-03.png`: continuidade interna de uma sequência de três páginas.
- `../assets/story-menu-mobile.png`: exemplo de tutorial único com duas telas, lupa e orientação para o privado.
- `../assets/logo-hotmenu-oficial.png`: arquivo de identidade para aplicar diretamente, preservando a proporção.

O PNG exato que a usuária apresentou com o título “Seu cliente escolhe com os olhos” não foi localizado no caminho original de Downloads na preparação desta skill. Sua composição foi registrada abaixo a partir da imagem presente na conversa. Não chamar um exemplo gerado de cópia exata daquele original. Os exemplos guardam telas, textos e datas históricos: comprovam estilo, **não disponibilidade atual de recursos ou ofertas**.

## Tokens e medidas

| Elemento | Especificação de partida |
|---|---|
| Card/feed e cada slide | **1080 × 1350 px**, proporção 4:5 |
| Story | **1080 × 1920 px**, proporção 9:16 |
| Fundo | Creme quente claro; ponto de partida `#faf9f5`. É aproximação operacional, não medição certificada do PNG original. |
| Título e corpo | Preto `#1e1c1c` ou tinta quase preta `#242923`; escolher um para a sequência. |
| Laranjas confirmados | **`#f57105` e `#f89009`**; não substituir pelos laranjas antigos do produto. |
| Divisórias | Laranja com baixa opacidade ou pêssego claro; contraste baixo de decoração, nunca para corpo de texto. |
| Tipografia editorial | **Manrope**; fallback Arial/sans-serif apenas se a fonte não estiver disponível. Não usar fonte condensada, esticar letras ou confundir a fonte editorial com o wordmark. |
| Grade | Unidade de 8 px; margem estrutural de 96 px como ponto de partida. |
| Título de card | Peso 800, faixa inicial de 76–96 px; entrelinha 0,98–1,08. Ajustar quebras antes de reduzir a fonte. |
| Subtítulo | Peso 500/600, faixa inicial de 38–44 px; entrelinha 1,15–1,25. |
| Corpo/benefícios | Peso 500/700, faixa de 32–38 px; entrelinha 1,20–1,35. |
| Numeração/caption | 26–30 px; não concentrar instruções essenciais em letra pequena. |
| Logo visível | Largura inicial de 190–220 px, altura derivada da proporção original. Respiro de pelo menos metade da altura visível em todas as direções. |
| Ícones | Lineares, laranja, traço uniforme, área aproximada de 56–72 px. Não misturar preenchidos, 3D e lineares na mesma sequência. |
| CTA visual | Faixa/cápsula arredondada, normalmente 64–88 px de altura; texto 30–36 px, peso 700/800. Texto escuro sobre o laranja quando necessário ao contraste. |

As faixas tipográficas são uma especificação de reconstrução, não metadados extraídos da referência. Não alterar uma dimensão exata por conveniência. Medir os pixels do arquivo exportado: “4:5” ou “1080 × 1350” escrito no prompt não garante a saída correta. Reformatar/recompor quando necessário; nunca achatar a arte ou distorcer o mockup para encaixar.

## Anatomia do card aprovado

O modelo é editorial, com um título que domina a primeira leitura e conteúdo organizado em blocos. Use esta distribuição inicial em 1080 × 1350:

1. **Cabeçalho:** título à esquerda, começando perto de x=108/y=112; logo oficial no alto à direita. No exemplo da usuária, o título se divide em três linhas e ocupa cerca de metade da largura. Reservar uma caixa independente para a logo; não ocupar esse espaço com o título.
2. **Acento:** traço laranja curvo de aproximadamente 200–260 × 20–30 px sob o título. É decoração; não competir com palavras ou ícones.
3. **Contexto:** subtítulo à esquerda, separado do título por respiro. Explicar o recurso e seu benefício em linguagem simples. Quebras naturais, **alinhamento à esquerda**. O espaçamento irregular de texto justificado presente em versões antigas não deve ser reproduzido.
4. **Demonstração:** celular à direita, com tela real encaixada na área interna. Ponto de partida: x=610, y=450, largura aproximada de 370 px e altura proporcional de até 800 px. Manter a moldura fora dos textos. O aparelho serve à explicação, não ocupa o card inteiro.
5. **Benefícios:** três blocos na coluna esquerda, com ícone laranja e texto de duas ou três linhas. Usar distância vertical uniforme, alinhamento de ícones e divisórias finas entre os blocos. Não reduzir o corpo para acomodar uma quarta ideia: cortar a copy ou dividir o conteúdo.
6. **Rodapé:** uma única chamada/URL em faixa laranja arredondada, com margem inferior. No exemplo original, uma faixa centralizada próxima de x=250/y=1260 tem cerca de 580 × 62 px. Recalibrar para manter o respiro e respeitar o conteúdo real.

Essas coordenadas explicam a geometria do modelo. Para título maior ou copy diferente, redistribuir o espaço sem criar sobreposição. Não é obrigatório colocar celular onde a mensagem não pede uma tela. Uma peça sobre navegação pode substituir o mockup por três blocos de ícone + caminho de menu, preservando título, logo, alinhamento e ritmo.

## Construção por dependências

1. Receber briefing: público, canal, objetivo, formato, número exato de páginas, copy aprovada, ação final, fatos verificados, screenshots e logo.
2. Separar fatos de aparência. Não inventar benefício, caminho de menu ou preço para preencher espaço. Toda lacuna de fato volta ao coordenador/Carla antes da produção dependente.
3. Definir o canvas exato e a área útil; reservar primeiro cabeçalho, demonstração e rodapé.
4. Marcar caixas de título, logo e texto. Ajustar quebras de linha e distribuição sem mudar palavras aprovadas. Se a copy não couber, devolver a Carla para edição e a Fabrine para aprovação do texto alterado antes de gerar imagens; não resumir silenciosamente.
5. Escolher prova visual: screenshot real para ensinar o painel; foto de produto para apresentar experiência do consumidor; ícones para um guia de localização. Não usar comida ou pessoa só como decoração em orientação administrativa.
6. Aplicar **logo original** e screenshot original como elementos de composição. Não pedir à IA que redesenhe a identidade ou reconstrua uma interface quando a fidelidade é necessária.
7. Produzir a arte pela ferramenta disponível, com os limites do ambiente. Se IA compuser a imagem, inspecionar o resultado como uma nova renderização: não presumir fidelidade de pixels, ortografia, marca ou interface.
8. Revisar em tamanho real e em miniatura de celular; corrigir; exportar o arquivo final; medir dimensões; enviar ao controle de qualidade.

Quando a geração alterar nomes, valores, ícones ou telas, a correção deve recolocar os assets originais em composição compatível com as ferramentas disponíveis. Se a ferramenta não consegue isso, apresentar a limitação e manter a peça como rascunho. Não usar um print inventado como se fosse uma captura do produto.

## Receita A — carrossel de três slides

O pedido de três slides significa **exatamente três arquivos**, em sequência 01/03, 02/03 e 03/03. Não acrescentar capa separada ou página vazia.

Distribuição de partida para a família criada na conversa:

- Cabeçalho y=90–140: pequeno indicador de sequência à esquerda; logo à direita.
- Headline y=170–430: duas ou três linhas, mesma escala e largura entre os slides; traço curvo laranja logo abaixo.
- Contexto y=520–580; divisória próxima de y=630.
- Seção y=690–790: nome do assunto e cápsula com o caminho do painel.
- Conteúdo y=850–1130: três bullets à esquerda, ícone linear grande à direita; manter o corpo legível e não invadir as outras caixas.
- CTA y=1170–1254; manter pelo menos 96 px de margem inferior. Se uma frase complementar for indispensável, reservar sua área antes de distribuir o conteúdo e reduzir a copy acima, em vez de empurrar o texto contra a borda.

Estrutura editorial histórica: produtos → pedidos → configurações. Os menus foram conferidos naquele momento como **Cardápio**, **Operação** e **Estabelecimento**. Conferir novamente antes de reutilizar: o menu mobile mudou no decorrer da própria conversa.

O slide 1 apresenta o tema **e** entrega a primeira orientação; o 2 continua; o 3 conclui. Manter a mesma fonte, margens, escala, posição de logo, ícones e rodapé. A cor e a composição podem variar apenas se o briefing pedir outra família; não produzir três slides visualmente independentes.

Para Instagram, a chamada pode ser “Salve este guia” e o suporte “Fale no direct”. Para grupo de WhatsApp sem resposta dos membros, orientar para o **privado**, não pedir comentários no grupo. O CTA de venda (“Assine o Hotmenu”) só pertence ao conteúdo destinado a quem ainda não conhece/contrata e quando o pedido o inclui.

## Receita B — story único com duas telas e lupa

Use quando o pedido final for “um único card com todas essas informações, para story”. Não entregar dois cards ou um carrossel em seu lugar.

1. Canvas 1080 × 1920. Área segura editorial inicial: x=72–1008, y=180–1700. Manter título, logo, instruções e CTA fora das interfaces sobrepostas do Story. Esses valores são guia conservador, não garantia de interface idêntica em todas as plataformas.
2. Cabeçalho y=180–400: logo discreta; título em duas linhas; uma frase de contexto. Exemplo de estrutura: ouvir os feedbacks → simplificar o acesso no celular. Não alegar pesquisa ou disponibilidade geral sem fonte.
3. Etapas y=420–520: duas caixas alinhadas, “1. Toque na engrenagem” e “2. Escolha uma opção”. Usar **toque** em vez de linguagem técnica ou “clique” na instrução mobile.
4. Capturas y=560–1390: dois celulares lado a lado, cada um com cerca de 430–450 px de largura e proporção preservada. À esquerda a operação antes do toque; à direita o menu aberto. Cortar barras do sistema apenas quando necessário, sem ocultar o controle explicado.
5. Lupa: círculo de cerca de 160–210 px com aro laranja, ampliação real do botão de engrenagem e pequeno cabo. Posicionar junto ao primeiro celular, sem cobrir o nome da loja ou instruções. Uma seta/linha termina precisamente no botão real da engrenagem no canto superior direito da tela. “Toque aqui” pode acompanhar a ampliação se houver espaço.
6. Menu aberto: destacar com contorno laranja a linha real que o texto ensina, por exemplo “Cardápio”. Não mover o item dentro do print nem fabricar botão. Se houver mais opções fora da imagem, explicar “Role a tela para ver mais opções”.
7. Resumo y=1450–1600: até duas linhas de utilidade, por exemplo onde editar produtos e onde ajustar dados/horários, somente conforme os nomes atuais do menu. Avisar que opções variam por acesso quando a captura tem áreas especiais, como Painel Master; não dizer que todos recebem essas áreas.
8. Rodapé y=1620–1700: “Precisa de ajuda? Chame no privado.” Para Instagram pode ser direct, conforme o pedido. Evitar rodapé na extremidade inferior mesmo se um exemplo histórico tiver essa falha.

Se a peça ficar densa, simplificar a copy antes de encolher a fonte ou esticar as telas. Não sacrificar o passo principal: **localizar engrenagem → abrir menu → escolher área**. A captura é demonstração; legenda complementar pode explicar o restante.

## Receitas C e D — card educativo e card comercial

**Educativo para cliente atual:** um problema concreto, caminho real, resultado esperado e apoio privado/direct. Pode ter título + três blocos sem celular quando isso facilita a leitura. Não acrescentar preço ou convite para assinar se o briefing é adaptação/suporte.

**Comercial para quem não conhece:** o título apresenta o benefício para o lojista; a demonstração mostra a experiência do consumidor (ver fotos, abrir detalhes, escolher opções, realizar pedido conforme o produto atual). Dar contexto suficiente para alguém que nunca viu o Hotmenu. Incluir a ação comercial pedida e destino verificado. Se “não coloque valor”, excluir preços de assinatura da copy; preservar preços já presentes numa captura real fornecida, salvo instrução para ocultar. Nunca substituir esses valores por outros.

## Checklist de revisão de Daniela e Vera

- [ ] Número de páginas e dimensões exatas conferidos no arquivo final; sem página vazia extra.
- [ ] Título, subtexto, corpo e CTA têm quatro níveis distintos; sem fontes esticadas ou texto justificado.
- [ ] Margens consistentes; logo, mockup, ícones e título não colidem.
- [ ] Logo oficial original aplicada, legível e proporcional; não é um nome digitado nem desenho gerado.
- [ ] Apenas os dois laranjas confirmados como acentos; contraste de texto suficiente, inclusive nas cápsulas.
- [ ] Copy literal revisada, acentos corretos, números/nomes/caminhos preservados.
- [ ] Tela real íntegra; rótulos, posição dos controles e valores não foram alterados pela geração.
- [ ] Lupa amplia o controle correto; seta termina nele; destaque do menu aponta à área ensinada.
- [ ] Não há promessa de menu/módulo universal a partir de conta especial.
- [ ] Texto permanece legível em prévia de celular; story respeita a área segura.
- [ ] Chamada adequada ao canal: privado no grupo sem respostas; direct no Instagram; assinar apenas quando comercial.
- [ ] Cada slide compartilha a mesma família; uma alteração localizada preservou o restante aprovado.
- [ ] Arquivo aberto e inspecionado de fato; sucesso de ferramenta, URL, thumbnail ou prompt não substitui inspeção.

Registrar problemas e a correção realizada. Se uma prévia estiver branca, incompleta ou indisponível, não declarar “card pronto”. Créditos temporariamente bloqueados não autorizam repetir geração sem limite; preservar o trabalho, explicar o bloqueio e usar alternativa disponível somente dentro do escopo. Uma entrega PNG não significa que o Canva foi atualizado ou que o arquivo é editável.
