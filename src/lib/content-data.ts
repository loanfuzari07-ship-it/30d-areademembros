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
    intro: "Todo casamento tem nós. Momentos que endureceram, padrões que se repetem, mágoas que ficaram. Este guia não é só para ler. É para aplicar, um nó por vez.",
    submodules: [
      {
        id: 101,
        title: "Os 7 Nós Mais Comuns",
        description: "Você reconhece esses padrões no seu casamento?",
        icon: "🔴",
        type: "checklist_reflexao",
        content: {
          title: "Você se identifica com algum desses?",
          subtitle: "Marque os que reconhece. Esses são seus nós prioritários.",
          items: [
            { id: 1, name: "A comunicação que machuca sem querer", reflection: "Você já disse algo que não quis machucar, mas machucou?" },
            { id: 2, name: "A expectativa que nunca foi dita", reflection: "Você espera que ele adivinhe o que você precisa?" },
            { id: 3, name: "O silêncio que virou muro", reflection: "Quantos dias vocês passam sem uma conversa de verdade?" },
            { id: 4, name: "O controle disfarçado de cuidado", reflection: "Você tende a querer resolver tudo pelo casal?" },
            { id: 5, name: "A comparação com outros casais", reflection: "Você já pensou por que o marido da fulana é assim e o meu não?" },
            { id: 6, name: "A mágoa guardada como proteção", reflection: "Tem algo que você nunca falou mas ainda carrega?" },
            { id: 7, name: "O distanciamento que virou hábito", reflection: "Quando foi a última vez que vocês se divertiram juntos de verdade?" }
          ]
        }
      },
      {
        id: 102,
        title: "Como Desatar Cada Nó",
        description: "3 passos práticos para quebrar o ciclo",
        icon: "🔓",
        type: "steps_interactive",
        content: {
          steps: [
            { number: "1", title: "IDENTIFICAR", text: "Nomeie o padrão sem julgamento. Não para se culpar, mas para ter clareza.", action: "O nó que mais me pesa é:" },
            { number: "2", title: "ASSUMIR", text: "Reconheça sua parte. Não para se punir, mas para recuperar seu poder de mudar.", action: "O que eu faço que alimenta esse padrão:" },
            { number: "3", title: "SOLTAR", text: "Escolha uma atitude diferente para amanhã. Pequena, concreta e possível.", action: "Amanhã eu vou ___ em vez de ___" }
          ]
        }
      },
      {
        id: 103,
        title: "Roteiro de Conversa para Cada Nó",
        description: "O que falar em cada situação difícil",
        icon: "💬",
        type: "roteiros_accordion",
        content: {
          items: [
            { id: 1, name: "Comunicação", frase: "Posso te falar como eu me senti quando isso aconteceu?", evitar: "Começar acusando ou com você sempre" },
            { id: 2, name: "Expectativa", frase: "Eu preciso te contar o que eu esperava e nunca falei.", evitar: "Esperar que ele perceba sozinho" },
            { id: 3, name: "Silêncio", frase: "Sinto falta de conversar com você de verdade. Podemos reservar um tempo?", evitar: "Forçar conversa no momento errado" },
            { id: 4, name: "Controle", frase: "Deixa eu te pedir ajuda em vez de já resolver tudo.", evitar: "Tomar frente de tudo e reclamar depois" },
            { id: 5, name: "Comparação", frase: "Eu sei que às vezes me comparo com outros casais. Isso não é justo com você.", evitar: "Usar outros casais como exemplo negativo" },
            { id: 6, name: "Mágoa", frase: "Tem algo que eu nunca falei e preciso soltar. Você consegue me ouvir?", evitar: "Trazer no meio de uma briga" },
            { id: 7, name: "Distanciamento", frase: "Quero criar um momento só nosso essa semana. Que tal sairmos juntos?", evitar: "Esperar o outro tomar a iniciativa sempre" }
          ]
        }
      },
      {
        id: 104,
        title: "Plano de 7 Dias",
        description: "Uma ação por dia para desatar um nó",
        icon: "📅",
        type: "plano_diario",
        content: {
          days: [
            { day: 1, title: "Identifique", text: "Escreva sobre o seu nó principal por 5 minutos sem parar de escrever." },
            { day: 2, title: "Observe", text: "Quando o padrão aparecer hoje, só anote mentalmente. Sem reagir ainda." },
            { day: 3, title: "Ore", text: "Converse com Deus sobre esse nó antes de dormir. Seja honesta." },
            { day: 4, title: "Aja diferente", text: "Faça uma coisa diferente do seu padrão habitual, por menor que seja." },
            { day: 5, title: "Escreva", text: "Escreva uma carta para seu marido que você não vai entregar. Solte tudo." },
            { day: 6, title: "Aproxime", text: "Escolha um gesto de aproximação hoje sem esperar nada em troca." },
            { day: 7, title: "Celebre", text: "Ore agradecendo pelo progresso, mesmo que pequeno. Você avançou." }
          ]
        }
      },
      {
        id: 105,
        title: "Oração para Desatar",
        description: "Uma oração guiada para encerrar sua jornada",
        icon: "🙏",
        type: "oracao_especial",
        content: {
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
    intro: "Algumas conversas precisam acontecer. Mas ditas do jeito errado, viram briga. Ditas no momento errado, viram muro. Este guia te dá o roteiro exato para cada situação difícil.",
    submodules: [
      {
        id: 201,
        title: "Depois de uma Briga Feia",
        description: "O que fazer nas próximas 24 horas",
        icon: "💬",
        type: "timeline_reconciliacao",
        content: {
          timeline: [
            { time: "Nas primeiras 2h", title: "Se afaste com amor", text: "Respire. Se afaste com amor, não com raiva.", phrase: "Preciso de um tempo para me organizar. Depois a gente conversa." },
            { time: "Entre 2h e 6h", title: "Aproximação silenciosa", text: "Quando se acalmar, aproxime com gesto pequeno. Um copo de água, sentar perto. Sem palavras ainda." },
            { time: "Após 6h", title: "Abra o coração", text: "Abra com o sentimento, não com o fato.", phrase: "Me machucou quando isso aconteceu. Não quero ficar assim com você." }
          ],
          checklist: [
            "Eu me acalmei antes de falar",
            "Comecei pelo meu sentimento, não pela culpa dele",
            "Ouvi sem interromper",
            "Pedi desculpas pelo que foi meu",
            "Não trouxe brigas antigas"
          ]
        }
      },
      {
        id: 202,
        title: "Quando o Silêncio Tomou Conta",
        description: "5 formas de quebrar o gelo sem forçar",
        icon: "🧊",
        type: "numbered_cards",
        content: {
          cards: [
            { title: "A Pergunta Simples", text: "Você tá bem? dito com genuína curiosidade, olho no olho, sem cobrar resposta elaborada." },
            { title: "O Gesto Sem Palavra", text: "Um café trazido, uma manta colocada, uma mensagem pensei em você no meio do dia." },
            { title: "A Memória Boa", text: "Lembra quando a gente foi naquele lugar? Reconecta sem precisar tocar no problema." },
            { title: "O Convite Leve", text: "Quer assistir algo junto hoje à noite? Sem pressão, sem agenda escondida." },
            { title: "O Toque Singelo", text: "Uma mão no ombro, um abraço de passagem. O corpo reconecta antes das palavras." }
          ],
          evitar: [
            "Fingir que está tudo bem enquanto está guardando algo",
            "Cobrar que ele perceba o silêncio",
            "Usar o silêncio como punição"
          ]
        }
      },
      {
        id: 203,
        title: "Quando Você Quer se Aproximar",
        description: "Diagnóstico e ação para cada situação",
        icon: "💔",
        type: "diagnostico_reveal",
        content: {
          items: [
            { id: 1, name: "Sinto que vou parecer fraca se der o primeiro passo", action: "Aproximar primeiro é força, não fraqueza. Quem ama age. Frase: Sinto sua falta." },
            { id: 2, name: "Fico esperando ele perceber e vir primeiro", action: "Ele talvez também não saiba como chegar. Seja a ponte. Frase: Quero me reconectar com você." },
            { id: 3, name: "Tento me aproximar mas sempre vira briga", action: "Escolha o momento certo. Não na chegada do trabalho. Peça: Tem um momento pra gente conversar?" },
            { id: 4, name: "Não sei mais o que ele gosta ou o que o toca", action: "Pergunte com curiosidade: O que tem te animado ultimamente? O que você precisaria que eu fizesse diferente?" }
          ]
        }
      },
      {
        id: 204,
        title: "Como Pedir Desculpas de Verdade",
        description: "O roteiro completo que realmente cura",
        icon: "🗣️",
        type: "desculpas_full",
        content: {
          comparativo: {
            errado: "Me desculpa se você se sentiu assim.",
            certo: "Errei quando falei daquele jeito. Sei que te humilhou."
          },
          estrutura: [
            { number: "1", title: "O erro", text: "Nomeie o que você fez, sem justificar ainda." },
            { number: "2", title: "O impacto", text: "Valide o sentimento dele." },
            { number: "3", title: "A responsabilidade", text: "Assuma que isso foi seu." },
            { number: "4", title: "O compromisso", text: "Ação concreta para o futuro." }
          ],
          exemplo: "Errei quando falei daquele jeito na frente das crianças. Sei que te humilhou e que isso doeu. Foi errado da minha parte. Vou me cuidar mais com as palavras, especialmente quando estou com raiva.",
          checklist: [
            "Eu já me acalmei",
            "Sei exatamente o que foi meu nessa situação",
            "Não vou justificar enquanto peço desculpas",
            "Estou pronta para ouvir como ele se sentiu"
          ]
        }
      },
      {
        id: 205,
        title: "Como Dizer o que Você Precisa",
        description: "Sem acusar, sem brigar, com resultado",
        icon: "💡",
        type: "troca_sentimento",
        content: {
          items: [
            { errado: "Você nunca me escuta.", certo: "Eu preciso que você me ouça agora. É importante pra mim." },
            { errado: "Você só pensa em você.", certo: "Eu me sinto sozinha quando isso acontece. Posso te contar?" },
            { errado: "Você não me valoriza.", certo: "Eu preciso me sentir valorizada. Uma coisa pequena que me faz muito bem é..." },
            { errado: "Você nunca tem tempo pra mim.", certo: "Sinto falta de tempo com você. Podemos criar um momento nosso essa semana?" }
          ],
          regra: "Fale do seu sentimento, não do erro dele. Peça o que quer, não reclame do que falta."
        }
      }
    ]
  }
];
