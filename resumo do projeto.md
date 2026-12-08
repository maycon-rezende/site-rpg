# Resumo do Projeto — Arquivo dos Destinos

Atualizado em 8 de dezembro de 2026.

## Visão geral

Site temático de RPG em HTML, CSS e JavaScript que reúne tomos narrativos de personagens, companheiros, poderes, relações e diferentes mundos. A página inicial é `index.html`; os tomos possuem páginas próprias e compartilham estilos responsivos.

## Páginas existentes

- `index.html`: página inicial do Nexo dos Mundos, com os cinco portais e a galeria; na primeira visita, encaminha para `intro.html`.
- `intro.html`: trailer cinematográfico; ao terminar ou ser pulado, “Entrar no site” libera a página inicial em `index.html`.
- `arquivo.html`: versão anterior da página inicial, preservada como arquivo.
- `jack-connor.html`: Dr. Jack Connor.
- `noada.html`: Noada e Eira Elenwë.
- `alucard.html`: Kurosaki Alucard.
- `nero.html`: Uchiha Hyuuga Nero, Hinara e a Equipe 10.
- `knull.html`: Knull, Nimsay, Blue e a origem de Yuri.

## Nero, Hinara e a Equipe 10

Nero é herdeiro das linhagens Uchiha e Hyuuga. Foi salvo por seu sensei Senju Hashimo através da transferência de células Senju, reunindo três heranças. Usa duas espadas e carrega uma tatuagem de dragão.

A lendária Equipe 10 é formada por Nero, Hyuuga Hinara e Senju Renjiro, sob orientação de Hashimo. Nero e Hinara tornam-se marido e mulher e protegem um mundo oculto dos demais shinobis.

### Evolução ocular de Nero

1. Sharingan.
2. Mangekyō Sharingan com padrão atômico.
3. Mangekyō Sharingan Eterno.
4. Rinne Sharingan completo.
5. Shinkungan, o dōjutsu final e mais poderoso.

O Shinkungan se manifesta somente nos dois olhos naturais. Nero não possui terceiro olho nem marca na testa.

### Evolução ocular de Hinara

1. Byakugan.
2. Evoluções intermediárias com anéis e espirais.
3. Tenseigan.
4. Shikungan, evolução final do Tenseigan.

O Shikungan possui íris azul-clara luminosa, pupila vertical e runas vermelhas concêntricas. Manifesta-se somente nos dois olhos naturais. Hinara não possui terceiro olho, joia ou marca na testa.

### Artes finais adicionadas

- `img-nero/nero-shinkungan-final.png`
- `img-nero/hinara-shikungan-final.png`
- `img-nero/nero-hinara-guardioes.png`

## Knull, Nimsay, Yuri e Blue

Knull nasceu como Yuri, descendente das linhagens Uchiha e Hyuuga. Em sua jornada foi conhecido como Mestre dos Elementos e Deus dos Elementos. Ao assumir o nome Knull, integrou a linhagem dos Null ao lado de Anull e Onull.

Blue foi criado por Yuri desde o ovo. O pacto entre os dois atravessou matéria e espírito; a fusão com o Rei Dragão levou Knull à condição de Deus Dragão. Sua Armadura de Dragão evolui junto dele.

Nimsay é a companheira humana de Knull: uma rainha e guerreira de cabelos branco-prateados, olhos azuis e joias turquesa. Ela possui orelhas humanas normais e arredondadas — nunca élficas. Possui uma forma régia branca e dourada, ligada a água e fogo, e uma forma sombria em armadura negra e dourada, com cajado de cristal azul e energia azul-violeta. Ela é contraponto e igual de Knull, não uma extensão dele.

### Artes finais adicionadas

- `img-knull/nimsay-rainha-sombria.png` permanece como referência histórica, mas contém orelhas élficas incorretas e não deve ser usada como representação canônica.
- `img-knull/nimsay-humana-armadura.png` é a representação canônica individual de Nimsay em sua armadura negra.
- `img-knull/knull-nimsay-guardioes.png`
- `img-knull/nimsay.png` e `img-knull/knull-e-nimsay.png` são referências oficiais fornecidas pelo autor.
- `img-knull/knull-blue.png` continua como referência principal de Knull e Blue.

Outras referências de Knull, Yuri e paisagens estão armazenadas em `img-knull/`.

## Decisões visuais e técnicas

- Dr. Jack Connor é o próprio **Mago Supremo**; não são dois personagens diferentes.
- A companheira de Dr. Connor é a **Feiticeira Escarlate**. Na abertura, ambos possuem apresentações próprias.
- O encerramento preserva a composição coletiva de `img-intro/panteao-dos-destinos.png`. Dr. Connor aparece integrado ao centro do painel e na fileira circular com `img-connor/classic.png`; a Feiticeira Escarlate e todos os demais personagens permanecem na fileira.
- O núcleo de Knull preserva seus quadros próprios, mas a passagem final foi simplificada: após a apresentação individual de Nimsay, a abertura segue diretamente para o encerramento coletivo/cósmico. Foram removidos os quadros “Nimsay desperta”, “Knull & Nimsay” e “Deuses em marcha”.

