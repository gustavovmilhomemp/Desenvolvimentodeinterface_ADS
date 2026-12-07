# Vingadores: Doutor Destino — Guia de Maratona

**Projeto Final — Desenvolvimento de Interfaces (Prof. Kadidja)**

**Curso:** Análise e Desenvolvimento de Sistemas

**Aluno:** Gustavo Vinícius


## 1. Proposta

O projeto é uma página temática sobre *Vingadores: Doutor Destino*, com estreia no Brasil em 17 de dezembro de 2026. Ela apresenta o que já se sabe sobre o filme e reúne filmes e séries do Universo Cinematográfico Marvel que ajudam o visitante a relembrar acontecimentos e conceitos importantes antes de assistir.

## 2. Estrutura do site

A página tem quatro camadas, que se navegam por âncoras no menu:

- **Início:** apresentação do tema, botão para a maratona e três cards com informações rápidas.
- **O que sabemos:** dois cards com selo, um com o que foi anunciado e outro com o que ainda é expectativa.
- **Maratona:** cards de filmes e séries com filtros por categoria (*História dos Vingadores* e *Quarteto e multiverso*) e contador de títulos.
- **Considerações finais:** o que esperamos do filme, o pôster e o trailer oficial incorporado.
- **Rodapé:** identificação do projeto acadêmico.

## 3. Protótipo

![Rascunho feito no caderno](Protótipo/01-rascunho-caderno.jpeg)
*Rascunho feito no caderno.*

![Minha versão no Canva, tela 1](Protótipo/canva-minhaversao-protótipo-tela1.png)
*Minha versão no Canva, tela 1.*

![Versão com apoio de IA, tela 1](Protótipo/canva-versão-IA-protótipo-tela1.png)
*Versão com apoio de IA, tela 1.*

![Versão com apoio de IA, tela 2](Protótipo/canva-versão-IA-protótipo-tela2.png)
*Versão com apoio de IA, tela 2.*

![Versão com apoio de IA, tela 3](Protótipo/canva-versão-IA-protótipo-tela3.png)
*Versão com apoio de IA, tela 3.*

![Versão com apoio de IA, tela 4](Protótipo/canva-versão-IA-protótipo-tela4.png)
*Versão com apoio de IA, tela 4.*

## 4. Decisões de design e usabilidade

- **Tema escuro com tons de verde:** Baseado no clima do filme e dá bom contraste para o texto claro e para os pôsteres.
- **Cards iguais em todas as seções:** Mantêm a página coerente e facilitando a leitura do usuário.
- **Divisão em camadas:** O visitante vai da página geral (início) ao detalhe (maratona) e termina com as considerações finais.
- **Filtros por categoria:** Permite montar uma lista menor, só com o que a pessoa quer rever.
- **Selos "Anunciado" e "Expectativa, não confirmação":** separam o que é informação oficial do que é teoria.

## 5. Tecnologias e recursos utilizados

### HTML
Estrutura semântica com `header`, `nav`, `main`, `section`, `article` e `footer`. Cada filme e cada bloco de informação é um `article`, porque faz sentido sozinho. As imagens têm `alt` descritivo e o vídeo incorporado (`iframe`) tem `title`.

### CSS
- Variáveis em `:root` para as cores, o que permite trocar o tema mudando poucas linhas.
- **Grid** com `repeat(auto-fit, minmax(...))` nas grades de cards, que se ajustam à largura da tela.
- **Flexbox** no cabeçalho e nos botões de filtro.
- `object-fit: cover` nas imagens, para não deformar.
- Media query `@media (max-width: 800px)` para o layout de celular, em uma coluna.

### JavaScript
O arquivo `script.js` faz o filtro da maratona:
- `querySelectorAll` seleciona os botões e os cards.
- `addEventListener("click", ...)` executa a função quando um botão é clicado.
- `dataset` lê os atributos `data-filter` (do botão) e `data-categoria` (do card).
- `style.display` mostra ou esconde cada card, e `classList` troca o botão ativo.
- O contador de títulos é atualizado com `textContent` a cada filtro.

## 6. Usabilidade e acessibilidade

- Navegação por âncoras, com rolagem suave.
- Textos alternativos nas imagens e título no vídeo incorporado.
- Contorno visível nos links e botões ao navegar pelo teclado.
- Botão do filtro ativo com destaque visual.
- Layout adaptado para telas menores.

## 7. Etapas do desenvolvimento

1. Escolha do tema e pesquisa de páginas de referência para o estilo visual.
2. Rascunho do protótipo no caderno e montagem de uma versão no Canva.
3. Reaproveitamento da estrutura de uma atividade anterior da disciplina como base do HTML.
4. Organização do HTML em camadas com semântica.
5. Estilização com CSS (variáveis, grid, flexbox e responsividade).
6. Criação do filtro em JavaScript, com contador.
7. Testes no navegador.
8. Envio dos arquivos ao GitHub.

## 8. Uso de Inteligência Artificial

Conforme a orientação da disciplina, declaro que usei IA como apoio neste projeto:

- **Protótipo:** o rascunho do caderno foi interamente feito por mim, e as ultimas duas imagens do Canva foram geradas com ajuda da IA do Canva.
- **Código:** A IA ajudou a organizar a estrutura que ficou quebrada, e a tirar dúvidas de modelo CSS que não funcionavam.
- **Textos:** Grande base dos textos foram feitos inspirados em sites de noticias do assunto abordado no projeto
- **O que eu decidi e fiz:** [Eu decidi fazer o tema, a ordem das seções e os filmes escolhidos pra reforçar o assunto]

## 9. Organização dos arquivos

```
Projeto Final/
├── README.md
├── index.html
├── estilo.css
├── script.js
├── img/
└── prototipo/
```

## 10. Fontes e créditos

- Pôsteres e artes: material de divulgação dos filmes e da série, de propriedade dos respectivos estúdios (Marvel Studios / Disney).
- Trailer: canal oficial da Marvel Brasil no YouTube, trailer oficial dublado.
- Pesquisa da lista de filmes e séries: guias de veículos de notícias e a lista divulgada pelo Disney+, canais de noticias como a CNN.
- Data de estreia no Brasil (17 de dezembro de 2026): descrição do trailer oficial e portais de notícia.

## 11. Dificuldades e aprendizados
Uma das principais dificuldades encontradas durante o desenvolvimento foi fazer com que as imagens utilizadas no site carregassem corretamente. Algumas delas apresentaram problemas de exibição, sendo necessário realizar diversas tentativas e ajustes até que tudo funcionasse como esperado.
