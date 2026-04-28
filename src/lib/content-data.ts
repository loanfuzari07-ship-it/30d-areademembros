export const prayers = [
  { day: 1, phase: 1, title: "Abrindo meu coração", description: "Uma oração de entrega e abertura para o que Deus quer fazer no seu casamento." },
  { day: 2, phase: 1, title: "Senhor, preciso de você", description: "Reconhecendo que sozinha você não consegue e pedindo a presença de Deus nessa jornada." },
  { day: 3, phase: 1, title: "Soltando o que me prende", description: "Liberando amarras invisíveis que impedem a restauração de fluir." },
  { day: 4, phase: 1, title: "Perdão que liberta", description: "Pedindo força para perdoar de verdade, não só com palavras." },
  { day: 5, phase: 1, title: "Me tornando quem ele precisa", description: "Uma oração de transformação pessoal antes de pedir mudança no outro." },
  { day: 6, phase: 1, title: "Limpando o que ficou guardado", description: "Trazendo à luz as mágoas escondidas para que Deus as cure." },
  { day: 7, phase: 1, title: "Preparada para recomeçar", description: "Encerrando a primeira semana com declaração de fé e disposição." },
  { day: 8, phase: 2, title: "Quebrando o silêncio", description: "Pedindo a Deus que abra caminhos de diálogo onde só havia silêncio." },
  { day: 9, phase: 2, title: "Abrindo portas fechadas", description: "Uma oração para destravar o que ficou bloqueado entre vocês dois." },
  { day: 10, phase: 2, title: "Restaura o que se perdeu", description: "Clamando pela devolução do que o tempo e as mágoas levaram." },
  { day: 11, phase: 2, title: "Toca o coração dele, Senhor", description: "Intercedendo pelo coração do marido com fé e sem controle." },
  { day: 12, phase: 2, title: "Nos aproxima de novo", description: "Pedindo que Deus seja a ponte entre dois corações distantes." },
  { day: 13, phase: 2, title: "Reconstruindo a confiança", description: "Uma oração para restaurar o alicerce abalado da relação." },
  { day: 14, phase: 2, title: "Uma nova chance para nós dois", description: "Encerrando a segunda semana com declaração de esperança renovada." },
  { day: 15, phase: 3, title: "Unidos pelo espírito", description: "Pedindo que o vínculo espiritual seja mais forte que qualquer conflito." },
  { day: 16, phase: 3, title: "Que o amor fale mais alto", description: "Uma oração para silenciar o orgulho e deixar o amor guiar." },
  { day: 17, phase: 3, title: "Cura as feridas entre nós", description: "Trazendo as dores mais profundas para a cura de Deus." },
  { day: 18, phase: 3, title: "Nos ensina a nos ouvir", description: "Pedindo sabedoria para escutar o outro com o coração aberto." },
  { day: 19, phase: 3, title: "Renova a intimidade", description: "Uma oração delicada para restaurar a proximidade física e emocional." },
  { day: 20, phase: 3, title: "Fortalece o nosso vínculo", description: "Pedindo que Deus consolide o que está sendo reconstruído." },
  { day: 21, phase: 3, title: "O que Deus uniu ninguém separa", description: "Declaração poderosa de proteção e permanência do casamento." },
  { day: 22, phase: 4, title: "Um novo começo", description: "Iniciando a última fase com gratidão e visão de futuro." },
  { day: 23, phase: 4, title: "Protege o nosso lar", description: "Pedindo blindagem espiritual sobre a família e o casamento." },
  { day: 24, phase: 4, title: "Afasta tudo que nos divide", description: "Uma oração de guerra espiritual contra o que ainda separa." },
  { day: 25, phase: 4, title: "Gratidão pelo que ainda temos", description: "Reconhecendo as bênçãos que a crise fez esquecer." },
  { day: 26, phase: 4, title: "Nos tornando um team de verdade", description: "Pedindo alinhamento de propósito entre marido e mulher." },
  { day: 27, phase: 4, title: "Que o amor cresça todos os dias", description: "Uma oração de plantio para um amor que dura para sempre." },
  { day: 28, phase: 4, title: "Bênção sobre o nosso casamento", description: "Declarando bênção sobre cada área da vida conjugal." },
  { day: 29, phase: 4, title: "Declaração de futuro juntos", description: "Profetizando sobre o casamento com fé e palavras de vida." },
  { day: 30, phase: 4, title: "Obrigada, Senhor, pelo milagre", description: "Oração de encerramento com gratidão pela jornada completa." }
];

