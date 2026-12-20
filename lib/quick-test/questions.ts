/**
 * Prueba rápida sin registro (/prueba): 10 preguntas por nivel.
 *
 * Contenido original de Acertlio escrito para esta prueba, con el estilo de
 * las preguntas de Use of English y Reading de los exámenes tipo Cambridge.
 * Cada pregunta tiene una sola respuesta correcta y una explicación breve en
 * español. Es orientativa: no da un nivel ni una nota de Cambridge.
 */

export type QuickLevel = "A2" | "B1" | "B2" | "C1" | "C2";

export type QuickQuestion = {
  id: string;
  part: "Use of English" | "Vocabulary" | "Reading";
  /** Texto de lectura compartido por varias preguntas (opcional) */
  passage?: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const QUICK_LEVELS: { level: QuickLevel; exam: string; hint: string }[] = [
  { level: "A2", exam: "A2 Key", hint: "Básico" },
  { level: "B1", exam: "B1 Preliminary", hint: "Intermedio" },
  { level: "B2", exam: "B2 First", hint: "Intermedio alto" },
  { level: "C1", exam: "C1 Advanced", hint: "Avanzado" },
  { level: "C2", exam: "C2 Proficiency", hint: "Muy avanzado" },
];

const A2_TEXT =
  "SWIMMING POOL\nClosed on Mondays.\nChildren under 8 must swim with an adult.\nTowels: £1 each.";

const B1_TEXT =
  "Hi Sam,\nI'm sorry I missed football practice on Tuesday. My bike had a flat tyre and the bus was too late, so I couldn't get there in time. I'll definitely be there on Thursday, and I can bring the new balls my dad bought for the team.\nLeo";

const B2_TEXT =
  "Many people think that working from home always saves time. In reality, the hours saved on commuting are often lost elsewhere: without a clear end to the working day, people tend to answer emails late into the evening. Some researchers suggest a simple fix — a short 'fake commute', such as a walk around the block, to separate work from home life.";

const C1_TEXT =
  "For decades, open-plan offices were sold as a way to boost collaboration. Yet studies tracking how employees interact have found the opposite: when the walls came down, face-to-face conversation fell, and people retreated into email and headphones. The lesson is not that open offices are inherently bad, but that physical layout alone does little to change how people choose to work.";

const C2_TEXT =
  "There is a peculiar modern anxiety about boredom, as though an idle mind were a malfunction to be fixed with a screen. Yet many writers have argued that boredom is less an absence than a threshold: the restless, uncomfortable state from which daydreaming, and often original thought, emerges. To eliminate it entirely may be to close the door on the very conditions that make reflection possible.";

export const QUICK_TEST: Record<QuickLevel, QuickQuestion[]> = {
  A2: [
    {
      id: "a2-1",
      part: "Use of English",
      prompt: "I ___ to the cinema with my friends last Saturday.",
      options: ["go", "went", "gone", "going"],
      answer: 1,
      explanation: "«Last Saturday» habla del pasado terminado: pasado simple, «went».",
    },
    {
      id: "a2-2",
      part: "Use of English",
      prompt: "There aren't ___ apples in the fridge.",
      options: ["some", "a", "any", "much"],
      answer: 2,
      explanation: "En frases negativas con plurales se usa «any». «Much» va con incontables.",
    },
    {
      id: "a2-3",
      part: "Use of English",
      prompt: "My sister is ___ than me.",
      options: ["taller", "tall", "tallest", "more tall"],
      answer: 0,
      explanation: "Comparativo de un adjetivo corto: «tall» → «taller than».",
    },
    {
      id: "a2-4",
      part: "Use of English",
      prompt: "We usually have lunch ___ one o'clock.",
      options: ["in", "on", "by", "at"],
      answer: 3,
      explanation: "Con horas concretas se usa «at»: at one o'clock, at 5:30.",
    },
    {
      id: "a2-5",
      part: "Vocabulary",
      prompt: "It's cold in here. Could you ___ the window, please?",
      options: ["close", "open", "turn", "put"],
      answer: 0,
      explanation: "Si hace frío, lo lógico es pedir que cierren la ventana: «close the window».",
    },
    {
      id: "a2-6",
      part: "Use of English",
      prompt: "She always takes ___ umbrella when it rains.",
      options: ["a", "an", "any", "some"],
      answer: 1,
      explanation: "«Umbrella» empieza por sonido vocálico, así que el artículo es «an».",
    },
    {
      id: "a2-7",
      part: "Use of English",
      prompt: "How ___ does this T-shirt cost?",
      options: ["many", "long", "much", "often"],
      answer: 2,
      explanation: "Para preguntar un precio: «How much does it cost?».",
    },
    {
      id: "a2-8",
      part: "Reading",
      passage: A2_TEXT,
      prompt: "When can't you use the pool?",
      options: ["On Mondays", "On Saturdays", "In the evenings"],
      answer: 0,
      explanation: "El cartel dice «Closed on Mondays»: los lunes está cerrada.",
    },
    {
      id: "a2-9",
      part: "Reading",
      passage: A2_TEXT,
      prompt: "A six-year-old child…",
      options: ["can't go in the pool.", "pays £1 to go in.", "must be in the water with an adult."],
      answer: 2,
      explanation: "Los menores de 8 años deben nadar con un adulto («must swim with an adult»).",
    },
    {
      id: "a2-10",
      part: "Reading",
      passage: A2_TEXT,
      prompt: "What costs £1?",
      options: ["Going into the pool", "A towel", "A swimming lesson"],
      answer: 1,
      explanation: "«Towels: £1 each»: lo que cuesta 1 libra es cada toalla.",
    },
  ],

  B1: [
    {
      id: "b1-1",
      part: "Use of English",
      prompt: "If it ___ tomorrow, we'll stay at home.",
      options: ["will rain", "rains", "rained", "would rain"],
      answer: 1,
      explanation: "Primer condicional: «if» + presente, y «will» en la otra parte.",
    },
    {
      id: "b1-2",
      part: "Use of English",
      prompt: "I've lived in this town ___ 2019.",
      options: ["for", "from", "since", "ago"],
      answer: 2,
      explanation: "Con un punto de inicio (un año, una fecha) se usa «since». «For» va con periodos: for six years.",
    },
    {
      id: "b1-3",
      part: "Use of English",
      prompt: "I'm not used to ___ up so early.",
      options: ["getting", "get", "got", "have got"],
      answer: 0,
      explanation: "«Be used to» va seguido de -ing: I'm used to getting up early.",
    },
    {
      id: "b1-4",
      part: "Vocabulary",
      prompt: "The film was so ___ that I fell asleep.",
      options: ["bored", "boredom", "bore", "boring"],
      answer: 3,
      explanation: "La película es «boring» (aburrida); la persona está «bored» (aburrida).",
    },
    {
      id: "b1-5",
      part: "Use of English",
      prompt: "Students ___ wear a uniform at my school. If they don't, they get into trouble.",
      options: ["must", "mustn't", "don't have to", "needn't"],
      answer: 0,
      explanation: "Si no llevarlo trae problemas, es una obligación: «must». Las otras opciones dicen que está prohibido o que no hace falta.",
    },
    {
      id: "b1-6",
      part: "Vocabulary",
      prompt: "Could you look ___ my cat while I'm on holiday?",
      options: ["for", "after", "up", "at"],
      answer: 1,
      explanation: "«Look after» = cuidar. «Look for» = buscar; «look up» = buscar en un diccionario.",
    },
    {
      id: "b1-7",
      part: "Use of English",
      prompt: "This is the town ___ I was born.",
      options: ["which", "who", "where", "what"],
      answer: 2,
      explanation: "Para un lugar se usa «where»: the town where I was born.",
    },
    {
      id: "b1-8",
      part: "Reading",
      passage: B1_TEXT,
      prompt: "Why did Leo miss football practice?",
      options: ["He was ill.", "He had problems getting there.", "He forgot about it."],
      answer: 1,
      explanation: "Tenía la rueda pinchada y el autobús llegó tarde: no pudo llegar a tiempo.",
    },
    {
      id: "b1-9",
      part: "Reading",
      passage: B1_TEXT,
      prompt: "What does Leo say he will do on Thursday?",
      options: ["Repair his bike", "Buy some new balls", "Go to practice"],
      answer: 2,
      explanation: "«I'll definitely be there on Thursday»: irá al entrenamiento.",
    },
    {
      id: "b1-10",
      part: "Reading",
      passage: B1_TEXT,
      prompt: "Who bought the new balls?",
      options: ["Sam", "Leo's father", "Leo"],
      answer: 1,
      explanation: "«The new balls my dad bought»: las compró el padre de Leo.",
    },
  ],

  B2: [
    {
      id: "b2-1",
      part: "Use of English",
      prompt: "Despite ___ tired, she finished the race.",
      options: ["she was", "to be", "being", "be"],
      answer: 2,
      explanation: "«Despite» va seguido de un nombre o de -ing: despite being tired.",
    },
    {
      id: "b2-2",
      part: "Use of English",
      prompt: "I wish I ___ more time to study last year.",
      options: ["had had", "had", "would have", "have had"],
      answer: 0,
      explanation: "Arrepentimiento sobre el pasado: «wish» + pasado perfecto (had had).",
    },
    {
      id: "b2-3",
      part: "Vocabulary",
      prompt: "The meeting has been ___ until next week.",
      options: ["put out", "put up", "put away", "put off"],
      answer: 3,
      explanation: "«Put off» = aplazar. «Put out» = apagar; «put away» = guardar.",
    },
    {
      id: "b2-4",
      part: "Use of English",
      prompt: "He ___ have left already: his coat is still here.",
      options: ["can't", "mustn't", "shouldn't", "needn't"],
      answer: 0,
      explanation: "Deducción negativa sobre el pasado: «can't have» + participio (es imposible que se haya ido).",
    },
    {
      id: "b2-5",
      part: "Vocabulary",
      prompt: "The ___ of the new bridge took three years.",
      options: ["constructive", "construction", "construct", "constructed"],
      answer: 1,
      explanation: "Después de «the» y antes de «of» hace falta un nombre: construction.",
    },
    {
      id: "b2-6",
      part: "Use of English",
      prompt: "By the time we arrived at the cinema, the film ___.",
      options: ["has started", "started", "had started", "starts"],
      answer: 2,
      explanation: "Una acción anterior a otra pasada: pasado perfecto (had started).",
    },
    {
      id: "b2-7",
      part: "Use of English",
      prompt: "It's high time you ___ a decision.",
      options: ["made", "make", "will make", "have made"],
      answer: 0,
      explanation: "«It's high time» va seguido de pasado simple, aunque hable del presente.",
    },
    {
      id: "b2-8",
      part: "Reading",
      passage: B2_TEXT,
      prompt: "According to the text, what often happens to the time saved on commuting?",
      options: ["It is used for exercise.", "It is spent doing more work.", "It is spent with the family."],
      answer: 1,
      explanation: "El texto dice que la gente acaba contestando emails hasta tarde: se va en trabajo.",
    },
    {
      id: "b2-9",
      part: "Reading",
      passage: B2_TEXT,
      prompt: "What is the 'fake commute' for?",
      options: ["To mark the end of the working day", "To get fitter", "To start work earlier"],
      answer: 0,
      explanation: "Sirve para separar el trabajo de la vida en casa, es decir, marcar el final de la jornada.",
    },
    {
      id: "b2-10",
      part: "Reading",
      passage: B2_TEXT,
      prompt: "What is the writer's main point?",
      options: [
        "Working from home has no advantages.",
        "Everyone should work from home.",
        "The benefits of working from home are less simple than people think.",
      ],
      answer: 2,
      explanation: "El texto matiza la idea de que siempre ahorra tiempo («In reality…»), sin decir que no tenga ventajas.",
    },
  ],

  C1: [
    {
      id: "c1-1",
      part: "Use of English",
      prompt: "Hardly ___ the house when it started to rain.",
      options: ["I had left", "had I left", "I left", "I did leave"],
      answer: 1,
      explanation: "Con «Hardly» al principio hay inversión: hardly had I left… when…",
    },
    {
      id: "c1-2",
      part: "Vocabulary",
      prompt: "She has a ___ for exaggerating, so don't believe everything she says.",
      options: ["fame", "prestige", "reputation", "popularity"],
      answer: 2,
      explanation: "«Have a reputation for + -ing» = tener fama de. «Fame» es ser famoso, y «prestige» y «popularity» no encajan con «for exaggerating».",
    },
    {
      id: "c1-3",
      part: "Use of English",
      prompt: "___ you need any further information, please do not hesitate to contact us.",
      options: ["Would", "Unless", "Should", "Had"],
      answer: 2,
      explanation: "«Should you need…» es un condicional formal con inversión (= If you need…).",
    },
    {
      id: "c1-4",
      part: "Vocabulary",
      prompt: "It ___ without saying that safety comes first.",
      options: ["comes", "goes", "stands", "speaks"],
      answer: 1,
      explanation: "Expresión fija: «It goes without saying» = ni que decir tiene.",
    },
    {
      id: "c1-5",
      part: "Vocabulary",
      prompt: "The company has been ___ heavy criticism for its prices.",
      options: ["coming up with", "coming across", "coming round", "coming under"],
      answer: 3,
      explanation: "«Come under criticism» = recibir críticas.",
    },
    {
      id: "c1-6",
      part: "Vocabulary",
      prompt: "The decision was completely ___ and impossible to justify.",
      options: ["arbitrary", "arbitrate", "arbitration", "arbitrarily"],
      answer: 0,
      explanation: "Después de «was completely» hace falta un adjetivo: arbitrary (arbitrario).",
    },
    {
      id: "c1-7",
      part: "Use of English",
      prompt: "Not until the end of the film ___ who the killer was.",
      options: ["we realised", "had realised", "did we realise", "we did realise"],
      answer: 2,
      explanation: "«Not until…» al principio provoca inversión en la oración principal: did we realise.",
    },
    {
      id: "c1-8",
      part: "Reading",
      passage: C1_TEXT,
      prompt: "What did the studies find after the walls were removed?",
      options: ["More face-to-face conversation", "Less face-to-face conversation", "No change in how people interacted"],
      answer: 1,
      explanation: "«Face-to-face conversation fell»: hubo menos conversación en persona.",
    },
    {
      id: "c1-9",
      part: "Reading",
      passage: C1_TEXT,
      prompt: "The phrase 'retreated into email and headphones' suggests that people…",
      options: ["avoided direct interaction.", "worked fewer hours.", "complained to their managers."],
      answer: 0,
      explanation: "«Retreat into» = refugiarse en: se aislaron y evitaron hablar cara a cara.",
    },
    {
      id: "c1-10",
      part: "Reading",
      passage: C1_TEXT,
      prompt: "What is the main point of the text?",
      options: [
        "Open-plan offices should be banned.",
        "Email is more efficient than conversation.",
        "Office layout by itself does little to change how people work.",
      ],
      answer: 2,
      explanation: "La última frase lo dice: el espacio físico por sí solo cambia poco cómo trabaja la gente.",
    },
  ],

  C2: [
    {
      id: "c2-1",
      part: "Use of English",
      prompt: "Little ___ that his decision would change the company forever.",
      options: ["he knew", "did he know", "knew he", "he did know"],
      answer: 1,
      explanation: "«Little» al principio con sentido negativo pide inversión con auxiliar: little did he know.",
    },
    {
      id: "c2-2",
      part: "Vocabulary",
      prompt: "After months of negotiations, the two sides finally saw ___ to eye.",
      options: ["face", "head", "eye", "hand"],
      answer: 2,
      explanation: "Expresión fija: «see eye to eye» = estar de acuerdo.",
    },
    {
      id: "c2-3",
      part: "Vocabulary",
      prompt: "She was ___ to admit that she had made a mistake.",
      options: ["loathe", "loath", "loathing", "loathsome"],
      answer: 1,
      explanation: "«Be loath to do something» = ser reacio a hacer algo. «Loathe» es el verbo (detestar).",
    },
    {
      id: "c2-4",
      part: "Vocabulary",
      prompt: "The new regulations will ___ effect in January.",
      options: ["come", "make", "bring", "take"],
      answer: 3,
      explanation: "«Take effect» = entrar en vigor. Con «come» haría falta «into»: come into effect.",
    },
    {
      id: "c2-5",
      part: "Vocabulary",
      prompt: "His explanation didn't hold ___ under close scrutiny.",
      options: ["water", "ground", "court", "sway"],
      answer: 0,
      explanation: "«Not hold water» = no sostenerse, no ser convincente.",
    },
    {
      id: "c2-6",
      part: "Vocabulary",
      prompt: "The ending was deliberately ___, leaving viewers to draw their own conclusions.",
      options: ["ambiguity", "unambiguous", "ambiguously", "ambiguous"],
      answer: 3,
      explanation: "Hace falta un adjetivo y el sentido es «abierto a interpretaciones»: ambiguous.",
    },
    {
      id: "c2-7",
      part: "Use of English",
      prompt: "Were it not ___ her help, we would never have finished on time.",
      options: ["for", "by", "with", "without"],
      answer: 0,
      explanation: "«Were it not for…» = si no fuera por… (condicional formal con inversión).",
    },
    {
      id: "c2-8",
      part: "Reading",
      passage: C2_TEXT,
      prompt: "How does the writer view the modern attitude to boredom?",
      options: ["As sensible and well founded", "As somewhat misguided", "As a recent scientific discovery"],
      answer: 1,
      explanation: "Habla de una «peculiar modern anxiety» y luego la rebate con «Yet…»: la ve equivocada.",
    },
    {
      id: "c2-9",
      part: "Reading",
      passage: C2_TEXT,
      prompt: "Saying boredom is 'less an absence than a threshold' means it is…",
      options: ["a complete lack of activity.", "a serious problem to be solved.", "a starting point for something else."],
      answer: 2,
      explanation: "«Threshold» = umbral: el punto de partida del que surgen la ensoñación y las ideas.",
    },
    {
      id: "c2-10",
      part: "Reading",
      passage: C2_TEXT,
      prompt: "The writer suggests that eliminating boredom entirely might…",
      options: ["improve people's concentration.", "reduce the chances for reflection.", "make people more productive."],
      answer: 1,
      explanation: "Eliminarlo del todo «may close the door» a las condiciones que permiten reflexionar.",
    },
  ],
};
