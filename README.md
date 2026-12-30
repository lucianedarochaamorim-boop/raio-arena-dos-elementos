# Kronix — versão 0.4.1 (PWA)

Jogo original de luta 2D. Escolha seu próprio lutador para representar você no menu inicial. Troque a seleção no menu ou pause um combate para reiniciá-lo com outro lutador desbloqueado. A Temporada 1 conserva os 10 níveis e Inferno, com três fases. Ao concluir todos os níveis, desbloqueie a Temporada 2: 10 novos adversários e um familiar jogável de cada um após a vitória. A Temporada 3 está reservada para uma futura atualização. A versão 0.2.1 melhora as decisões da IA (defesa, contra-ataques e uso de energia) e eleva moderadamente a vida e o dano dos adversários nas campanhas e lutas rápidas Normal/Difícil; Treinamento e Fácil mantêm os parâmetros anteriores. O progresso das duas temporadas fica separado, preservando os dados salvos anteriores.

A versão 0.2.2 corrige a identificação da versão no menu e inclui um botão Atualizar, que procura novos arquivos sem limpar os dados locais.

## Modo Equipes e Passe

Escolha três lutadores desbloqueados. A IA escolhe três adversários distintos. O vencedor da luta continua com a vida restante e recuperação gradual conforme a dificuldade; apenas a vitória completa rende 100 XP e 7 coroas. A dificuldade aumenta continuamente com cada coroa e partida de equipes concluída (de 1 até 12); derrotas e empates não retiram coroas. O passe gratuito tem 30 níveis (200 XP por nível), recompensas resgatáveis, 10 skins iniciais, 4 arenas e 3 lutadores exclusivos. Novos marcos de coroas aparecem a cada 50. As skins são cosméticas, permanentes e não alteram atributos.

## Versão 0.3.1

Nome de usuário local obrigatório no primeiro acesso (pode ser editado no menu), contagem de coroas em destaque e trilhas horizontais originais do passe e das coroas. Os 18 níveis antes vazios do passe receberam skins inéditas, totalizando 28 novas aparências. Recompensas anteriores, XP, coroas e progresso das temporadas continuam válidos.

## Versão 0.3.2

Cada vitória de equipes rende 100 XP e 7 coroas; cada derrota concluída retira 3 coroas (mínimo zero). Empates não retiram coroas. A dificuldade usa o saldo atual de coroas e o número de partidas concluídas, aumentando gradualmente em vez de saltar a cada 50 coroas. Os marcos de recompensa usam o recorde pessoal de coroas e não são perdidos após derrotas.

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

## Versão 0.3.3

- Reequilíbrio do modo 3×3: adversários mais rápidos, resistentes e ofensivos conforme as coroas; defesa e contra-ataques mais frequentes, seleção de rivais de elite e medidor de dificuldade durante a luta.
- Mantém +7 coroas por vitória, −3 por derrota, XP, recompensas permanentes, skins e os saves existentes. Campanha, treino e luta rápida mantêm seu equilíbrio.

## Versão 0.3.4

- IA do 3×3 identifica socos repetidos durante a luta, agacha para esquivar e contra-ataca com um chute quando há abertura; mantém as regras de recuperação e energia.
- Curva de dificuldade um pouco mais acentuada; recuperação de vida entre rivais diminui com a dificuldade para ambos os lados. Versão visível na seleção e durante a luta para facilitar conferir atualizações.

## Versão 0.3.5

- Ajuste fino do 3×3: curva de coroas ligeiramente mais suave, resistência e dano dos rivais um pouco menores, mais tempo para reagir e recuperação de vida levemente maior entre confrontos.
- Mantém esquivas e contra-ataques adaptativos contra socos repetidos, recompensas e progresso.

## Versão 0.3.6

- Reescala toda a curva do modo Equipes: cerca de 2,2/12 em 100 coroas, 4,3/12 em 500 e 6,4/12 em 1.000 (equivalente ao desafio anterior de cerca de 110 coroas, para uma trajetória com poucas derrotas). Cada coroa e partida continua influenciando a dificuldade; oponentes ainda aprendem a esquivar de socos repetidos.
- Sem alterações nos atributos base, nos demais modos, nas recompensas, nas coroas ou no progresso salvo.

## Versão 0.3.7

- Derrotas e empates no modo Equipes não removem coroas. Vitória completa continua rendendo +7 coroas e +100 XP; derrotas continuam registradas, sem alteração retroativa dos saldos, e não removem XP, skins ou recompensas. A curva de dificuldade e os saves são preservados.

## Versão 0.4.0

- O Arena Legends agora se chama Kronix. Nova marca original: coroa dourada de três pontas com fogo, eletricidade e gelo; ícones de instalação e cabeçalhos renovados.
- Mantém o URL, o identificador do aplicativo, o escopo do PWA e o armazenamento local existentes, evitando criar uma nova instalação ou perder os saves. A identidade visual pode demorar a aparecer no ícone já instalado, conforme o navegador.
- Nenhuma alteração nas regras de combate, no progresso ou nas recompensas.

## Versão 0.4.1

- Ícones Kronix com novos caminhos exclusivos e manifesto consultado pela rede quando online, evitando reutilizar ícones e identidade da versão anterior. O ID, URL, escopo e saves permanecem os mesmos. Chrome/Android ainda controla a atualização do atalho instalado.
