# Briefing e controle de produção

Use este modelo para coordenar entregas com mais de uma etapa. Campos sem dado ficam `pendente`, sem preenchimento inventado.

```markdown
# [tema] — Hotmenu — [data/versão]

- Pedido original:
- Objetivo e ação esperada:
- Público/segmento:
- Canal, formato e dimensão:
- Mensagem principal:
- Papel editorial: educação | produto | relacionamento | suporte | oferta | anúncio
- Fatos/claims: [afirmação, fonte, data de verificação, limite]
- Materiais e referências: [original, cópia, licença/uso, função estética ou factual]
- Texto/roteiro aprovado:
- Agentes: [função, nome confirmado, arquivo, ferramenta, status]
- Dependências: [o que bloqueia qual etapa]
- Prazo informado:
- Critérios de aceite:
- Arquivos finais e prévias:
- Revisão: [quem, data, achados, correções]
- Distribuição: não solicitada | solicitada | rascunho | agendada | publicada/enviada/ativa
- Pendências e próxima ação:
```

## Estados e provas

`identificado` = arquivo e função do agente confirmados; `acionado` = ferramenta de execução chamada; `em produção` = trabalho em andamento; `pronto para revisão` = artefato existe e abre; `aprovado` = pessoa usuária aprovou a versão; `agendado` = canal registrou data; `publicado/enviado/ativo` = canal confirmou a ação. Um estado não substitui o anterior automaticamente. Registre link, ID, print ou resultado de ferramenta quando houver distribuição.

## Controle de versão

- Preserve o original fornecido e gere revisões com nome/versionamento claro. Uma correção pontual altera somente o solicitado, salvo problema factual ou técnico descoberto.
- O texto de uma imagem pode ser difícil de corrigir com geração. Quando precisão for essencial, componha texto e logo como camadas determinísticas e revise o PNG final.
- Não declare que um agente produziu algo se Hugo fez apenas briefing ou handoff. Não declare que um arquivo foi publicado porque existe no repositório.
- Antes de compartilhar material em repositório público, selecione apenas assets e documentos autorizados; exclua dados de clientes, credenciais, telas de produção e arquivos temporários. Cópias de referência precisam de origem e escopo.
