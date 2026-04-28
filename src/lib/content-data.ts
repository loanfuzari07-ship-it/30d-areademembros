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
    intro: "Todo casamento tem nós. Momentos que endureceram, padrões que se repetem, mágoas que ficaram. Este guia não é só para ler. É para aplicar, um nó por vez.",
    image: "https://i.imgur.com/NTYfgdm.jpeg",
    accordions: [
      {
        title: "🔴 Os 7 Nós Mais Comuns — Você se Identifica?",
        content: `Marque os que você reconhece. Esses são os seus nós prioritários:

☐ A comunicação que machuca sem querer. 
Reflexão: "Você já disse algo que não quis machucar, mas machucou?"

☐ A expectativa que nunca foi dita. 
Reflexão: "Você espera que ele adivinhe o que você precisa?"

☐ O silêncio que virou muro. 
Reflexão: "Quantos dias vocês passam sem uma conversa de verdade?"

☐ O controle disfarçado de cuidado. 
Reflexão: "Você tende a querer resolver tudo pelo casal?"

☐ A comparação com outros casais. 
Reflexão: "Você já pensou 'por que o marido da fulana é assim e o meu não'?"

☐ A mágoa guardada como proteção. 
Reflexão: "Tem algo que você nunca falou mas ainda carrega?"

☐ O distanciamento que virou hábito. 
Reflexão: "Quando foi a última vez que vocês se divertiram juntos de verdade?"`
      },
      {
        title: "🔓 Como Desatar Cada Nó — 3 Passos Práticos",
        content: `Passo 1, IDENTIFICAR: "Nomeie o padrão sem julgamento. Escreva em uma frase: qual nó aparece mais no seu casamento?" 
Ação: "Anote agora: O nó que mais me pesa é ___"

Passo 2, ASSUMIR: "Reconheça sua parte. Não para se culpar, mas para recuperar o seu poder de mudar." 
Ação: "Complete: O que eu faço que alimenta esse padrão é ___"

Passo 3, SOLTAR: "Escolha uma atitude diferente para amanhã. Pequena, concreta, possível." 
Ação: "Amanhã eu vou ___ em vez de ___"`
      },
      {
        title: "💬 Roteiro de Conversa para Cada Nó",
        content: `Nó 1, comunicação: Frase: "Posso te falar como eu me senti quando isso aconteceu?" 
Evitar: começar com acusação.

Nó 2, expectativa: Frase: "Eu preciso te contar o que eu esperava e nunca falei." 
Evitar: esperar que ele perceba sozinho.

Nó 3, silêncio: Frase: "Sinto falta de conversar com você de verdade. Podemos reservar um tempo?" 
Evitar: forçar conversa no momento errado.

Nó 4, controle: Frase: "Deixa eu te pedir ajuda em vez de já resolver." 
Evitar: tomar a frente de tudo e reclamar depois.

Nó 5, comparação: Frase: "Eu sei que às vezes me comparo com outros casais. Isso não é justo com você." 
Evitar: usar outros casais como exemplo negativo.

Nó 6, mágoa guardada: Frase: "Tem algo que eu nunca falei e preciso soltar. Você consegue me ouvir?" 
Evitar: trazer no meio de uma briga.

Nó 7, distanciamento: Frase: "Quero criar um momento só nosso essa semana. Que tal ___ ?" 
Evitar: esperar o outro tomar a iniciativa.`
      },
      {
        title: "📅 Plano de 7 Dias para Desatar um Nó",
        content: `Dia 1: Identifique o nó principal e escreva sobre ele por 5 minutos.
Dia 2: Observe sem reagir. Quando o padrão aparecer, só anote mentalmente.
Dia 3: Converse com Deus sobre esse nó antes de dormir.
Dia 4: Faça uma coisa diferente do seu padrão habitual, por menor que seja.
Dia 5: Escreva uma carta para seu marido que você não vai entregar. Solte tudo.
Dia 6: Escolha um gesto de aproximação sem esperar nada em troca.
Dia 7: Ore agradecendo pelo progresso, mesmo que pequeno. Celebre o processo.`
      },
      {
        title: "🙏 Oração para Desatar",
        content: "Senhor, ilumina o que está escondido em mim. Me mostra onde eu contribuí para os nós do meu casamento, sem que eu precise me punir por isso. Me dá coragem para soltar o que me prende, sabedoria para agir diferente e fé de que você pode restaurar o que parecia perdido. Amém."
      }
    ]
  },
  {
    id: 2,
    title: "Conversas que Curam",
    subtitle: "Roteiros práticos para as conversas mais difíceis do casamento.",
    intro: "Algumas conversas precisam acontecer. Mas ditas do jeito errado, viram briga. Ditas no momento errado, viram muro. Este guia te dá o roteiro exato para cada situação difícil.",
    image: "https://i.imgur.com/OKY6vuh.jpeg",
    accordions: [
      {
        title: "💬 Depois de uma Briga Feia — O que Fazer nas Próximas 24h",
        content: `Linha do tempo prática:
Nas primeiras 2h: Não tente resolver ainda. Respire. Se afaste com amor, não com raiva. Frase permitida: "Preciso de um tempo para me organizar. Depois a gente conversa."

Após 2h a 6h: Quando se acalmar, aproxime-se com um gesto pequeno. Um copo de água, sentar perto. Sem palavras ainda.

Após 6h a 24h: Abra a conversa com o sentimento, não com o fato. Frase: "Me machucou quando isso aconteceu. Não quero ficar assim com você."

O que nunca fazer: trazer outras brigas antigas, falar no calor da raiva, dormir sem pelo menos dizer "a gente resolve isso."

Checklist de reconciliação: 
☐ Eu me acalmei antes de falar. 
☐ Comecei pelo meu sentimento, não pela culpa dele. 
☐ Ouvi sem interromper. 
☐ Pedi desculpas pelo que foi meu. 
☐ Não trouxe brigas antigas.`
      },
      {
        title: "🧊 Quando o Silêncio Tomou Conta — Como Quebrar o Gelo",
        content: `5 formas práticas de reaproximação sem forçar:

1. A pergunta simples: "Você tá bem?" dito com genuína curiosidade, olho no olho, sem cobrar resposta elaborada.
2. O gesto sem palavra: Um café trazido, uma manta colocada, uma mensagem "pensei em você" no meio do dia.
3. A memória boa: "Lembra quando a gente foi naquele lugar?" Reconecta sem precisar tocar no problema.
4. O convite leve: "Quer assistir algo junto hoje à noite?" Sem pressão, sem agenda escondida.
5. O toque singelo: Uma mão no ombro, um abraço de passagem. O corpo reconecta antes das palavras.

O que não fazer: fingir que está tudo bem enquanto está guardando algo, cobrar que ele perceba o silêncio, usar o silêncio como punição.`
      },
      {
        title: "💔 Quando Você Quer se Aproximar Mas Não Sabe Como",
        content: `Diagnóstico rápido em checklist:
☐ Você sente que vai parecer fraca se dar o primeiro passo?
☐ Você espera que ele perceba e venha primeiro?
☐ Você tenta se aproximar mas sai errado e vira briga?
☐ Você não sabe mais o que ele gosta ou o que o toca?

Ações concretas:
Se marcou o primeiro: "Aproximar primeiro é força, não fraqueza. Quem ama age. Escolha uma frase pequena: Sinto sua falta."
Se marcou o segundo: "Ele talvez também não saiba como chegar. Seja a ponte. Diga: Quero me reconectar com você."
Se marcou o terceiro: "Escolha o momento certo. Peça: Tem um momento pra gente conversar?"
Se marcou o quarto: "Pergunte com curiosidade genuína: O que tem te animado ultimamente? O que você precisaria que eu fizesse diferente?"`
      },
      {
        title: "🗣️ Como Pedir Desculpas de Verdade — O Roteiro Completo",
        content: `Desculpa que cura: estrutura em 4 partes:
Parte 1, O erro: "Eu errei quando..." (nome o que você fez, sem justificar ainda)
Parte 2, O impacto: "Eu sei que isso te fez sentir..." (valide o sentimento dele)
Parte 3, A responsabilidade: "Isso foi meu, não foi justo com você."
Parte 4, O compromisso: "Vou me esforçar para..." (ação concreta, não promessa vaga)

Exemplo completo: "Errei quando falei daquele jeito na frente das crianças. Sei que te humilhou e que isso doeu. Foi errado da minha parte. Vou me cuidar mais com as palavras, especialmente quando estou com raiva."

Checklist antes de pedir desculpas: 
☐ Eu já me acalmei. 
☐ Sei exatamente o que foi meu nessa situação. 
☐ Não vou justificar enquanto peço desculpas. 
☐ Estou pronta para ouvir como ele se sentiu.`
      },
      {
        title: "💡 Como Dizer o que Você Precisa Sem Virar Conflito",
        content: `A fórmula simples (comece com EU, não com VOCÊ):

Em vez de: "Você nunca me escuta." 
Diga: "Eu preciso que você me ouça agora. É importante pra mim."

Em vez de: "Você só pensa em você." 
Diga: "Eu me sinto sozinha quando você faz isso. Posso te contar?"

Em vez de: "Você não me valoriza." 
Diga: "Eu preciso me sentir valorizada. Uma coisa pequena que me faz muito bem é..."

Em vez de: "Você nunca tem tempo pra mim." 
Diga: "Sinto falta de tempo com você. Podemos criar um momento nosso essa semana?"

Exercício prático: Escreva uma coisa que você precisa e nunca falou diretamente. Agora reescreva começando com "Eu preciso" ou "Eu sinto". Pratique em voz alta antes de falar com ele.`
      }
    ]
  }
];
