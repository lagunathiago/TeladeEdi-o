## Objetivo

Construir do zero a nova tela de autoria de vídeo (rota `/editor`) inspirada no print da esquerda, mas com refinamentos: botões compactos, mais área útil de trabalho e a lista de capítulos em um drawer retrátil em vez de uma sidebar fixa.

## Layout geral

```text
┌──────────────────────────────────────────────────────────────┐
│ [‹ Voltar]  [☰ Capítulos]                       Lector live   │ ← topbar fina (40px)
├──────────────────────────────────────────────────────────────┤
│                                                                │
│                    PREVIEW DO SLIDE / VÍDEO                    │ ← área principal
│                                                                │
├──────────────────────────────────────────────────────────────┤
│   ◀  ▶  ▶▶              Teste de Aceitação.PNG    🔊 ──● 00:07 │ ← controles de player
├──────────────────────────────────────────────────────────────┤
│ 00:00  00:01  00:02 ... 00:14                                  │ ← timeline ruler
│ 🎬 Vídeo  ████████████████████████████████████                 │
│ 🖼  Slides ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░                  │
├──────────────────────────────────────────────────────────────┤
│ [Gravação] [Edição]   ✂ ↶ ↷ ⛶                    PT ▾  Sair   │ ← toolbar compacta (ícones)
└──────────────────────────────────────────────────────────────┘
```

Mantém o tema escuro do print original (fundo quase preto, painéis em cinza-escuro, acentos verde/laranja/vermelho usados com moderação).

## Componentes

**Topbar (40px)**
- Botão "Voltar" pequeno (laranja, ícone + texto compacto).
- Botão "Capítulos" com ícone de menu — abre o drawer da lista de capítulos.
- Logo "Lector live" discreto à direita.

**Drawer de Capítulos (retrátil)**
- Painel deslizante a partir da esquerda (Sheet do shadcn) sobre o conteúdo, não empurra a timeline.
- Header: "Lista de capítulos" + botão fechar.
- Lista de itens compactos: nome do capítulo + intervalo de tempo à direita, hover destacado, item ativo com borda lateral colorida.
- Rodapé fixo: botão "Adicionar capítulo" verde, em tamanho médio (não ocupando toda a largura como no original).
- Fecha ao clicar fora ou no botão de fechar; estado controlado para reabrir rapidamente.

**Área de Preview**
- Ocupa toda a largura disponível agora que a sidebar foi removida do layout fixo.
- Container central com aspect-ratio 16:9 e padding sutil.

**Controles do Player (linha única, ~44px)**
- Play/Pause central, skip back/forward, nome do clipe atual, volume com slider compacto, fullscreen, contador `00:00 / 00:14`.
- Tudo em ícones pequenos com tooltip; barra de progresso vermelha fina logo acima.

**Timeline**
- Régua de tempo no topo com marcações.
- Duas trilhas: Vídeo e Slides, com ícones pequenos à esquerda (Câmera, Imagem) e botão de mute por trilha.
- Marcadores de capítulos como pinos verticais sutis na régua.
- Zoom in/out compacto no canto.

**Toolbar inferior (compacta, ~40px)**
- Esquerda: tabs pequenas "Gravação" / "Edição" (a ativa em laranja).
- Centro: grupo de ícones-only com tooltip — Cortar, Desfazer, Refazer, Renderizar, Marcar início, Marcar fim, Silenciar, Amplificar áudio, Inserir legenda.
- Direita: seletor de idioma (PT ▾) e botão "Sair" pequeno em vermelho.
- Todos os botões com altura ~32px, ícone 16px, sem labels visíveis (label aparece em Tooltip do shadcn).

## Refinamentos visuais

- Espaçamento mais apertado: paddings reduzidos, divisores de 1px em cinza médio.
- Tipografia: tamanho base menor (13–14px) para textos da UI; títulos em 15px.
- Border-radius médio (6px) em botões e painéis.
- Acentos coloridos (laranja Voltar, verde Adicionar, vermelho Sair, vermelho da timeline) usados apenas em pontos-chave para destaque, mantendo a base sóbria.
- Hover states sutis (background cinza um pouco mais claro), sem sombras pesadas.

## Detalhes técnicos

- Nova rota: `src/routes/editor.tsx` (e atualizar `src/routes/index.tsx` para redirecionar/lincar).
- Componentes em `src/components/editor/`: `EditorTopbar`, `ChaptersDrawer`, `PreviewStage`, `PlayerControls`, `Timeline`, `EditorToolbar`.
- Usar shadcn já instalado: `Sheet` (drawer), `Tooltip`, `Button`, `Slider`, `Tabs`, `Separator`, `ScrollArea`.
- Estado local com React (`useState`) para drawer aberto/fechado, tab ativa, tempo atual; sem backend nesta etapa — dados de capítulos e trilhas mockados.
- Tokens de cor adicionados em `src/styles.css` (variantes do tema escuro alinhadas ao print: bg `#1a1a1a`, painel `#222`, borda `#2e2e2e`, acentos laranja/verde/vermelho).
- Forçar tema escuro nesta rota adicionando classe `dark` no container raiz da página.

## Fora de escopo (pode ser feito depois)

- Persistência (salvar capítulos, projetos).
- Upload e processamento real de vídeo.
- Renderização/exportação real.
- Telas de Gravação, Idioma, Layout, etc. — apenas a aba "Edição" do print esquerdo.