export const phaseConfig = [
  { phase: 1, name: "CORAÇÃO E ENTREGA", days: "Dias 1 a 7", image: "https://i.imgur.com/ZH1lsHs.jpeg", unlocked: true },
  { phase: 2, name: "DIÁLOGO E PORTAS", days: "Dias 8 a 14", image: "https://i.imgur.com/IkhJW0o.jpeg", unlocked: false, release: "7 dias" },
  { phase: 3, name: "CURA E VÍNCULO", days: "Dias 15 a 21", image: "https://i.imgur.com/dfnCShl.jpeg", unlocked: false, release: "14 dias" },
  { phase: 4, name: "RECONSTRUÇÃO E MILAGRE", days: "Dias 22 a 30", image: "https://i.imgur.com/K7kkm74.jpeg", unlocked: false, release: "21 dias" }
];

export const BonusContent = [
  {
    id: 1,
    title: "Desatando os Nós do Casamento",
    subtitle: "Identifique os padrões que travam seu casamento e saiba como soltar cada um.",
    image: "https://i.imgur.com/NTYfgdm.jpeg",
    submodules: [
      {
        id: 101,
        title: "Os 7 Nós Mais Comuns",
        description: "Você reconhece esses padrões no seu casamento?",
        icon: "🔴",
        type: "nos_comuns",
        content: {
          items: [
            { id: 1, name: "A comunicação que machuca sem querer", color: "#ff6b6b", situation: "Você chega em casa depois de um dia difícil. Ele faz uma pergunta simples e você responde com rispidez sem perceber. Ele se fecha. Você nem entendeu o que aconteceu. Dias depois ainda tem um clima estranho e ninguém sabe ao certo de onde veio.", reflection: "Quantas vezes você disse algo com um tom que não quis usar? O problema não é o que você disse, é como chegou." },
            { id: 2, name: "A expectativa que nunca foi dita", color: "#4facfe", situation: "Você esperava que ele lembrasse do aniversário do jeito certo, que ajudasse sem precisar pedir, que percebesse quando você está mal. Ele não fez. Você ficou magoada. Ele nem sabia que tinha errado.", reflection: "Você está cobrando algo que nunca pediu? Ele não consegue corresponder ao que não sabe que você espera." },
            { id: 3, name: "O silêncio que virou muro", color: "#f9d423", situation: "No começo eram pequenas brigas que terminavam com alguém se calando. Com o tempo, o silêncio foi virando o padrão. Hoje vocês conversam sobre o dia a dia mas nunca sobre o que realmente importa.", reflection: "O silêncio que protege no momento acaba isolando com o tempo. Qual foi o último assunto que vocês evitaram falar?" },
            { id: 4, name: "O controle disfarçado de cuidado", color: "#a18cd1", situation: "Você organiza tudo, resolve tudo, antecipa tudo. Parece cuidado, mas por dentro você está exausta e ressentida porque faz tudo sozinha. Ele se afastou porque não sente que é necessário.", reflection: "Você deixa espaço para ele agir ou já resolve antes? Controlar tudo afasta quem poderia ajudar." },
            { id: 5, name: "A comparação com outros casais", color: "#84fab0", situation: "Você vê o marido de uma amiga fazendo algo especial e pensa: o meu nunca faria isso. Essa comparação começa a criar uma imagem do que seu casamento deveria ser, e o seu marido real nunca consegue alcançar.", reflection: "Você está comparando o interior do seu casamento com o exterior do casamento dos outros. Isso é sempre injusto." },
            { id: 6, name: "A mágoa guardada como proteção", color: "#ff9a9e", situation: "Algo aconteceu. Você disse que passou, mas não passou. Você guarda aquilo dentro como uma prova, uma proteção para não se machucar de novo. Mas essa mágoa guardada foi criando uma distância que nenhum dos dois entende direito.", reflection: "O que você ainda carrega que disse que tinha perdoado? Mágoa guardada vira parede com o tempo." },
            { id: 7, name: "O distanciamento que virou hábito", color: "#cfd9df", situation: "Não teve uma briga grande. Não teve traição. Simplesmente foi esfriando. A rotina foi tomando conta, cada um foi para o seu lado, e um dia você percebeu que eram mais companheiros de casa do que marido e mulher.", reflection: "Quando foi a última vez que vocês fizeram algo juntos só pelo prazer de estar juntos? O distanciamento não avisa, ele vai chegando." }
          ]
        }
      },
      {
        id: 102,
        title: "Como Desatar Cada Nó",
        description: "Ações concretas para cada situação difícil",
        icon: "🔓",
        type: "como_desatar",
        content: {
          items: [
            { 
              id: 1, 
              name: "Comunicação", 
              root: "O tom que você usa carrega mais peso do que as palavras. Quando você está sobrecarregada, qualquer pergunta parece uma cobrança. Ele recebe a rispidez e se fecha como forma de se proteger.",
              actions: ["Antes de responder quando estiver tensa, respire uma vez.", "Avise quando não estiver bem: Estou cansada hoje, não é com você.", "Quando perceber que o tom saiu errado, nomeie: Saiu errado, não era isso que eu quis dizer."],
              remember: "Você não precisa ser perfeita. Precisa ser honesta."
            },
            { 
              id: 2, 
              name: "Expectativa", 
              root: "Você criou uma expectativa real para você, mas invisível para ele. Quando ele não corresponde, você se magoa. Ele fica perdido sem entender o que errou.",
              actions: ["Antes de esperar, pergunte: eu já pedi isso de forma clara?", "Substitua expectativa por pedido direto: Hoje eu precisava que você fizesse isso.", "Agradeça quando ele corresponde, mesmo que não seja exatamente como você imaginou."],
              remember: "Pedir não é fraqueza. É respeito com os dois."
            },
            { 
              id: 3, 
              name: "Silêncio", 
              root: "O silêncio começou como evitar conflito e foi virando o modo padrão. Agora é difícil saber como voltar a ter conversas de verdade sem parecer forçado.",
              actions: ["Comece com algo pequeno: uma memória boa, uma pergunta leve.", "Escolha o momento certo, não no celular, não na chegada do trabalho.", "Não exija profundidade de uma vez. Reconexão acontece aos poucos."],
              remember: "Você não precisa resolver tudo de uma vez. Só precisa abrir uma fresta."
            },
            { 
              id: 4, 
              name: "Controle", 
              root: "Você resolve tudo porque aprendeu que é mais rápido e confiável. Mas isso foi afastando ele, que se sente desnecessário, e te sobrecarregando, o que gera ressentimento dos dois lados.",
              actions: ["Escolha uma coisa pequena e peça ajuda de verdade, sem corrigir depois.", "Deixe ele fazer do jeito dele, mesmo que seja diferente do seu.", "Diga: Preciso da sua ajuda nisso. Isso abre espaço para ele entrar."],
              remember: "Delegar não é perder o controle. É convidar ele de volta para o casamento."
            },
            { 
              id: 5, 
              name: "Comparação", 
              root: "Você está vendo o exterior do casamento dos outros e comparando com o interior do seu. Isso é sempre injusto. Ninguém mostra as brigas, o cansaço e os acordos invisíveis do próprio casamento.",
              actions: ["Quando comparar, pare e pergunte: o que eu realmente sei sobre o casamento deles?", "Foque no que o seu marido faz, não no que ele não faz.", "Pense em três coisas que ele fez por você essa semana, mesmo que pequenas."],
              remember: "O casamento dos outros é uma vitrine. O seu é real. E o real pode ser lindo também."
            },
            { 
              id: 6, 
              name: "Mágoa guardada", 
              root: "Você disse que passou, mas guardou. Com o tempo, essa mágoa foi criando uma parede invisível. Você se protege, mas também se isola. Ele sente a distância sem entender de onde vem.",
              actions: ["Nomeie para você mesma o que ainda dói, sem precisar falar para ele ainda.", "Ore pedindo disposição para soltar, não fingir que passou.", "Quando se sentir pronta, escolha um momento de calma e diga: Ainda carrego algo e quero conversar sobre isso."],
              remember: "Soltar não é apagar. É escolher não carregar mais."
            },
            { 
              id: 7, 
              name: "Distanciamento", 
              root: "Ninguém decidiu se distanciar. Foi acontecendo. A rotina foi tomando o espaço do casal e um dia o hábito de estar junto virou hábito de estar no mesmo lugar.",
              actions: ["Crie um momento intencional essa semana, mesmo que pequeno: um café juntos sem celular.", "Pergunte algo sobre a vida dele com genuína curiosidade.", "Toque nele de passagem, a reconexão física ativa algo no vínculo."],
              remember: "Vocês não se afastaram de uma vez. Vão se reaproximar aos poucos também."
            }
          ]
        }
      },
      {
        id: 103,
        title: "Roteiro de Conversa",
        description: "O que falar em cada situação difícil",
        icon: "💬",
        type: "roteiro_conversa",
        content: {
          intro: "Cada nó pede uma conversa diferente. Aqui você encontra o roteiro certo para cada situação, com o momento ideal para usar, o que falar e o que evitar.",
          items: [
            { 
              id: 1, 
              name: "Comunicação",
              when: "Depois que o clima esfriar. Nunca no calor da rispidez, sempre depois que os dois estiverem mais calmos.",
              how: "Posso te contar como eu me senti quando aquilo aconteceu? Não quero brigar, só quero que você entenda.",
              helps: ["Começar pelo seu sentimento.", "Admitir que o tom saiu errado antes de explicar o porquê."],
              avoid: ["Usar a palavra sempre ou nunca.", "Trazer outros episódios junto."]
            },
            { 
              id: 2, 
              name: "Expectativa",
              when: "Em um momento tranquilo, não depois de uma frustração recente. Idealmente quando os dois estão bem.",
              how: "Tem uma coisa que eu esperava e nunca falei de forma clara. Posso te contar? Quero que a gente se entenda melhor.",
              helps: ["Ser específica sobre o que você precisa.", "Agradecer quando ele tenta, mesmo de forma diferente."],
              avoid: ["Falar no tom de cobrança.", "Trazer tudo de uma vez."]
            },
            { 
              id: 3, 
              name: "Silêncio",
              when: "Num momento de calma, não quando o silêncio está pesado. Pode ser uma caminhada, um momento a sós.",
              how: "Sinto falta de conversar com você de verdade. Não sobre o dia a dia, sobre nós. Você toparia a gente criar um momento pra isso?",
              helps: ["Propor algo concreto, um jantar, uma caminhada.", "Começar por assuntos leves antes dos pesados."],
              avoid: ["Forçar conversa profunda quando ele está fechado.", "Cobrar que ele sinta o mesmo que você."]
            },
            { 
              id: 4, 
              name: "Controle",
              when: "Quando você perceber que está sobrecarregada e ressentida. Antes de explodir.",
              how: "Eu preciso da sua ajuda de verdade. Não estou conseguindo carregar tudo sozinha e quero que a gente divida isso melhor.",
              helps: ["Pedir algo específico.", "Deixe ele fazer do jeito dele sem corrigir."],
              avoid: ["Pedir ajuda e depois criticar como ele fez.", "Misturar o pedido com reclamação."]
            },
            { 
              id: 5, 
              name: "Comparação",
              when: "Quando você perceber que fez uma comparação e isso criou um clima. Antes que o ressentimento cresça.",
              how: "Preciso ser honesta. Às vezes me pego comparando a gente com outros casais e isso não é justo com você. Quero trabalhar nisso.",
              helps: ["Assumir que a comparação é sua, não culpa dele.", "Focar no que vocês têm."],
              avoid: ["Usar outros casais como exemplo do que ele deveria fazer.", "Magoar com comparações indevidas."]
            },
            { 
              id: 6, 
              name: "Mágoa guardada",
              when: "Quando você já processou internamente e está pronta para falar sem explodir. Nunca no meio de outra briga.",
              how: "Tem algo que eu disse que tinha passado mas ainda carrego. Não quero guardar mais. Posso te contar?",
              helps: ["Falar do seu sentimento, não do erro dele.", "Estar aberta para ouvir o lado dele também."],
              avoid: ["Abrir em momento de conflito.", "Trazer como arma em uma briga."]
            },
            { 
              id: 7, 
              name: "Distanciamento",
              when: "Quando você sentir saudade dele, não quando estiver ressentida. A saudade é o melhor ponto de partida.",
              how: "Sinto falta de nós dois. De quando a gente tinha mais tempo junto. Quero criar isso de novo. Você topa?",
              helps: ["Propor algo simples e concreto.", "Deixar ele escolher o que quer fazer juntos."],
              avoid: ["Cobrar o passado.", "Comparar com como era antes de forma negativa."]
            }
          ]
        }
      },
      {
        id: 104,
        title: "Plano de 7 Dias",
        description: "Uma ação por dia para desatar um nó",
        icon: "📅",
        type: "plano_7_dias",
        content: {
          intro: "Uma ação por dia. Pequena, concreta e possível. Você não precisa resolver tudo essa semana. Só precisa dar um passo.",
          days: [
            { day: 1, title: "Identifique", text: "Escolha o nó que mais pesa no seu casamento agora. Só um. Identifique onde ele aparece.", tip: "Não tente resolver. Só nomeie. Clareza já é um grande passo." },
            { day: 2, title: "Observe", text: "Quando o padrão desse nó aparecer hoje, só observe sem reagir. Anote mentalmente.", tip: "Observar sem reagir já quebra o ciclo automático." },
            { day: 3, title: "Ore", text: "Antes de dormir, converse com Deus sobre esse nó especificamente. Seja honesta.", tip: "Não precisa de palavras bonitas. Só precisa de honestidade." },
            { day: 4, title: "Aja diferente", text: "Faça uma coisa diferente do seu padrão habitual em relação a esse nó. Por menor que seja.", tip: "Pequenas mudanças criam novos padrões com o tempo." },
            { day: 5, title: "Aproxime", text: "Faça um gesto de aproximação hoje sem esperar nada em troca.", tip: "Um gesto pequeno vale mais do que uma conversa grande que nunca acontece." },
            { day: 6, title: "Fale", text: "Se sentir pronta, use um dos roteiros do submódulo anterior para abrir uma conversa.", tip: "Escolha o momento certo. Calma dos dois é fundamental." },
            { day: 7, title: "Celebre", text: "Reflita sobre o que mudou em você essa semana. Agradeça a Deus pelo processo.", tip: "Mudança real começa por dentro, antes de aparecer fora." }
          ]
        }
      },
      {
        id: 105,
        title: "Oração para Desatar",
        description: "Uma oração guiada para sua jornada",
        icon: "🙏",
        type: "oracao_final",
        content: {
          intro: "Use essa oração ao fim de cada dia do seu plano de 7 dias, ou sempre que sentir que um nó está pesando.",
          text: "Senhor, ilumina o que está escondido em mim. Me mostra onde eu contribuí para os nós do meu casamento, sem que eu precise me punir por isso. Me dá coragem para soltar o que me prende, sabedoria para agir diferente e fé de que você pode restaurar o que parecia perdido. Amém."
        }
      }
    ]
  },
  {
    id: 2,
    title: "Conversas que Curam",
    subtitle: "Roteiros práticos para as conversas mais difíceis do casamento.",
    image: "https://i.imgur.com/OKY6vuh.jpeg",
    submodules: [
      {
        id: 201,
        title: "Depois de uma Briga Feia",
        description: "O que fazer nas próximas 24 horas",
        icon: "💬",
        type: "timeline_briga",
        content: {
          intro: "O que você faz nas primeiras horas depois de uma briga define se o conflito vai curar ou cicatrizar por cima. Aqui está o roteiro hora a hora.",
          timeline: [
            { time: "Nas primeiras 2h", title: "Se afaste com amor", text: "Não tente resolver ainda. O emocional ainda está alto dos dois lados. Se afaste com amor, não com raiva. Deixe claro que vai voltar.", phrase: "Preciso de um tempo para me organizar. Depois a gente conversa, tá?" },
            { time: "Entre 2h e 6h", title: "Aproximação silenciosa", text: "Quando se acalmar, aproxime com um gesto pequeno antes das palavras. Um copo de água, sentar perto, uma mensagem curta. O corpo reconecta antes da conversa.", phrase: "Não precisa falar agora. Só quero que você saiba que estou aqui." },
            { time: "Após 6h", title: "Abra o coração", text: "Agora sim é hora de conversar. Comece pelo sentimento, não pelo fato. Quem errou não é o ponto de partida. O que os dois sentiram é.", phrase: "Me machucou quando aquilo aconteceu. Não quero ficar assim com você. Podemos conversar?" }
          ],
          checklist: ["Eu me acalmei antes de falar", "Comecei pelo meu sentimento, não pela culpa dele", "Ouvi sem interromper", "Pedi desculpas pelo que foi meu", "Não trouxe brigas antigas"]
        }
      },
      {
        id: 202,
        title: "Quando o Silêncio Tomou Conta",
        description: "5 formas de quebrar o gelo sem forçar",
        icon: "🧊",
        type: "quebrar_gelo",
        content: {
          intro: "O silêncio prolongado cria uma distância que parece intransponível. Mas ele foi chegando aos poucos, e pode ir embora aos poucos também. Aqui estão 5 formas de começar.",
          items: [
            { title: "A Pergunta Simples", text: "Você tá bem? dito com genuína curiosidade, olho no olho, sem cobrar resposta elaborada, abre mais portas do que qualquer conversa forçada.", example: "Não como pergunta de rotina. Como se você realmente quisesse saber." },
            { title: "O Gesto Sem Palavra", text: "Às vezes o corpo reconecta antes da voz. Um café trazido sem pedir, uma manta colocada, uma mensagem no meio do dia que diz só pensei em você.", example: "Nenhuma agenda escondida. Só um gesto que diz: você importa pra mim." },
            { title: "A Memória Boa", text: "Traga um momento bom de vocês dois à tona. Isso não nega o problema atual, mas lembra os dois de que já foram mais do que são hoje.", example: "Lembra quando a gente foi naquele lugar? Foi tão bom." },
            { title: "O Convite Leve", text: "Um convite simples sem pressão e sem agenda. Quer assistir algo comigo hoje à noite? Não precisa de grande conversa. Só de presença.", example: "Nada que exija dele. Só uma porta aberta." },
            { title: "O Toque Singelo", text: "Uma mão no ombro de passagem, um abraço rápido, sentar perto. O toque físico ativa o vínculo antes das palavras.", example: "Não precisa de palavras. O corpo comunica o que a boca ainda não sabe dizer." }
          ],
          avoid: ["Fingir que está tudo bem enquanto algo está guardado", "Usar o silêncio como punição", "Cobrar que ele perceba e venha primeiro sempre"]
        }
      },
      {
        id: 203,
        title: "Quando Você Quer se Aproximar",
        description: "Diagnóstico e ação para cada situação",
        icon: "💔",
        type: "diagnostico_aproximacao",
        content: {
          intro: "Querer se aproximar e não saber como é uma das situações mais solitárias do casamento. Aqui está o que fazer dependendo da sua situação.",
          items: [
            { id: 1, title: "Sinto que vou parecer fraca se der o primeiro passo", action: "Aproximar primeiro é força, não fraqueza. Quem ama age antes de esperar. O primeiro passo não é rendição, é coragem.", phrase: "Sinto sua falta. Posso chegar perto de você?" },
            { id: 2, title: "Fico esperando ele perceber e vir primeiro", action: "Ele talvez também não saiba como chegar. Um dos dois precisa ser a ponte. Pode ser você hoje.", phrase: "Quero me reconectar com você. O que a gente pode fazer juntos essa semana?" },
            { id: 3, title: "Tento me aproximar mas sempre vira briga", action: "O problema provavelmente é o momento ou o tom, não a intenção. Escolha um momento em que os dois estão calmos e peça permissão antes.", phrase: "Tem um momento hoje em que a gente pode conversar sem pressa?" },
            { id: 4, title: "Não sei mais o que ele gosta ou o que o toca", action: "Pergunte com curiosidade genuína, sem agenda. Você vai descobrir coisas que esqueceu ou que nunca sabia.", phrase: "O que tem te animado ultimamente? O que eu poderia fazer que te faria bem?" }
          ]
        }
      },
      {
        id: 204,
        title: "Como Pedir Desculpas",
        description: "O roteiro completo que realmente cura",
        icon: "🗣️",
        type: "desculpas_v2",
        content: {
          intro: "Tem uma diferença enorme entre uma desculpa que fecha o assunto e uma que realmente cura. Aqui está o roteiro completo.",
          wrong: "Me desculpa se você se sentiu assim.",
          wrong_why: "Coloca a responsabilidade no sentimento dele, não no seu erro.",
          right: "Errei. Me perdoa.",
          right_why: "Direta, sem condicional, sem justificativa.",
          steps: [
            { title: "O Erro", text: "Nomeie o que você fez, sem justificar ainda. Errei quando..." },
            { title: "O Impacto", text: "Valide o sentimento dele. Sei que isso te fez sentir..." },
            { title: "A Responsabilidade", text: "Assuma sem condicionais. Isso foi meu. Não foi justo com você." },
            { title: "O Compromisso", text: "Diga o que vai fazer diferente, de forma concreta. Vou me esforçar para..." }
          ],
          example: "Errei quando falei daquele jeito na frente das crianças. Sei que te humilhou e que isso doeu. Foi errado da minha parte. Vou me cuidar mais com o tom, especialmente quando estou com raiva.",
          checklist: ["Eu já me acalmei", "Sei exatamente o que foi meu nessa situação", "Não vou justificar enquanto peço desculpas", "Estou pronta para ouvir como ele se sentiu"]
        }
      },
      {
        id: 205,
        title: "Como Dizer o que Você Precisa",
        description: "Sem acusar, sem brigar, com resultado",
        icon: "💡",
        type: "pedir_necessidade",
        content: {
          intro: "A maioria das brigas começa com uma necessidade que não foi dita de forma clara. Aprenda a pedir o que você precisa sem gerar defesa no outro.",
          items: [
            { wrong: "Você nunca me escuta.", right: "Eu preciso que você me ouça agora. É importante pra mim." },
            { wrong: "Você só pensa em você.", right: "Eu me sinto sozinha quando isso acontece. Posso te contar?" },
            { wrong: "Você não me valoriza.", right: "Eu preciso me sentir valorizada. Uma coisa que me faz muito bem é..." },
            { wrong: "Você nunca tem tempo pra mim.", right: "Sinto falta de tempo com você. Podemos criar um momento nosso essa semana?" }
          ],
          golden_rule: "Comece com EU, não com VOCÊ. Fale do seu sentimento, não do erro dele. Peça o que você quer, não reclame do que falta. Essa mudança simples transforma o tom da conversa inteira."
        }
      }
    ]
  }
];
