# Estacionamento Norte Tech — 91 vagas
Site standalone (Node.js sem dependências) do aplicativo de estacionamento aprovado pelo Alípio, com a mesma vista 3D de cima do aplicativo (Three.js via CDN): pátio de bloquetes, 3 fileiras, portão, fileiras afastadas para a frente com espaço livre atrás, árvore na altura da vaga 56 da fileira do meio, na parte livre do lado esquerdo dela, entre o meio e a fileira da esquerda (a seta/faixa branca no chão desvia em curva por trás da árvore, com a ponta depois do desvio apontando para a entrada, vista "Árvore na 56 🌴") e muro final Norte Tech com logo.
- 91 vagas: direita 31, meio 34, esquerda 26; clique marca livre/ocupada; contadores ao vivo.
- Vagas salvam no servidor (DATA_FILE, volume /data no Railway) e no aparelho (localStorage).
- PWA: abre no Chrome e instala no celular (manifest + ícones + service worker).
- Rodar: `node server.js` (PORT e DATA_FILE por variável de ambiente).
Criação e projeto de Alípio Souza.
