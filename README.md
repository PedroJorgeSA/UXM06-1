# Exercício p5.js — Reprodução de Pintura

## Pintura Original

**max bill: obras de arte multiplicadas como originales (1938–1994)**

🔗 Referência: https://br.pinterest.com/pin/722405596451863751/

![Pintura Original](Assets/ArteOriginal.jpg)

Obra de Arte Concreta suíça composta por faixas diagonais coloridas entrelaçadas, explorando a interação entre geometria e cor em sequência espectral (arco-íris).

---

## Replicação

O arquivo `Assets/Replicacao.svg` foi criado manualmente a partir da pintura original, mapeando a posição, dimensões, rotação e cor de cada faixa retangular da composição. Esse SVG serviu como base de referência para a reprodução no p5.js.

---

## Arquivos

| Arquivo | Descrição |
|---|---|
| `index.html` | Página que carrega o p5.js e o sketch |
| `PedroJorge.js` | Sketch p5.js com a reprodução e a interação |
| `Assets/ArteOriginal.jpg` | Imagem da pintura original |
| `Assets/Replicacao.svg` | SVG criado a partir da pintura, usado como referência |

---

## Interação

Ao passar o mouse **sobre os retângulos** da composição, as cores de todos os elementos mudam em tempo real seguindo o espectro do arco-íris.

- O ângulo do mouse em relação ao **centro do canvas** determina o deslocamento de hue (matiz) aplicado a cada retângulo.
- Mover o mouse **no sentido horário** avança as cores pelo espectro: amarelo → verde → azul → roxo → vermelho → …
- Ao retirar o mouse dos retângulos, as cores **retornam suavemente** às tonalidades originais da obra.

---

## Aluno

Pedro Jorge