- A pasta original `img` foi renomeada para `img-connor`; todas as referências do site foram atualizadas. Novas imagens do Dr. Connor/Mago Supremo foram incorporadas à pasta e ele ganhou uma aparição própria na abertura.
- A esposa de **Kurosaki Alucard** é **Kurosaki Mei**, enfermeira e estudante de Medicina. Ela foi morta entre a sexta e a sétima semana de gestação da filha do casal; atualmente, mãe e filha estão vivas sob o controle de um culto, mas a aproximação de Alucard pode fazê-las morrer novamente.
- A abertura apresenta Kurosaki Mei imediatamente depois de Kurosaki Alucard e, em seguida, mostra o casal com `img-alucard/mei&alucard.png`. O círculo final do núcleo também representa os dois juntos.
- A abertura foi ampliada para um formato de **trailer narrativo com 25 quadros**. Cada núcleo alterna origem, apresentação individual, vínculo com a companheira e confronto/transformação. Os quadros possuem pesos diferentes: cenas de história permanecem mais tempo, enquanto batalhas aceleram progressivamente até o panteão final.
- O encerramento possui uma revelação em três tempos: primeiro aparecem os personagens do panteão, depois uma ruptura cósmica atravessa a composição e, por último, o título **“Guardiões do Destino”** surge com brilho, expansão e poeira estelar. Retratos e botão entram somente depois do nome.
- A tela principal foi transformada no **Nexo dos Mundos**: em vez de um carrossel automático, o visitante escolhe conscientemente qual realidade deseja atravessar. Os cinco portais levam ao universo Jujutsu de Dr. Connor, à Terra-média de Noada, à Ordem Paranormal de Alucard, ao mundo ninja de Nero e ao multiverso elemental de Knull.
- O título oficial **“Guardiões do Destino”** domina o centro do Nexo e surge por condensação cósmica. Cada portal possui imagem, cor, ambientação, dupla protagonista e chamada próprias, com composição responsiva para computador, tablet e celular.
- `intro.html` ganhou um portal interativo de entrada com a chamada **“Romper o Véu do Destino”**.
- A abertura apresenta 12 quadros responsivos de protagonistas, companheiras e casais, com movimento contínuo e cortes distribuídos pela duração real da música.
- O encontro de todo o elenco foi preservado para o ápice final e recebeu o título provisório **“Guardiões do Destino”**.
- A música `music/themeinicial.mp3` começa após o clique em “Romper o Véu do Destino”; a intro não exibe controles de pausa.
- A duração das apresentações é sincronizada automaticamente à duração real da música, mantendo variedade visual mesmo no trecho inicial mais lento.
- O efeito visual de ruído/estática foi removido completamente da abertura.
- Nimsay é humana e não possui orelhas élficas. Textos e legendas da página de Knull devem preservar essa característica.
- O quadro individual de Nimsay usa `img-nimsay/armdragao.png`, com a Armadura do Dragão negra, energia azul, domínio da água e orelhas humanas arredondadas.
- Os quadros de Eira e do casal Noada/Eira usam o conjunto realista mais recente documentado na seção de navegação entre realidades.
- Os quadros da abertura passaram a usar a arte principal com `object-fit: contain` sobre uma camada desfocada da mesma imagem, evitando ampliações e cortes excessivos em qualquer proporção de tela.
- A abertura possui composição adaptada para celular e respeita `prefers-reduced-motion`, exibindo diretamente o título quando o usuário reduz animações.
- Corrigido o nome do poder final de Nero para **Shinkungan**.
- Removida a interpretação de terceiro olho de Nero e Hinara.
- A página de Nero ganhou progressão dos dōjutsus, história da Equipe 10 e galeria do casal.
- A página de Knull ganhou a história de Nimsay, a origem de Yuri e galeria com Blue.
- Os cartões da página inicial foram atualizados com as novas artes e descrições.
- `new-tomes.css` recebeu uma galeria responsiva reutilizável.
- Todas as imagens geradas para uso no projeto foram copiadas para as pastas do site; nenhuma referência depende de arquivo temporário.

## Nova navegação entre realidades

