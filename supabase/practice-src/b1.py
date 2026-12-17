from common import *

LEVEL = "B1"

EX = [
# ══════════ READING PART 1 · Avisos y mensajes (6) ══════════
ex("r_notices", "¿Qué dice el aviso?", "Avisos con información práctica", C([
    ("'Lift out of order. Please use the stairs at the end of the corridor.' What should people do?", "Walk up instead of using the lift.", "Wait for the lift to be repaired.|Ask at reception for help."),
    ("'Gym members: lockers must be emptied by 10 pm every night.' Members should", "take their things home before 10 pm.", "leave their things in the lockers overnight.|arrive at the gym after 10 pm."),
    ("'Students who arrive after 9:05 must sign in at the office.' Late students have to", "go to the office first.", "wait outside the classroom.|phone their parents."),
    ("'Free parking for customers spending over €30.' You can park for free if you", "buy enough in the shop.", "come before 30 minutes.|park for less than 30 minutes."),
    ("'Please do not feed the ducks: bread makes them ill.' The notice explains", "why you shouldn't give bread to the ducks.", "where to buy food for the ducks.|when the ducks are fed."),
    ("'Exhibition extended until 30 June due to popular demand.' The exhibition", "will stay open longer than planned.", "is too popular to visit.|closes earlier than expected."),
])),
ex("r_notices", "Mensajes: ¿por qué escribe?", "Propósito del mensaje", C([
    ("'Hi Max, I've got two tickets for the concert on Friday but my sister can't go. Interested? Let me know by tonight!' Why is Leo writing?", "To offer Max a ticket.", "To ask Max to buy him a ticket.|To tell Max the concert is cancelled."),
    ("'Mum, practice finished early. Could you pick me up at 5 instead of 6? Thanks!' Paula wants her mum to", "come and collect her earlier.", "let her stay longer at practice.|meet her at 6 o'clock."),
    ("'Reminder: bring a packed lunch for Thursday's school trip — the museum café will be closed.' Students need to", "take their own food.", "buy lunch at the museum.|eat before the trip."),
    ("'Sorry I missed your call. I'm in a meeting until 3 — I'll ring you back then.' The writer", "will phone later.", "wants a reply by text.|can't talk today."),
    ("'Jo — the washing machine's broken again. I've called the repair man; he's coming tomorrow morning. Can you be in?' Jo is asked to", "be at home when the repair man comes.", "repair the washing machine.|call the repair man."),
    ("'Dear parents, the swimming lesson on Monday is cancelled because the pool is being cleaned.' The lesson won't happen because", "the pool isn't available.", "the teacher is ill.|there are not enough students."),
])),
ex("r_notices", "Mensaje y respuesta", "Relaciona cada mensaje con su respuesta", PAIRS([
    ("Can you lend me your bike this weekend?", "Sure — but bring it back by Sunday night."),
    ("Shall we meet before the film?", "Good idea. How about the café at 7?"),
    ("I've lost my phone at the gym!", "Have you asked at reception?"),
    ("The train is 40 minutes late.", "Don't worry, I'll wait for you at the station."),
    ("Do you fancy coming to the beach?", "I'd love to, but I have to work."),
    ("Thanks for helping me move house!", "No problem — it was fun."),
], "Mensaje", "Respuesta")),
ex("r_notices", "Avisos: ¿verdadero o falso?", "Leer las condiciones", TF(
    """CITY BIKE HIRE

• Bikes can be hired from any of our 40 stations.
• The first 30 minutes are free; after that, €1 for every extra 30 minutes.
• You must be 16 or over to hire a bike.
• Return the bike to any station — not necessarily the one where you started.
• Helmets are not provided, but we strongly recommend wearing one.
• Problems? Call 900 123 456 (24 hours).""",
    [("A ride of 25 minutes costs nothing.", True),
     ("You must return the bike to the same station.", False, "Puedes devolverla en cualquier estación."),
     ("A 15-year-old can hire a bike.", False, "Hay que tener 16 o más."),
     ("Helmets are included in the price.", False, "No se proporcionan cascos."),
     ("You can phone for help at night.", True, "El teléfono funciona 24 horas."),
     ("A one-hour ride costs €1.", True, "30 minutos gratis + 30 minutos a 1 €.")])),
ex("r_notices", "¿Qué tipo de texto es?", "Reconocer el tipo de mensaje", SORT({
    "Advice (consejo)": ["You should book early because it gets busy.", "It's a good idea to bring a jacket.", "Why don't you try the vegetarian menu?"],
    "Rule (norma)": ["Mobile phones must be switched off.", "Students are not allowed to leave before 3 pm.", "No food or drink in the library."],
    "Invitation (invitación)": ["Would you like to join us for dinner?", "Come to our party on Saturday!", "We'd love you to come to the wedding."],
})),
ex("r_notices", "Palabras clave de los avisos", "Vocabulario de carteles", PAIRS([
    ("refund", "money given back"),
    ("delayed", "later than planned"),
    ("available", "free to be used or bought"),
    ("compulsory", "you have to do it"),
    ("reserved", "kept for someone"),
    ("closing down", "shutting for ever"),
    ("in advance", "before the event"),
], "Palabra", "Significado")),

# ══════════ READING PART 2 · Relacionar (5) ══════════
ex("r_matching", "El curso ideal", "Necesidades y ofertas", PAIRS([
    ("Hugo works all week and can only study on Saturday mornings.", "Weekend photography — Saturdays 9–12"),
    ("Isla wants to improve her CV and find a better job.", "Office skills: Excel and presentations"),
    ("Omar has never cooked and wants to learn the basics.", "Cooking from zero — no experience needed"),
    ("Clara wants to get fit but hates gyms.", "Outdoor running group in the park"),
    ("Peter is moving to Spain next year.", "Spanish for travellers"),
    ("Nina wants to meet people and loves singing.", "Community choir — all welcome"),
], "Persona", "Curso")),
ex("r_matching", "¿Qué libro recomendarías?", "Leer reseñas y elegir", C([
    ("Leila likes true stories about people who changed the world. Which book?", "A biography of a famous scientist.", "A fantasy novel with dragons.|A cookbook of Italian recipes."),
    ("Tom wants something exciting to read on a long flight. Which book?", "A fast-moving detective story.", "A guide to learning grammar.|A history of farming."),
    ("Ana is planning a trip to Japan. Which book?", "A travel guide with maps and tips.", "A romantic novel set in Paris.|A book of poems."),
    ("Ben wants to grow his own vegetables. Which book?", "A beginner's guide to gardening.", "A science-fiction adventure.|A book about famous footballers."),
    ("Rosa loves funny books that make her laugh. Which book?", "A comic novel about a family holiday.", "A serious book about politics.|A dictionary."),
])),
ex("r_matching", "Viviendas para estudiantes", "Comparar opciones", TF(
    """STUDENT ACCOMMODATION

A. City Studios — Private flats with kitchen and bathroom. Ten minutes' walk to the university. €650/month.
B. Park House — Shared house for 6 students. Big garden. 30 minutes by bus. €380/month, bills included.
C. The Tower — Rooms with shared kitchen on each floor. Gym and cinema room. Next to the university. €520/month.
D. Family stay — Live with a local family. Breakfast and dinner included. 20 minutes by bike. €450/month.""",
    [("City Studios is the most expensive option.", True),
     ("Park House is the closest to the university.", False, "Está a 30 minutos en bus; The Tower está al lado."),
     ("At Park House you don't pay extra for electricity.", True, "'Bills included'."),
     ("At The Tower each student has a private kitchen.", False, "La cocina es compartida por planta."),
     ("With the family stay you don't need to cook dinner.", True),
     ("The Tower has a place to do exercise.", True, "Tiene gimnasio.")])),
ex("r_matching", "Clasifica las preferencias", "Leer entre líneas", SORT({
    "Wants a quiet holiday": ["I just want to read by the pool.", "No parties, please — I need to rest.", "Somewhere peaceful in the countryside would be perfect."],
    "Wants an active holiday": ["I'd love to try surfing and climbing.", "I want to walk every day in the mountains.", "Cycling tours are my favourite."],
    "Wants a cultural holiday": ["I want to visit museums and old churches.", "Local food and traditions interest me most.", "I'd like to see a play or a concert."],
})),
ex("r_matching", "Restaurantes y clientes", "Detectar requisitos", C([
    ("The Green Leaf serves only vegetarian food and is open for lunch. Who would choose it?", "Someone who doesn't eat meat and wants a midday meal.", "Someone who wants a steak for dinner.|Someone who wants to eat after midnight."),
    ("Mario's is a cheap pizza place with a play area. Who would choose it?", "A family with young children.", "A couple who want a romantic evening.|A businessman who needs a quiet meeting."),
    ("Ocean Grill has fresh fish and views of the harbour, but it's expensive. Who would choose it?", "Someone celebrating a special occasion.", "A student with very little money.|Someone who hates seafood."),
    ("Quick Bite is open 24 hours and does takeaway. Who would choose it?", "A nurse finishing work at 3 am.", "Someone who wants a long, relaxed lunch.|Someone looking for live music."),
    ("The Jazz Room serves dinner with live music every night. Who would choose it?", "Someone who wants entertainment with their meal.", "Someone who needs breakfast.|Someone who wants silence to study."),
])),

# ══════════ READING PART 3 · Comprensión (7) ══════════
ex("r_long", "Aprendí a conducir a los 40", "Texto de opinión personal", C(passage="""LEARNING TO DRIVE AT 40

For years I told everyone that I didn't need a car. I lived in the city centre, I walked everywhere and public transport was good. The truth was different: I was afraid of driving. When I was eighteen I had a few lessons, but after a small accident I stopped.

Everything changed when my company moved to an office outside the city. The journey by bus and train took nearly two hours, and I was exhausted every evening. My partner suggested I try again, and he even found me an instructor who specialised in nervous drivers.

The first lessons were terrible. My hands were shaking and I drove so slowly that other drivers kept hooting at me. But my instructor, Jean, was incredibly patient. She never shouted and she always found something positive to say.

I failed my first test because I forgot to look in the mirror. I was disappointed, but Jean told me that most people fail the first time. Six weeks later I passed. Now I drive to work in thirty minutes, and I've discovered I actually enjoy it.""", items=[
    ("Why didn't the writer drive before?", "She was frightened of driving.", "She couldn't afford a car.|She lived too far from a driving school.", "'I was afraid of driving'."),
    ("What made her decide to learn?", "Her journey to work became very long.", "Her partner needed the car.|She lost her job in the city."),
    ("What does she say about her first lessons?", "She felt very nervous.", "She drove too fast.|Her instructor got angry."),
    ("How did Jean help her?", "By staying calm and encouraging her.", "By giving her free lessons.|By driving her to work."),
    ("Why did she fail her first test?", "She made a mistake with the mirror.", "She drove too slowly.|She was late for the test."),
    ("How does she feel about driving now?", "She likes it.", "She still hates it.|She prefers the bus."),
])),
ex("r_long", "El chico que limpió la playa", "Verdadero o falso", TF(
    """THE BOY WHO CLEANED A BEACH

When fourteen-year-old Ryan Moore went to his local beach last spring, he was shocked. 'There was plastic everywhere,' he says. 'Bottles, bags, even an old shoe.' Instead of going home, he spent two hours filling bags with rubbish.

The next weekend, he went back with two friends. Then he posted photos online and asked other people to join. By the summer, more than a hundred volunteers were coming every Saturday morning. A local supermarket gave them free gloves and bags, and a café offered everyone a hot drink after each clean-up.

Ryan's school was so impressed that it gave him a special prize. 'I didn't do it to win anything,' Ryan says. 'I just wanted to swim in a clean sea.' He now visits primary schools to talk to younger children about recycling.""",
    [("Ryan went to the beach planning to clean it.", False, "Fue y se sorprendió; no lo tenía planeado."),
     ("He cleaned the beach alone the first time.", True),
     ("He used the internet to find volunteers.", True),
     ("The volunteers had to buy their own gloves.", False, "Un supermercado se los regaló."),
     ("Ryan started the clean-ups to win a prize.", False, "Dice que no lo hizo por un premio."),
     ("Ryan now talks to children about recycling.", True)])),
ex("r_long", "Ordena la anécdota", "Secuencia de un texto narrativo", SEQ([
    "Last month I decided to take the train to visit my grandmother, who lives in the north.",
    "Unfortunately, I fell asleep soon after the train left the station.",
    "When I woke up, I realised I had missed my stop by more than an hour.",
    "I got off at the next town and explained the situation to a man at the ticket office.",
    "He was very kind and let me travel back without paying for another ticket.",
    "I finally arrived at my grandmother's house just in time for dinner.",
], intro="Ordena las frases de esta anécdota de viaje.")),
ex("r_long", "Una cocinera de 12 años", "Comprensión de un perfil", C(passage="""THE YOUNGEST CHEF IN TOWN

Twelve-year-old Mia Santos runs a small cooking club every Friday after school. It started by accident. 'My friends came round to my house and I made pancakes,' she explains. 'They all wanted the recipe, so I decided to show them how to make them.'

Now about fifteen children meet in the school kitchen every week. The head teacher agreed to let them use it as long as an adult is present, so Mia's dad usually comes along. Each week they cook something different, from pasta sauces to vegetable soups. 'We try to make healthy food,' Mia says, 'but sometimes we make cakes too!'

Mia learned to cook from her grandmother, who ran a restaurant in Portugal for many years. 'She taught me that you don't need expensive ingredients to make something delicious,' says Mia. Her dream is to open her own restaurant one day — 'but first I have to finish school!'""", items=[
    ("How did the cooking club begin?", "Mia's friends liked her pancakes.", "The school asked Mia to start it.|Mia's grandmother suggested it."),
    ("What does the school require?", "That an adult is with the children.", "That the children pay to use the kitchen.|That they only cook healthy food."),
    ("What kind of food do they make?", "A variety of dishes, mostly healthy.", "Only cakes and desserts.|Portuguese food only."),
    ("What did Mia's grandmother teach her?", "Good food doesn't have to be expensive.", "How to run a restaurant.|How to speak Portuguese."),
    ("What does Mia say about her future?", "She wants to finish school before opening a restaurant.", "She wants to leave school to cook.|She doesn't want to be a chef."),
])),
ex("r_long", "Teletrabajo: pros y contras", "Opinión en un texto", TF(
    """WORKING FROM HOME — ONE YEAR ON

When my company told us we could work from home, I was delighted. No more crowded trains, no more expensive lunches, and I could start work in my pyjamas! For the first few months, it was perfect.

However, I soon noticed some problems. I missed chatting with my colleagues, and without the journey home, I found it hard to stop working in the evening. Sometimes I was still answering emails at ten o'clock at night.

Now I go to the office two days a week and work from home the other three. This seems to be the best solution for me. I see my team regularly, but I still save time and money. My advice? Make sure you have a separate space to work in, and switch off your laptop at the same time every day.""",
    [("The writer was happy when she first heard the news.", True),
     ("She immediately found working from home difficult.", False, "Los primeros meses fueron perfectos."),
     ("She felt lonely without her colleagues.", True, "Echaba de menos charlar con ellos."),
     ("She worked longer hours at home.", True),
     ("She now works at home every day.", False, "Va a la oficina dos días."),
     ("She recommends stopping work at a fixed time.", True)])),
ex("r_long", "Un festival de música", "Preguntas sobre un artículo", C(passage="""A WEEKEND AT GREENFIELDS FESTIVAL

I've been to lots of music festivals, but Greenfields was special. It's much smaller than the famous festivals — only about 5,000 people — so you never have to queue for long and you can always get close to the stage.

The music was a mix of well-known bands and new artists. My favourite moment was discovering a young singer from Ireland I'd never heard of. Her voice was amazing, and I bought her album on the way home.

There was more than music, too. There were workshops where you could learn to play the drums or make jewellery, and the food stalls served dishes from all over the world. The only problem was the weather: it rained on Sunday afternoon and the fields turned into mud. Next year I'll definitely take wellington boots!""", items=[
    ("What does the writer like about the festival's size?", "It's easy to see the bands up close.", "It has the biggest stage.|It's cheaper than other festivals."),
    ("What was the writer's best moment?", "Hearing a singer she didn't know.", "Meeting a famous band.|Playing the drums."),
    ("What does she say about the workshops?", "You could learn new skills there.", "They were only about music.|They were too expensive."),
    ("What was the problem with the festival?", "The weather was bad on one day.", "There wasn't enough food.|The queues were very long."),
    ("What will she do differently next year?", "Wear more suitable shoes.", "Stay at home on Sunday.|Go to a bigger festival."),
])),
ex("r_long", "Ordena el artículo", "Estructura de un texto informativo", SEQ([
    "Many people dream of working abroad, but few know where to start.",
    "The first step is to decide which country interests you most, and why.",
    "Next, find out whether you need a visa and what qualifications are recognised there.",
    "It's also important to start learning the language before you go.",
    "Once you arrive, try to make local friends rather than only meeting people from home.",
    "With some planning, living abroad can be one of the best experiences of your life.",
], intro="Ordena los párrafos de este artículo sobre trabajar en el extranjero.")),

# ══════════ READING PART 4 · Coherencia del texto (5) ══════════
ex("r_gapped", "¿Qué frase falta?", "Elegir la frase que encaja", C([
    ("'I've always loved the sea. ___ That's why I decided to become a diving instructor.' Which sentence fits?", "As a child, I spent every summer swimming and exploring the coast.", "I don't really like travelling.|My brother is afraid of water."),
    ("'The new library opened last month. ___ Already, more than 2,000 people have joined.' Which sentence fits?", "It has been a huge success.", "Nobody knows where it is.|It will close next year."),
    ("'I was nervous before my job interview. ___ In the end, they offered me the job!' Which sentence fits?", "However, the interviewers were very friendly and the questions were easier than I expected.", "I didn't want the job at all.|So I decided not to go."),
    ("'My grandfather never throws anything away. ___ He says it's because he grew up with very little money.' Which sentence fits?", "His garage is full of old radios, newspapers and broken chairs.", "He buys new clothes every week.|He lives in a very small flat in the city."),
    ("'We arrived at the campsite late at night. ___ Luckily, a friendly family helped us.' Which sentence fits?", "It was dark and we couldn't put up our tent.", "The weather was beautiful and sunny.|We had dinner in a lovely restaurant."),
])),
ex("r_gapped", "Pistas de referencia", "this / they / it / there...", C([
    ("'Lots of tourists visit the castle. ___ usually arrive by coach.' Which word refers to 'tourists'?", "They", "It|There"),
    ("'I tried skiing last winter. ___ was harder than I expected.' Which word refers to 'skiing'?", "It", "They|This one"),
    ("'We stayed in a small village. ___, we met lots of friendly people.' Which word refers to the village?", "There", "Then|They"),
    ("'Sam missed the bus again. ___ is why he was late.' Which word refers to the whole situation?", "That", "He|There"),
    ("'My aunt gave me two books. I read the first ___ in one day.' Which word avoids repeating 'book'?", "one", "it|them"),
    ("'I bought a new phone, but ___ screen broke after a week.' Which word refers to the phone?", "its", "it's|their"),
])),
ex("r_gapped", "Ordena el texto con huecos", "Coherencia entre frases", SEQ([
    "Three years ago, I bought an old bicycle at a second-hand market.",
    "It was rusty and the tyres were flat, but it only cost ten euros.",
    "I spent the whole summer repairing it, watching videos online to learn how.",
    "When it was finished, it looked almost new.",
    "Since then, I have ridden it to work every day, whatever the weather.",
], intro="Ordena las frases para que el texto tenga sentido. Fíjate en las palabras como 'it', 'since then' o 'when'.")),
ex("r_gapped", "Conectores en el texto", "however / although / so / because...", BANK(
    """I didn't want to go camping with my friends [because] I hate sleeping outside. [However], they persuaded me to try it. [At first] I was cold and uncomfortable, [but] after a few days I started to enjoy it. We cooked on a fire and went swimming in the river. [In the end], it was one of the best holidays I've ever had, [so] I'm going again next summer.""",
    "Although|Despite|Unless")),
ex("r_gapped", "Pregunta y continuación", "Frases que van juntas", PAIRS([
    ("The weather forecast said it would be sunny.", "Instead, it rained all afternoon."),
    ("I had never been on a plane before.", "So I was quite nervous at the airport."),
    ("The restaurant was completely full.", "Luckily, we had booked a table."),
    ("Everyone thought the film would be boring.", "In fact, it was brilliant."),
    ("My phone battery was almost dead.", "That's why I didn't call you."),
    ("The tickets were very expensive.", "Even so, we decided to buy them."),
], "Frase", "Continuación")),

# ══════════ READING PART 5 · Vocabulario y colocaciones (8) ══════════
ex("r_vocab", "Colocaciones frecuentes", "make / do / take / get", SORT({
    "make": ["a decision", "an effort", "progress", "a complaint"],
    "do": ["your best", "a course", "damage", "someone a favour"],
    "take": ["part in", "a break", "care of", "place"],
    "get": ["lost", "ready", "married", "in touch"],
})),
ex("r_vocab", "Elige la palabra exacta", "Vocabulario B1 en contexto", C([
    ("I'd like to ___ a table for four at eight o'clock.", "book", "order|keep", "'Book a table' = reservar mesa."),
    ("Could you ___ me how to get to the station?", "tell", "say|explain"),
    ("The concert was so popular that all the tickets were ___ out.", "sold", "bought|run"),
    ("She ___ her driving test on her first attempt.", "passed", "succeeded|won"),
    ("We had to ___ the match because of the rain.", "cancel", "delete|remove"),
    ("Don't forget to ___ the lights before you leave.", "turn off", "close down|put away"),
    ("This jacket doesn't ___ me. It's too big.", "fit", "match|suit"),
    ("I can't ___ the noise from the street. It's driving me crazy!", "stand", "support|bear up"),
])),
ex("r_vocab", "Phrasal verbs comunes", "Verbo + partícula", PAIRS([
    ("give up", "stop trying"),
    ("look after", "take care of"),
    ("find out", "discover information"),
    ("set off", "start a journey"),
    ("put off", "delay until later"),
    ("get on with", "have a good relationship with"),
    ("run out of", "have no more left"),
], "Phrasal verb", "Significado")),
ex("r_vocab", "Viajes y vacaciones", "Banco de palabras", BANK(
    """Last summer we went on a [journey] across Portugal by train. We stayed in small [guesthouses] instead of big hotels because they were cheaper and more friendly. In Lisbon we went [sightseeing] and visited the old castle. The best part was a [trip] to the coast, where the [scenery] was amazing. Before we came home, we bought some [souvenirs] for our family.""",
    "travel|passenger|luggage")),
ex("r_vocab", "Preposiciones dependientes", "interested in, afraid of...", TYPE(
    """My brother is really interested [in] science, but he's terrible [at] maths. He's afraid [of] spiders and he's always worried [about] his exams. He's very proud [of] his new bike and he's crazy [about] football. My parents say he's similar [to] my uncle."""
), instructions="Escribe la preposición que falta."),
ex("r_vocab", "Adjetivos -ed / -ing", "bored o boring", C([
    ("The lesson was so ___ that I fell asleep.", "boring", "bored", "-ing describe la cosa que causa el sentimiento."),
    ("I'm ___ in learning Japanese.", "interested", "interesting", "-ed describe cómo te sientes."),
    ("We were really ___ when we heard the news.", "surprised", "surprising"),
    ("That was the most ___ match I've ever seen!", "exciting", "excited"),
    ("She felt ___ after working twelve hours.", "exhausted", "exhausting"),
    ("The instructions were very ___. I didn't understand them.", "confusing", "confused"),
    ("I was ___ when I fell over in front of everyone.", "embarrassed", "embarrassing"),
])),
ex("r_vocab", "Palabras confusas", "Caza el error de vocabulario", ERR([
    "Can you {borrow>lend} me five euros? // Lend = prestar (dar). Borrow = pedir prestado.",
    "I'm going to {make>do} a course in web design. // 'Do a course'.",
    "He {said>told} me that he was tired. // 'Tell someone'; 'say something'.",
    "We had a lot of {funny>fun} at the party. // 'Fun' es sustantivo: have fun.",
    "My parents {let>made} me do my homework before dinner. // Make = obligar.",
    "I {remembered>reminded} him to bring his passport. // Remind someone = recordar a alguien.",
    "This is the {last>latest} version of the app. // Latest = la más reciente.",
])),
ex("r_vocab", "Mercado de vocabulario", "Clasifica por tema", SORT({
    "Health": ["prescription", "symptom", "injury", "recover"],
    "Work": ["salary", "colleague", "interview", "promotion"],
    "Environment": ["pollution", "recycle", "waste", "climate"],
})),

# ══════════ READING PART 6 · Gramática (8) ══════════
ex("r_grammar", "Open cloze: unas vacaciones", "Palabras gramaticales", TYPE(
    """Last year my family and I spent two weeks in Ireland. We had never been there [before], so we didn't know what to expect. We hired a car [and] drove around the west coast. The views were amazing, even [though] it rained almost every day. One evening we found a small pub [where] a group of musicians [was|were] playing traditional music. Everyone was singing and dancing. It was [one] of the best nights of the holiday. I'd love to go back [if|when] I have enough money.""")),
ex("r_grammar", "Present perfect o pasado", "Tiempos verbales", C([
    ("I ___ to Paris three times.", "have been", "went|was going", "Experiencia sin tiempo concreto: present perfect."),
    ("We ___ to Rome last summer.", "went", "have gone|have been", "Tiempo concreto (last summer): pasado simple."),
    ("She ___ here since 2019.", "has worked", "works|worked"),
    ("___ you ever ___ sushi?", "Have / tried", "Did / try|Do / try"),
    ("I ___ my keys. I can't find them anywhere!", "have lost", "lost|was losing"),
    ("When I was a child, I ___ in a small village.", "lived", "have lived|have been living"),
    ("They ___ each other for ten years.", "have known", "know|knew"),
])),
ex("r_grammar", "Condicionales", "First y second conditional", BANK(
    """If it [rains] tomorrow, we'll stay at home. If I [had] more time, I would learn the guitar. I [would] travel around the world if I won the lottery. If you [heat] ice, it melts. We'll miss the train [unless] we leave now. If I [were] you, I'd apologise to her.""",
    "will rain|have|would have")),
ex("r_grammar", "Ordena la frase", "Estructuras B1", ORDER([
    ("I have been learning English for five years.", "Llevo cinco años aprendiendo inglés."),
    ("She asked me where I lived.", "Me preguntó dónde vivía."),
    ("The book which you lent me was great.", "El libro que me prestaste era genial."),
    ("We were watching TV when the lights went out.", "Estábamos viendo la tele cuando se fue la luz."),
    ("You should have told me earlier.", "Deberías habérmelo dicho antes."),
    ("I'm not used to getting up so early.", "No estoy acostumbrado a levantarme tan pronto."),
])),
ex("r_grammar", "Errores gramaticales B1", "Caza el error", ERR([
    "I {am>have} lived here since 2015. // 'Since' + present perfect: I have lived.",
    "I'll call you as soon as I {will>can} get home. // Tras 'as soon as' no se usa 'will': as soon as I can / as soon as I get home.",
    "She is used to {get>getting} up early. // 'Be used to' + -ing.",
    "This is the man {which>who} helped me. // Personas: who.",
    "I'm looking forward to {see>seeing} you. // 'Look forward to' + -ing.",
    "He {must>had} to work late yesterday. // Obligación en pasado: had to.",
    "There isn't {some>any} milk in the fridge. // Negativas: any.",
])),
ex("r_grammar", "Pronombres relativos", "who / which / where / whose", C([
    ("That's the restaurant ___ we had our first date.", "where", "which|who", "Lugar: where."),
    ("The woman ___ lives next door is a pilot.", "who", "which|whose"),
    ("I've lost the bag ___ you gave me.", "which", "who|where"),
    ("He's the boy ___ father won the lottery.", "whose", "who|which", "Posesión: whose."),
    ("Summer is the season ___ I like most.", "which", "where|whose"),
    ("Do you know anyone ___ speaks Chinese?", "who", "which|where"),
    ("The town ___ I grew up is very small.", "where", "which|whose"),
])),
ex("r_grammar", "La voz pasiva", "Escribe la forma correcta", TYPE(
    """The Eiffel Tower [was built]{BUILD} in 1889. Today it [is visited]{VISIT} by almost seven million people every year. The tower [is painted]{PAINT} every seven years to protect it from the weather. In the past, it [was used]{USE} for radio experiments. Tickets can [be bought]{BUY} online, and you [are advised]{ADVISE} to book early in summer."""
), instructions="Escribe el verbo en voz pasiva (presente o pasado)."),
ex("r_grammar", "Mezcla de gramática B1", "Open cloze en frases", TYPE(
    """1. I've lived in this city [for] ten years.
2. She's the [most] intelligent person I know.
3. We didn't go out [because] it was raining.
4. I'm not as tall [as] my brother.
5. Have you finished your homework [yet]?
6. He asked me if I [could] help him.
7. [Although|Though] he was tired, he kept running.
8. I've never seen [such] a beautiful sunset."""
)),

# ══════════ WRITING PART 1 · Email (6) ══════════
ex("w_email", "Ordena el email", "Estructura de un email informal", SEQ([
    "Hi Leo,",
    "It was great to hear from you! I'm glad you're enjoying your new job.",
    "You asked about my plans for the summer. I'm going to spend two weeks at my cousin's house by the sea.",
    "Why don't you come and visit us for a few days? There's plenty of space.",
    "Let me know what you think.",
    "Best wishes,\nNora",
], intro="Ordena las partes de este email de respuesta.")),
ex("w_email", "Funciones del email", "Clasifica las frases útiles", SORT({
    "Suggesting": ["Why don't we go to the cinema?", "How about meeting on Friday?", "We could try the new café."],
    "Apologising": ["I'm really sorry I couldn't come.", "Sorry for not replying sooner.", "I apologise for the confusion."],
    "Thanking": ["Thanks a lot for your help.", "It was really kind of you to invite me.", "I really appreciate it."],
})),
ex("w_email", "Responder a cada nota", "Cubrir todos los puntos", PAIRS([
    ("Say which day is best for you", "Saturday would be perfect for me."),
    ("Suggest a place to meet", "Let's meet outside the shopping centre."),
    ("Explain why you can't go", "Unfortunately, I've got an exam that day."),
    ("Ask about the price", "How much do the tickets cost?"),
    ("Recommend something", "You should definitely try the seafood."),
    ("Offer to help", "I can bring some food if you like."),
], "Nota", "Frase")),
ex("w_email", "Registro: ¿formal o informal?", "Adapta el estilo", SORT({
    "Informal (a un amigo)": ["Hi Tom!", "Can't wait to see you!", "Thanks a lot!", "Take care,"],
    "Formal (a una empresa)": ["Dear Sir or Madam,", "I am writing to enquire about...", "I look forward to hearing from you.", "Yours faithfully,"],
})),
ex("w_email", "Conectores para el email", "Une tus ideas", BANK(
    """Hi Sara,
Thanks for inviting me to your party. I'd love to come, [but] I might be a bit late [because] I have a football match that afternoon. [Also], could you tell me if I should bring anything? I could make a cake, [or] I could bring some drinks. [Anyway], I'm really looking forward to it. See you on Saturday!
Jake""",
    "so|although|however")),
ex("w_email", "Errores frecuentes en emails", "Caza el error", ERR([
    "I'm writing to {say>tell} you about my holiday. // 'Tell you about'.",
    "I'm looking forward to {hear>hearing} from you. // 'Look forward to' + -ing.",
    "Thank you for {invite>inviting} me. // 'Thank you for' + -ing.",
    "Let's meet {in>at} the station at six. // At + punto de encuentro.",
    "I {have been>went} there last year. // Tiempo concreto (last year): pasado simple.",
    "Please write {me>to me} soon! // En inglés británico: write to me.",
])),

# ══════════ WRITING PART 2 · Artículo o historia (5) ══════════
ex("w_part2", "Ordena la historia", "Inicio, nudo y desenlace", SEQ([
    "As soon as I opened the door, I knew something was wrong.",
    "The living room was in a complete mess, with cushions and papers all over the floor.",
    "My heart was beating fast as I walked slowly towards the kitchen.",
    "Then I heard a strange noise coming from under the table.",
    "I bent down and saw two big eyes looking at me: it was my neighbour's dog!",
    "We both laughed about it later, but I've never forgotten how scared I was.",
], intro="Ordena esta historia que empieza con: 'As soon as I opened the door...'")),
ex("w_part2", "Lenguaje para artículos", "Engancha al lector", C([
    ("Which is the best opening for an article about your favourite hobby?", "Have you ever wondered what it feels like to fly?", "This article is about my hobby.|My hobby is paragliding and I will write about it."),
    ("Which phrase gives an opinion?", "In my view, everyone should try it at least once.", "It was invented in 1950.|It costs about €20."),
    ("Which is the best ending for an article?", "So what are you waiting for? Give it a try!", "That's all.|The end of my article."),
    ("Which sentence speaks directly to the reader?", "You'll be surprised how easy it is.", "Many people do it.|It is a popular activity."),
    ("Which phrase adds an extra idea?", "What's more, it's completely free.", "On the other hand, it's expensive.|For this reason, I stopped."),
    ("Which phrase introduces an example?", "For instance, you can join a local club.", "In conclusion, it's fun.|However, it's hard."),
])),
ex("w_part2", "Adjetivos más ricos", "Evita 'nice' y 'good'", PAIRS([
    ("very good", "excellent"),
    ("very bad", "awful"),
    ("very big", "enormous"),
    ("very small", "tiny"),
    ("very tired", "exhausted"),
    ("very interesting", "fascinating"),
    ("very cold", "freezing"),
], "Básico", "Más expresivo")),
ex("w_part2", "Tiempos narrativos", "Pasado simple, continuo y perfecto", C([
    ("While I ___ home, it started to snow.", "was walking", "walked|had walked", "Acción en progreso interrumpida: pasado continuo."),
    ("When we got to the station, the train ___.", "had already left", "already left|was already leaving", "Algo anterior a otro pasado: past perfect."),
    ("I ___ the door, turned on the light and screamed.", "opened", "was opening|had opened"),
    ("She ___ in Paris for two years before she moved to London.", "had lived", "has lived|lives"),
    ("The sun ___ and the birds were singing.", "was shining", "shone already|had shone"),
    ("Suddenly, someone ___ my name.", "called", "was calling|had called"),
])),
ex("w_part2", "Conectores de secuencia", "Ordena la narración", BANK(
    """[At first], everything went well on our camping trip. [Then] the weather suddenly changed and it started to pour with rain. [While] we were trying to save our tent, the wind blew it into the river! [Fortunately], a farmer saw what happened and let us sleep in his barn. [In the end], it turned out to be the most memorable night of the whole trip.""",
    "Because|Unless|Despite")),
]
