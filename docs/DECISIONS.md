# Decisões técnicas — AutoPeças Concept

| Decisão | Motivo |
| --- | --- |
| Identidade fictícia | Separar a demonstração da empresa de origem. Logotipos, favicon, veículos e peças foram desenhados em SVG, sem fotografias, placas ou artes comerciais. |
| HTML, CSS modular e JavaScript nativo | Preservar o layout responsivo e permitir execução local sem build. As instruções de compra são texto acessível em vez de uma arte estática. |
| Carrosséis compartilhados | O CSS define a quantidade visível. O script mede o deslocamento após redimensionamentos e respeita a preferência por movimento reduzido. |
| Atendimento local | Um diálogo comum substitui o contato comercial. Os depoimentos são fictícios e não há integrações de venda ou análise de conversões. |
| Tipografia | Manter Montserrat e Roboto via Google Fonts com alternativas locais. Os ícones e ilustrações não dependem de serviços externos. |

## Distribuição

A versão pública deve partir de uma seleção explícita de arquivos, sem o histórico comercial. Originais e cópias de revisão ficam em armazenamento privado. O arquivo de exclusões do Git evita inclusões acidentais, mas não remove objetos de commits anteriores.
