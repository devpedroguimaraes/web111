# Pedro Guimarães.dev
Site estático responsivo, sem dependências ou instalação. Abra index.html ou execute `python3 -m http.server 8000` nesta pasta e acesse localhost:8000. Para publicar na Hostinger, envie todos os arquivos HTML, style.css, app.js, config.js e assets para public_html. Não publique a pasta comercial se desejar manter a estratégia privada.

## Configuração antes de publicar
Edite config.js: WhatsApp com código do país e DDD, URLs HTTPS de Instagram, LinkedIn, GitHub e projetos. Sem telefone, o formulário apenas prepara uma mensagem copiável; não envia nem armazena dados. Os cards de FIREMEN CURSOS e Wanessa Cabral usam mockups ilustrativos responsivos e possuem links para seus respectivos sites publicados. Confirme tecnologias, preços, domínio e textos. Não há backend ou painel administrativo neste pacote. O layout é uma implementação inspirada na referência, não reprodução pixel a pixel. As imagens de referência estão em assets. O logo SVG é uma interpretação editável. O site utiliza fontes locais Inter e DM Mono para funcionar também offline.

## Atualizacao de navegacao
Servicos, Projetos, Tecnologias, Contato e Orcamento possuem paginas HTML independentes e abrem na mesma aba. Animacoes respeitam a preferencia de movimento reduzido do dispositivo. Configure o WhatsApp em config.js antes de publicar.

## Versão 3
Transições nativas entre páginas em navegadores compatíveis, animações progressivas, efeitos de luz e menu acessível. Links externos dos projetos e redes sociais continuam em novas abas.


## Versão 4
Prévia dos dois projetos com imagens WebP responsivas (computador, tablet e iPhone), cards alinhados e links públicos configurados. As imagens estão em assets/projetos.

## Versão 6 — visual de portfólio pessoal

- Estética escura em preto, grafite e azul, com fontes locais, código decorativo discreto e nova área de apresentação.
- Espaço reservado para uma foto pessoal, com círculo de fundo e símbolos das tecnologias.
- Para inserir sua foto: salve um arquivo em `assets/perfil.webp` (ou `assets/perfil.png`, preferencialmente com fundo transparente), abra `config.js` e defina `profilePhoto: 'assets/perfil.webp'` ou o nome correspondente. Um arquivo vertical com enquadramento do busto é recomendado.
- A navegação fixa se esconde durante a rolagem para baixo e reaparece ao subir. No celular e tablet, use o menu hambúrguer.
- As páginas, serviços, preços, imagens e links dos projetos da versão 4 continuam disponíveis.
- Configure WhatsApp e links sociais antes de publicar (não foram fornecidos nesta revisão).

## Versão 7 — códigos animados no fundo

- Fluxo vertical contínuo de trechos de HTML, CSS, JavaScript e Python em todas as páginas.
- Animações com velocidades diferentes, paleta azul e cinza, atrás do conteúdo e sem bloquear cliques.
- O efeito se adapta à largura da tela, pausa em abas invisíveis e respeita a preferência de movimento reduzido do sistema.
- O arquivo `code-background.js` deve ser publicado junto aos demais arquivos do site.

## Versão 8 — digitação no fundo

- Os códigos aparecem letra por letra em fluxos independentes, com cursor discreto e rolagem suave a cada nova linha.
- A camada permanece transparente, com opacidade reduzida atrás do título e em telas menores.
- Não há execução dos trechos apresentados: são textos decorativos.
- A digitação é pausada quando a aba fica oculta ou quando o sistema solicita movimento reduzido.

## Versão 9 — terminal confidencial fictício

- Fundo com mensagens de sigilo, registros ocultos, transmissões cifradas simuladas e protocolos imaginários.
- Os textos são decorativos e inteiramente fictícios: não contêm código, credenciais, dados ou identificadores reais dos projetos do portfólio.
- Efeito de digitação, transparência, rolagem e acessibilidade da versão anterior preservados.

## Versão 10 — identidade própria e terminal expandido

- Apresentação redesenhada em azul, preto e grafite: painel editorial com foco no nome, botões comerciais e espaço geométrico para retrato pessoal, sem repetir os elementos da referência.
- Oito fluxos independentes de códigos fictícios espalhados por toda a tela em computadores; seis em tablets e quatro em celulares, conforme a largura.
- Digitação mais veloz, com ritmos variados e rolagem suave, sem flashes intensos e sem sobrepor elementos interativos.
- As áreas de leitura têm contraste protegido, e os efeitos pausam quando a aba está oculta ou o sistema solicita movimento reduzido.
- Configurações, projetos, preços, links e demais páginas preservados.

## Versão 11 — tecnologias flutuantes

- HTML, CSS, Python, JavaScript e MySQL aparecem como ícones flutuantes na área do retrato.
- Os arquivos fornecidos pelo usuário foram otimizados para exibição no site e recebem tonalidade azul/cinza via CSS, sem modificar a paleta do portfólio.
- Movimento independente e suave, posições responsivas e respeito à preferência de movimento reduzido.
- Apresentação, efeitos de código no fundo, projetos e demais funcionalidades da versão 10 preservados.

## Versão 12 — orçamento interativo

- Formulário atualizado na página inicial, Contato e Solicitar orçamento, com seleção de serviços em cartões, opção para quem ainda não definiu o serviço, progresso de preenchimento e orientação contextual.
- Validação de campos, mensagem revisável e copiável quando o WhatsApp não estiver configurado; redirecionamento original ao WhatsApp mantido quando houver número válido em config.js.
- Layout adaptado para desktop, tablet e celular, navegação por teclado e respeito a movimento reduzido. Nenhum dado é armazenado pelo site.

## Versão 15 — mídia digital para eventos

- Serviço de criação de páginas de recepção com fotos, mensagens personalizadas e exibição em TVs e outros dispositivos, para casamentos e outros eventos.
- Disponível em Início, Serviços e nos três formulários de orçamento; o botão do serviço pré-seleciona a opção no formulário.
- Preço sob orçamento, sem alterar os preços existentes. WhatsApp e Instagram mantidos.