- O endereço principal abre `index.html`, que encaminha a primeira visita para `intro.html`. No encerramento da música ou ao pular o trailer, **“Entrar no site”** marca a introdução como concluída e libera a página inicial.
- `index.html` é a página inicial do Nexo dos Mundos. Ela reúne os cinco portais, a galeria de personagens.
- A intro não exibe mais a escolha de mundos. Essa navegação fica na página inicial; cada portal abre a página de ambiente correspondente antes da ficha de personagem.
- `arquivo.html` preserva a versão anterior da página inicial e continua acessível sem redirecionamento automático.
- Os mundos abrem primeiro páginas próprias (`mundo-jujutsu.html`, `mundo-terra-media.html`, `mundo-shinobi.html`, `mundo-ordem.html` e `mundo-multiverso.html`). Nelas, o visitante conhece o clima daquela realidade e segue para a ficha completa.
- As páginas intermediárias compartilham uma base responsiva, mas possuem cenários, cores, símbolos, textos e efeitos próprios. O Mundo Kaizen utiliza um portal arcano; Terra-média possui linguagem élfica; a Ordem tem contaminação sobrenatural; o mundo shinobi remete aos dōjutsus; e Knull ocupa um multiverso sem fronteiras.
- O núcleo de Noada e Eira usa o conjunto realista: `eira1.png` no retrato individual, `lovers.png` no quadro romântico, `montanha.png` na jornada e no portal da Terra-média, e `caça.png` nas cenas de ação do casal.
- Cada universo possui atmosfera própria em CSS: círculos arcanos no Mundo Kaizen, partículas orgânicas na Terra-média, anéis oculares no Mundo Shinobi, fissuras paranormais na Ordem e poeira cósmica no multiverso de Knull.
- No portal intermediário do **Mundo Kaizen**, `img-connor/conoor.png` é exibida integralmente sobre uma segunda camada da mesma arte que preenche o fundo. Isso evita o corte de Connor em telas largas e mantém a composição adaptada no celular.
- O Mundo Kaizen possui energia amaldiçoada verde e negra com pulsos, filamentos ascendentes e reação luminosa no cartão. Em dispositivos com mouse, o cursor assume a forma de um selo mágico animado e deixa um rastro breve; toque e movimento reduzido recebem versões simplificadas.
- Com a preferência por movimento reduzido, o portal do Mundo Kaizen permanece estático, as runas do cursor não giram e o cartão de personagens não amplia.
## Universo Jujutsu — Mundo Kaizen

- A história se passa após a morte de Satoru Gojo por Sukuna. Os feiticeiros passaram a ser malvistos e quase não existiam; teoricamente, viviam na clandestinidade. A escola de Jujutsu já não existia.
- Nesse cenário, a escola convocou Dr. Connor para comparecer, e ele foi enviado a uma missão com os jovens Xande, Ademar, Eros (um dos Sete Pecados Capitais) e Dante.
- Os próximos eventos da missão serão acrescentados conforme o autor enviar o restante do contexto.
- A página intermediária do Mundo Kaizen foi reestruturada em blocos legíveis e agora apresenta esse contexto. O cursor nativo só é ocultado depois que o cursor personalizado começa a funcionar.
- A ficha de Dr. Connor ganhou a seção “O Chamado de Kaizen”, separada da origem pessoal do personagem.
- O menu de seções do Connor abre em telas até 860 px, com suporte a teclado e estado ARIA; sem JavaScript, os links permanecem visíveis.


## Universo Jujutsu — Mundo Kaizen

- A história se passa após a morte de Satoru Gojo por Sukuna. Os feiticeiros passaram a ser malvistos e quase não existiam; teoricamente, viviam na clandestinidade. A escola de Jujutsu já não existia.
- Nesse cenário, a escola convocou Dr. Connor para comparecer, e ele foi enviado a uma missão com os jovens Xande, Ademar, Eroz (um dos Sete Pecados Capitais) e Dante.
- Os próximos eventos da missão serão acrescentados conforme o autor enviar o restante do contexto.
- A página intermediária do Mundo Kaizen foi reestruturada em blocos legíveis e agora apresenta esse contexto. O cursor nativo só é ocultado depois que o cursor personalizado começa a funcionar.

### Os Sete Pecados Capitais

- A página `sete-pecados.html` apresenta Eroz como consciência principal de um cadáver amaldiçoado artificial, com seis outros núcleos subordinados: Pride (Orgulho), Caim (Inveja), Rath (Ira), Bevignate (Preguiça), Paimon (Ganância) e Nosferatu (Gula).
- A grafia confirmada pelo autor é **Eroz**, como consta no documento enviado.
- Cada núcleo tem retrato, origem, técnica e expansão de domínio em um dossiê expansível. A seção final registra os principais vínculos entre as consciências.
- Os sete retratos extraídos do RTF estão em `img-7-pecados/`.
- O portal `mundo-jujutsu.html` aponta para o novo arquivo dos Sete Pecados.

## Acervo de Nimsay

- A pasta `img-nimsay/` reúne as novas referências oficiais de Nimsay em formas régias, elementais, divinas, jovens e diferentes armaduras.
- `img-nimsay/armdragao.png` é a referência principal da **Armadura do Dragão** e foi escolhida para o retrato da personagem na página de Knull e para sua apresentação na abertura.
- A galeria de `knull.html` foi ampliada com as variações de água, fogo, manifestação divina e armadura, mantendo também as imagens de Knull, Blue e do casal. A arte `img-nimsay/nim4.png` representa a forma régia da Armadura do Dragão, equipada com o cajado de cristal azul.
- Foram removidas da página as descrições antigas de Nimsay como elfa. O cânone atual é: **rainha humana, guerreira elemental e companheira de Knull**.

## Continuidade

Antes de novas alterações, ler este arquivo e conferir `git status`. Preservar sempre os nomes, relações, evoluções oculares e regras visuais documentadas acima.
