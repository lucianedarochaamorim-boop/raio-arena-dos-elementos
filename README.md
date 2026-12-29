# Arena Legends — versão 0.2.3 (PWA)

Jogo original de luta 2D. Escolha seu próprio lutador para representar você no menu inicial. Troque a seleção no menu ou pause um combate para reiniciá-lo com outro lutador desbloqueado. A Temporada 1 conserva os 10 níveis e Inferno, com três fases. Ao concluir todos os níveis, desbloqueie a Temporada 2: 10 novos adversários e um familiar jogável de cada um após a vitória. A Temporada 3 está reservada para uma futura atualização. A versão 0.2.1 melhora as decisões da IA (defesa, contra-ataques e uso de energia) e eleva moderadamente a vida e o dano dos adversários nas campanhas e lutas rápidas Normal/Difícil; Treinamento e Fácil mantêm os parâmetros anteriores. O progresso das duas temporadas fica separado, preservando os dados salvos anteriores.

A versão 0.2.2 corrige a identificação da versão no menu e inclui um botão Atualizar, que procura novos arquivos sem limpar os dados locais.

A versão 0.2.3 reduz a preparação dos poderes do jogador e registra toques rápidos, inclusive durante os últimos 240 ms de recuperação. Os custos de energia, dano, recuperação total e parâmetros dos adversários são preservados.

## Publicação no GitHub Pages

1. Use o repositório existente `raio-arena-dos-elementos` no GitHub.
2. Envie o conteúdo desta pasta para a raiz do repositório (não envie apenas o ZIP).
3. Em Settings → Pages, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Acesse o endereço informado pelo GitHub Pages.

## Instalação no celular

- Android/Chrome: abra o endereço HTTPS, vire o celular na horizontal e use **Instalar app** ou o menu ⋮ → Instalar aplicativo / Adicionar à tela inicial.
- iPhone/Safari: Compartilhar → Adicionar à Tela de Início.
- O primeiro acesso precisa de internet para preparar os arquivos offline. Não há instalação nativa AAB nesta versão.
- O progresso fica no armazenamento local do endereço em que se joga. Se o domínio mudar, os jogos existentes no endereço anterior continuam lá; a migração entre domínios não é automática.

O arquivo index.html mantém a lógica de combate e o identificador dos dados salvos. O service worker utiliza escopo e cache próprios.

## Arquivos
- index.html — jogo
- manifest.json — metadados PWA
- sw.js — cache offline
- icon-192.png, icon-512.png, icon-maskable-512.png — ícones de instalação
