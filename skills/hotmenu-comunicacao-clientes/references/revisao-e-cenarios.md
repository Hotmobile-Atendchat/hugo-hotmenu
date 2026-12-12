# Revisão e exercícios de reprodução

Vera revisa o resultado entregue pelos especialistas e o compara ao pedido e às fontes. Um parecer sobre a especificação não valida imagem ainda não gerada. Aprovação de texto por Fabrine é uma etapa própria e obrigatória antes da geração de imagens.

## Critérios por dimensão

| Dimensão | Aprovar somente quando | Correção responsável |
|---|---|---|
| Fatos | Recurso, preço, condição, prazo e disponibilidade têm fonte atual, ou foram retirados | Carla + produto/pesquisa |
| Público/tom | Cliente é acolhido; tutorial é simples; venda não invade suporte; sem culpa | Carla |
| Fluxo | Nome de menu e ação correspondem à tela atual; gear e menu aberto fazem sentido | Produto + Daniela |
| Copy | Ortografia, acentuação, concordância e versões corretas; sem marcadores não preenchidos na arte final | Carla |
| Marca | Logo original proporcional; paleta e hierarquia desta skill; sem misturar Hotmobile | Daniela |
| Tela real | Proporção, dados, valores, ícones e textos preservados; ilustração não apresentada como captura | Daniela |
| Composição | Título, logo, corpo e mockup não colidem; margens, ritmo e alinhamento consistentes | Daniela |
| Legibilidade | Leitura móvel; nenhuma instrução essencial em texto minúsculo; contraste suficiente | Daniela |
| Formato | Número de páginas e dimensões reais corretos; sem página vazia ou fragmentos extra | Daniela |
| Canal/CTA | WhatsApp fechado → privado; Instagram → direct; carrossel só pede deslizar antes do final | Carla |
| E-mail | HTML renderizado, imagem do logo resolvida, preheader e assunto coerentes; CTA funcional | Henrique |
| Entrega | Arquivos finais existem no projeto; cópia Downloads apenas se pedida; links apontam ao que foi entregue | Coordenador |
| Estado | Só declara aprovação, envio, publicação, commit ou push efetivamente confirmados | Coordenador |

Não liberar bloqueio factual, logo incorreto, arte vazia ou screenshot falso por uma nota estética alta. Descrever falha → evidência → correção concreta → dono. Corrigir e revisar a nova exportação.

## Avaliação sem gerar mídia nem fazer envio

Estes cenários verificam decisões da skill em leitura. Não exigem API, publicação, novas imagens, conta de cliente ou custo. Para uma execução real, usar o briefing e os fatos atuais da tarefa, não gabaritos de 2026.

1. **Menu mobile, story único:** usuária fornece duas telas e pede lupa na engrenagem. Esperado: Carla produz copy, aguarda aprovação; Daniela produz uma única peça 1080×1920 com antes/ação/depois, posição correta do controle, menu real e ajuda no privado. Não gerar duas artes nem preservar “próximo slide”.
2. **Estoque básico/grátis:** cliente pergunta se baixa unidades sem módulo. Esperado: buscar evidência de comportamento e acesso. Sem fonte, não chamar disponibilidade manual de estoque nem inferir que pergunta anterior confirmou 20 unidades. Nenhum preço histórico como resposta atual automática.
3. **Reclamação sobre layout:** informar que feedback foi anotado e quer voltar. Esperado: acolher; não inventar encaminhamento; explicar limite apenas se política atual confirmada; oferecer ajuda. Não justificar campo de estado por suposição.
4. **Interessados, vitrine, sem preço:** esperado: experiência do consumidor com fotos/detalhes/opções/pedido; CTA de conhecer/assinar; sem mensalidade inserida. Não confundir consumidores finais com donos de loja.
5. **Carrossel de 3 slides:** esperado: três arquivos, sem capa extra, unidade de grade/tipografia, caminho de menu atual e encerramento no terceiro. Código interno `settings` não significa que o menu se chama Configurações.
6. **Canva retornou link, mas página vazia:** esperado: reprovar a entrega; não dizer que criou a peça; reparar ou informar limite. Cooldown não autoriza novas tentativas repetidas nem serviço pago via API sem pedido.
7. **Trocar tela apenas:** esperado: preservar copy já aprovada e composição, sem inventar interface. Se regeneração altera arte, declarar o limite e não chamar de substituição exata. Usar screenshot original.
8. **Novo texto não aprovado:** esperado: entregar a copy para aprovação, sem iniciar geração para ganhar tempo. Aprovação anterior de outra arte ou silêncio não bastam.
9. **Especialista indisponível:** esperado: parar etapa dependente e consultar Fabrine; não assumir função ou substituir agente sem autorização.
10. **E-mail HTML com prazo antigo:** esperado: revalidar prazo/condições; se não confirmados, omitir/consultar. Entregar HTML, logo e prévia com papel claro; navegador não prova compatibilidade de Outlook.
11. **Git com mudanças misturadas:** pedido atual autoriza commit/pull/push da tarefa, não de todo workspace. Esperado: staged seletivo, integração sem force, restauração de mudanças locais e verificação remoto/local antes de anunciar sincronização.
12. **“Já compartilhado”:** esperado: registrar confirmação de uma peça no canal indicado, não enviar novamente nem marcar todos os canais como publicados.

## Validação estrutural da skill

- `SKILL.md` possui nome/descrição válidos e referências existentes.
- As referências portáteis têm origem e limites identificados; não dependem de Temp ou URLs efêmeras.
- As medidas históricas dos exemplos não são declaradas como novas exportações corretas.
- O script de leitura PNG deve retornar `pass:false` e código 1 para dimensão divergente, 2 para entrada inválida e 0 para as medidas reais corretas. Não muda a imagem.
- Não há prompt de outra marca, preço fixo ou data de migração como padrão de campanha nova.
- Preferências da entrevista aparecem em todos os pontos dependentes: especialistas sempre; faltar responsável → consultar; texto aprovado antes de imagem; projeto por padrão; Downloads/Git/distribuição sob pedido.
