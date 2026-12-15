# Central Delivery

Projeto inicial em Next.js inspirado na organização de um sistema de gestão comercial/delivery, com identidade visual própria da Central Delivery.

## Executar
1. Instale Node.js LTS.
2. Extraia o ZIP e abra a pasta no VS Code.
3. No terminal, execute `npm install`.
4. Execute `npm run dev`.
5. Acesse http://localhost:3000

## O que já funciona nesta primeira versão
- Tela de login e cadastro demonstrativa.
- Painel inicial com indicadores e gráfico ilustrativo.
- Cadastro local de produtos.
- Cadastro local de pedidos.
- Alteração de status dos pedidos.
- Pesquisa no catálogo.
- Layout responsivo com a logo enviada.

## Importante
Esta é uma primeira versão de interface/protótipo. Login, cadastro, estoque, financeiro, PDV, clientes, entregadores e pedidos ainda não estão conectados a um backend real. Os dados de produtos e pedidos ficam no navegador (localStorage). Não use para operação comercial real antes de integrar autenticação, banco de dados, validações e permissões.

## Próxima etapa
Conectar Supabase (Auth + PostgreSQL), implementar os módulos restantes e configurar variáveis de ambiente antes de publicar na Vercel.
