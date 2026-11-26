# WAV-5: evidências

Notificações cobrindo a tela no celular. Capturas feitas com o Chromium do Playwright em emulação de celular (toque e `pointer: coarse`), em pt-BR, com os mesmos seis avisos disparados em sequência pela função `runToast` do jogo.

- `before/`: antes da mudança (main em ca461cfb).
- `after/`: depois (branch `pedro/wav-5-notificacoes-cobrindo-a-tela-no-celular`).
- `*-1..4.png`: a sequência em 0,3 s, 1,5 s, 3,8 s e 6,5 s.
- `*-levelup.png`: a tela de escolha ao subir de nível (não muda).
- `*-sequence.webm`: vídeo da sequência.
- `extra-*.png`: minimapa desligado, chefe na tela, Arena em retrato e paisagem.
- `scripts/`: os scripts Playwright usados (`node shots.mjs <before|after> .evidence`, com o Vite em :5175).

Telas: `portrait` 390×844, `portrait-se` 375×667, `landscape` 844×390, `desktop` 1280×800.
