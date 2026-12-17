from common import *

LEVEL = "B2"

EX = [
# ══════════ USE OF ENGLISH 1 · Vocabulario y colocaciones (7) ══════════
ex("uoe_vocab", "Colocaciones B2", "Verbo + sustantivo", SORT({
    "make": ["an appointment", "a fortune", "an excuse", "the most of"],
    "do": ["research", "harm", "business", "your duty"],
    "take": ["advantage of", "responsibility", "into account", "a risk"],
    "pay": ["attention", "a compliment", "a visit", "tribute"],
})),
ex("uoe_vocab", "Elige la palabra exacta", "Matices de significado", C([
    ("The company has ___ a new policy on working from home.", "introduced", "presented|entered|produced", "'Introduce a policy' = implantar una política."),
    ("It's hard to ___ a balance between work and family life.", "strike", "hit|beat|knock", "'Strike a balance' = encontrar el equilibrio."),
    ("Prices have ___ sharply over the past year.", "risen", "raised|grown up|lifted", "Rise (intransitivo) vs raise (transitivo)."),
    ("She was ___ with a difficult decision.", "faced", "met|fronted|opposed"),
    ("The new law will come into ___ next month.", "force", "power|action|practice"),
    ("Can you ___ an eye on my bag while I go to the toilet?", "keep", "hold|put|watch"),
    ("We need to ___ a solution before Friday.", "come up with", "come out of|come across to|come down on"),
    ("The film didn't ___ up to my expectations.", "live", "come|stand|get"),
])),
ex("uoe_vocab", "Phrasal verbs B2", "Significado en contexto", PAIRS([
    ("turn down", "refuse an offer"),
    ("put up with", "tolerate"),
    ("bring up", "raise a child / mention a topic"),
    ("carry out", "do or complete a task"),
    ("look into", "investigate"),
    ("cut down on", "reduce the amount of"),
    ("make up for", "compensate for"),
    ("come across", "find by chance"),
], "Phrasal verb", "Significado")),
ex("uoe_vocab", "Expresiones fijas", "Banco de palabras", BANK(
    """Starting your own business is not a decision to take [lightly]. You need to weigh up the pros and [cons] carefully. In the [long] run, it can be very rewarding, but at [first] you will probably have to work round the clock. It's a good idea to keep your [options] open and not to put all your eggs in one [basket].""",
    "heavily|short|ideas|bag")),
ex("uoe_vocab", "Palabras que se confunden", "Caza el error", ERR([
    "The hotel was very {comfortable>convenient} for the station — only two minutes' walk. // Convenient = bien situado / práctico.",
    "He {denied>refused} to help us, so we did it ourselves. // Refuse to do something.",
    "The {actual>current} situation is very worrying. // Actual = real, verdadero; current = actual.",
    "She {assisted>attended} a conference in Berlin last week. // Attend = asistir a un evento.",
    "I'd like to {remember>remind} you that the deadline is tomorrow. // Remind someone.",
    "The police are working hard to {avoid>prevent} crime in the area. // Prevent = impedir que algo ocurra.",
    "He has a very {sensible>sensitive} skin and burns easily. // Sensitive = sensible (piel, persona).",
])),
ex("uoe_vocab", "Preposiciones dependientes B2", "Escribe la preposición", TYPE(
    """1. She insisted [on] paying for the meal.
2. The decision depends [on] the results of the survey.
3. He was accused [of] stealing the money.
4. I'm not familiar [with] this software.
5. They succeeded [in] finishing the project on time.
6. We were impressed [by|with] her presentation.
7. There has been a sharp increase [in] prices.
8. She apologised [for] being late."""
), instructions="Escribe la preposición que falta."),
ex("uoe_vocab", "Adjetivos fuertes", "Intensificadores", C([
    ("The view from the top was absolutely ___.", "breathtaking", "nice|good|pretty", "Con 'absolutely' se usan adjetivos extremos."),
    ("I was ___ exhausted after the marathon.", "completely", "very|a bit|slightly"),
    ("The exam was ___ difficult — nobody finished it.", "extremely", "absolutely|totally|utterly", "'Difficult' no es extremo: very/extremely."),
    ("After the long flight, we were absolutely ___.", "starving", "hungry|thirsty|peckish"),
    ("The concert was ___ brilliant!", "absolutely", "very|fairly|quite a"),
    ("It's ___ freezing outside — wear a coat!", "absolutely", "very|extremely|rather"),
])),

# ══════════ USE OF ENGLISH 2 · Gramática (7) ══════════
ex("uoe_grammar", "Open cloze: el teletrabajo", "Palabras gramaticales", TYPE(
    """Working from home has become increasingly popular [over|in] the last few years. Many people say they are more productive [than] they were in the office, [as|since|because] they don't waste time commuting. However, not everyone agrees. Some employees find it difficult to separate work [from] their personal lives, and others miss the social side of office life. [What] seems clear is that the way we work has changed for good. [Whether] this is a positive development or [not] remains to be seen. In any [case|event], few people want to go back to the old ways completely.""")),
ex("uoe_grammar", "Ordena la frase B2", "Estructuras avanzadas", ORDER([
    ("Not only did she win the race, but she also broke the record.", "No solo ganó la carrera, sino que también batió el récord."),
    ("I wish I had studied harder for the exam.", "Ojalá hubiera estudiado más para el examen."),
    ("The meeting has been put off until next week.", "La reunión se ha aplazado hasta la semana que viene."),
    ("It's high time we left for the airport.", "Ya es hora de que salgamos para el aeropuerto."),
    ("She is said to be the best doctor in town.", "Se dice que es la mejor médica de la ciudad."),
    ("Had I known about the party, I would have come.", "Si lo hubiera sabido, habría venido."),
])),
ex("uoe_grammar", "Tiempos y estructuras", "Elige la forma correcta", C([
    ("By the time we arrived, the film ___.", "had already started", "already started|has already started|was already starting"),
    ("This time next week, I ___ on a beach in Greece.", "will be lying", "will lie|am lying|lie"),
    ("She ___ for three hours when she finally found the answer.", "had been working", "has worked|was worked|works"),
    ("If I ___ you, I'd accept the offer.", "were", "am|would be|will be"),
    ("I'd rather you ___ smoke in the car.", "didn't", "don't|won't|not"),
    ("He denied ___ the window.", "breaking", "to break|break|broke"),
    ("We're looking forward ___ you next week.", "to seeing", "to see|seeing|see"),
    ("I'm not used ___ on the left.", "to driving", "to drive|drive|driving"),
])),
ex("uoe_grammar", "Partículas clave", "Banco de palabras", BANK(
    """It was not [until] midnight that the results were announced. [Despite] the rain, thousands of supporters waited outside. [As] soon as the winner appeared, the crowd started cheering. [Whatever] happens next, it will be a night to remember. [Even] the losing candidate admitted that the campaign had been fair, [although] he said he was disappointed.""",
    "Since|However|Unless|Spite")),
ex("uoe_grammar", "Errores gramaticales B2", "Caza el error", ERR([
    "She suggested {to go>going} to the cinema. // Suggest + -ing.",
    "He {has>had} been working there for ten years when he retired. // Past perfect continuous.",
    "Despite {it rained>the rain}, we enjoyed the match. // Despite + sustantivo o -ing.",
    "I wish I {can>could} speak Japanese. // Wish + pasado para el presente.",
    "The number of tourists {have>has} increased. // 'The number of' + singular.",
    "Neither of my brothers {like>likes} football. // Neither of + verbo singular (formal).",
    "She made me {waiting>wait} for an hour. // Make someone + infinitivo sin 'to'.",
])),
ex("uoe_grammar", "Open cloze en frases", "Gramática esencial B2", TYPE(
    """1. I'd [rather] walk than take the bus.
2. You'd better leave now, [otherwise|or] you'll miss the train.
3. [Hardly|Scarcely|Barely] had we sat down when the phone rang.
4. She's [used|accustomed] to working long hours.
5. The more you practise, the [better] you'll get.
6. He spoke so quietly [that] nobody heard him.
7. It's the [first] time I've ever been to Japan.
8. [However] hard I try, I can't remember his name."""
)),
ex("uoe_grammar", "Verbos + gerundio o infinitivo", "Clasifica", SORT({
    "+ -ing": ["enjoy", "avoid", "deny", "mind", "consider", "give up"],
    "+ to": ["decide", "refuse", "afford", "manage", "promise", "hope"],
})),

# ══════════ USE OF ENGLISH 3 · Formación de palabras (6) ══════════
ex("uoe_wordform", "Formación de palabras: tecnología", "Sustantivos y adjetivos", TYPE(
    """Smartphones have had a [significant]{SIGNIFY} impact on our lives. Their [popularity]{POPULAR} has grown so fast that it is now almost [impossible]{POSSIBLE} to imagine life without them. Some experts are worried about our increasing [dependence|dependency]{DEPEND} on technology. They claim that constant [notifications]{NOTIFY} reduce our ability to concentrate and affect the quality of our [relationships|relations]{RELATE}. Others argue that, used [sensibly]{SENSE}, phones bring more benefits than [disadvantages]{ADVANTAGE}."""
)),
ex("uoe_wordform", "Prefijos negativos", "un- / in- / im- / dis- / ir-", SORT({
    "un-": ["likely", "employed", "fortunate", "able"],
    "in-": ["dependent", "visible", "accurate", "efficient"],
    "im-": ["possible", "patient", "mature", "polite"],
    "dis-": ["honest", "agree", "appear", "satisfied"],
    "ir-": ["responsible", "regular", "relevant"],
})),
ex("uoe_wordform", "Familias de palabras", "Verbo → sustantivo", PAIRS([
    ("decide", "decision"),
    ("succeed", "success"),
    ("explain", "explanation"),
    ("behave", "behaviour"),
    ("choose", "choice"),
    ("lose", "loss"),
    ("advertise", "advertisement"),
    ("prove", "proof"),
], "Verbo", "Sustantivo")),
ex("uoe_wordform", "Formación de palabras en frases", "Cambios de categoría", TYPE(
    """1. The flight was cancelled because of the bad [visibility]{VISIBLE}.
2. He was [unable]{ABLE} to attend the meeting.
3. The [majority]{MAJOR} of students passed the exam.
4. She spoke [confidently]{CONFIDENT} in front of the audience.
5. There's a [shortage]{SHORT} of nurses in many hospitals.
6. The museum is famous for its [collection]{COLLECT} of modern art.
7. His [behaviour|behavior]{BEHAVE} in class has improved a lot.
8. It was a [remarkable]{REMARK} achievement."""
)),
ex("uoe_wordform", "¿Qué tipo de palabra falta?", "Pensar la categoría gramatical", C([
    ("'She showed great ___ during the crisis.' (CALM) What type of word is needed?", "A noun: calmness", "An adjective: calm|An adverb: calmly"),
    ("'He answered the question ___.' (HONEST) What type of word is needed?", "An adverb: honestly", "A noun: honesty|An adjective: honest"),
    ("'The results were very ___.' (DISAPPOINT) What type of word is needed?", "An adjective: disappointing", "A noun: disappointment|A verb: disappoint"),
    ("'There's no ___ that he's guilty.' (PROVE) What type of word is needed?", "A noun: proof", "A verb: proved|An adjective: provable"),
    ("'We need to ___ the road.' (WIDE) What type of word is needed?", "A verb: widen", "A noun: width|An adverb: widely"),
    ("'It was a very ___ experience.' (FORGET) What type of word is needed?", "An adjective: unforgettable", "A noun: forgetfulness|A verb: forgot"),
])),
ex("uoe_wordform", "Sufijos que se confunden", "Caza el error", ERR([
    "She is a very {creativity>creative} person. // Adjetivo: creative.",
    "The {arrive>arrival} of the train was delayed. // Sustantivo: arrival.",
    "He apologised {sincere>sincerely} for the mistake. // Adverbio: sincerely.",
    "There was a {dramatical>dramatic} increase in sales. // Dramatic (no existe 'dramatical').",
    "The {safeness>safety} of the passengers is our priority. // Safety.",
    "Her {explaination>explanation} was very clear. // Explain → explanation.",
])),

# ══════════ USE OF ENGLISH 4 · Transformaciones (6) ══════════
ex("uoe_transform", "Transformaciones clave I", "Estructuras típicas del FCE", TR([
    ("I haven't seen Maria for three years.", "last", "I", "Maria three years ago.", "last saw"),
    ("It wasn't necessary for you to bring a present.", "need", "You", "a present.", "didn't need to bring|needn't have brought"),
    ("'I'll call you tomorrow,' said Tom.", "promised", "Tom", "me the next day.", "promised to call|promised he would call|promised that he would call"),
    ("Paul started working here five years ago.", "been", "Paul", "here for five years.", "has been working|has been employed"),
    ("They will build a new hospital next year.", "be", "A new hospital", "next year.", "will be built"),
    ("I regret not going to the party.", "wish", "I", "to the party.", "wish I had gone|wish I'd gone"),
])),
ex("uoe_transform", "Transformaciones clave II", "Comparativos y condicionales", TR([
    ("This film isn't as good as the book.", "than", "The book", "the film.", "is better than"),
    ("I didn't take an umbrella, so I got wet.", "taken", "If I", "an umbrella, I wouldn't have got wet.", "had taken"),
    ("It's not worth complaining.", "point", "There's", "complaining.", "no point in|no point"),
    ("She was too tired to continue.", "enough", "She", "to continue.", "wasn't energetic enough|was not energetic enough|didn't have enough energy|did not have enough energy"),
    ("They say he is a millionaire.", "said", "He", "a millionaire.", "is said to be"),
    ("We couldn't go out because of the storm.", "prevented", "The storm", "out.", "prevented us from going|prevented us going"),
])),
ex("uoe_transform", "Estructuras equivalentes", "Une cada frase con su equivalente", PAIRS([
    ("It's ages since I saw him.", "I haven't seen him for ages."),
    ("He's too young to drive.", "He isn't old enough to drive."),
    ("You'd better hurry.", "You should hurry."),
    ("I'd rather stay in.", "I'd prefer to stay in."),
    ("She's likely to win.", "She will probably win."),
    ("It's not necessary to book.", "You don't have to book."),
    ("I'm not used to the cold.", "The cold is new to me."),
], "Frase", "Equivalente")),
ex("uoe_transform", "¿Mantiene el significado?", "Detectar cambios de sentido", C([
    ("'I gave up smoking two years ago.' Which sentence means the same?", "I haven't smoked for two years.", "I've been smoking for two years.|I started smoking two years ago."),
    ("'You must not use your phone.' Which sentence means the same?", "You aren't allowed to use your phone.", "You don't have to use your phone.|You needn't use your phone."),
    ("'She might come later.' Which sentence means the same?", "It's possible that she'll come later.", "She will definitely come later.|She has to come later."),
    ("'Hardly anyone came to the meeting.' Which sentence means the same?", "Very few people came to the meeting.", "Most people came to the meeting.|Nobody came to the meeting at all."),
    ("'I wish I hadn't said that.' Which sentence means the same?", "I regret saying that.", "I'm glad I said that.|I want to say that."),
    ("'He ran out of money.' Which sentence means the same?", "He had no money left.", "He earned a lot of money.|He ran to the bank."),
])),
ex("uoe_transform", "Transformaciones clave III", "Phrasal verbs y expresiones", TR([
    ("We postponed the meeting until Friday.", "off", "We", "until Friday.", "put the meeting off|put off the meeting|put it off"),
    ("I can't tolerate his rudeness any more.", "up", "I can't", "his rudeness any more.", "put up with"),
    ("She resembles her mother.", "takes", "She", "her mother.", "takes after"),
    ("It's possible that he forgot.", "may", "He", ".", "may have forgotten"),
    ("The concert was cancelled because of the weather.", "called", "The concert", "because of the weather.", "was called off"),
    ("I found an old photo by chance.", "came", "I", "an old photo.", "came across"),
])),
ex("uoe_transform", "Ordena la transformación", "Reconstruye la segunda frase", ORDER([
    ("It was the first time I had ever seen snow.", "I had never seen snow before."),
    ("She is believed to have left the country.", "People believe she has left the country."),
    ("I'd rather you didn't tell anyone.", "Please don't tell anyone."),
    ("No sooner had we arrived than it started to rain.", "It started to rain as soon as we arrived."),
    ("He is not used to working at night.", "Working at night is new for him."),
    ("There's no point in waiting any longer.", "It's useless to wait any longer."),
])),

# ══════════ READING PART 5 · Comprensión (6) ══════════
ex("r_long", "El chef que dejó la ciudad", "Comprensión detallada", C(passage="""THE CHEF WHO LEFT THE CITY

For fifteen years, Daniel Ortega ran one of the most fashionable restaurants in Madrid. Critics loved his food, tables were booked months in advance, and his face regularly appeared in magazines. Then, three years ago, he sold everything and moved to a small village in the mountains of Asturias.

'People thought I'd gone mad,' he admits. 'But I was exhausted. I was working eighteen hours a day, and I'd stopped enjoying cooking. Running a restaurant at that level is more about managing staff and keeping investors happy than about food.'

His new restaurant has just six tables and opens only four days a week. Almost everything on the menu comes from within twenty kilometres: vegetables from his own garden, cheese from a neighbour's farm, meat from local producers. 'I cook what's available,' he says. 'If it rains for a week and the vegetables aren't ready, the menu changes. Customers have to trust me.'

Surprisingly, the move has not hurt his reputation. If anything, it has increased it. Food lovers now travel hundreds of kilometres to eat at his tables, and the waiting list is longer than it ever was in Madrid. 'That wasn't the plan,' he laughs. 'I wanted a quieter life. I'm still trying to find it.'""", items=[
    ("Why did Daniel leave Madrid?", "He had lost his enthusiasm for his work.", "His restaurant was losing money.|The critics stopped liking his food.|He wanted to become famous."),
    ("According to Daniel, running a top restaurant involves", "more business management than cooking.", "less work than people imagine.|working with investors who love food.|cooking for magazines."),
    ("What does he say about the menu?", "It depends on what local producers can supply.", "It never changes.|It includes food from all over Spain.|Customers choose what he cooks."),
    ("What is surprising about the move?", "He has become even more popular.", "Nobody visits his new restaurant.|He has opened a bigger restaurant.|He has stopped cooking."),
    ("What does the last sentence suggest?", "His life is still busier than he wanted.", "He regrets leaving Madrid.|He is going to close the restaurant.|He has found a quiet life at last."),
])),
ex("r_long", "La ciencia del aburrimiento", "Verdadero o falso", TF(
    """WHY BOREDOM MIGHT BE GOOD FOR YOU

Most of us try to avoid boredom at all costs. The moment we have nothing to do, we reach for our phones. But a growing number of psychologists believe that boredom has an important function.

In one well-known study, participants were asked to do a very dull task — copying numbers from a phone book — before completing a creativity test. Those who had done the boring task came up with more original ideas than a group who had gone straight to the test. The researchers concluded that boredom encourages the mind to wander, and that this 'daydreaming' can lead to creative thinking.

That doesn't mean that all boredom is useful. Long periods of boredom, particularly at work, are linked to stress and poor health. The key, experts suggest, is to allow ourselves short moments of doing nothing, rather than filling every spare minute with screens.""",
    [("Psychologists all agree that boredom is harmful.", False, "Un número creciente piensa que tiene una función."),
     ("In the study, one group copied numbers before a test.", True),
     ("The group who did the boring task was more creative.", True),
     ("The researchers think daydreaming can help creativity.", True),
     ("The article says long periods of boredom at work are healthy.", False, "Se relacionan con estrés y mala salud."),
     ("Experts recommend using every free minute productively.", False, "Recomiendan momentos breves sin hacer nada.")])),
ex("r_long", "Actitud y opinión del autor", "Inferir la intención", C([
    ("'Of course, the council claims the new car park will \"improve the town centre\". I'll believe it when I see it.' The writer feels", "doubtful.", "enthusiastic.|grateful.|confused."),
    ("'I'd always assumed that marathon runners were superhuman. Then I met Sue, a 70-year-old grandmother who has run forty of them.' The writer was", "surprised.", "disappointed.|bored.|worried."),
    ("'The hotel looked nothing like the photos on its website.' The writer is", "complaining.", "recommending the hotel.|apologising.|giving directions."),
    ("'Whatever you do, don't miss the view from the castle at sunset.' The writer is", "giving advice.", "making a complaint.|expressing regret.|describing a problem."),
    ("'Looking back, I can't believe how nervous I was about moving abroad. It was the best decision I ever made.' The writer feels", "glad about a past decision.", "anxious about the future.|sorry about moving.|unsure what to do."),
    ("'Some say social media brings people together. Personally, I'm not so sure.' The writer is", "expressing a different opinion.", "agreeing completely.|giving facts.|telling a story."),
])),
ex("r_long", "Aprender un instrumento de adulto", "Comprensión de artículo", C(passage="""IT'S NEVER TOO LATE TO PLAY

When Helen Price retired from her job as a nurse at sixty-two, her children bought her a cello. 'I'd always wanted to play,' she says, 'but there was never time. I was raising a family and working night shifts.'

The first few months were frustrating. 'My fingers wouldn't do what I wanted, and the sounds I made were terrible. My husband started going for very long walks!' But she refused to give up. She found a teacher who specialised in adult beginners and practised for half an hour every day.

Research suggests Helen's experience is not unusual. Adults often learn more slowly than children at first, partly because they are more self-critical. However, they tend to be better at understanding theory and at planning their practice. 'Children learn by copying,' explains music teacher Mark Hill. 'Adults want to understand why. That can be an advantage.'

Five years later, Helen plays in a local orchestra. 'I'll never be a professional,' she says, 'but that isn't the point. Every rehearsal is the highlight of my week.'""", items=[
    ("Why didn't Helen learn the cello earlier?", "She was too busy with work and family.", "She couldn't afford one.|Her husband didn't like music.|She had no teacher nearby."),
    ("The reference to her husband's long walks suggests that", "her playing was unpleasant to listen to.", "he wanted to get fit.|he was looking for a teacher.|he didn't like her teacher."),
    ("According to the article, adult learners", "are often too hard on themselves.", "learn faster than children.|don't understand theory.|prefer to learn by copying."),
    ("What does Mark Hill say about adults?", "Their desire to understand can help them.", "They should copy their teachers more.|They rarely make progress.|They practise too much."),
    ("How does Helen feel about playing now?", "She gets great enjoyment from it.", "She wants to become a professional.|She finds rehearsals stressful.|She is thinking of giving up."),
])),
ex("r_long", "Ordena el artículo", "Coherencia de un texto", SEQ([
    "Every year, millions of tonnes of food are thrown away in Europe.",
    "Much of this waste happens not in shops or restaurants, but in our own homes.",
    "We buy more than we need, forget what is in the fridge, and throw food away as soon as it reaches its 'best before' date.",
    "Yet 'best before' dates are about quality, not safety, and many products are perfectly fine to eat after them.",
    "Simple habits, such as planning meals and checking cupboards before shopping, can reduce waste dramatically.",
    "In the end, cutting food waste is not only good for the planet — it's good for our wallets too.",
], intro="Ordena las frases de este artículo sobre el desperdicio de comida.")),
ex("r_long", "Vocabulario en contexto", "Deducir el significado", C([
    ("'After weeks of rain, the river finally burst its banks and flooded the village.' 'Burst its banks' means", "overflowed.", "dried up.|changed direction.|froze."),
    ("'The plan was a recipe for disaster from the start.' This means the plan", "was likely to fail.", "was very creative.|was about cooking.|was carefully prepared."),
    ("'She took the criticism on the chin and carried on.' This means she", "accepted it calmly.", "got very angry.|cried a lot.|ignored everybody."),
    ("'Tickets are like gold dust this year.' This means tickets are", "very hard to get.", "very expensive.|very cheap.|made of gold."),
    ("'He's been under the weather all week.' This means he has been", "feeling ill.", "working outside.|very busy.|in a bad mood."),
    ("'Let's play it by ear.' This means", "let's decide as things happen.", "let's listen to music.|let's make a detailed plan.|let's play a game."),
])),

# ══════════ READING PART 6 · Coherencia (5) ══════════
ex("r_gapped", "¿Qué frase encaja?", "Gapped text: pistas de cohesión", C([
    ("'Our first day in Tokyo was overwhelming. ___ Luckily, a kind stranger helped us find our hotel.' Which sentence fits?", "We couldn't read any of the signs and soon got completely lost.", "Everything was easy and well signposted.|We had been to Tokyo many times before.|The hotel was next to the station."),
    ("'Many people believe cats are unfriendly. ___ My cat, for example, follows me from room to room.' Which sentence fits?", "However, this isn't always true.", "This is definitely the case.|Dogs are much better pets.|Cats need very little food."),
    ("'The first attempt to climb the mountain failed. ___ This time, they reached the top.' Which sentence fits?", "A year later, the team tried again with better equipment.", "The team decided never to try again.|The mountain was too easy.|Nobody was disappointed."),
    ("'I started running to lose weight. ___ Now I run simply because it makes me feel good.' Which sentence fits?", "Over time, though, my reasons changed.", "I hated every minute of it.|I stopped after a week.|My doctor told me to stop."),
    ("'The museum has over two million objects. ___ The rest are kept in storage.' Which sentence fits?", "Only about five per cent of them are on display at any one time.", "All of them can be seen by visitors.|It was built in 1850.|It is free to enter on Sundays."),
])),
ex("r_gapped", "Ordena los párrafos", "Estructura de un relato", SEQ([
    "I'd been dreaming about cycling across Scotland for years, but it took a broken heart to make me actually do it.",
    "So, two weeks after the break-up, I packed a tent, a map and far too many energy bars, and set off from Glasgow.",
    "The first few days were miserable: it rained non-stop and my legs ached constantly.",
    "Then, on the fourth day, the clouds cleared and I found myself looking down on a lake so blue it hardly seemed real.",
    "From that moment on, something changed. I stopped counting the kilometres and started enjoying the journey.",
    "By the time I reached the north coast, I'd almost forgotten why I had started.",
])),
ex("r_gapped", "Conectores de contraste y causa", "Cohesión del texto", BANK(
    """Electric cars are becoming more popular. [However], they are still more expensive than petrol cars. [As a result], many people cannot afford them. [On the other hand], they are much cheaper to run, [since] electricity costs less than fuel. [Moreover], they produce no emissions in the city. [Nevertheless], some drivers worry about how far they can travel before recharging.""",
    "Despite|Unless|In spite")),
ex("r_gapped", "Palabras que conectan", "Antes y después del hueco", PAIRS([
    ("She had trained for months.", "As a result, she was in perfect shape for the race."),
    ("The hotel was expensive.", "Even so, it was worth every penny."),
    ("He's an excellent cook.", "In fact, he used to work in a restaurant."),
    ("We could take the train.", "Alternatively, we could drive."),
    ("The weather was terrible.", "Despite this, the match went ahead."),
    ("Most guests left early.", "Only a few stayed until midnight."),
], "Primera frase", "Siguiente frase")),
ex("r_gapped", "Referencias en el texto", "Qué sustituye cada palabra", C([
    ("'The scientists tested the new drug on 200 volunteers. Most of them reported no side effects.' 'Them' refers to", "the volunteers.", "the scientists.|the side effects.|the drugs."),
    ("'He offered to pay for dinner. This surprised everyone.' 'This' refers to", "the fact that he offered to pay.", "the dinner.|everyone.|the restaurant."),
    ("'The village has a church, a shop and two pubs. The latter are always busy.' 'The latter' refers to", "the pubs.", "the church.|the shop.|the village."),
    ("'Some people love winter; others can't stand it.' 'Others' refers to", "other people.", "other winters.|other seasons.|other countries."),
    ("'I tried to call her, but there was no answer. Such behaviour is unusual for her.' 'Such behaviour' refers to", "not answering the phone.", "calling people.|being late.|answering quickly."),
])),

# ══════════ READING PART 7 · Relacionar (4) ══════════
ex("r_matching", "¿Quién lo dice?", "Multiple matching en miniatura", C(passage="""A. ANNA: I chose to study abroad because I wanted to be independent. My parents were worried, but they've seen how much I've grown.
B. BEN: Honestly, the hardest thing has been the food. I miss my mum's cooking more than I expected!
C. CARLA: I'd recommend it to anyone, but don't expect it to be easy. The first month I nearly went home.
D. DAN: What surprised me most was how quickly I picked up the language once I was living with local people.""", items=[
    ("Who mentions that their family had concerns?", "Anna", "Ben|Carla|Dan"),
    ("Who was surprised by how fast they learned?", "Dan", "Anna|Ben|Carla"),
    ("Who almost gave up at the beginning?", "Carla", "Anna|Ben|Dan"),
    ("Who misses something from home?", "Ben", "Anna|Carla|Dan"),
    ("Who wanted to become more independent?", "Anna", "Ben|Carla|Dan"),
    ("Who gives a warning to others?", "Carla", "Anna|Ben|Dan"),
])),
ex("r_matching", "Parafrasear la pregunta", "La pregunta y el texto dicen lo mismo con otras palabras", PAIRS([
    ("felt out of place", "I didn't feel I belonged there."),
    ("changed their mind", "At first I said no, but later I agreed."),
    ("was taken by surprise", "I never saw it coming."),
    ("underestimated the difficulty", "It was much harder than I'd imagined."),
    ("had mixed feelings", "Part of me was excited, part of me was scared."),
    ("regrets a decision", "If I could go back, I'd do it differently."),
], "Pregunta", "Texto")),
ex("r_matching", "Opiniones sobre las redes sociales", "Verdadero o falso", TF(
    """A. MAYA, 17: I use social media mainly to keep in touch with friends who've moved away. I don't post much myself.
B. LIAM, 34: It's essential for my business — most of my customers find me on Instagram.
C. ROSA, 52: I deleted all my accounts last year. I was spending hours scrolling and felt worse afterwards.
D. TOM, 25: I'm trying to cut down. I've turned off notifications and only check my phone twice a day.""",
    [("Maya posts a lot of content.", False, "Dice que no publica mucho."),
     ("Liam uses social media for work.", True),
     ("Rosa still uses social media occasionally.", False, "Borró todas sus cuentas."),
     ("Rosa felt it had a negative effect on her.", True),
     ("Tom has stopped using social media completely.", False, "Lo está reduciendo, no lo ha dejado."),
     ("Tom has changed his phone settings.", True, "Ha desactivado las notificaciones.")])),
ex("r_matching", "Tema de cada párrafo", "Relaciona resumen y párrafo", PAIRS([
    ("The writer explains why she took up climbing.", "After my divorce, I needed something just for me."),
    ("The writer describes a frightening moment.", "Halfway up, my foot slipped and I froze."),
    ("The writer mentions the cost of the hobby.", "The equipment isn't cheap, but it lasts for years."),
    ("The writer talks about the people she has met.", "Some of my closest friends are people from the climbing wall."),
    ("The writer gives advice to beginners.", "Start indoors and never climb without an instructor."),
], "Resumen", "Fragmento")),

# ══════════ WRITING PART 1 · Essay (5) ══════════
ex("w_essay", "Estructura del essay", "Ordena un essay de opinión", SEQ([
    "These days, many people believe that young people spend too much time online. But is this really a problem?",
    "On the one hand, the internet allows teenagers to learn, create and stay in touch with friends.",
    "On the other hand, spending hours on screens can affect sleep and reduce physical activity.",
    "Another point to consider is that online friendships may not replace face-to-face contact.",
    "In conclusion, I believe the internet is not the problem in itself; what matters is how and how much it is used.",
], intro="Ordena los párrafos: introducción, argumentos y conclusión.")),
ex("w_essay", "Conectores del essay", "Organiza tus argumentos", SORT({
    "Añadir ideas": ["Furthermore,", "In addition,", "What is more,"],
    "Contrastar": ["However,", "On the other hand,", "Nevertheless,"],
    "Concluir": ["In conclusion,", "To sum up,", "All things considered,"],
    "Dar ejemplos": ["For instance,", "For example,", "such as"],
})),
ex("w_essay", "Registro formal", "Mejora el estilo del essay", PAIRS([
    ("lots of", "a great deal of / many"),
    ("I think", "In my opinion"),
    ("kids", "children"),
    ("get better", "improve"),
    ("a bit", "slightly"),
    ("totally", "completely"),
    ("Also,", "Furthermore,"),
], "Informal", "Formal")),
ex("w_essay", "Errores típicos en el essay", "Caza el error", ERR([
    "{In>On} the other hand, cars cause pollution. // Se dice 'On the other hand'.",
    "Nowadays, people {is>are} more aware of the environment. // People = plural.",
    "{Despite>Although} it is expensive, it is worth it. // Although + frase; despite + sustantivo.",
    "This problem {effects>affects} millions of people. // Affect (verbo) / effect (sustantivo).",
    "In my opinion, the government should {invests>invest} more in schools. // Should + infinitivo.",
    "{At>In} conclusion, both options have advantages. // Se dice 'In conclusion'.",
])),
ex("w_essay", "Frases para el essay", "Ordena las palabras", ORDER([
    ("There are several reasons why this is the case.", "Hay varias razones por las que esto es así."),
    ("It could be argued that technology isolates people.", "Se podría argumentar que la tecnología aísla a las personas."),
    ("Not everyone would agree with this view.", "No todo el mundo estaría de acuerdo con esta opinión."),
    ("This is particularly true in large cities.", "Esto es especialmente cierto en las grandes ciudades."),
    ("All things considered, I believe it is a positive change.", "En definitiva, creo que es un cambio positivo."),
    ("One possible solution would be to reduce taxes.", "Una posible solución sería bajar los impuestos."),
])),

# ══════════ WRITING PART 2 · Artículo, email, review (4) ══════════
ex("w_part2", "¿Qué tipo de texto es?", "Reconoce el género", SORT({
    "Review": ["The plot is gripping from start to finish.", "I'd give it four stars out of five.", "The only downside was the slow service."],
    "Article": ["Have you ever wondered why we dream?", "Imagine waking up in a city where nobody knows you.", "So, is it worth the hype? Read on to find out."],
    "Formal email/letter": ["I am writing to apply for the position of...", "I would be grateful if you could send me...", "I look forward to hearing from you."],
})),
ex("w_part2", "Escribir una review", "Ordena la review", SEQ([
    "If you're looking for a feel-good film this summer, look no further than 'Island Days'.",
    "The story follows three friends who return to the island where they grew up, twenty years later.",
    "The acting is superb, especially from newcomer Lea Moss, and the photography is stunning.",
    "My only criticism is that the ending is a little predictable.",
    "Overall, I'd highly recommend it to anyone who wants to laugh, cry and dream of a holiday by the sea.",
], intro="Ordena esta review: presentación, argumento, puntos fuertes, crítica y recomendación.")),
ex("w_part2", "Vocabulario de reviews", "Banco de palabras", BANK(
    """The new café on Main Street has a cosy [atmosphere] and friendly staff. The [menu] offers a wide range of dishes, all made with local ingredients. The portions are [generous] and the prices are very [reasonable]. The only [drawback] is that it gets very crowded at weekends, so I'd [recommend] going early.""",
    "decoration|expensive|advantage|suggest to")),
ex("w_part2", "Abrir y cerrar un artículo", "Elige la mejor opción", C([
    ("Which is the most engaging opening for an article about a memorable trip?", "I'll never forget the moment I saw the Northern Lights for the first time.", "In this article I will write about a trip.|My trip was to Norway in 2023.|Trips are good."),
    ("Which title would attract readers best?", "Five reasons to swap the beach for the mountains", "My article|A text about holidays|Holidays"),
    ("Which sentence is best for involving the reader?", "Can you imagine living without your phone for a week?", "Phones are used by many people.|This article is about phones.|I have a phone."),
    ("Which is the best final sentence for an article?", "Give it a go — you might just discover your new passion!", "That's the end of my article.|Thank you for reading it.|So that is what I think, I think."),
    ("Which phrase is too informal even for an article?", "Gonna tell ya about it!", "Let me tell you about it.|Here's what happened.|You won't believe what happened next."),
])),
]
