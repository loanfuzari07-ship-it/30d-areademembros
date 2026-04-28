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
  { day: 26, phase: 4, title: "Nos tornando um time de verdade", description: "Pedindo alinhamento de propósito entre marido e mulher." },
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
    intro: "Todo casamento acumula nós invisíveis. Padrões que se repetem, silêncios que viram muros, mágoas que ninguém soltou. Este guia vai te ajudar a identificar e desatar cada um deles.",
    image: "https://i.imgur.com/NTYfgdm.jpeg",
    accordions: [
      {
        title: "🔴 Os 7 Nós Mais Comuns",
        content: `
          1. A comunicação que machuca sem querer.
          2. A expectativa que nunca foi dita.
          3. O silêncio que virou muro.
          4. O controle disfarçado de cuidado.
          5. A comparação com outros casais.
          6. A mágoa guardada como proteção.
          7. O distanciamento que foi virando hábito.
        `
      },
      {
        title: "🔓 Como Desatar Cada Nó",
        content: `
          Passo 1, Identificar: nomeie o padrão sem julgamento.
          Passo 2, Assumir: reconheça sua parte nesse ciclo.
          Passo 3, Soltar: uma atitude intencional por dia para quebrar o padrão.
        `
      },
      {
        title: "📋 Exercício Prático",
        content: "Escolha um nó que você reconheceu. Escreva: O que eu faço que alimenta esse padrão? O que eu posso fazer diferente amanhã? Ore sobre isso antes de dormir."
      },
      {
        title: "🙏 Oração para Desatar",
        content: "Senhor, ilumina o que está escondido. Me mostra onde eu contribuí para os nós do meu casamento. Me dá coragem para soltar o que me prende e sabedoria para agir diferente. Amém."
      }
    ]
  },
  {
    id: 2,
    title: "Conversas que Curam",
    subtitle: "Roteiros práticos para as conversas mais difíceis do casamento.",
    intro: "Algumas conversas precisam acontecer. Mas sem as palavras certas, viram briga. Este guia te dá o roteiro para as situações mais difíceis.",
    image: "https://i.imgur.com/OKY6vuh.jpeg",
    accordions: [
      {
        title: "💬 Depois de uma Briga Feia",
        content: "Como se aproximar sem parecer forçada. O que falar primeiro: comece reconhecendo a dor, não defendendo sua razão. Frase sugerida: 'Eu não quero que a gente fique assim. Posso te falar uma coisa?'. O que evitar: não trazer outros assuntos velhos logo de início."
      },
      {
        title: "🧊 Quando o Silêncio Tomou Conta",
        content: "Como quebrar o gelo sem parecer forçado. Perguntas simples que reaproximam: 'Você tá bem?' dito com genuína curiosidade já abre portas. O que não fazer: não fingir que está tudo bem enquanto algo está incomodando."
      },
      {
        title: "💔 Quando Você Quer se Aproximar Mas Não Sabe Como",
        content: "Gestos pequenos que valem mais que palavras. Um café trazido sem pedir, uma mensagem no meio do dia, sentar perto sem exigir conversa. Frase sugerida: 'Eu sinto falta de nós dois.'."
      },
      {
        title: "🗣️ Como Pedir Desculpas de Verdade",
        content: "A diferença entre 'me desculpa se você se sentiu assim' e 'errei, me perdoa'. Estrutura: reconheça o erro, valide o sentimento do outro, diga o que vai fazer diferente. Exemplo: 'Errei quando falei daquele jeito. Sei que te magoei. Vou me cuidar mais nisso.'."
      },
      {
        title: "💡 Como Expressar o que Você Precisa Sem Virar Conflito",
        content: "Troque acusação por sentimento. Em vez de 'você nunca me escuta' diga 'eu preciso que você me ouça agora, é importante pra mim'. Frases que aproximam versus frases que afastam. Aproximam: 'Eu preciso de...'. Afastam: 'Você sempre...' e 'Você nunca...'"
      }
    ]
  }
];
