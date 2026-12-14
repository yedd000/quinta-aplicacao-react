## Parte 4 – Reflexão (Para Pensar)

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos `.html`) e o roteamento de uma SPA (Single Page Application) com React Router?**

No **roteamento tradicional do HTML (MPA – Multi-Page Application)**, cada página da aplicação corresponde a um arquivo `.html` separado no servidor (como `index.html`, `listagem.html` e `detalhes.html`). Sempre que o usuário clica em um link, o navegador descarta a página atual, faz uma nova requisição HTTP ao servidor, baixa novamente os arquivos HTML, CSS e JavaScript e recarrega a tela inteira — causando um breve "piscar" branco e reiniciando o estado da interface.

Já no **roteamento de uma SPA (Single Page Application) com React Router**, existe apenas um único arquivo `index.html` carregado no primeiro acesso. Quando o usuário navega entre rotas, o React Router intercepta a mudança de URL usando a **History API** do navegador, impede o recarregamento completo da página e apenas troca os componentes React necessários na tela (dentro do `<Outlet />`). Isso mantém elementos fixos (como a `NavBar`) montados sem precisar recarregá-los, preserva o estado da aplicação e torna a navegação instantânea e fluida.

## Como executar localmente

1. Instale as dependências:
   ```bash
   npm install