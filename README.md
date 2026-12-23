# Estacionamento Norte Tech — 91 vagas
Site standalone (Node.js sem dependências) do aplicativo de estacionamento aprovado pelo Alípio, com a mesma vista 3D de cima do aplicativo (Three.js via CDN): pátio de bloquetes, 3 fileiras, portão, fileiras afastadas para a frente com espaço livre atrás, árvore no meio do corredor livre entre a fileira do meio e a fileira da esquerda, entre as vagas 51 e 52 do meio, na altura da passagem onde ficavam 83-88, sem encostar em nenhuma fileira (sinalização de seguir em faixa/setas brancas no chão contornando por trás da árvore — antes, ao lado e depois dela — pelo lado da passagem, vista "Árvore 🌴") e muro final Norte Tech com logo.
- 91 vagas: direita 31, meio 34, esquerda 26; clique marca livre/ocupada; contadores ao vivo.
- Vagas salvam no servidor (DATA_FILE, volume /data no Railway) e no aparelho (localStorage).
- PWA: abre no Chrome e instala no celular (manifest + ícones + service worker).
- Rodar: `node server.js` (PORT e DATA_FILE por variável de ambiente).
Criação e projeto de Alípio Souza.
