# Buscador de CEP

Aplicação web para consulta de endereços brasileiros em tempo real, consumindo a API ViaCEP. O projeto foca em arquitetura limpa, tratamento de erros robusto e feedback visual para o usuário.

**[Acesse o Projeto Online](https://melodious-sundae-e389c6.netlify.app/)**

## Funcionalidades

- **Busca em Tempo Real:** Conexão assíncrona com API externa.
- **Validação Inteligente:** Regex para garantir formato correto antes da requisição.
- **Feedback de UX:** Indicador de carregamento e limpeza automática de resultados anteriores.
- **Tratamento de Erros:** Mensagens claras para CEP inválido, não encontrado ou falhas de conexão.
- **Preenchimento Automático:** Bloqueio de campos de endereço para evitar edição manual.

## Tecnologias Utilizadas

- HTML5
- CSS3 (Flexbox, Animações)
- JavaScript (ES6 Modules)

## Arquitetura do Código

O projeto segue a separação de responsabilidades:
- **api.js:** Comunicação com o serviço externo.
- **ui.js:** Manipulação do DOM e interface.
- **main.js:** Controlador de fluxo, validações e tratamento de exceções (try/catch/finally).

## Melhorias Futuras

- Implementação de histórico de buscas recentes (localStorage).
- Integração com mapas para visualização geográfica.