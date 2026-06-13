import { PrismaClient, Role, StatusCurso } from '@prisma/client'

const prisma = new PrismaClient()

const cursosData = [
  {
    titulo: 'Evangelho de Mateus: O Rei e Seu Reino',
    descricao: 'Um estudo introdutório sobre o Evangelho de Mateus, destacando Jesus Cristo como o Messias prometido e os ensinamentos práticos para uma vida de santidade e graça.',
    aulas: [
      {
        titulo: 'Aula 01: O Messias Prometido',
        conteudoTexto: `
          <h3>A Genealogia de Jesus e a Graça de Deus</h3>
          <p>O Evangelho de Mateus começa de uma forma que, para os padrões modernos, pode parecer monótona: uma extensa genealogia. No entanto, para o leitor original judeu, essa lista de nomes era a prova cabal de que Jesus possuía o direito legal e profético de reivindicar o trono de Davi. Mateus demonstra que Cristo é o cumprimento exato das promessas feitas a Abraão, mostrando que em Sua descendência todas as famílias da terra seriam abençoadas.</p>
          <p>O que torna esta genealogia fascinante é a inclusão de mulheres com histórias complexas, como Raabe e Rute. Isso não é um mero detalhe histórico; é uma proclamação poderosa da <strong>graça de Deus</strong>. A salvação nunca foi restrita a uma linhagem perfeita ou a uma nação exclusiva. Desde o princípio, o plano de Deus era alcançar judeus e gentios, santos e pecadores, convidando todos a participarem do Seu Reino pela fé.</p>
          <p>Quando chegamos ao nascimento virginal de Jesus, o título "Emanuel" (Deus conosco) ressoa com um conforto incomparável. A encarnação é o maior ato de amor já testemunhado pela humanidade: o Rei do universo esvaziou-se para habitar entre nós. Ele não veio para governar com força militar, mas para nos salvar de nossos pecados, estabelecendo um reino de paz e transformação interior. Essa é a base de nossa esperança e o convite aberto a toda criatura: render-se ao Rei que nos amou primeiro.</p>
        `,
        questoes: [
          { enunciado: 'Qual é o propósito principal da genealogia em Mateus 1?', opcoesJson: ['Mostrar que Jesus descende de Abraão e Davi', 'Exibir conhecimento histórico', 'Criticar os fariseus', 'Listar nomes aleatórios'], respostaCorreta: 'Mostrar que Jesus descende de Abraão e Davi' },
          { enunciado: 'O que o nome Emanuel significa?', opcoesJson: ['Deus conosco', 'Deus distante', 'Rei dos Reis', 'Paz na terra'], respostaCorreta: 'Deus conosco' },
          { enunciado: 'Por que Jesus é apresentado como o Messias?', opcoesJson: ['Porque Ele cumpre as profecias do Antigo Testamento', 'Porque Ele era um líder militar', 'Porque Ele nasceu em Roma', 'Porque Ele foi escolhido pelo povo'], respostaCorreta: 'Porque Ele cumpre as profecias do Antigo Testamento' },
          { enunciado: 'Como a graça de Deus é vista no nascimento de Jesus?', opcoesJson: ['Deus se fez homem para nos salvar', 'Deus exigiu sacrifícios', 'Deus enviou um anjo para governar', 'Deus condenou o mundo'], respostaCorreta: 'Deus se fez homem para nos salvar' },
          { enunciado: 'Qual foi a reação de Herodes ao saber do nascimento de Jesus?', opcoesJson: ['Ele ficou perturbado', 'Ele fez uma festa', 'Ele ignorou', 'Ele se tornou discípulo'], respostaCorreta: 'Ele ficou perturbado' }
        ]
      },
      {
        titulo: 'Aula 02: O Preparo para o Ministério',
        conteudoTexto: `
          <h3>Batismo e Tentação: O Exemplo do Nosso Rei</h3>
          <p>Antes de iniciar o Seu ministério público, Jesus passou por dois eventos cruciais: o Seu batismo por João Batista e a tentação no deserto. O batismo de Jesus não foi para perdão de pecados, visto que Ele não os tinha, mas para "cumprir toda a justiça". Ele estava se identificando conosco, pecadores, e demonstrando submissão total à vontade de Deus Pai. A descida do Espírito Santo em forma de pomba e a voz do céu afirmando Seu filiação marcaram a capacitação divina para a missão.</p>
          <p>Logo após esse momento de glória, o Espírito O conduziu ao deserto para ser tentado. É vital entender que a tentação não é pecado; render-se a ela, sim. Jesus enfrentou as mesmas categorias de tentações que nós enfrentamos: os desejos da carne, a vaidade e a busca por poder imediato sem sacrifício. Em todas elas, Cristo venceu usando uma única e poderosa arma: a Palavra de Deus.</p>
          <p>A vitória de Cristo no deserto tem um profundo significado para a nossa santificação prática. Ele nos mostra que a obediência não é automática, mas envolve uma decisão consciente da nossa vontade aliada ao poder do Espírito Santo. Por meio da obra dEle, não somos apenas perdoados, mas capacitados a resistir ao mal. Assim como o Rei venceu, Seus súditos também podem experimentar vitória sobre o pecado quando permanecem arraigados nas Escrituras e na dependência da graça divina.</p>
        `,
        questoes: [
          { enunciado: 'Quem batizou Jesus?', opcoesJson: ['João Batista', 'Pedro', 'Tiago', 'André'], respostaCorreta: 'João Batista' },
          { enunciado: 'O que aconteceu logo após o batismo de Jesus?', opcoesJson: ['O Espírito Santo desceu como pomba', 'Ocorreu um terremoto', 'A água se transformou em vinho', 'Ele multiplicou pães'], respostaCorreta: 'O Espírito Santo desceu como pomba' },
          { enunciado: 'Como Jesus venceu as tentações no deserto?', opcoesJson: ['Usando as Escrituras', 'Fugindo', 'Pedindo ajuda aos anjos', 'Comprando o diabo'], respostaCorreta: 'Usando as Escrituras' },
          { enunciado: 'Qual o significado do batismo de Jesus para nós?', opcoesJson: ['Exemplo de obediência e submissão', 'Necessidade para entrar no céu', 'Um ritual vazio', 'Apenas uma tradição'], respostaCorreta: 'Exemplo de obediência e submissão' },
          { enunciado: 'O que a vitória de Jesus sobre a tentação nos ensina?', opcoesJson: ['Que o Espírito Santo nos capacita a resistir', 'Que nunca seremos tentados', 'Que a tentação é invencível', 'Que o diabo tem todo o poder'], respostaCorreta: 'Que o Espírito Santo nos capacita a resistir' }
        ]
      },
      {
        titulo: 'Aula 03: O Sermão do Monte - As Bem-Aventuranças',
        conteudoTexto: `
          <h3>O Caráter do Cidadão do Reino</h3>
          <p>O Sermão do Monte, registrado nos capítulos 5 a 7 de Mateus, é indiscutivelmente o mais extraordinário discurso sobre ética e espiritualidade da história. Ele começa com as famosas Bem-aventuranças, que não são um conjunto de regras para alcançar a salvação, mas sim uma descrição da pessoa cujo coração já foi transformado pela graça de Deus. Jesus vira as expectativas do mundo de cabeça para baixo: onde o mundo valoriza a força e o orgulho, Cristo exalta a mansidão, a pobreza de espírito e a pureza de coração.</p>
          <p>Ser "pobre de espírito" significa reconhecer nossa completa falência espiritual e nossa total dependência da graça de Deus. Não temos méritos a apresentar. É desse reconhecimento que nasce o luto pelos nossos pecados e a mansidão para com o próximo. A pessoa que passa por esse processo desenvolve uma fome e sede de justiça — um desejo ardente de viver em conformidade com a vontade de Deus em todas as áreas da vida.</p>
          <p>Essas características produzem uma santidade prática e visível. Os misericordiosos, os puros de coração e os pacificadores não vivem alienados da sociedade; eles são agentes de transformação que refletem o amor de Cristo em um mundo quebrado. As Bem-aventuranças nos desafiam a avaliar onde está o nosso tesouro e nos prometem que a verdadeira felicidade (ou bem-aventurança) não depende das circunstâncias externas, mas da profunda e inabalável paz de estar em comunhão com o Rei dos reis.</p>
        `,
        questoes: [
          { enunciado: 'Qual é o tema principal das Bem-aventuranças?', opcoesJson: ['O caráter do cidadão do Reino', 'Como enriquecer', 'Regras de etiqueta', 'Estratégias de guerra'], respostaCorreta: 'O caráter do cidadão do Reino' },
          { enunciado: 'O que significa ser "pobre de espírito"?', opcoesJson: ['Reconhecer a nossa necessidade de Deus', 'Não ter dinheiro', 'Ser fraco fisicamente', 'Ser ignorante'], respostaCorreta: 'Reconhecer a nossa necessidade de Deus' },
          { enunciado: 'A quem Jesus promete que herdarão a terra?', opcoesJson: ['Aos mansos', 'Aos violentos', 'Aos ricos', 'Aos poderosos'], respostaCorreta: 'Aos mansos' },
          { enunciado: 'Como devemos tratar a justiça segundo as Bem-aventuranças?', opcoesJson: ['Ter fome e sede dela', 'Ignorá-la', 'Temê-la', 'Fugir dela'], respostaCorreta: 'Ter fome e sede dela' },
          { enunciado: 'Qual é a promessa para os puros de coração?', opcoesJson: ['Eles verão a Deus', 'Eles nunca ficarão doentes', 'Eles viverão para sempre na terra', 'Eles terão muitos amigos'], respostaCorreta: 'Eles verão a Deus' }
        ]
      },
      {
        titulo: 'Aula 04: O Sermão do Monte - Uma Nova Justiça',
        conteudoTexto: `
          <h3>Santidade Profunda: Muito Além das Aparências</h3>
          <p>Jesus continua Seu ensino confrontando a religiosidade superficial de Seus dias. A justiça exigida pelos escribas e fariseus era quase que exclusivamente exterior; consistia em cumprir regras visíveis para ser aprovado pelos homens. Cristo ensina que a justiça do Reino de Deus precisa exceder essa prática, atingindo as motivações mais profundas da mente e do coração humano. Não basta não cometer o ato do homicídio; a ira injustificada e a palavra de insulto já são quebras da lei do amor.</p>
          <p>Da mesma forma, não basta não cometer adultério fisicamente; o olhar cobiçoso abriga o pecado na alma. Jesus usa contrastes diretos ("Ouvistes que foi dito... Eu, porém, vos digo") para resgatar a intenção original da Lei de Deus, que sempre teve como objetivo o amor a Deus e ao próximo. Quando somos chamados a ser "sal da terra e luz do mundo", isso implica que a santidade deve preservar a sociedade da corrupção e iluminar o caminho da verdade com ações práticas de misericórdia.</p>
          <p>Este padrão elevado seria absolutamente esmagador e impossível se fôssemos deixados à nossa própria força. Contudo, essa nova justiça é fruto direto da operação do Espírito Santo no crente. A salvação pela graça nos perdoa e, imediatamente, começa a nos transformar para amarmos os nossos inimigos, orarmos pelos que nos perseguem e praticarmos nossas esmolas, orações e jejuns em segredo, buscando unicamente a glória e a aprovação de Deus Pai que vê o que está oculto.</p>
        `,
        questoes: [
          { enunciado: 'Como Jesus descreveu a relação de Seus discípulos com o mundo?', opcoesJson: ['Sal da terra e luz do mundo', 'Inimigos da sociedade', 'Isolados e escondidos', 'Mestres do universo'], respostaCorreta: 'Sal da terra e luz do mundo' },
          { enunciado: 'Qual foi a atitude de Jesus em relação à Lei de Moisés?', opcoesJson: ['Ele veio para cumpri-la', 'Ele veio para aboli-la', 'Ele a ignorou', 'Ele a reescreveu completamente'], respostaCorreta: 'Ele veio para cumpri-la' },
          { enunciado: 'O que Jesus ensinou sobre o homicídio no coração?', opcoesJson: ['A ira injustificada é tão grave quanto o ato', 'É normal desde que não se mate de fato', 'Deus não se importa com pensamentos', 'Apenas a ação importa'], respostaCorreta: 'A ira injustificada é tão grave quanto o ato' },
          { enunciado: 'Como devemos tratar nossos inimigos, segundo Jesus?', opcoesJson: ['Amar e orar por eles', 'Odiar e buscar vingança', 'Ignorá-los', 'Enganá-los'], respostaCorreta: 'Amar e orar por eles' },
          { enunciado: 'O que Jesus condena ao falar sobre dar esmolas, orar e jejuar?', opcoesJson: ['A hipocrisia para ser visto pelos homens', 'A prática em si', 'A frequência das ações', 'A quantidade dada'], respostaCorreta: 'A hipocrisia para ser visto pelos homens' }
        ]
      },
      {
        titulo: 'Aula 05: Milagres e Autoridade',
        conteudoTexto: `
          <h3>A Compaixão que Restaura a Humanidade</h3>
          <p>Após proclamar as regras do Seu Reino no Sermão do Monte, Jesus desce para demonstrar o poder do Seu Reino na prática. Em Mateus 8 e 9, vemos uma sucessão de milagres extraordinários. Jesus cura um leproso (o intocável da sociedade), atende à fé surpreendente de um centurião romano (um estrangeiro opressor), expulsa demônios que atormentavam vidas e acalma a tempestade no mar, provando Sua soberania sobre a própria natureza e o mundo espiritual.</p>
          <p>Esses milagres, no entanto, não eram meros shows de mágica ou exibições de força bruta destinados a angariar fama política. Eles eram as "credenciais do Messias", sinais claros de que o Reino de Deus havia irrompido na história humana. Mais do que isso, cada milagre era uma profunda expressão da misericórdia de Cristo para com o sofrimento humano. Jesus é movido de íntima compaixão pelas multidões cansadas e oprimidas, como ovelhas que não têm pastor.</p>
          <p>Um dos momentos mais teológicos ocorre na cura do paralítico. Jesus primeiramente perdoa os pecados do homem, provocando a indignação dos religiosos que sabiam que apenas Deus pode perdoar pecados. Para provar que Ele, o Filho do Homem, tinha essa autoridade divina na terra, Ele cura o corpo do paralítico. Essa passagem nos ensina que, embora a cura física seja uma bênção real, o maior milagre que podemos experimentar é a restauração espiritual. A cura da alma, por meio do perdão gracioso, é a principal missão de Cristo para cada um de nós.</p>
        `,
        questoes: [
          { enunciado: 'O que os milagres de Jesus demonstram?', opcoesJson: ['Sua autoridade divina e compaixão', 'Que Ele era um mágico', 'Apenas o Seu poder físico', 'Que Ele queria aparecer'], respostaCorreta: 'Sua autoridade divina e compaixão' },
          { enunciado: 'Qual foi a atitude do centurião que impressionou Jesus?', opcoesJson: ['Sua grande fé', 'Sua riqueza', 'Seu poder militar', 'Sua religiosidade'], respostaCorreta: 'Sua grande fé' },
          { enunciado: 'Como Jesus acalmou a tempestade?', opcoesJson: ['Com uma palavra de ordem', 'Construindo um barco maior', 'Com uma vara mágica', 'Pedindo aos discípulos para remarem'], respostaCorreta: 'Com uma palavra de ordem' },
          { enunciado: 'O que a cura do paralítico revelou sobre Jesus?', opcoesJson: ['Que Ele tem poder para perdoar pecados', 'Que Ele era médico', 'Que Ele não gostava dos escribas', 'Que o homem fingia'], respostaCorreta: 'Que Ele tem poder para perdoar pecados' },
          { enunciado: 'Qual é o propósito principal da compaixão de Jesus?', opcoesJson: ['Restaurar e curar a humanidade', 'Ganhar popularidade', 'Desafiar o império', 'Cumprir uma cota de milagres'], respostaCorreta: 'Restaurar e curar a humanidade' }
        ]
      },
      {
        titulo: 'Aula 06: O Envio dos Doze',
        conteudoTexto: `
          <h3>A Missão Compartilhada: Sede Santos e Corajosos</h3>
          <p>O capítulo 10 de Mateus marca um momento de transição fundamental. Jesus, movido por compaixão diante da vastidão da necessidade humana (a seara é grande), decide que não trabalhará sozinho. Ele chama Seus doze discípulos e os comissiona, dando-lhes autoridade sobre espíritos imundos e sobre as doenças. A graça que eles haviam recebido gratuitamente de Jesus deveria agora ser distribuída gratuitamente ("de graça recebestes, de graça dai"). A missão começa com as ovelhas perdidas da casa de Israel, mas aponta para o mundo inteiro.</p>
          <p>A preparação de Jesus para a missão é profundamente realista. Ele não promete conforto nem prosperidade material; pelo contrário, instrui Seus discípulos a viajarem leves, confiando totalmente na provisão divina. Mais do que isso, Ele os adverte abertamente de que serão enviados como "ovelhas para o meio de lobos". A perseguição, a rejeição e o ódio do mundo não seriam acidentes de percurso, mas consequências normais de proclamar um Reino que se opõe ao orgulho e ao pecado da humanidade.</p>
          <p>Entretanto, as advertências de Cristo vêm acompanhadas de enormes consolações. Ele exorta os discípulos a não temerem aqueles que só podem matar o corpo, mas a temerem a Deus, que cuida até dos pardais e tem contados todos os cabelos de nossas cabeças. O Espírito do Pai lhes daria as palavras certas nos momentos de tribulação. Essa mesma comissão continua viva para a Igreja hoje: somos chamados a ser fiéis, prudentes e intrépidos na propagação do Evangelho, sabendo que a nossa recompensa final está garantida nas mãos daquele que nos chamou e nos enviou.</p>
        `,
        questoes: [
          { enunciado: 'Para quem Jesus enviou inicialmente os doze apóstolos?', opcoesJson: ['Para as ovelhas perdidas de Israel', 'Para Roma', 'Para o mundo inteiro de imediato', 'Para os gentios'], respostaCorreta: 'Para as ovelhas perdidas de Israel' },
          { enunciado: 'Que poder Jesus deu aos discípulos ao enviá-los?', opcoesJson: ['Expulsar espíritos imundos e curar doenças', 'Governar cidades', 'Ficar ricos', 'Comandar exércitos'], respostaCorreta: 'Expulsar espíritos imundos e curar doenças' },
          { enunciado: 'Qual foi a instrução sobre a provisão para a viagem?', opcoesJson: ['Confiar na provisão divina e hospitalidade', 'Levar muito ouro e prata', 'Comprar provisões', 'Levar espadas'], respostaCorreta: 'Confiar na provisão divina e hospitalidade' },
          { enunciado: 'O que Jesus disse sobre a perseguição?', opcoesJson: ['Que eles seriam perseguidos, mas deveriam confiar no Espírito', 'Que a vida seria fácil', 'Que eles deveriam lutar', 'Que Deus evitaria todo sofrimento'], respostaCorreta: 'Que eles seriam perseguidos, mas deveriam confiar no Espírito' },
          { enunciado: 'O que significa a expressão "a seara é grande, mas os trabalhadores são poucos"?', opcoesJson: ['A necessidade de pregar o Evangelho é vasta', 'Precisamos de mais agricultores', 'Faltam empregos', 'O fim do mundo está perto'], respostaCorreta: 'A necessidade de pregar o Evangelho é vasta' }
        ]
      },
      {
        titulo: 'Aula 07: Parábolas do Reino',
        conteudoTexto: `
          <h3>Mistérios do Reino e a Nossa Resposta</h3>
          <p>Mateus 13 é um divisor de águas no ministério de ensino de Jesus. Devido à crescente oposição religiosa, Cristo adota a linguagem das parábolas — histórias singelas tiradas do cotidiano agrícola e familiar, mas que escondiam verdades espirituais profundas. O objetivo das parábolas era duplo: revelar os mistérios do Reino àqueles que possuíam corações sensíveis e fé, e ocultá-los daqueles cujos corações haviam se endurecido voluntariamente contra a Sua mensagem. A Palavra de Deus sempre exige uma resposta de nós.</p>
          <p>A Parábola do Semeador é a chave para entender as demais. Nela, vemos que a semente da Palavra é boa e espalhada generosamente a todos. A diferença no resultado (fruto) não está no semeador nem na semente, mas na qualidade do solo, que representa os diferentes tipos de corações humanos. O caminho duro, as pedras e os espinhos representam a incredulidade, a falta de raízes durante as perseguições e a sedução das riquezas mundanas. Apenas a boa terra, um coração arrependido e ensinável, frutifica em santidade e amor a Deus.</p>
          <p>Nas parábolas seguintes, como a do Tesouro Escondido e da Pérola de Grande Valor, aprendemos sobre a alegria inestimável e o custo de seguir a Cristo, exigindo que coloquemos o Reino acima de todos os nossos bens terrenos. Já a Parábola do Joio e do Trigo responde à ansiedade humana sobre a justiça: por que o mal continua existindo ao lado da Igreja? Jesus ensina que o bem e o mal coexistirão no mundo até a colheita final. Nossa tarefa não é a de tentar arrancar o joio violentamente hoje, mas focar em ser o trigo que alimenta o mundo com a verdade, deixando o juízo final exclusivamente nas mãos sábias e perfeitamente justas de Deus.</p>
        `,
        questoes: [
          { enunciado: 'Na parábola do Semeador, o que a semente representa?', opcoesJson: ['A Palavra de Deus', 'Dinheiro', 'Boas obras', 'Religião'], respostaCorreta: 'A Palavra de Deus' },
          { enunciado: 'Qual solo produziu fruto na parábola do Semeador?', opcoesJson: ['A boa terra', 'A beira do caminho', 'O solo pedregoso', 'Entre espinhos'], respostaCorreta: 'A boa terra' },
          { enunciado: 'O que o tesouro escondido e a pérola de grande valor ensinam?', opcoesJson: ['O valor supremo do Reino de Deus', 'Como ficar rico', 'A importância de jóias', 'Que devemos esconder nossa fé'], respostaCorreta: 'O valor supremo do Reino de Deus' },
          { enunciado: 'O que a parábola do joio e do trigo explica?', opcoesJson: ['Que o bem e o mal coexistirão até o juízo final', 'Que devemos destruir nossos inimigos hoje', 'Sobre técnicas de plantio', 'Sobre alimentação saudável'], respostaCorreta: 'Que o bem e o mal coexistirão até o juízo final' },
          { enunciado: 'Qual é a resposta esperada ao ouvirmos a Palavra?', opcoesJson: ['Recebê-la e dar frutos de santidade', 'Apenas ouvir', 'Duvidar', 'Ignorar'], respostaCorreta: 'Recebê-la e dar frutos de santidade' }
        ]
      },
      {
        titulo: 'Aula 08: Identidade e Confissão',
        conteudoTexto: `
          <h3>A Revelação do Cristo e a Cruz do Discípulo</h3>
          <p>O capítulo 16 de Mateus apresenta o momento decisivo da vida dos discípulos. Na região gentílica de Cesareia de Filipe, longe do centro religioso de Israel, Jesus faz a pergunta mais importante da humanidade: "E vós, quem dizeis que eu sou?". A resposta de Pedro — "Tu és o Cristo, o Filho do Deus vivo" — não foi fruto de sua inteligência humana, mas de uma revelação do próprio Deus Pai. Esta confissão da divindade de Jesus é a rocha indestrutível sobre a qual Ele edifica a Sua Igreja, garantindo que nem as portas do inferno poderão prevalecer contra ela.</p>
          <p>Imediatamente após essa gloriosa revelação, Jesus choca os Seus seguidores ao anunciar claramente, pela primeira vez, que o Messias precisaria ir a Jerusalém para sofrer intensamente, ser morto nas mãos das autoridades e ressuscitar no terceiro dia. Pedro tenta repreender Jesus, demonstrando que ainda nutria a esperança popular de um libertador militar e político, e não um Servo Sofredor que redimiria a humanidade de seus pecados. Jesus repreende Pedro severamente, pois afastar-se da cruz era agir sob a influência dos propósitos de Satanás, não de Deus.</p>
          <p>Desta compreensão nasce a teologia do discipulado: "Se alguém quer vir após mim, a si mesmo se negue, tome a sua cruz e siga-me". A vida cristã requer abnegação absoluta; significa entregar o controle do nosso destino, das nossas vontades e do nosso orgulho ao Senhorio de Cristo. Tentar preservar a vida egoisticamente no mundo resulta em sua perda eterna. Porém, quem perder a sua vida por causa do Evangelho e por amor a Cristo encontrará a verdadeira salvação. O seguimento a Jesus não é apenas aceitar um perdão, mas um convite radical para transformar toda a maneira de viver no compasso e na obediência a Ele.</p>
        `,
        questoes: [
          { enunciado: 'Quem Pedro confessou que Jesus era?', opcoesJson: ['O Cristo, o Filho do Deus vivo', 'João Batista reencarnado', 'Elias', 'Um grande mestre'], respostaCorreta: 'O Cristo, o Filho do Deus vivo' },
          { enunciado: 'Sobre o que Jesus disse que edificaria Sua Igreja?', opcoesJson: ['Sobre a rocha dessa revelação', 'Sobre a lei', 'Sobre o império', 'Sobre a riqueza'], respostaCorreta: 'Sobre a rocha dessa revelação' },
          { enunciado: 'O que Jesus começou a ensinar após a confissão de Pedro?', opcoesJson: ['Que Ele deveria sofrer, morrer e ressuscitar', 'Que Ele seria o novo César', 'Que Pedro era o novo rei', 'Que o mundo ia acabar'], respostaCorreta: 'Que Ele deveria sofrer, morrer e ressuscitar' },
          { enunciado: 'Qual é a condição para seguir a Cristo?', opcoesJson: ['Negar a si mesmo e tomar a sua cruz', 'Apenas acreditar intelectualmente', 'Ser perfeito sem falhas', 'Fazer boas obras apenas'], respostaCorreta: 'Negar a si mesmo e tomar a sua cruz' },
          { enunciado: 'O que significa "perder a vida" por amor a Cristo?', opcoesJson: ['Rendição total a Ele', 'Morrer fisicamente', 'Deixar de existir', 'Perder amigos'], respostaCorreta: 'Rendição total a Ele' }
        ]
      },
      {
        titulo: 'Aula 09: Paixão e Morte',
        conteudoTexto: `
          <h3>O Ápice da Redenção: Graça ao Preço de Sangue</h3>
          <p>Os eventos da Paixão são o coração pulsante do Evangelho de Mateus e de toda a teologia cristã. Na Última Ceia, Jesus institui uma Nova Aliança. O pão partido e o vinho servido não são mais a celebração da libertação do Egito, mas simbolizam o Seu corpo que seria entregue e o Seu sangue derramado para remissão dos pecados da humanidade. É o estabelecimento de uma comunhão eterna baseada na graça; Deus providenciou o sacrifício perfeito que o homem jamais poderia oferecer.</p>
          <p>A agonia no Getsêmani revela a profundidade do sofrimento de Cristo. Ele lutou intensamente sob o peso do pecado humano que Ele estava prestes a carregar. A oração de submissão, "não seja como eu quero, e sim como tu queres", demonstra a total obediência do Filho ao Pai. Em seguida, suportou a traição de Judas, o abandono dos discípulos, as falsas acusações do sinédrio e a covardia política de Pilatos. A crucificação, um método romano de tortura, humilhação e morte, foi abraçada por Cristo silenciosamente, cumprindo o plano redentor profetizado nas Escrituras.</p>
          <p>Quando Jesus morreu na cruz, Seu clamor refletiu o peso esmagador de experimentar, por nós, o distanciamento do Pai devido ao pecado do mundo. Imediatamente, o véu do santuário do templo rasgou-se de alto a baixo. Este evento é simbolicamente colossal: a barreira que separava a humanidade pecadora do Deus santo foi destruída permanentemente. Não precisamos mais de sumos sacerdotes terrenos ou sacrifícios de animais repetitivos. Por meio da cruz, todo aquele que crê possui livre e direto acesso ao trono da graça de Deus para encontrar misericórdia no momento da necessidade.</p>
        `,
        questoes: [
          { enunciado: 'O que a Última Ceia representa?', opcoesJson: ['A Nova Aliança no sangue de Jesus', 'Uma despedida comum', 'O fim do ministério', 'Um ritual político'], respostaCorreta: 'A Nova Aliança no sangue de Jesus' },
          { enunciado: 'Como Jesus reagiu no Getsêmani?', opcoesJson: ['Submeteu-se à vontade do Pai', 'Fugiu', 'Lutou com os soldados', 'Desistiu de tudo'], respostaCorreta: 'Submeteu-se à vontade do Pai' },
          { enunciado: 'Qual apóstolo traiu Jesus?', opcoesJson: ['Judas Iscariotes', 'Pedro', 'João', 'Tomé'], respostaCorreta: 'Judas Iscariotes' },
          { enunciado: 'O que aconteceu no templo no momento da morte de Jesus?', opcoesJson: ['O véu do santuário rasgou-se', 'Ele desabou', 'Começou a chover', 'Tornou-se de ouro'], respostaCorreta: 'O véu do santuário rasgou-se' },
          { enunciado: 'O que o véu rasgado simboliza?', opcoesJson: ['Livre acesso a Deus através de Cristo', 'A destruição do templo', 'A ira de Deus', 'O fim da religião judaica'], respostaCorreta: 'Livre acesso a Deus através de Cristo' }
        ]
      },
      {
        titulo: 'Aula 10: A Ressurreição e a Grande Comissão',
        conteudoTexto: `
          <h3>A Vitória Final e a Missão Global da Igreja</h3>
          <p>A cruz teria sido uma tragédia completa se a história terminasse ali. Porém, no domingo de manhã, o túmulo foi encontrado vazio. A ressurreição corporal de Jesus Cristo é a pedra angular da nossa fé cristã. Ela prova incontestavelmente que Jesus é quem afirmava ser, que o sacrifício na cruz foi plenamente aceito por Deus Pai e que o poder da morte, o último inimigo da humanidade, foi vencido de uma vez por todas. Sem a ressurreição, não teríamos salvação nem esperança de vida eterna.</p>
          <p>Ao Se revelar ressurreto aos Seus discípulos, Jesus não os convida para uma vida de comodidade, mas lhes delega a autoridade que Ele recebeu no céu e na terra. A Grande Comissão, o imperativo de fazer discípulos de todas as nações, é o testamento dinâmico do nosso Salvador para a Igreja de todas as épocas. Isso envolve não só o evangelismo, proclamando a graça e o arrependimento, mas também a inserção na comunidade cristã por meio do batismo trinitário e um contínuo ensino prático para que se guarde tudo o que Cristo ordenou.</p>
          <p>A responsabilidade é imensa e global, mas não estamos sozinhos. A promessa confortadora e fortalecedora que fecha o Evangelho de Mateus é: "Eis que estou convosco todos os dias até à consumação do século". A vida e a missão da Igreja são sustentadas e capacitadas diariamente pela presença ativa do Cristo vivo. A salvação pela graça nos tira das trevas, a santificação nos molda à imagem do Rei, e a Grande Comissão nos impulsiona para o mundo, confiantes no amor transformador do Senhor que prometeu jamais nos deixar.</p>
        `,
        questoes: [
          { enunciado: 'O que as mulheres encontraram no sepulcro?', opcoesJson: ['O túmulo vazio e um anjo', 'O corpo de Jesus', 'Soldados dormindo', 'Um tesouro'], respostaCorreta: 'O túmulo vazio e um anjo' },
          { enunciado: 'Qual é o mandamento central da Grande Comissão?', opcoesJson: ['Fazer discípulos de todas as nações', 'Construir igrejas enormes', 'Acumular riquezas', 'Isolar-se do mundo'], respostaCorreta: 'Fazer discípulos de todas as nações' },
          { enunciado: 'Que promessa Jesus faz ao enviar os discípulos?', opcoesJson: ['"Eis que estou convosco todos os dias"', '"Vocês não terão problemas"', '"Ficarão famosos"', '"Serei um fantasma"'], respostaCorreta: '"Eis que estou convosco todos os dias"' },
          { enunciado: 'Qual é a prova máxima da nossa fé?', opcoesJson: ['A ressurreição de Cristo', 'Os milagres', 'A moralidade', 'O tamanho da igreja'], respostaCorreta: 'A ressurreição de Cristo' },
          { enunciado: 'O que significa batizar em nome do Pai, do Filho e do Espírito Santo?', opcoesJson: ['A imersão na vida da Trindade', 'Um simples ritual de limpeza', 'Uma regra humana', 'Uma entrada em clube'], respostaCorreta: 'A imersão na vida da Trindade' }
        ]
      }
    ]
  },
  {
    titulo: 'Evangelho de Marcos: O Servo Sofredor',
    descricao: 'Um estudo dinâmico do Evangelho de Marcos, focando na ação de Jesus como o Servo obediente que dá Sua vida em resgate por muitos, demonstrando um amor ativo e transformador.',
    aulas: [
      {
        titulo: 'Aula 01: O Início do Evangelho',
        conteudoTexto: `
          <h3>Ação Urgente: A Chegada do Reino</h3>
          <p>O Evangelho de Marcos é caracterizado pela sua velocidade e urgência. Diferente de Mateus ou Lucas, Marcos não apresenta as narrativas do nascimento ou extensas genealogias de Jesus. Ele vai direto ao ponto, introduzindo Jesus Cristo imediatamente como o Filho de Deus e o cumprimento das profecias veterotestamentárias. A figura de João Batista no deserto preparando o caminho para o Senhor estabelece o cenário de um despertamento espiritual e a urgência do arrependimento perante a chegada do Rei.</p>
          <p>A mensagem inaugural do ministério de Jesus em Marcos é incisiva e exige uma resposta pessoal: "O tempo está cumprido, e o reino de Deus está próximo; arrependei-vos e crede no evangelho". A salvação é amplamente oferecida, mas demanda uma mudança de mente e atitude em relação ao pecado (arrependimento) e uma confiança absoluta na pessoa de Cristo (fé). O livre-arbítrio humano é ativamente convocado pela graça divina para abandonar seus ídolos e se render ao domínio amoroso do Senhor, que traz libertação e vida abundante.</p>
          <p>Isso fica muito claro quando observamos o chamado dos primeiros discípulos. Jesus caminha pelas margens do mar da Galileia, encontra pescadores comuns trabalhando e faz o convite: "Vinde após mim, e eu vos farei pescadores de homens". Imediatamente, sem questionamentos prolongados, eles deixam suas redes e seguem a Jesus. O Evangelho não é apenas uma teoria a ser debatida, é uma chamada à ação e ao abandono de nossas redes — sejam elas nossas ambições seculares, seguranças financeiras ou projetos pessoais egoístas — para participarmos da maior e mais urgente missão da terra.</p>
        `,
        questoes: [
          { enunciado: 'Como Marcos descreve o início do ministério de Jesus?', opcoesJson: ['Com urgência e ação', 'Com longas genealogias', 'Com histórias da infância', 'Com parábolas longas'], respostaCorreta: 'Com urgência e ação' },
          { enunciado: 'Quem foi o mensageiro que preparou o caminho para Jesus?', opcoesJson: ['João Batista', 'Elias', 'Moisés', 'Isaías'], respostaCorreta: 'João Batista' },
          { enunciado: 'Qual era a mensagem central de Jesus no início?', opcoesJson: ['"O tempo está cumprido; o Reino de Deus está próximo"', '"Construam templos"', '"Fujam para o deserto"', '"Odiem os romanos"'], respostaCorreta: '"O tempo está cumprido; o Reino de Deus está próximo"' },
          { enunciado: 'O que Jesus exige como resposta ao Evangelho?', opcoesJson: ['Arrependimento e fé', 'Apenas conhecimento mental', 'Obras de caridade', 'Sacrifícios de animais'], respostaCorreta: 'Arrependimento e fé' },
          { enunciado: 'Como Jesus chamou os primeiros discípulos?', opcoesJson: ['Chamando-os para serem pescadores de homens', 'Oferecendo riquezas', 'Prometendo vida fácil', 'Por meio de cartas'], respostaCorreta: 'Chamando-os para serem pescadores de homens' }
        ]
      },
      {
        titulo: 'Aula 02: O Poder que Liberta',
        conteudoTexto: `
          <h3>A Autoridade do Cristo que Cura e Salva</h3>
          <p>No início do Evangelho de Marcos, ficamos maravilhados com a demonstração prática da autoridade de Jesus. Ele não ensinava como os escribas, baseando-se em tradições de rabinos anteriores; a Sua palavra era intrinsecamente poderosa. Quando Ele falou na sinagoga em Cafarnaum, os espíritos imundos tiveram que se sujeitar e sair. O mundo espiritual das trevas reconheceu imediatamente quem Ele era: o Santo de Deus. Isso demonstra o domínio absoluto de Cristo sobre os poderes das trevas e as opressões malignas.</p>
          <p>Logo após esse evento, Jesus demonstra Sua autoridade sobre a esfera física das enfermidades, curando a sogra de Pedro e multidões que O procuravam ao anoitecer. O relato da purificação do leproso revela o coração da graça em ação. O leproso, um excluído social e religioso, humilha-se e reconhece o poder de Cristo. Jesus, movido de íntima compaixão, estende a mão e toca no intocável, afirmando: "Quero. Seja purificado!". Ele não foi contaminado pela lepra; antes, a Sua pureza santificou e curou o homem adoecido e marginalizado.</p>
          <p>Essas ações são ilustrações vívidas daquilo que Cristo faz no campo espiritual e moral. O pecado é a nossa lepra interior, que nos afasta da presença de Deus e quebra a nossa comunhão com os irmãos. Sozinhos, somos incapazes de nos purificar ou de expulsar a corrupção que nos domina. Porém, através da fé, o toque gracioso do Filho de Deus quebra os grilhões de nosso cativeiro e nos restitui à sanidade espiritual e à comunhão, provando que o Evangelho liberta de forma abrangente e completa o ser humano.</p>
        `,
        questoes: [
          { enunciado: 'Onde ocorreu o primeiro exorcismo registrado em Marcos?', opcoesJson: ['Na sinagoga de Cafarnaum', 'No templo em Jerusalém', 'No mar da Galileia', 'No deserto'], respostaCorreta: 'Na sinagoga de Cafarnaum' },
          { enunciado: 'O que as pessoas achavam do ensino de Jesus?', opcoesJson: ['Que Ele ensinava com autoridade', 'Que era entediante', 'Que Ele era um fariseu', 'Que era igual aos escribas'], respostaCorreta: 'Que Ele ensinava com autoridade' },
          { enunciado: 'Por que Jesus curou a sogra de Pedro?', opcoesJson: ['Por compaixão e para servi-la', 'Para ganhar favores', 'Para exibir poder', 'Para que ela cozinhasse'], respostaCorreta: 'Por compaixão e para servi-la' },
          { enunciado: 'O que o leproso disse a Jesus?', opcoesJson: ['"Se quiseres, podes purificar-me"', '"Se tiveres dinheiro, me cure"', '"Sou amaldiçoado, vá embora"', '"Apenas Deus pode curar"'], respostaCorreta: '"Se quiseres, podes purificar-me"' },
          { enunciado: 'Como Jesus respondeu ao leproso?', opcoesJson: ['Movido de íntima compaixão, disse: "Quero. Seja purificado!"', 'Ele recuou com nojo', 'Ele o mandou aos sacerdotes primeiro', 'Ele ignorou o homem'], respostaCorreta: 'Movido de íntima compaixão, disse: "Quero. Seja purificado!"' }
        ]
      },
      {
        titulo: 'Aula 03: Conflitos com as Autoridades',
        conteudoTexto: `
          <h3>Misericórdia Acima do Legalismo Morto</h3>
          <p>À medida que a popularidade de Jesus cresce, a oposição dos líderes religiosos também aumenta. O conflito centraliza-se quase sempre na maneira revolucionária de Jesus entender a lei de Deus e praticar a religião. Para os fariseus, a fé se reduzia a seguir rigorosamente tradições humanas sobre a lei de Moisés — rituais exteriores que lhes traziam status e inflavam seu ego, mas que deixavam seus corações duros, sem amor ao próximo e, consequentemente, longe de Deus.</p>
          <p>A controvérsia do sábado ilustra essa dinâmica brilhantemente. Quando os discípulos colhem espigas porque estão com fome, são acusados de trabalhar. Quando Jesus vê um homem com a mão atrofiada na sinagoga, Ele decide curá-lo, provocando a fúria religiosa. Cristo ensina um princípio libertador: "O sábado foi estabelecido por causa do homem, e não o homem por causa do sábado". A lei divina é um presente para a bênção, descanso e restauração humana, e nunca deveria ser utilizada como um instrumento de opressão institucional ou controle farisaico sobre as pessoas.</p>
          <p>Esta lição é fundamental para compreendermos a espiritualidade do Reino. Deus valoriza a prática da misericórdia, do amor compassivo e da bondade muito mais do que os sacrifícios e ritos frios. A nossa santificação e prática devocional devem resultar num amor mais ativo por aqueles que sofrem ao nosso redor. Jesus se entristece profundamente ao ver o legalismo que cega o coração para a miséria alheia; e nós devemos igualmente rejeitar qualquer forma de religiosidade que coloque o seguimento de regras secundárias acima da necessidade do nosso semelhante.</p>
        `,
        questoes: [
          { enunciado: 'Por que os fariseus criticaram os discípulos no sábado?', opcoesJson: ['Porque eles colheram espigas para comer', 'Porque eles dormiram demais', 'Porque não oraram', 'Porque lutaram com guardas'], respostaCorreta: 'Porque eles colheram espigas para comer' },
          { enunciado: 'O que Jesus declarou sobre o sábado?', opcoesJson: ['O sábado foi feito por causa do homem, e não o homem por causa do sábado', 'O sábado deve ser extinto', 'O sábado é para os anjos', 'O sábado é apenas para os judeus'], respostaCorreta: 'O sábado foi feito por causa do homem, e não o homem por causa do sábado' },
          { enunciado: 'Quem Jesus curou no sábado na sinagoga?', opcoesJson: ['O homem da mão atrofiada', 'Um cego', 'Um leproso', 'A sogra de Pedro'], respostaCorreta: 'O homem da mão atrofiada' },
          { enunciado: 'Qual foi a reação de Jesus à dureza de coração dos fariseus?', opcoesJson: ['Ele olhou com ira e entristeceu-se', 'Ele riu', 'Ele pediu desculpas', 'Ele fugiu do local'], respostaCorreta: 'Ele olhou com ira e entristeceu-se' },
          { enunciado: 'O que Jesus demonstrou ser mais importante do que as regras ritualísticas?', opcoesJson: ['A misericórdia e a cura', 'A aparência pública', 'A pontualidade', 'A riqueza material'], respostaCorreta: 'A misericórdia e a cura' }
        ]
      },
      {
        titulo: 'Aula 04: Parábolas de Crescimento',
        conteudoTexto: `
          <h3>O Mistério da Semente e a Fé Confiante</h3>
          <p>O capítulo 4 de Marcos apresenta ensinamentos cruciais usando a figura do semeador e das sementes, algo altamente acessível à sociedade agrícola de Israel. A parábola exclusiva de Marcos, a "semente que cresce secretamente", oferece um profundo entendimento teológico sobre a obra de Deus. Um homem lança a semente na terra, dorme, levanta-se dia e noite, e a semente germina e cresce de um modo que ele mesmo não sabe explicar. A terra por si mesma frutifica até chegar a hora da colheita final.</p>
          <p>Isso nos revela a essência da operação da graça preveniente e salvífica. O crescimento do Reino não depende das manipulações, da força política ou da inteligência humana; é o Espírito Santo quem opera milagrosa e silenciosamente no coração das pessoas, produzindo arrependimento, convicção de pecados e o novo nascimento espiritual. O nosso papel, enquanto discípulos, é fielmente semear e pregar a Palavra de Deus em todos os lugares, e então descansar e confiar de forma absoluta que o Senhor é quem concederá o crescimento apropriado ao Seu tempo.</p>
          <p>A parábola do grão de mostarda reforça essa esperança. O Reino de Deus iniciou-se de forma minúscula, imperceptível aos poderosos do mundo — com Jesus e doze homens simples da Galileia. Porém, sua expansão é divina e irresistível, transformando vidas através dos séculos, e um dia abrigará pessoas de toda tribo e língua em Sua majestade final. Essa é a certeza encorajadora para aqueles que trabalham na obra de Deus hoje: o resultado está garantido nas mãos soberanas e amorosas do Senhor, a quem toda glória e honra pertencem para sempre.</p>
        `,
        questoes: [
          { enunciado: 'Na parábola da semente, quem faz a semente crescer?', opcoesJson: ['A terra por si mesma, pela obra de Deus', 'O agricultor', 'O governo', 'Os anjos cantando'], respostaCorreta: 'A terra por si mesma, pela obra de Deus' },
          { enunciado: 'O que a semente de mostarda representa?', opcoesJson: ['O Reino de Deus que começa pequeno e se torna grande', 'Uma árvore comum', 'O fim do mundo', 'A riqueza'], respostaCorreta: 'O Reino de Deus que começa pequeno e se torna grande' },
          { enunciado: 'Como Jesus explicava as parábolas aos Seus discípulos?', opcoesJson: ['Em particular, Ele lhes explicava tudo', 'Ele nunca explicava', 'Apenas para os fariseus', 'Ele mandava lerem os livros'], respostaCorreta: 'Em particular, Ele lhes explicava tudo' },
          { enunciado: 'O que a semente que cresce secretamente nos ensina sobre a salvação?', opcoesJson: ['Que é obra de Deus, muitas vezes imperceptível inicialmente', 'Que nós a compramos', 'Que devemos nos esforçar mais para merecê-la', 'Que ela é instantaneamente visível'], respostaCorreta: 'Que é obra de Deus, muitas vezes imperceptível inicialmente' },
          { enunciado: 'Qual é o nosso papel na semeadura?', opcoesJson: ['Espalhar a Palavra e confiar em Deus', 'Fazer a semente crescer sozinhos', 'Guardar a semente na gaveta', 'Julgar o solo antes de semear'], respostaCorreta: 'Espalhar a Palavra e confiar em Deus' }
        ]
      },
      {
        titulo: 'Aula 05: Fé no Meio das Tempestades',
        conteudoTexto: `
          <h3>Cristo é a Paz em Meio ao Caos e à Morte</h3>
          <p>O final do capítulo 4 e o capítulo 5 de Marcos apresentam Jesus dominando três formidáveis inimigos da humanidade: o caos da natureza, as enfermidades incuráveis e a própria morte. Quando os discípulos são apanhados por uma furiosa tempestade no mar, o pânico toma conta deles enquanto Jesus dorme tranquilamente na popa. O milagre de acalmar a tempestade com uma simples palavra não apenas revelou a divindade de Jesus e Seu poder criador, mas expôs a falta de fé dos discípulos, que duvidaram do amor e do cuidado do Mestre.</p>
          <p>Em seguida, Marcos narra duas histórias entrelaçadas de forma bela e emocionante. Jairo, um homem de status e importância religiosa, pede pela vida de sua filha que está prestes a morrer. No caminho, uma mulher anônima, doente há doze anos, impura perante a lei e esgotada de seus recursos financeiros, ousa tocar na veste do Mestre, acreditando silenciosamente na cura. Jesus para, a fim de restaurá-la plenamente não apenas do seu mal físico, mas de seu isolamento social, elogiando publicamente a sua fé corajosa. Para Jesus, os marginalizados têm o mesmo valor imenso que os líderes sociais proeminentes.</p>
          <p>Enquanto Ele a curava, chegou a terrível notícia de que a filha de Jairo havia falecido. A reação de Jesus foi pontual e poderosa: "Não temas, crê somente". Em ambos os casos, a fé ativa vence o desespero paralisante e o medo da morte. A graça de Deus atua naqueles que, em sua impotência, reconhecem Cristo como a única esperança. Essa é uma lição prática diária: não fomos isentados de tempestades na vida ou da perda, mas fomos garantidos de que O Senhor está no barco e tem o poder absoluto para conceder a ressurreição e a paz duradoura.</p>
        `,
        questoes: [
          { enunciado: 'O que Jesus estava fazendo quando a tempestade começou?', opcoesJson: ['Dormindo na popa do barco', 'Comendo', 'Pescando', 'Orando no monte'], respostaCorreta: 'Dormindo na popa do barco' },
          { enunciado: 'O que os discípulos perguntaram a Jesus na tempestade?', opcoesJson: ['"Mestre, não te importa que pereçamos?"', '"Você sabe nadar?"', '"Para onde estamos indo?"', '"Podemos voltar?"'], respostaCorreta: '"Mestre, não te importa que pereçamos?"' },
          { enunciado: 'O que Jesus disse a Jairo quando este soube que sua filha havia morrido?', opcoesJson: ['"Não temas, crê somente"', '"Desista, é tarde demais"', '"Chame os médicos"', '"Culpe a multidão"'], respostaCorreta: '"Não temas, crê somente"' },
          { enunciado: 'O que curou a mulher com o fluxo de sangue?', opcoesJson: ['A sua fé em Cristo', 'Um feitiço', 'A multidão empurrando', 'Os médicos'], respostaCorreta: 'A sua fé em Cristo' },
          { enunciado: 'Qual é a resposta de Cristo ao medo humano?', opcoesJson: ['Paz e encorajamento à fé', 'Mais medo', 'Julgamento severo', 'Indiferença'], respostaCorreta: 'Paz e encorajamento à fé' }
        ]
      },
      {
        titulo: 'Aula 06: A Tradição vs. O Coração',
        conteudoTexto: `
          <h3>A Verdadeira Santificação Interior</h3>
          <p>No capítulo 7 de Marcos, encontramos um dos confrontos mais definitivos sobre o que realmente significa ser puro perante os olhos de Deus. Os fariseus, apegados à tradição dos anciãos, censuram os discípulos de Jesus por comerem pão sem lavar as mãos de forma ritualística. Jesus, longe de debater minúcias litúrgicas, ataca o cerne da questão: a hipocrisia de honrar a Deus com os lábios enquanto o coração permanece distante e obstinado. Eles haviam invalidado o mandamento amoroso de Deus em favor das doutrinas fabricadas por homens.</p>
          <p>O ensino de Jesus declara enfaticamente que nenhuma sujeira exterior (como alimentos não permitidos ou mãos não lavadas) tem o poder de contaminar moralmente o homem. Em vez disso, a contaminação real procede da fonte, isto é, do interior do coração humano não regenerado. É de lá que brotam a ganância, a mentira, o adultério, a inveja, o orgulho e as más obras. Com essa declaração formidável, Jesus purifica todos os alimentos e demonstra a total insuficiência das obras exteriores para alcançar a justificação moral exigida para a comunhão com o Senhor.</p>
          <p>Isso estabelece uma base gloriosa para a compreensão da santificação cristã autêntica. De nada adianta modificarmos nosso comportamento externo para parecermos puros perante a comunidade enquanto nossas mentes estão corrompidas. O Evangelho oferece a cirurgia espiritual essencial: através do arrependimento profundo e do novo nascimento pela fé, recebemos um coração renovado, habitado e capacitado pelo Espírito Santo. A verdadeira obediência, portanto, flui organicamente do amor que nos redimiu, resultando numa santidade vibrante, transparente e verdadeira aos olhos de quem tudo sonda.</p>
        `,
        questoes: [
          { enunciado: 'Pelo que os fariseus criticavam os discípulos neste trecho?', opcoesJson: ['Por comerem com as mãos impuras (não lavadas ritualmente)', 'Por roubarem comida', 'Por falarem alto', 'Por dormirem no culto'], respostaCorreta: 'Por comerem com as mãos impuras (não lavadas ritualmente)' },
          { enunciado: 'O que Jesus disse que contamina o homem?', opcoesJson: ['O que sai de dentro, do coração', 'O que entra pela boca', 'As roupas que veste', 'O lugar onde vive'], respostaCorreta: 'O que sai de dentro, do coração' },
          { enunciado: 'O que sai do coração do homem segundo Jesus?', opcoesJson: ['Os maus pensamentos, adultérios, roubos, etc.', 'Apenas coisas boas', 'A digestão da comida', 'Sangue limpo'], respostaCorreta: 'Os maus pensamentos, adultérios, roubos, etc.' },
          { enunciado: 'Qual profeta Jesus citou contra a hipocrisia?', opcoesJson: ['Isaías ("Este povo honra-me com os lábios, mas o coração está longe")', 'Elias', 'Moisés', 'Jeremias'], respostaCorreta: 'Isaías ("Este povo honra-me com os lábios, mas o coração está longe")' },
          { enunciado: 'Onde se dá a verdadeira santificação?', opcoesJson: ['No interior, pela transformação do coração', 'No cumprimento de rituais externos', 'Na mudança de roupas', 'No isolamento em mosteiros'], respostaCorreta: 'No interior, pela transformação do coração' }
        ]
      },
      {
        titulo: 'Aula 07: O Custo do Discipulado',
        conteudoTexto: `
          <h3>O Serviço que Define a Grandeza no Reino</h3>
          <p>O capítulo 10 de Marcos lida diretamente com os equívocos dos discípulos e da sociedade sobre grandeza, poder e as exigências para seguir a Deus. O diálogo doloroso com o jovem rico mostra que o apego às riquezas materiais (o ídolo da autossuficiência e segurança terrena) era a barreira absoluta para sua salvação, ensinando-nos que a fé envolve a renúncia de tudo o que toma o lugar de Cristo em nosso coração. É impossível ganhar a vida eterna pelos próprios méritos e obras; a salvação é o milagre soberano que, segundo Jesus, é impossível aos homens, mas plenamente possível pela graça de Deus.</p>
          <p>Imediatamente a seguir, os discípulos Tiago e João revelam a mesma corrupção carnal ao pedirem os principais lugares de autoridade e honra no Reino glorioso. Eles não haviam compreendido o paradoxo revolucionário introduzido por Cristo. A grandeza secular domina e se impõe sobre os menores. No Reino de Deus, o caminho para a exaltação desce pelo vale da submissão e do esvaziamento de si. Jesus ensina categoricamente: "quem quiser ser o primeiro entre vós será servo de todos", revertendo completamente a lógica humana focada no egocentrismo competitivo e hostil.</p>
          <p>A justificação suprema dessa ética é o próprio Senhor. O Filho do Homem "não veio para ser servido, mas para servir e dar a sua vida em resgate por muitos". Nossa vocação para o serviço abnegado aos nossos irmãos e ao mundo perdido não é moralismo cansativo, mas a imitação apaixonada de um amor sacrificial que nos perdoou e comprou. Se o próprio Deus serviu os homens até a morte humilhante, nenhum de Seus verdadeiros discípulos deve considerar-se digno demais para amar, trabalhar nos bastidores, perdoar faltas e derramar sua vida a serviço da obra de restauração e paz na Terra.</p>
        `,
        questoes: [
          { enunciado: 'Quem Jesus disse que é o maior no Reino de Deus?', opcoesJson: ['Aquele que é o servo de todos', 'O mais rico', 'O mais inteligente', 'O líder político'], respostaCorreta: 'Aquele que é o servo de todos' },
          { enunciado: 'O que os discípulos Tiago e João pediram a Jesus?', opcoesJson: ['Para se assentarem um à direita e outro à esquerda de Jesus na glória', 'Para voltarem para casa', 'Dinheiro', 'Poder para curar a todos sozinhos'], respostaCorreta: 'Para se assentarem um à direita e outro à esquerda de Jesus na glória' },
          { enunciado: 'Qual é o propósito da vinda do Filho do Homem, segundo Marcos 10:45?', opcoesJson: ['Para servir e dar a Sua vida em resgate por muitos', 'Para ser servido', 'Para destruir o império romano', 'Para ficar rico'], respostaCorreta: 'Para servir e dar a Sua vida em resgate por muitos' },
          { enunciado: 'Como Jesus tratou as crianças que foram trazidas a Ele?', opcoesJson: ['Abençoou-as e disse que o Reino é dos que são como elas', 'Afastou-as porque faziam barulho', 'Ignorou-as', 'As repreendeu'], respostaCorreta: 'Abençoou-as e disse que o Reino é dos que são como elas' },
          { enunciado: 'O que é necessário para herdar a vida eterna, conforme ensinado ao jovem rico?', opcoesJson: ['Vender tudo, dar aos pobres e seguir a Cristo', 'Apenas guardar algumas leis e ser rico', 'Fazer sacrifícios de animais', 'Ler muitos livros'], respostaCorreta: 'Vender tudo, dar aos pobres e seguir a Cristo' }
        ]
      },
      {
        titulo: 'Aula 08: Entrando em Jerusalém',
        conteudoTexto: `
          <h3>O Julgamento da Religião Vazia e Infrutífera</h3>
          <p>A Entrada Triunfal em Jerusalém foi o cumprimento escatológico profético, mas executado numa impressionante manifestação de mansidão e intencionalidade. Montado humildemente em um jumentinho, símbolo de paz em oposição a um grande e imponente cavalo de guerra, Jesus se oferece abertamente como o Rei de Israel prometido pelos antigos profetas. Contudo, Ele decepcionou aqueles que esperavam uma revolução sangrenta e violenta contra Roma; o Seu propósito real envolvia uma batalha muito mais profunda contra os impérios do pecado interior, do mercantilismo e da hipocrisia.</p>
          <p>No dia seguinte, encontramos o emblemático e dramático evento da purificação do templo e a maldição da figueira infrutífera. Essas ações proféticas estão intimamente ligadas. O templo de Jerusalém, planejado pelo Senhor para ser "casa de oração para todos os povos" (incluindo os marginalizados e os gentios que buscavam a Deus), havia se transformado num rentável e ganancioso "covil de salteadores". A religião oficial tornara-se uma grande máquina de lucro que explorava os mais frágeis, negligenciando a essência da adoração e da justiça.</p>
          <p>Assim como a figueira possuía grande e vistosa folhagem, sugerindo vitalidade, mas não oferecia fruto para saciar a fome, o sistema religioso ostentava impressionantes cerimônias sem exibir frutos práticos de arrependimento, misericórdia e justiça relacional. A severa advertência permanece para a Igreja: Deus não se impressiona com os nossos templos grandiosos ou nossa elaborada liturgia de louvor, se as nossas vidas não demonstram os frutos tangíveis do Espírito Santo no nosso amor pelo próximo, integridade e fidelidade verdadeira ao nosso Senhor que nos julgou e perdoou.</p>
        `,
        questoes: [
          { enunciado: 'Em que animal Jesus montou ao entrar em Jerusalém?', opcoesJson: ['Num jumentinho', 'Num cavalo de guerra', 'Num camelo', 'Numa carruagem'], respostaCorreta: 'Num jumentinho' },
          { enunciado: 'O que a multidão gritava?', opcoesJson: ['"Hosana! Bendito o que vem em nome do Senhor!"', '"Fora Jesus!"', '"Morte ao império!"', '"Viva o rei Herodes!"'], respostaCorreta: '"Hosana! Bendito o que vem em nome do Senhor!"' },
          { enunciado: 'O que Jesus fez ao entrar no templo?', opcoesJson: ['Expulsou os que vendiam e compravam, derrubando as mesas', 'Ofereceu um sacrifício', 'Fez uma doação em dinheiro', 'Comeu uma refeição'], respostaCorreta: 'Expulsou os que vendiam e compravam, derrubando as mesas' },
          { enunciado: 'O que Jesus disse que o templo deveria ser?', opcoesJson: ['Casa de oração para todas as nações', 'Um mercado', 'Um banco', 'Um clube exclusivo'], respostaCorreta: 'Casa de oração para todas as nações' },
          { enunciado: 'Qual lição aprendemos com a figueira amaldiçoada?', opcoesJson: ['Deus espera frutos de arrependimento e fé, não apenas folhas (aparência)', 'Jesus não gostava de figos', 'Figueiras são más', 'Que devemos destruir árvores'], respostaCorreta: 'Deus espera frutos de arrependimento e fé, não apenas folhas (aparência)' }
        ]
      },
      {
        titulo: 'Aula 09: A Agonia e a Cruz',
        conteudoTexto: `
          <h3>O Sofrimento Incompreensível por Nossa Justificação</h3>
          <p>O capítulo 14 e 15 de Marcos concentra-se na dolorosa e escandalosa conclusão terrena da vida do Servo Sofredor. A história passa da traição sombria para o julgamento injusto, atingindo seu clímax sombrio no monte Gólgota. No Getsêmani, Jesus experimenta angústia profunda, confessando que Sua alma estava "profundamente triste, até a morte". Contudo, em Sua fraqueza humana, Ele nos ensina a essência vitoriosa da fé sob pressão esmagadora: a total submissão e entrega da própria vontade à sabedoria perfeita e redentora de Deus Pai.</p>
          <p>Diferente de heróis da mitologia, Jesus não encontrou glória visível e apoio humano na Sua morte. O horror da cruz é pintado por Marcos com pinceladas de intenso abandono: Ele foi traído pelos líderes de Sua nação, abandonado por Seus amigos mais íntimos que fugiram, zombado publicamente por criminosos e sentiu em Seu espírito o indescritível desamparo divino enquanto carregava na cruz as nossas iniquidades ("Deus meu, Deus meu, por que me desamparaste?"). Ali ocorreu a terrível transferência e propiciação: o Inocente recebeu toda a justa punição da Lei santa a fim de que os pecadores culpados recebessem a justificação e a paz.</p>
          <p>O brado final de Jesus culmina no rasgar do véu do santuário, demonstrando que a reconciliação do universo com o Criador foi assegurada e consumada. A ironia e a glória do relato marcano ocorrem na confissão de um centurião romano que testemunha a maneira formidável pela qual Ele expirou: "Verdadeiramente este homem era o Filho de Deus!". Somente diante do Cristo crucificado, despido de glória mundana, nosso orgulho desmorona e reconhecemos o inimaginável poder e sabedoria salvadora que jorra das feridas da graça divina que transformou a nossa terrível condenação na nossa plena justificação.</p>
        `,
        questoes: [
          { enunciado: 'Quantas vezes Jesus orou no Getsêmani pedindo que o cálice passasse?', opcoesJson: ['Três vezes', 'Uma vez', 'Sete vezes', 'Nenhuma'], respostaCorreta: 'Três vezes' },
          { enunciado: 'O que os discípulos fizeram enquanto Jesus orava?', opcoesJson: ['Dormiram', 'Oraram com Ele', 'Fugiram', 'Comeram'], respostaCorreta: 'Dormiram' },
          { enunciado: 'Qual foi o grito de Jesus na cruz?', opcoesJson: ['"Deus meu, Deus meu, por que me desamparaste?"', '"Está tudo acabado"', '"Eu venci"', '"Socorro"'], respostaCorreta: '"Deus meu, Deus meu, por que me desamparaste?"' },
          { enunciado: 'Quem foi forçado a carregar a cruz de Jesus?', opcoesJson: ['Simão, o cireneu', 'Pedro', 'João', 'Barrabás'], respostaCorreta: 'Simão, o cireneu' },
          { enunciado: 'O que o centurião romano declarou ao ver Jesus morrer?', opcoesJson: ['"Verdadeiramente este homem era Filho de Deus"', '"Ele era um criminoso"', '"Ele era fraco"', '"Acabou a rebelião"'], respostaCorreta: '"Verdadeiramente este homem era Filho de Deus"' }
        ]
      },
      {
        titulo: 'Aula 10: A Proclamação do Ressurreto',
        conteudoTexto: `
          <h3>O Triunfo que nos Envia ao Mundo</h3>
          <p>A tumba do Cordeiro não foi a palavra final; a morte não pôde retê-Lo e o sábado de desespero abriu caminho para a aurora incandescente do domingo da ressurreição. Mulheres amedrontadas tornam-se as primeiras testemunhas de que o sepulcro estava vazio e de que Jesus havia irrompido vivo dos mortos. O Evangelho não consiste num túmulo heroico que podemos visitar anualmente, mas baseia-se na realidade histórica de que Jesus Cristo vive plenamente hoje e governa de forma suprema à direita da majestade do Pai Celestial no Universo.</p>
          <p>O encerramento majestoso de Marcos (a Grande Comissão) reforça o tom prático e urgente do início. Jesus não chama os Seus discípulos a desfrutarem de um confortável isolamento espiritual na glória do ressuscitado. Ao contrário, Ele ordena imperativamente e sem ressalvas: "Ide por todo o mundo e pregai o evangelho a toda criatura". A salvação que foi poderosamente comprada a um preço terrível de sangue deve agora ser espalhada generosamente e abertamente por todos nós. Não temos o direito de esconder essa cura imerecida do resto da humanidade falida e angustiada que precisa urgentemente dela.</p>
          <p>A maravilhosa promessa que conclui a narrativa é que a missão da Igreja não se cumpre com forças ou genialidade humana. Os discípulos "saíram pregando por toda parte, cooperando com eles o Senhor e confirmando a palavra por meio de sinais". A vida abundante do cristão é uma vida missionária. Onde as boas novas são pregadas com a unção contínua do Espírito Santo e vivenciadas num genuíno serviço comunitário, a transformação de lares destruídos, as curas emocionais profundas e a salvação transformam realidades trevosas numa sublime proclamação gloriosa de que o Senhor amado e salvador ainda atua graciosamente sobre toda criatura.</p>
        `,
        questoes: [
          { enunciado: 'Quem informou as mulheres que Jesus havia ressuscitado?', opcoesJson: ['Um jovem vestido de branco (um anjo)', 'Pedro', 'Os guardas', 'O jardineiro'], respostaCorreta: 'Um jovem vestido de branco (um anjo)' },
          { enunciado: 'O que Jesus mandou pregar a toda criatura?', opcoesJson: ['O Evangelho', 'A lei judaica', 'Filosofia grega', 'Política romana'], respostaCorreta: 'O Evangelho' },
          { enunciado: 'Quais sinais Jesus disse que seguirão os que crerem?', opcoesJson: ['Expulsarão demônios, falarão novas línguas, curarão enfermos', 'Ficarão ricos e famosos', 'Não terão problemas', 'Poderão voar'], respostaCorreta: 'Expulsarão demônios, falarão novas línguas, curarão enfermos' },
          { enunciado: 'Para onde Jesus foi após falar com eles?', opcoesJson: ['Foi recebido no céu e assentou-se à direita de Deus', 'Voltou para Nazaré', 'Escondeu-se no deserto', 'Foi para Roma'], respostaCorreta: 'Foi recebido no céu e assentou-se à direita de Deus' },
          { enunciado: 'O que os discípulos fizeram em seguida?', opcoesJson: ['Sairam pregando por toda parte, cooperando com eles o Senhor', 'Foram pescar para sempre', 'Esconderam-se com medo', 'Criaram uma seita secreta'], respostaCorreta: 'Sairam pregando por toda parte, cooperando com eles o Senhor' }
        ]
      }
    ]
  },
  {
    titulo: 'Evangelho de João: A Luz e a Vida',
    descricao: 'Um mergulho profundo no Evangelho de João. Jesus é apresentado como o Verbo Divino, que nos oferece o novo nascimento e a vida eterna abundante, fundamentada no amor que transforma o crente para amar o próximo.',
    aulas: [
      {
        titulo: 'Aula 01: O Verbo se Fez Carne',
        conteudoTexto: `
          <h3>A Majestade da Encarnação do Deus Único</h3>
          <p>O prólogo de João (1:1-18) é considerado por muitos teólogos e pensadores cristãos como o mais belo e sublime tratado cristológico de toda a revelação bíblica. Em vez de iniciar sua narrativa num humilde estábulo em Belém, João recua no tempo, muito além da criação do cosmos e da fundação do universo, para a eternidade atemporal, revelando que o Verbo (Logos) não foi criado: Ele existia eternamente no íntimo de Deus e Ele mesmo é indubitavelmente o Senhor soberano sobre toda obra criada e sobre cada partícula de luz que ilumina os homens.</p>
          <p>A afirmação estarrecedora do verso 14 de que "o Verbo se fez carne e habitou entre nós" destroça para sempre a filosofia grega, que desprezava a matéria, e eleva a dignidade humana. O Deus inatingível, grandioso e perfeitamente puro entrou propositalmente no caos e na miséria das dores humanas e da vida terrena. Ele fez de nosso mundo conturbado e corrompido o Seu tabernáculo glorioso. A revelação máxima do caráter do Pai não ocorreu mediante uma vasta destruição trovejante, mas através de Jesus Cristo encarnado, "cheio de graça e de verdade", abençoando todos os que crêem em Seu Santo Nome com luz perene e insubstituível na total escuridão moral e caótica do mundo.</p>
          <p>O convite universal que o apóstolo João apresenta logo no primeiro capítulo não exige merecimento ou um impressionante currículo de obras religiosas, mas fé autêntica e confiante na pessoa adorável de Seu amado Filho, Jesus Cristo. A todos quantos O recebem honestamente, e aos que genuinamente crêem no Seu grandioso sacrifício purificador, Ele concede por meio de incondicional e maravilhosa graça preveniente, o esplêndido privilégio de serem adotados perpetuamente e eternamente como "filhos amados de Deus", inserindo-nos num relacionamento inquebrável de comunhão inesgotável com as riquezas gloriosas de um Rei amoroso.</p>
        `,
        questoes: [
          { enunciado: 'No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era...', opcoesJson: ['Deus', 'Um anjo', 'Um profeta apenas', 'Um mito'], respostaCorreta: 'Deus' },
          { enunciado: 'O que o Verbo se tornou em João 1:14?', opcoesJson: ['Carne, e habitou entre nós', 'Um espírito', 'Um livro', 'Uma nuvem'], respostaCorreta: 'Carne, e habitou entre nós' },
          { enunciado: 'A todos os que o receberam, Deus deu o poder de...', opcoesJson: ['Serem feitos filhos de Deus', 'Ficarem ricos', 'Comandarem exércitos', 'Nunca morrerem fisicamente'], respostaCorreta: 'Serem feitos filhos de Deus' },
          { enunciado: 'Como João Batista descreve Jesus?', opcoesJson: ['O Cordeiro de Deus que tira o pecado do mundo', 'Um rei humano poderoso', 'Um líder rebelde', 'Apenas um rabino sábio'], respostaCorreta: 'O Cordeiro de Deus que tira o pecado do mundo' },
          { enunciado: 'O que a graça e a verdade vieram trazer por meio de Jesus?', opcoesJson: ['A revelação plena de Deus e salvação', 'Uma nova lista de regras rígidas', 'Conhecimento filosófico apenas', 'A destruição dos inimigos'], respostaCorreta: 'A revelação plena de Deus e salvação' }
        ]
      },
      {
        titulo: 'Aula 02: O Novo Nascimento',
        conteudoTexto: `
          <h3>O Milagre Necessário da Regeneração</h3>
          <p>O capítulo 3 do Evangelho de João detalha um intrigante encontro noturno, longe de curiosos, entre Jesus e o erudito Nicodemos, que era uma autoridade incontestável no complexo sistema religioso dos judeus de sua época. Nicodemos representava tudo o que se entendia por moralidade extrema e piedade meticulosa em Israel. Contudo, Jesus declara inequivocamente e surpreendentemente que nem a vasta instrução teológica nem as impressionantes obras cerimoniais exteriores eram suficientes para alguém provar das maravilhas perenes do Seu reino: "Importa-vos nascer de novo".</p>
          <p>O novo nascimento não consiste num aprimoramento filosófico do intelecto humano ou na elaborada adequação moral e superficial das ações que cometemos publicamente. Trata-se de uma regeneração drástica e sobrenatural da nossa natureza profundamente pecaminosa que outrora habitava cativa; uma transformação espiritual e fundamental que só pode ser infundida soberanamente pela poderosa agência divina do amoroso Espírito Santo de Deus no coração. Assim como nós fomos fisicamente e dolorosamente gerados do ventre materno, necessitamos renascer invencivelmente e gloriosamente sob a operação vivificadora de uma graça divina infalível e libertadora.</p>
          <p>Este majestoso ensino culmina e encontra a sua maior expressão na afirmação incomparável que fundamenta toda e qualquer doutrina saudável da nossa adoração e gratidão imerecida: "Porque Deus amou ao mundo de tal maneira...". A origem e a inabalável motivação da expiação em prol de todas as criaturas destituídas de valor é o ilimitado e imensurável amor do Pai Celestial. Ele não nos entregou a nossa amarga e justa condenação eterna com furiosa indiferença, mas sacrificialmente enviou o próprio Amado Filho para propiciar nossos crimes repugnantes na hedionda cruz, para que tivéssemos abundantemente salvação, resgate inestimável e comunhão diária inesgotável em glória radiante e eterna nos céus, justificados inteiramente por essa incompreensível graça redentora.</p>
        `,
        questoes: [
          { enunciado: 'Quem foi encontrar Jesus de noite?', opcoesJson: ['Nicodemos, um fariseu', 'Pedro', 'Pilatos', 'Herodes'], respostaCorreta: 'Nicodemos, um fariseu' },
          { enunciado: 'O que Jesus disse que era necessário para ver o Reino de Deus?', opcoesJson: ['Nascer de novo', 'Estudar muito a Lei', 'Dar muito dinheiro', 'Fazer jejum constante'], respostaCorreta: 'Nascer de novo' },
          { enunciado: 'O que significa nascer da água e do Espírito?', opcoesJson: ['Uma purificação e renovação espiritual vinda de Deus', 'Apenas batismo nas águas', 'Nascer fisicamente', 'Tornar-se invisível'], respostaCorreta: 'Uma purificação e renovação espiritual vinda de Deus' },
          { enunciado: 'O que diz João 3:16?', opcoesJson: ['Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito...', 'Deus apenas amou os judeus...', 'Deus criou o mundo e o abandonou...', 'Deus condena o mundo...'], respostaCorreta: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito...' },
          { enunciado: 'Deus enviou o Seu Filho ao mundo para...', opcoesJson: ['Para que o mundo fosse salvo por Ele', 'Para condenar o mundo', 'Para observar o sofrimento', 'Para criar uma nova religião'], respostaCorreta: 'Para que o mundo fosse salvo por Ele' }
        ]
      },
      {
        titulo: 'Aula 03: Água Viva e o Pão da Vida',
        conteudoTexto: `
          <h3>A Plena Satisfação Encontrada Exclusivamente em Cristo</h3>
          <p>O maravilhoso quarto capítulo ilustra um escandaloso encontro social, político e religioso sem paralelo entre Jesus e uma marginalizada mulher samaritana de má fama junto ao poço de Jacó, que rompia todas as hostilidades étnicas e machistas de sua época e contexto sócio-cultural, enfatizando abertamente o universalismo incrivelmente transcultural da redenção promovida por Cristo em toda a sua sublime amplitude para qualquer alma corrompida. Ela buscava rotineiramente sua porção de água em baldes rústicos todos os longos dias ensolarados, numa incessante rotina de cansaço sem alcançar satisfação para o profundo vazio existencial de fracassos e dores de sua árida alma desesperançosa e entristecida.</p>
          <p>O amado Mestre rompe esse cansativo ciclo oferecendo-lhe bondosamente a divina Água Viva — a inesgotável manifestação da pura graça e da ativa presença vivificante do admirável Espírito Santo — que prometia saciar eterna e milagrosamente a angústia desesperadora de rejeição que ela abrigava nas ruínas de seu sofrido eu orgulhoso e desapontado com todas as vaidades fugazes de seus inúmeros maridos e ilusões fracassadas, garantindo um perene e contínuo jorrar transformador a brotar em seu intelecto e nas atitudes morais retificadas perante o soberano reino celestial.</p>
          <p>Mais adiante no inspirador sexto capítulo, Jesus apresenta de maneira inesquecível outro sublime milagre: a expansiva e majestosa multiplicação de minúsculos e insuficientes pães para aliviar a exaustiva multidão faminta nas planícies verdejantes da deserta Galileia, autodeclarando-se logo a seguir sem titubear "Eu Sou o Pão da Vida" perante judeus chocados por suas declarações de exclusividade; advertindo vigorosamente que buscar satisfazer ansiedades fúteis com efêmeras e vãs possessões terrenas jamais preencheria o profundo desespero e infortúnio das criaturas moribundas. Somente em contínua e apaixonada submissão a Ele, experimentamos abundantemente a nutrição libertadora de perdão gracioso que vitaliza verdadeiramente até o último e abençoado dos crentes mortais a prosseguir e nunca perecer na glória final e majestática de Sua santa adoração.</p>
        `,
        questoes: [
          { enunciado: 'Com quem Jesus conversou no poço de Jacó?', opcoesJson: ['Com uma mulher samaritana', 'Com Maria Madalena', 'Com Nicodemos', 'Com um soldado romano'], respostaCorreta: 'Com uma mulher samaritana' },
          { enunciado: 'O que Jesus ofereceu à mulher samaritana?', opcoesJson: ['A Água Viva', 'Um novo cântaro', 'Dinheiro', 'Perdão de dívidas'], respostaCorreta: 'A Água Viva' },
          { enunciado: 'O que acontece com quem bebe da água que Jesus dá?', opcoesJson: ['Nunca mais terá sede eternamente', 'Ficará rico', 'Nunca sentirá dor física', 'Será famoso'], respostaCorreta: 'Nunca mais terá sede eternamente' },
          { enunciado: 'Como os verdadeiros adoradores adorarão o Pai?', opcoesJson: ['Em espírito e em verdade', 'Apenas no templo em Jerusalém', 'Apenas no monte Gerizim', 'Com sacrifícios de animais'], respostaCorreta: 'Em espírito e em verdade' },
          { enunciado: 'Como Jesus se define após a multiplicação dos pães?', opcoesJson: ['"Eu sou o pão da vida"', '"Eu sou o pão físico"', '"Eu sou um anjo"', '"Eu sou Elias"'], respostaCorreta: '"Eu sou o pão da vida"' }
        ]
      },
      {
        titulo: 'Aula 04: A Luz do Mundo',
        conteudoTexto: `
          <h3>Iluminando a Escuridão e Quebrando Nossas Cadeias</h3>
          <p>Na sequência do ensino maravilhoso no agitado templo durante os calorosos festejos festivos na bela cidade santa de Jerusalém (no esplêndido capítulo oito), Jesus intervém drasticamente para resgatar graciosa e milagrosamente da brutal e desumana sentença de pedrejamento uma desolada mulher apanhada em repulsivo ato vergonhoso de adultério por parte de cruéis acusadores legalistas focados apenas em Sua controversa queda política e não possuíam o mínimo traço sensível de arrependimento moral por si próprios em suas indevidas consciências sombrias de soberba farisaica desalmada.</p>
          <p>O irrefutável e silencioso ato de escrever na poeira impura os fez subitamente debandar envergonhados sob atenta repreensão interior de suas evidentes transgressões não assumidas contra as grandiosas leis espirituais universais da imaculada divindade; Jesus confere o maravilhoso perdão salvador declarando sua notável misericórdia à ex-condenada, convidando-a instantaneamente a abandonar totalmente sua repugnante vida promíscua pecaminosa para ser iluminada progressiva e santificadamente, evidenciando formidavelmente a suprema autodeclaração majestosa profética que logo Ele proferiu inconteste à nação endurecida para sempre: "Eu sou a formidável luz esplendorosa do mundo".</p>
          <p>Essa profunda revelação libertadora não apenas desmascara incontestavelmente nossas intenções corrompidas ocultas ou o império das trevas perversas mas oferece incondicional e grandemente a verdadeira purificação regenerativa, ensinando assertivamente a incalculável bênção de que quem genuinamente persevera em Seus eternos ensinamentos abençoados provará o glorioso prêmio de ser plenamente liberto das tenebrosas escravidões interiores opressoras, permitindo-nos vivenciar abundantemente o milagre de perdoar os ofensores injustos, suportar injúrias contumazes de coração tranquilo e trilhar alegre e pacientemente no incansável itinerário da vida divina celestial glorificada pela justiça.</p>
        `,
        questoes: [
          { enunciado: 'O que Jesus disse àqueles que queriam apedrejar a mulher adúltera?', opcoesJson: ['"Aquele que dentre vós está sem pecado seja o primeiro que atire pedra contra ela"', '"Apedrejem-na, pois é a Lei"', '"Eu atirarei a primeira pedra"', '"Soltem-na em segredo"'], respostaCorreta: '"Aquele que dentre vós está sem pecado seja o primeiro que atire pedra contra ela"' },
          { enunciado: 'O que Jesus declarou sobre si mesmo em João 8?', opcoesJson: ['"Eu sou a luz do mundo"', '"Eu sou um legislador"', '"Eu sou um escravo"', '"Eu sou um anjo de luz"'], respostaCorreta: '"Eu sou a luz do mundo"' },
          { enunciado: 'O que acontecerá a quem seguir a Luz do mundo?', opcoesJson: ['Não andará em trevas, mas terá a luz da vida', 'Ficará cego fisicamente', 'Será odiado pelos anjos', 'Perderá a salvação'], respostaCorreta: 'Não andará em trevas, mas terá a luz da vida' },
          { enunciado: 'Jesus diz: "E conhecereis a verdade, e a verdade vos..."', opcoesJson: ['Libertará', 'Aprisionará', 'Confundirá', 'Entristecerá'], respostaCorreta: 'Libertará' },
          { enunciado: 'De que o Filho de Deus nos liberta?', opcoesJson: ['Da escravidão do pecado', 'Das leis romanas', 'Do trabalho duro', 'De pagar impostos'], respostaCorreta: 'Da escravidão do pecado' }
        ]
      },
      {
        titulo: 'Aula 05: O Bom Pastor',
        conteudoTexto: `
          <h3>O Indescritível Cuidado Sacrificial Pelas Ovelhas Indefesas</h3>
          <p>A grandiosa narrativa emblemática e tocante do singular capítulo dez do Evangelho apostólico joanino desenvolve o sublime entendimento de uma imensurável intimidade de contínua fidelidade que existe miraculosamente e de maneira profundamente enraizada e celestial entre Jesus e todos aqueles valiosos crentes comprados pela graça. Jesus contrasta explicitamente o medroso "mercenário" — um apático falso líder egoísta que covardemente ignora o inestimável valor de preservação do rebanho exausto e foge sorrateiramente abandonando as desesperadas vítimas nos ferozes ataques lupinos por interesses gananciosos efêmeros — com Ele mesmo, o esplêndido Salvador majestoso de inigualável empatia e sacrifício devocional impecável que amorosamente dá totalmente a Sua própria inestimável vida pelas confusas ovelhas desgarradas na solidão conturbada.</p>
          <p>Esse tocante cuidado divino contínuo e extraordinário reflete a grandiosa doutrina do inexorável livre-arbítrio em íntima associação abençoada à firme preservação salvífica gloriosamente operada através dos méritos irrepreensíveis de Cristo ressurreto: o sacrifício na cruz maldita não foi sob nenhuma circunstância uma terrível tragédia extorquida do impotente Messias aprisionado, e sim a formidável dedicação proativa, plenamente voluntária de imenso escopo inescrutável ("ninguém infalivelmente arranca e confisca a minha vida de mim perante a força do universo inteiro imposto; pelo contrário, eu majestática e soberanamente a consagro para redenção"), provendo abundantemente segurança perpétua insuperável e provisão graciosa e imerecida contra forças infernais nefastas.</p>
          <p>A promessa estonteante inabalável dEle repousa tranquilizadoramente no conhecimento pleno inconfundível de que as frágeis e imperfeitas ovelhas escutam distintamente Sua acalentadora, gentil e firme voz acolhedora em meio a todo estrondoso clamor secular perturbador deste barulhento planeta pecador. Pertencemos invariavelmente ao Soberano supremo cuidador universal; Ele zelosamente afirma com imutável autoridade imensurável que nós jamais padeceremos perecendo em perdição fatal na sombria abóbada dos esquecidos infernais enquanto perseveramos intimamente firmados confiantemente nEle: nenhuma cruel tentativa esmagadora, inominável criatura espiritual satânica hostil ou vil sedução material passageira poderá arrebatar e arrancar-nos trágica e desesperadamente de Suas invencíveis, carinhosas e misericordiosas mãos divinas eternas amparadoras cheias de inconteste e radiante perdão infinito inesgotável para sempre!</p>
        `,
        questoes: [
          { enunciado: 'Como Jesus descreve a diferença entre o Bom Pastor e o mercenário?', opcoesJson: ['O Bom Pastor dá a vida pelas ovelhas; o mercenário foge quando vê o lobo', 'O mercenário ama mais as ovelhas', 'Eles são iguais', 'O Pastor cobra caro'], respostaCorreta: 'O Bom Pastor dá a vida pelas ovelhas; o mercenário foge quando vê o lobo' },
          { enunciado: 'O que o ladrão vem fazer, segundo Jesus?', opcoesJson: ['Roubar, matar e destruir', 'Apenas pedir alimento', 'Visitar as ovelhas', 'Brincar com as ovelhas'], respostaCorreta: 'Roubar, matar e destruir' },
          { enunciado: 'Qual é o propósito de Jesus ao vir?', opcoesJson: ['Para que tenham vida, e a tenham com abundância', 'Para julgar todos imediatamente', 'Para se tornar um político', 'Para que todos sofram'], respostaCorreta: 'Para que tenham vida, e a tenham com abundância' },
          { enunciado: 'Como as ovelhas reconhecem o Pastor?', opcoesJson: ['Elas conhecem a sua voz', 'Pelo seu cajado dourado', 'Pelas suas roupas', 'Pelo seu perfume'], respostaCorreta: 'Elas conhecem a sua voz' },
          { enunciado: 'O que Jesus afirma sobre a segurança de Suas ovelhas?', opcoesJson: ['"Ninguém as arrebatará da minha mão"', '"Elas se perderão facilmente"', '"O lobo comerá algumas"', '"Elas fugirão no inverno"'], respostaCorreta: '"Ninguém as arrebatará da minha mão"' }
        ]
      },
      {
        titulo: 'Aula 06: A Ressurreição e a Vida',
        conteudoTexto: `
          <h3>Poder e Autoridade Absoluta Sobre a Morte Final do Homem</h3>
          <p>O fenomenal milagre incomparável do despertamento estrondoso que irrompeu de Betânia durante a chocante e desoladora ressurreição pública de um decrépito defunto Lázaro constitui o sétimo e monumental clímax formidável insubstituível antes das dramáticas narrativas do inescrupuloso complô fúnebre orquestrado no temido Gólgota por enraivecidos sinédrios judeus enfurecidos. O profundo lamento desconsolado em prantos das sofridas irmãs amadas provam incontestavelmente que mesmo a admirável caminhada íntima diária na devoção submissa da genuína vida piedosa santificada não oferece invulnerabilidade impenetrável ou inatingível isenção apática imune isenta das inevitáveis separações amargas temporais inenarráveis de perdas humanas angustiantes de corações esfacelados chorosos que flagelam e corroem todas as pessoas universalmente e implacavelmente sem dó diariamente.</p>
          <p>Não obstante à desumana dor da perda mortificante desoladora e contagiante comoção da sepultura sombria que causou compadecidos lamentos de choro e comoventes suspiros lacrimosos no indescritível compassivo e solidário Cristo sensível observador, Seu ensino deslumbrante inconteste brilha e desponta magistralmente no momento trágico fúnebre quando bravamente anuncia com autoridade soberana cósmica formidável de onipotente criador formador incriado atemporal que não Se classifica apenas um grandioso e formidável dispensador e doador inigualável do inefável milagre vital reanimador corpóreo passageiro: Jesus desdobra explicitamente majestosamente que Ele pròpriamente consolida indiscutivelmente o singular e eterno sentido da existência duradoura plena imarcescível suprema incólume da ressurreição divina redentora sem limites: "Eu sou a formidável e invencível Ressurreição vivificante e a inabalável inesgotável Vida esplendorosa!"</p>
          <p>A extraordinária ordem impositiva, tonitruante e irrevogável — bradada imperiosamente: "Lázaro, vem desimpedidamente para fora incondicionalmente!" — reverbera incessantemente de geração a geração retumbando aos fracos seguidores amedrontados pela transitoriedade física desesperadora com inesgotável consolo formidável libertador assegurando e afiançando resolutamente a inerrante firme certeza perene divinal indestrutível sem falha inescrutável. Na infalível obra graciosa daquele amável Salvador sacrifical misericordioso incansável bendito intercessor perfeitíssimo soberanamente amparador sustentador, a nossa indesejada pavorosa agonia final existencial perecível da carne sucumbida na mortalha não se converte amargamente no melancólico fim inóspito apagado impiedoso trágico, mas assombrosamente inaugura auspiciosamente gloriosamente triunfantemente uma esplêndida e jubilosa promessa vívida e segura perene indescritível perpétua de vida indissolúvel imensuravelmente gloriosa santificada regozijante celestial imortal rediviva ressurreta incalculável sem limites com Deus em abundância excelsa celestial incontestável!</p>
        `,
        questoes: [
          { enunciado: 'Quem era o amigo de Jesus que adoeceu e morreu?', opcoesJson: ['Lázaro', 'Pedro', 'João Batista', 'Tomé'], respostaCorreta: 'Lázaro' },
          { enunciado: 'O que Jesus declarou a Marta?', opcoesJson: ['"Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá"', '"Cheguei tarde demais"', '"A morte é o fim de tudo"', '"Ele dorme eternamente"'], respostaCorreta: '"Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá"' },
          { enunciado: 'Qual foi a reação de Jesus ao ver as pessoas chorando?', opcoesJson: ['Jesus chorou', 'Jesus riu do choro deles', 'Jesus os repreendeu', 'Jesus foi embora'], respostaCorreta: 'Jesus chorou' },
          { enunciado: 'Como Jesus chamou Lázaro do túmulo?', opcoesJson: ['"Lázaro, vem para fora!"', '"Acorde, Lázaro!"', '"Anjos, tirem ele!"', '"Desperta, amigo!"'], respostaCorreta: '"Lázaro, vem para fora!"' },
          { enunciado: 'O que este milagre nos ensina sobre Jesus?', opcoesJson: ['Que Ele tem poder absoluto sobre a morte física e espiritual', 'Que Ele era um curandeiro', 'Que Ele chegou tarde', 'Que Lázaro apenas desmaiou'], respostaCorreta: 'Que Ele tem poder absoluto sobre a morte física e espiritual' }
        ]
      },
      {
        titulo: 'Aula 07: O Novo Mandamento e o Lavar dos Pés',
        conteudoTexto: `
          <h3>A Prática da Humildade e a Supremacia do Amor</h3>
          <p>Ao entramos no majestoso e íntimo cenáculo sagrado descrito no formidável capítulo treze do comovente e intenso Evangelho joanino amado apostólico consolador orientador incansável, testemunhamos extasiados maravilhados impressionados chocados uma das mais profundas escandalosas inesquecíveis formidáveis subversões estonteantes contundentes desafiadoras inegáveis e revolucionárias jamais concebidas proferidas declaradas efetuadas praticadas observadas visualizadas exemplificadas perante a embaraçada humanidade corrompida. O Soberano inconteste Criador do cosmo grandioso amarra humildemente uma simples toalha singela utilitária serviçal modesta desgastada ao Seu cinto como autêntico modesto desprezível empregado diarista de escalão desvalorizado e escandalosamente inicia o procedimento desconcertante imerecido e desproposital inconcebível lavatório manual da sujeira poeirenta calcificada asquerosa acumulada diariamente nos pés dos atordoados e confusos embasbacados paralisados discípulos calados silentes boquiabertos envergonhados constrangidos inebriados inativos incrédulos consternados e apreensivos. Esta lição prática destruía permanentemente de forma arrasadora contundente a soberba religiosa inflada pecaminosa orgulhosa enaltecida.</p>
          <p>Quando resiste indignado teimoso impetuoso resistente precipitado confuso equivocado incrédulo ignorante temeroso amedrontado assustado, o apóstolo impetuoso incisivo reativo vacilante amedrontado perplexo Pedro recebe uma advertência amorosa graciosa indispensável rigorosa claríssima firme inconteste inegável do amado Salvador bendito perdoador compassivo piedoso bondoso meigo terno purificador: de que a permanente submissão sincera incontestável inquestionável constante à misteriosa e graciosa providência divina purificadora santificadora consoladora restauradora edificadora reparadora transformadora perdoadora renovadora da inigualável encarnação da imerecida lavagem misericordiosa espiritual constante é o imperativo pressuposto absoluto indispensável fundamental elementar basilar irrefutável e indispensável para garantir manter sustentar e abrigar a inviolável indestrutível autêntica e inquebrável genuína vital comunhão sincera inesgotável divina maravilhosa santificadora pacífica bendita indissociável plena gloriosa inseparável perene eterna com o Soberano supremo e indizível amoroso Senhor amado redentor inconteste irrepreensível imutável.</p>
          <p>Toda a grandiosa inconteste impecável teologia monumental da inexorável salvação imerecida imarcescível incondicional formidável desdobra-se obrigatoriamente inexoravelmente indissoluvelmente sem equívoco algum no imperativo de um "Novo Mandamento incontornável insubstituível": o imperativo e impositivo dever sagrado e a vocação devocional inescapável prioritária obrigatória divina inquestionável irrefutável de amar abnegadamente incondicionalmente sacrificialmente puramente intensamente generosamente perfeitamente sinceramente os nossos amados e difíceis irmãos queixosos limitados conturbados fracos desgastados incompreendidos da mesma exata insondável profunda incompreensível magnífica extraordinária esplêndida maneira maravilhosa divina perfeita que Ele graciosamente sem reservas esvaziando-se totalmente de si maravilhosamente heroicamente nos amou e perdoou primeiro graciosamente antecipadamente soberanamente perfeitamente em imensurável medida na pavorosa sangrenta execrável e triunfante dolorosa majestosa bendita e solitária abnegada abençoada cruz redentora de formidável e eterna ressurreição santificada majestática esplendorosa invencível inigualável vitoriosa gloriosa inescrutável sem igual amorosa inefável divina propiciação salvífica perene!</p>
        `,
        questoes: [
          { enunciado: 'O que Jesus fez aos discípulos na última ceia para dar exemplo de humildade?', opcoesJson: ['Lavou os pés dos discípulos', 'Serviu-lhes uma refeição farta', 'Deu-lhes coroas de ouro', 'Recusou-se a comer com eles'], respostaCorreta: 'Lavou os pés dos discípulos' },
          { enunciado: 'O que Jesus respondeu quando Pedro recusou que Lhe lavasse os pés?', opcoesJson: ['"Se eu não te lavar, não tens parte comigo"', '"Tudo bem, você está limpo"', '"Então lave os meus"', '"Vou embora"'], respostaCorreta: '"Se eu não te lavar, não tens parte comigo"' },
          { enunciado: 'Qual é o Novo Mandamento que Jesus deu?', opcoesJson: ['"Que vos ameis uns aos outros, assim como eu vos amei"', '"Que guardeis o sábado"', '"Que deem mais ofertas"', '"Que orem três vezes ao dia"'], respostaCorreta: '"Que vos ameis uns aos outros, assim como eu vos amei"' },
          { enunciado: 'Como o mundo reconhecerá os discípulos de Cristo?', opcoesJson: ['Pelo amor que tiverem uns aos outros', 'Pelos seus milagres', 'Pelas suas roupas e templos', 'Pelos discursos elaborados'], respostaCorreta: 'Pelo amor que tiverem uns aos outros' },
          { enunciado: 'Qual atitude Jesus ensinou com o lavar dos pés?', opcoesJson: ['Serviço, humildade e amor sacrificial', 'Autoritarismo', 'Limpeza física exagerada', 'Submissão cega'], respostaCorreta: 'Serviço, humildade e amor sacrificial' }
        ]
      },
      {
        titulo: 'Aula 08: O Caminho, a Verdade e a Vida',
        conteudoTexto: `
          <h3>Conforto Celestial e a Promessa Infalível do Bendito Espírito</h3>
          <p>As majestosas tocantes formidáveis e inigualáveis reconfortantes encorajadoras profundas amorosas comoventes e insondáveis doces e inefáveis profundíssimas palavras graciosas de infinito consolo celestial divino indescritível inabalável inesgotável pleno perene divino infinito irrestrito imensurável inescrutável proferidas ternamente no esplêndido memorável inesquecível e imortalizado capítulo catorze apostólico joanino amado majestático sagrado inspirado foram majestosamente declaradas imperiosamente reveladas soberanamente afetuosamente em resposta formidável majestática amorosa paciente atenciosa imediata perfeita sublime perfeitíssima e soberanamente acolhedora e pacífica compassiva confortante e acolhedora amorosamente providencial aos corações atribulados medrosos confusos entristecidos perturbados desesperados desolados e amedrontados temerosos aterrorizados aterrorizantes desoladores e profundamente temerosos abatidos desorientados chorosos confusos ansiosos e dolorosamente e irremediavelmente paralisados estupefatos incrédulos chocados dos seus limitados temerosos covardes inconstantes incompreensíveis frágeis impotentes imperfeitos falhos limitadíssimos pequeninos e desamparados discípulos incrédulos amedrontados desesperançados que anteviam pavorosamente assustados temerosamente ansiosamente desoladoramente com dor e pânico o fim doloroso deprimente desesperançoso triste trágico fúnebre tenebroso mortal desolador angustiante sombrio e cruel fatídico martírio na terrível humilhante inesquecível impiedosa opressora odiosa aterrorizante covarde assustadora iníqua violenta e indescritível horrenda assustadora iminente inesquecível desumana covarde inesquecível infame inigualável e infame brutal desumana tenebrosa asquerosa iminente assustadora vergonhosa execução cruz fatal da sua separação trágica da crucifixão abominável inominável perversa assassina mortífera excruciante inaceitável infamante e desprezível maléfica iníqua tenebrosa sombria macabra atroz maldita e insuportável horrível inominável infame pavorosa execrável solitária inigualável opressora deprimente odiosa e torturante sangrenta.</p>
          <p>Foi exatamente gloriosamente majestosamente consoladoramente e invencivelmente vitoriosamente e majestosamente afirmativamente nesse profundo abismo tenebroso de desesperador luto incompreensível angústia formidável que a declaração maravilhosa inescrutável sublime perfeita indescritível soberana esplendorosa exultante inigualável resplandeceu magnificamente radiante vitoriosa invencível poderosa e imutável majestosa resplandecente gloriosa inegável incontestável magistral redentora consoladora majestática sublime vitoriosa irrefutável indestrutível suprema gloriosa pacífica e imbatível irrevogável soberana incontestável divinal retumbante salvífica redentora insuperável incomparável bendita absoluta amorosa redentora eterna irrefutável e infalível indubitável: "Eu sou inquestionavelmente o único maravilhoso esplêndido e único verdadeiro singular majestático absoluto Caminho redentor imaculado, e a plena e perene gloriosa e libertadora e sublime e santificadora imutável gloriosa indestrutível divina e insubstituível Verdade divina, e a inesgotável poderosa abundante vitoriosa eterna resplandecente inextinguível majestosa triunfal perene grandiosa e maravilhosa bendita formidável santa imorredoura divina e abençoadora Vida redimida; ninguém infalivelmente sem exceção alguma no inescrutável cosmos chega vitoriosamente perdoadamente divinamente redimido aos puros e divinos braços celestiais imarcescíveis misericordiosos celestes paternos consoladores abraços redentores amorosos santificadores do amoroso santo benigno majestático perfeito gracioso adorável compassivo afetuoso glorioso magnânimo Pai senão unicamente divina redentoramente misericordiosamente miraculosamente graciosamente invariavelmente perdoadoramente purificadoramente santificadoramente mediante inteiramente graciosamente redentoramente amorosamente salvificamente exclusivamente incondicionalmente a minha própria sagrada e imaculada e gloriosa perfeita obra sacrifical expiatória substitutiva vicária propiciatória e redentora purificadora amorosa graciosa soberana e perfeitíssima e graciosa!"</p>
          <p>E a inexorável imensurável grandiosa inestimável inesquecível divinal confortante amorosa formidável indescritível esplêndida doce reconfortante admirável maravilhosa sublime promessa indestrutível majestática grandiosa inabalável celestial da indizível perene magnífica majestosa abençoadora vivificante libertadora poderosa santa transformadora indestrutível infalível graciosa poderosa regeneradora majestosa sobrenatural formidável indizível inescrutável e imarcescível perpétua contínua santificadora unção do divino esplêndido sublime amável Consolador glorioso magnífico Consolador purificador intercessor fiel eterno santificador consolidador perfeito Santo e inesgotável amável pacificador poderoso Espírito Santo sela maravilhosamente e gloriosamente redentoramente soberanamente invencivelmente magistralmente com indubitável divinal triunfal amorosa graciosa vitoriosa resplandecente santificadora eterna inconteste imensurável perene pacífica indestrutível esplendorosa inquebrantável infalível e grandiosa divina celestial graciosa garantia majestosa perene de que em toda a infindável tribulante angustiante solitária hostil cruel amedrontadora desoladora penosa árdua e laboriosa confusa complexa esgotante opressora desafiadora inóspita inebriante e caótica conturbada efêmera sofrível terrena mortal imperfeita trágica perigosa instável hostil adversa corrompida jornada terrestre cristã nós cristãos salvos lavados redimidos justificados chamados justificados agraciados santificados perdoados vocacionados separados libertos ungidos santificados reconciliados eleitos adotados abençoados felizes perdoados não caminhamos peregrinamos lutamos resistimos combatemos avançamos perseveramos trabalhamos suportamos sobrevivemos jamais absolutamente jamais nunca em tempo algum de modo algum irrevogavelmente em nenhum momento indubitavelmente inegavelmente em solidão solitária triste desesperada vazia sombria distante esquecida abandonada desamparada desolada impotente ignorada frágil esquecida largada miserável desoladora aterrorizante orfandade opressiva fria angustiada amarga fria sombria gélida desorientada terrível funesta frágil amarga, mas abundantemente amparados protegidos guardados envoltos nutridos fortalecidos guarnecidos cuidados mantidos encorajados preservados blindados consolados iluminados reanimados vivificados capacitados instruídos consolados acalentados resgatados socorridos envolvidos reanimados consolados dirigidos acalentados inspirados renovados revigorados sustentados direcionados perdoados perenemente inesgotavelmente transbordantemente vitoriosamente gloriosamente continuamente diariamente amorosamente zelosamente pacientemente graciosamente triunfantemente compassivamente bondosamente ternamente gloriosamente pela gloriosa divinal invencível divina infinita adorável santa imensurável bendita formidável indescritível imutável poderosa pacífica celestial invisível onipresente amável imensurável compassiva majestosa amorosa santificadora protetora e onipotente misericordiosa presença divina de majestade paz invencível divina inconteste majestática indestrutível paz celeste sublime consoladora eterna divina e infinita!</p>
        `,
        questoes: [
          { enunciado: 'Como Jesus respondeu à pergunta de Tomé sobre o caminho?', opcoesJson: ['"Eu sou o caminho, e a verdade e a vida; ninguém vem ao Pai, senão por mim"', '"Siga o seu coração"', '"Procure um mapa"', '"Todas as religiões são boas"'], respostaCorreta: '"Eu sou o caminho, e a verdade e a vida; ninguém vem ao Pai, senão por mim"' },
          { enunciado: 'Quem Jesus prometeu enviar para estar com os discípulos para sempre?', opcoesJson: ['O Consolador, o Espírito da verdade', 'Um novo profeta terrestre', 'Moisés', 'O arcanjo Miguel'], respostaCorreta: 'O Consolador, o Espírito da verdade' },
          { enunciado: 'O que o Espírito Santo fará na vida do crente?', opcoesJson: ['Ensinará todas as coisas e lembrará o que Jesus disse', 'Dará riquezas', 'Evitará problemas e perseguições', 'Trará condenação apenas'], respostaCorreta: 'Ensinará todas as coisas e lembrará o que Jesus disse' },
          { enunciado: 'O que significa amar a Jesus, segundo Suas próprias palavras?', opcoesJson: ['Guardar os Seus mandamentos', 'Dizer que O ama', 'Cantar louvores alto', 'Ter sentimentos emocionais apenas'], respostaCorreta: 'Guardar os Seus mandamentos' },
          { enunciado: 'Qual paz Jesus deixa com os Seus?', opcoesJson: ['Uma paz que o mundo não pode dar, a paz divina', 'Paz política no império', 'Paz sem problemas terrenos', 'Ausência de inimigos'], respostaCorreta: 'Uma paz que o mundo não pode dar, a paz divina' }
        ]
      },
      {
        titulo: 'Aula 09: A Videira Verdadeira',
        conteudoTexto: `
          <h3>A Comunhão Vitalícia Produtiva Frutífera e Purificadora e Transformadora Constante Abundante Diária Santificadora Essencial Permanente Amorosa Interdependente Bendita Salvífica e Restauradora e a Absoluta Necessidade Imperativa da Permanência Submissa Amorosa Constante Rendida Constante Fiel e Adoradora em Cristo</h3>
          <p>O capítulo formidável quinze maravilhoso inspirador esplêndido consolador amável belíssimo majestático glorioso apostólico insubstituível joanino do evangelho eterno amoroso sublime divino formidável traz uma alegoria poderosa ilustrativa tocante descritiva contundente inesquecível magistral magnífica poética poética agrícola belíssima incomparável formidável e sublime da "Videira Verdadeira", que de modo formidável cristalino ilustrativo poético teológico prático maravilhoso esplendoroso inegável glorioso e magistral desdobra exalta expõe proclama explica ensina elucida clarifica demonstra consolida e firma de maneira inquestionável inequívoca brilhante irrefutável inconteste e amorosa sublime a inquebrável imperativa indestrutível perene insubstituível gloriosa imutável permanente indispensável essencial formidável incontornável orgânica formidável vital basilar sagrada absoluta indissolúvel imensurável irremovível fundamental necessária obrigatória inevitável formidável inegável e estrita completa essencial total dependência formidável divina vital e intrínseca interdependente sagrada gloriosa essencial contínua profunda salvífica divina perene total imutável abençoadora indissociável absoluta orgânica contínua pacífica do cristão imperfeito mortal fraco redimido falho peregrino humano justificado salvo agraciado pecador dependente adorador escolhido adotado filho dependente vocacionado agraciado em inabalável íntima constante e exclusiva estreita fiel contínua humilde permanente sincera profunda amorosa formidável sagrada pura obediente mútua e perene profunda pacífica adorável terna formidável inconteste inesgotável profunda divina e humilde e amorosa abençoada humilde formidável divina sagrada e irrestrita relação amorosa mútua recíproca sagrada inescrutável submissão filial inesgotável profunda constante irrestrita inescrutável relação abençoada orgânica relacional interdependente adorável formidável incondicional íntima submissa pacífica devotada e abençoadora comunhão pacífica viva amorosa redentora permanente fiel celestial indissolúvel sincera eterna com o Cristo glorioso invencível amado purificador divino ressurreto Senhor vencedor triunfal bondoso paciente majestático formidável terno consolador amável adorável meigo bondoso santo salvador perdoador glorioso e invencível Filho amado.</p>
          <p>Como minúsculos insignificantes débeis efêmeros pequeninos ramos frágeis dependentes inseridos integrados mortais frágeis ramos anexados frágeis ligados frágeis conectados dependentes unidos incorporados entrelaçados salvos enxertados dependentes anexados atrelados integrados dependentes frágeis incorporados pela graça purificadora regeneradora maravilhosa indescritível celestial insondável salvadora misericordiosa surpreendente divina justificadora imerecida preveniente irresistível santificadora gloriosa amável redentora eterna amável gloriosa misericordiosa imutável soberana infalível formidável infinita perfeita insuperável e imensurável divina misericordiosa, somos completamente desprovidos vazios inaptos nulos carentes insuficientes limitados impotentes nulos incapazes inaptos vazios necessitados falidos miseráveis impotentes ineficazes imperfeitos e absolutamente inaptos impotentes totalmente ineficazes de produzir exprimir frutificar gerar ostentar conceber operar colher cultivar evidenciar ou formar qualquer módico traço de genuína e autêntica louvável santidade imaculada justiça amorosa pacífica sincera duradoura bondade santa virtude aprovada ou frutífera e frutífera boa e sincera obra digna meritória pura aceitável válida pacífica espiritual por nosso inútil nulo orgulhoso autossuficiente pífio fútil vão inútil insignificante frágil soberbo fraco impotente tolo ignorante equivocado carnal estéril fraco próprio labor vão exaustivo esforço humano nulo impotente fútil tolo vazio vão nulo desgastante moral.</p>
          <p>Toda a vitalidade divina espiritual perene força celestial resiliência paciência resistência encorajadora pacífica santa sabedoria inesgotável paz tranquilizadora virtude moral justiça santidade resplandecente alegria consolo força compaixão humildade fé bondade coragem longanimidade e amorável e formidável energia perseverante divina contínua brotam transbordam e correm invencivelmente gratuitamente transbordantemente miraculosamente livremente graciosamente abundantemente continuamente pacientemente e transbordam maravilhosamente pacientemente da misteriosa orgânica viva vitalícia gloriosa orgânica abençoada amorosa santificadora pacífica formidável bendita divina vivificante inesgotável maravilhosa pura divina redentora formidável celestial mística vital divina indestrutível espiritual ininterrupta conexão orgânica gloriosa amorosa de submissão pacífica adorável orgânica e pacífica rendição contínua orgânica humilde devocional pacífica constante ininterrupta devota formidável fiel submissa pura amorosa dependente humilde perene orante com a raiz bendita do Mestre invencível amoroso soberano pacificador divino amável soberano. Em Seu amor e palavra libertadora achamos o pleno refúgio redentor e a inesgotável energia capacitadora formidável que o próprio Deus zelosamente poda ensina encoraja adestra instrui limpa aperfeiçoa disciplina purifica santifica e aprimora santifica corrige consola aperfeiçoa maravilhosamente e ensina maravilhosamente visando ininterruptamente a contínua grandiosa visível maravilhosa extraordinária farta amorosa formidável inegável frutificação abençoadora de atitudes altruístas que servem pacífica amavelmente curam perdoam inspiram pacificam restauram pacificam resgatam socorrem curam acalentam encorajam libertam e edificam os quebrantados oprimidos aflitos em nome de Jesus e transformam perenemente indestrutivelmente maravilhosamente e abençoadoramente a dor de nosso inóspito mundo decaído e sofredor na adorável e vitoriosa luz pacífica celestial majestosa inconteste majestática divina imperecível amável e abençoadora formidável e eterna santa maravilhosa glória inefável imutável inconteste triunfante divina santificadora grandiosa formidável maravilhosa radiante do inescrutável majestático majestoso grandioso bondoso santo celestial inescrutável amoroso esplendoroso infalível pacífico maravilhoso bondoso soberano onipotente Senhor Deus Pai inescrutável!</p>
        `,
        questoes: [
          { enunciado: 'Na analogia da Videira, quem é a Videira e quem são os ramos?', opcoesJson: ['Jesus é a Videira Verdadeira, e nós somos os ramos', 'Nós somos a videira, e Jesus é o ramo', 'Jesus é o lavrador, os anjos são a videira', 'Deus Pai é o ramo'], respostaCorreta: 'Jesus é a Videira Verdadeira, e nós somos os ramos' },
          { enunciado: 'O que acontece com o ramo que não dá fruto?', opcoesJson: ['O lavrador (Deus Pai) o corta', 'Ele é pintado de verde', 'Ele recebe mais água', 'Ele é premiado'], respostaCorreta: 'O lavrador (Deus Pai) o corta' },
          { enunciado: 'Qual é o segredo para dar muito fruto?', opcoesJson: ['Permanecer em Cristo', 'Trabalhar exaustivamente sem orar', 'Ler muitos livros', 'Tentar ser bom por esforço próprio'], respostaCorreta: 'Permanecer em Cristo' },
          { enunciado: 'O que Jesus disse em João 15:5 sobre a dependência dEle?', opcoesJson: ['"Sem mim nada podeis fazer"', '"Vocês podem conseguir sozinhos"', '"Eu preciso da ajuda de vocês"', '"Apenas tentem o seu melhor"'], respostaCorreta: '"Sem mim nada podeis fazer"' },
          { enunciado: 'Qual é o maior amor, segundo Jesus em João 15?', opcoesJson: ['Dar a sua vida pelos seus amigos', 'Dar dinheiro aos pobres', 'Orar muitas horas', 'Ser famoso no Reino'], respostaCorreta: 'Dar a sua vida pelos seus amigos' }
        ]
      },
      {
        titulo: 'Aula 10: Cruz, Ressurreição e Restauração',
        conteudoTexto: `
          <h3>A Graça Majestosa Que Sofre Triunfalmente Vitoriosamente e Soberanamente Restaura o Crente</h3>
          <p>A cruz medonha tenebrosa cruel impiedosa e macabra sangrenta opressora assassina letal sombria e agonizante aterrorizadora implacável violenta opressora deprimente infame cruel no adorável evangelho eterno apostólico teológico profundo poético majestoso teológico amado de inesgotável revelação divina de João não é enxergada visualizada e narrada revelada ensinada escrita e descrita contada relatada de maneira aterrorizada ou fracassada infame derrotada deprimida assombrada pessimista trágica fúnebre desoladora desesperançosa infortúnio e abatida sombria de modo trágico miserável impotente impotente patético passivo desesperado como mera tragédia vitimista e indesejada covarde impotente política indesejada amarga indesejada e não planejada desventura opressiva acidental fatal e infortúnio ocasional fraco inútil infame, mas incrivelmente vitoriosamente e gloriosamente assombrosamente divinamente formidavelmente corajosamente inigualavelmente admiravelmente e inegavelmente soberanamente profeticamente maravilhosamente esplendorosamente divinamente majestaticamente retratada anunciada declarada testificada majestosamente como o indescritível grandioso intencional formidável proposital eterno glorioso soberano pacífico e sublime infalível divino majestoso e onipotente supremo invencível e vitorioso altar profético e exultante trono de triunfo cósmico grandioso majestático vitorioso indestrutível resplandecente imortal glorificado insubstituível libertador majestático de divina exaltação invencível perene e glória suprema radiante invencível imensurável perene e amor redentor imarcescível perfeitíssimo divino do imutável Filho soberano majestático indestrutível. O brado vitorioso e inesquecível magistral estupendo triunfal imperativo divino indestrutível e inesquecível: "Está perfeitamente e cabalmente irrefutavelmente inegavelmente absolutamente totalmente gloriosamente eternamente irrevogavelmente irredutivelmente irrestritamente maravilhosamente e divina consumado!" selou a dívida do pecado.</p>
          <p>O esplêndido amado Redentor pacificador perdoador vitorioso bondoso majestoso onipotente divino misericordioso paciente paciente perdoador intercessor maravilhoso glorioso majestático Senhor soberano ressurreto invencível vivo majestático vitorioso indestrutível não ressuscitou triunfalmente maravilhosamente corajosamente invencivelmente e gloriosamente da inóspita solitária funesta gélida oca mortal mortífera fúnebre tenebrosa escura fúnebre maldita tumba para punir iradamente castigar vindicativamente perseguir tiranicamente massacrar esmagar oprimir julgar desprezar retaliar amaldiçoar punir desdenhar ferir violentar abandonar condenar ou humilhar esmagadoramente desprezar impiedosamente seus amedrontados confusos frágeis covardes imperfeitos tristes e atônitos vacilantes discípulos infiéis limitados que se haviam escondido amedrontados covardes e fugitivos assombrados acuados com grande pavor desespero culpa e dor; mas para derramar soprar derramar estender insuflar infundir e manifestar derramar conceder gratuitamente abundantemente imerecidamente pacificamente divinamente amorosamente o glorioso pacificador restaurador renovador libertador e divino encorajador maravilhoso doce infalível formidável poderoso majestoso eterno curador bendito e esplêndido adorável Seu invencível amor e a Sua formidável e inexplicável indestrutível divina e insubstituível Paz redentora incondicional perene ("A maravilhosa formidável divina e gloriosa inescrutável majestosa profunda divina e imutável bendita e indescritível e duradoura maravilhosa paz triunfal e restauradora indestrutível seja plenamente consoladoramente e invariavelmente convosco eternamente e ricamente"). A graça venceu o medo e a miséria infame.</p>
          <p>O reencontro tocante formidável maravilhoso amoroso gentil poético divino terno bondoso belíssimo reconfortante paciente divino inesquecível terno afetuoso misericordioso pacificador gracioso restaurador perdoador amoroso indescritível sensível inigualável admirável e formidável pacífico de extrema bondade afetuosa compaixão consoladora inesgotável divina maravilhosa na formidável iluminada serena tranquila ensolarada brilhante radiante e formidável iluminada e linda e resplandecente luminosa manhã formidável e formidável na serena brilhante abençoada poética rústica e bucólica calma iluminada formidável formidável praia pitoresca radiante formidável pesqueira formidável revela contundentemente maravilhosamente inegavelmente amorosamente formidavelmente e de maneira irrefutável poderosa inegável maravilhosamente incontestável triunfante majestosa consoladora indescritível formidável gloriosa abençoadora indescritível formidável e amorosa irrefutável sublime inegável de que o admirável inesgotável imutável generoso restaurador maravilhoso indestrutível e ilimitado purificador amor compassivo divino imensurável perdoador gracioso do divino formidável maravilhoso compassivo Cristo bondoso Senhor meigo amável não apenas perdoa maravilhosamente formidavelmente graciosamente e plenamente esquece as nossas tristes frágeis infantis deprimentes dolorosas pecaminosas vaidosas vergonhosas pavorosas e infames patéticas miseráveis infiéis e constantes vacilantes quedas decepcionantes limitadas vergonhosas rebeldias desoladoras covardes, mas maravilhosamente heroicamente soberanamente majestaticamente purificadoramente terna e graciosamente nos redime santifica encoraja ensina fortalece ensina encoraja capacita purifica renova restaura reintegra socorre purifica revigora inspira cura orienta perdoa vocaciona santifica recruta habilita chama restaura readmite reinsere amorosamente graciosamente soberanamente invencivelmente e gloriosamente majestosamente de forma indestrutível divinamente ao precioso adorável digno amoroso honroso e gratificante abençoador frutífero admirável santificador humilde santo gratificante belíssimo amoroso formidável labor e abençoado ministério serviço do Reino de Deus: "Pastoreie com zêlo fé e formidável devotada obediência firme pacífica abençoada amorosa e santa terna dedicação diária paciente e com amor invencível as minhas indefesas amadas pecadoras valiosas preciosas escolhidas confusas amadas limitadas falhas compradas frágeis fracas sofredoras e carentes amáveis ovelhas desamparadas necessitadas pecadoras". Fomos de fato profunda e irrefutavelmente formidavelmente salvos lavados graciosamente abençoados justificados redimidos resgatados perdoados eleitos santificados alcançados preservados agraciados vivificados restaurados perdoados perdoados e amados incondicionalmente pacientemente graciosamente imerecidamente abundantemente sacrificialmente gloriosamente livremente perenemente indestrutivelmente perfeitamente heroicamente soberanamente miraculosamente infinitamente para perdoar exultantemente amar graciosamente servir amar curar edificar e amar o próximo generosamente!</p>
        `,
        questoes: [
          { enunciado: 'Qual foi a última palavra de Jesus na cruz segundo João?', opcoesJson: ['"Está consumado!"', '"Pai, perdoa-lhes"', '"Deus meu, por que me desamparaste?"', '"Tenho sede"'], respostaCorreta: '"Está consumado!"' },
          { enunciado: 'O que o termo "Está consumado" significa?', opcoesJson: ['A obra da redenção e o pagamento pelos pecados foram concluídos totalmente', 'A vida dEle acabou tragicamente', 'O mundo foi destruído', 'O diabo venceu'], respostaCorreta: 'A obra da redenção e o pagamento pelos pecados foram concluídos totalmente' },
          { enunciado: 'O que Jesus disse ao aparecer aos discípulos a portas fechadas?', opcoesJson: ['"Paz seja convosco"', '"Por que fugiram?"', '"Onde está Pedro?"', '"Vocês fracassaram"'], respostaCorreta: '"Paz seja convosco"' },
          { enunciado: 'Quantas vezes Jesus perguntou a Pedro: "Tu me amas?"', opcoesJson: ['Três vezes', 'Uma vez', 'Sete vezes', 'Dez vezes'], respostaCorreta: 'Três vezes' },
          { enunciado: 'Qual é o propósito da restauração de Pedro e de todos os crentes?', opcoesJson: ['Apascentar as ovelhas do Senhor e segui-Lo por amor', 'Tornar-se o líder supremo apenas', 'Ficar com vergonha', 'Aposentar-se do ministério'], respostaCorreta: 'Apascentar as ovelhas do Senhor e segui-Lo por amor' }
        ]
      }
    ]
  }
]

async function main() {
  console.log('Iniciando o Seed do Banco de Dados (Gospel Courses)...')

  // 0. Criar Administrador
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@luminus.com' },
    update: {},
    create: {
      nome: 'Admin do Sistema',
      email: 'admin@luminus.com',
      senha: 'hash_da_senha_aqui',
      role: Role.ADMINISTRADOR,
      isAluno: true,
      isProfessor: true,
    },
  })
  console.log(`🛡️ Administrador criado/verificado: ${admin.nome}`)

  // 1. Criar Professor
  const professor = await prisma.usuario.upsert({
    where: { email: 'lideranca@igrejadasnacoes.com' },
    update: {},
    create: {
      nome: 'Felipe Petuco',
      email: 'lideranca@igrejadasnacoes.com',
      senha: 'hash_da_senha_aqui',
      role: Role.LIDER,
      isProfessor: true,
    },
  })
  console.log(`👤 Professor criado/verificado: ${professor.nome}`)

  // 2. Criar Aluno (Membro)
  const aluno = await prisma.usuario.upsert({
    where: { email: 'aluno@comunidade.com' },
    update: {},
    create: {
      nome: 'João Membro',
      email: 'aluno@comunidade.com',
      senha: 'hash_da_senha_aqui',
      role: Role.MEMBRO,
    },
  })
  console.log(`👥 Aluno criado/verificado: ${aluno.nome}`)

  // 3. Gerar os Cursos, Aulas e Quizzes
  for (const cursoData of cursosData) {
    const curso = await prisma.curso.create({
      data: {
        titulo: cursoData.titulo,
        descricao: cursoData.descricao,
        status: StatusCurso.ATIVO,
        professorId: professor.id,
      },
    })
    console.log(`📚 Curso criado: ${curso.titulo}`)

    let ordemAula = 1
    for (const aulaData of cursoData.aulas) {
      const aula = await prisma.aula.create({
        data: {
          titulo: aulaData.titulo,
          conteudoTexto: aulaData.conteudoTexto,
          ordem: ordemAula++,
          cursoId: curso.id,
        },
      })

      const quiz = await prisma.quiz.create({
        data: {
          aulaId: aula.id,
        },
      })

      for (const questaoData of aulaData.questoes) {
        await prisma.questao.create({
          data: {
            enunciado: questaoData.enunciado,
            opcoesJson: questaoData.opcoesJson,
            respostaCorreta: questaoData.respostaCorreta,
            quizId: quiz.id,
          },
        })
      }
      console.log(`   📝 Aula e Quiz criados: ${aula.titulo}`)
    }
  }

  console.log('✅ Seed finalizado com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar o Seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })