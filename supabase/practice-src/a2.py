from common import *

LEVEL = "A2"

EX = [
# ══════════ READING PART 1 · Avisos y mensajes (7) ══════════
ex("r_notices", "¿Qué significa este aviso?", "Carteles de tiendas y lugares públicos", C([
    ("Notice in a shop: 'SALE — Everything half price until Sunday.' What does it mean?", "Things cost 50% less until Sunday.", "The shop is closed on Sunday.|You can only buy things on Sunday.", "'Half price' = la mitad del precio."),
    ("Sign at a swimming pool: 'No running near the pool.' What does it mean?", "You must walk, not run.", "The pool is closed.|You can run in the water."),
    ("Notice at a museum: 'Free entry for children under 12.' What does it mean?", "Children under 12 don't pay.", "Children under 12 can't go in.|Children must pay 12 euros."),
    ("Sign on a door: 'PUSH'. What should you do?", "Move the door away from you.", "Pull the door towards you.|Wait for someone to open it."),
    ("Notice at a café: 'Back in 10 minutes.' What does it mean?", "The café will open again soon.", "The café closes in 10 minutes.|The café is open for 10 minutes."),
    ("Sign in a park: 'Dogs must be on a lead.' What does it mean?", "Dogs can't run freely.", "Dogs aren't allowed in the park.|Dogs must stay at home."),
    ("Notice at a library: 'Please return books by the date on the ticket.' What does it mean?", "Bring the books back before that date.", "You can keep the books.|Buy a ticket to take books."),
    ("Sign at a station: 'Tickets must be bought before getting on the train.' What does it mean?", "You can't buy a ticket on the train.", "Tickets are free on the train.|You can buy a ticket from the driver."),
])),
ex("r_notices", "Mensajes entre amigos", "Notas, SMS y emails cortos", C([
    ("'Hi Ben, the film starts at 8, not 7. Meet you at 7:30 outside the cinema. Jo' — Why is Jo writing?", "To change the time they meet.", "To say the film is cancelled.|To ask Ben to buy tickets."),
    ("'Mum, I'm at Sara's house. Can I stay for dinner? I'll be home by 9. Luis' — Luis wants to", "eat at his friend's house.", "invite Sara for dinner.|go home early."),
    ("'Lucy, I've left your book on the kitchen table. Don't forget it tomorrow! Dad' — Dad wants Lucy to", "remember to take her book.", "buy a new book.|clean the kitchen table."),
    ("'Tom, can you buy some milk on your way home? We've only got a little left. Anna' — Anna is asking Tom to", "get some milk.", "drink less milk.|come home early."),
    ("'Hi everyone! The party is now at my flat, not at the restaurant. Same time. Kate' — What has changed?", "The place of the party.", "The time of the party.|The day of the party."),
    ("'Sorry, I can't come to football practice today. I've got a bad cold. Max' — Max is", "ill.", "late.|busy with homework."),
    ("'Ella, your piano lesson is on Thursday this week because the teacher is away on Wednesday.' — The lesson is", "one day later than usual.", "cancelled this week.|on Wednesday as usual."),
])),
ex("r_notices", "Aviso y significado", "Relaciona cada aviso con lo que quiere decir", PAIRS([
    ("OUT OF ORDER", "It doesn't work."),
    ("NO PARKING", "You can't leave your car here."),
    ("KEEP OFF THE GRASS", "Don't walk on this area."),
    ("SOLD OUT", "There are no more tickets."),
    ("OPEN 24 HOURS", "You can go in at any time."),
    ("PLEASE QUEUE HERE", "Wait in a line."),
    ("SILENCE PLEASE", "Don't make any noise."),
], "Aviso", "Significado")),
ex("r_notices", "¿Dónde lo verías?", "Lugares de avisos", SORT({
    "En una estación": ["Platform 3", "The 10:15 to London is delayed", "Single and return tickets", "Mind the gap"],
    "En una tienda": ["Buy one, get one free", "Changing rooms", "Pay here", "All shoes 20% off"],
    "En un colegio": ["Staff room", "Homework club after lessons", "Sports day on Friday", "Please be quiet: exams in progress"],
})),
ex("r_notices", "Avisos: ¿verdadero o falso?", "Leer con atención los detalles", TF(
    """SUMMER CAMP — GREEN VALLEY

For children aged 8 to 14.
Dates: 1st to 15th July.
Activities: swimming, horse riding, art and music.
Price: €200 for one week, €350 for two weeks.
Bring: a sleeping bag and a swimsuit.
Lunch is included. Children go home every evening at 6 pm.""",
    [("A seven-year-old child can go to the camp.", False, "Es para niños de 8 a 14 años."),
     ("The camp lasts for two weeks.", True),
     ("Two weeks cost more than one week.", True),
     ("Children sleep at the camp.", False, "Vuelven a casa cada tarde a las 6."),
     ("Children need to bring their lunch.", False, "La comida está incluida."),
     ("Children can do music at the camp.", True)])),
ex("r_notices", "Mensajes: ¿qué quieren decir?", "Entender la intención del mensaje", C([
    ("'Don't forget your umbrella — it's going to rain this afternoon!' The writer is", "giving advice.", "saying sorry.|inviting someone."),
    ("'Would you like to come to my birthday party on Saturday?' The writer is", "inviting someone.", "saying thank you.|asking for help."),
    ("'Thanks so much for the flowers. They're beautiful!' The writer is", "thanking someone.", "asking for flowers.|selling flowers."),
    ("'I'm really sorry I forgot your book. I'll bring it tomorrow.' The writer is", "apologising.", "asking for a book.|inviting someone."),
    ("'Could you help me move my sofa on Sunday morning?' The writer is", "asking for help.", "offering help.|buying a sofa."),
    ("'Shall I bring some sandwiches to the picnic?' The writer is", "offering to do something.", "refusing to come.|complaining about food."),
])),
ex("r_notices", "Horarios y precios", "Números, horas y días", C([
    ("'Swimming pool: Mon–Fri 7am–9pm, Sat–Sun 9am–6pm.' When can you swim at 8 pm?", "On Wednesday.", "On Saturday.|On Sunday."),
    ("'Bus 42 to the beach: every 20 minutes.' If a bus leaves at 10:00, the next one is at", "10:20.", "10:02.|11:00."),
    ("'Pizza €8. With a drink: €10.' How much is the drink if you buy it with the pizza?", "€2", "€8|€10"),
    ("'Museum closed on Mondays.' You can't visit the museum on", "Monday.", "Sunday.|Tuesday."),
    ("'Cinema tickets: adults €9, children €6.' Two children pay", "€12.", "€9.|€15."),
    ("'Shop opens at half past nine.' The shop opens at", "9:30.", "9:15.|10:30."),
])),

# ══════════ READING PART 2 · Relacionar (6) ══════════
ex("r_matching", "¿Qué club le va mejor?", "Personas y actividades", PAIRS([
    ("Mia loves animals and wants to help them.", "Volunteer at the animal centre"),
    ("Leo wants to learn to cook Italian food.", "Pasta-making class"),
    ("Sara likes painting and drawing.", "Art club on Tuesdays"),
    ("Tom wants to get fit and loves the water.", "Swimming lessons"),
    ("Ana likes reading and talking about books.", "Library book club"),
    ("Dan wants to make music with friends.", "School band"),
], "Persona", "Actividad")),
ex("r_matching", "Elegir el hotel", "Leer descripciones y decidir", C([
    ("The Sea View Hotel is near the beach and has a big pool. Which family would like it?", "A family who loves swimming.", "A family who wants to visit museums.|A family who wants a quiet place in the mountains."),
    ("The Old Town Hotel is in the city centre, near shops and restaurants. Who would like it?", "People who want to go shopping.", "People who want to go walking in the forest.|People who want to stay on a farm."),
    ("Hill Farm has animals and is far from the town. Who would like it?", "Children who like animals.", "People who want to go to the cinema every night.|Business people who need to be near the airport."),
    ("The Airport Inn is cheap and five minutes from the airport. Who would like it?", "Someone with an early flight.", "A family on a beach holiday.|Someone who wants to see the old town."),
    ("Lake House is quiet, with boats and fishing. Who would like it?", "Someone who wants to relax by the water.", "Someone who wants to go dancing.|Someone who wants to go skiing."),
    ("Snow Lodge is next to the ski school. Who would like it?", "Someone who wants to learn to ski.", "Someone who hates the cold.|Someone who wants a beach holiday."),
])),
ex("r_matching", "Personas y regalos", "Gustos e intereses", PAIRS([
    ("Grandma loves her garden.", "some flower seeds"),
    ("My brother plays tennis every day.", "a new racket"),
    ("Dad always forgets the time.", "a watch"),
    ("My sister reads every night.", "a novel"),
    ("Uncle Jim loves cooking.", "a recipe book"),
    ("My friend takes lots of photos.", "a camera bag"),
], "Persona", "Regalo")),
ex("r_matching", "Clasifica las actividades", "Dentro o fuera de casa", SORT({
    "Indoors (dentro)": ["playing chess", "watching a film", "baking a cake", "doing a puzzle", "playing video games"],
    "Outdoors (fuera)": ["going camping", "riding a bike", "having a picnic", "climbing a mountain", "flying a kite"],
})),
ex("r_matching", "Anuncios de cursos", "Comprensión de anuncios", TF(
    """WEEKEND COURSES AT THE ARTS CENTRE

A. Photography — Learn to take great photos with your phone. Saturday 10–12. €15.
B. Guitar for beginners — We have guitars for you. Sunday 4–6. €20.
C. Spanish conversation — For people who can already speak a little Spanish. Saturday 5–7. €12.
D. Cooking for kids — Children aged 8–12 only. Sunday 10–12. €10, food included.""",
    [("You need your own guitar for course B.", False, "Ellos te dejan la guitarra."),
     ("Course A is in the morning.", True),
     ("Course C is for people who don't speak any Spanish.", False, "Es para quien ya habla un poco."),
     ("A twelve-year-old can do course D.", True),
     ("Course D is the cheapest course.", True),
     ("All the courses are on Saturday.", False, "B y D son el domingo.")])),
ex("r_matching", "¿Quién necesita qué?", "Detectar la palabra clave", C([
    ("Paul has a bad toothache. Where should he go?", "To the dentist.", "To the baker's.|To the hairdresser's."),
    ("Lisa needs some stamps for her letters. Where should she go?", "To the post office.", "To the chemist's.|To the bank."),
    ("Jack wants to borrow some books for free. Where should he go?", "To the library.", "To the bookshop.|To the stationer's."),
    ("Kim wants to buy medicine for a cold. Where should she go?", "To the chemist's.", "To the butcher's.|To the garage."),
    ("Sam's car is making a strange noise. Where should he go?", "To the garage.", "To the post office.|To the dentist."),
    ("Mary wants to change some money before her holiday. Where should she go?", "To the bank.", "To the library.|To the newsagent's."),
])),

# ══════════ READING PART 3 · Comprensión de textos (7) ══════════
ex("r_long", "Mi primer día en un colegio nuevo", "Texto narrativo", C(passage="""MY FIRST DAY AT A NEW SCHOOL

Last September my family moved to a new city, so I started at a new school. I was very nervous on the first day because I didn't know anyone.

My mum drove me to school, but I asked her to stop at the corner because I didn't want the other students to see her. In my class there were twenty-five students. The teacher, Mr Green, was very friendly. He asked a girl called Rosa to sit next to me and show me around the school.

At lunchtime Rosa took me to the dining room and introduced me to her friends. They were all really kind. In the afternoon we had a science lesson in the lab, which was my favourite part of the day.

When I got home, my mum asked me about my day. I told her that I already had a new friend. Now Rosa is my best friend and we walk to school together every morning.""", items=[
    ("How did the writer feel before the first day?", "Worried.", "Excited.|Bored."),
    ("Why did the writer ask Mum to stop at the corner?", "The writer didn't want other students to see her.", "The school was closed.|Mum had to go to work."),
    ("What did Mr Green ask Rosa to do?", "Help the new student.", "Change her seat.|Go to the lab."),
    ("What did the writer like most on the first day?", "The science lesson.", "Lunch.|Meeting Mr Green."),
    ("How does the writer go to school now?", "On foot with Rosa.", "By car with Mum.|By bus."),
])),
ex("r_long", "Un fin de semana en la montaña", "Verdadero o falso", TF(
    """A WEEKEND IN THE MOUNTAINS

Last weekend I went to the mountains with my uncle and my cousin Jake. We left early on Saturday morning and drove for three hours. When we arrived, it was sunny but very cold.

On Saturday afternoon we walked to a lake. The water was too cold for swimming, but we had a picnic next to it. Jake saw a deer in the trees, but I didn't see it because I was looking at my phone!

We slept in a small wooden house. There was no TV, so in the evening we played cards and my uncle told us funny stories. On Sunday it rained all day, so we stayed inside and cooked pancakes. I want to go back next summer.""",
    [("The writer went to the mountains with his parents.", False, "Fue con su tío y su primo."),
     ("The journey took three hours.", True),
     ("They swam in the lake.", False, "El agua estaba demasiado fría."),
     ("The writer saw a deer.", False, "Solo lo vio Jake."),
     ("They played cards in the evening.", True),
     ("The weather was good on Sunday.", False, "Llovió todo el día."),
     ("The writer would like to go there again.", True)])),
ex("r_long", "Ordena la historia", "Secuencia de un relato", SEQ([
    "Last Saturday, Emma woke up late.",
    "She looked at the clock and saw it was already ten o'clock.",
    "She remembered that she had a tennis match at half past ten.",
    "She got dressed quickly and ran to the bus stop.",
    "Unfortunately, the bus was late, so she took a taxi.",
    "She arrived at the tennis club just in time and won the match!",
], intro="Pon las frases en orden para contar la historia de Emma.")),
ex("r_long", "La tienda de bicis de Sam", "Entrevista corta", C(passage="""SAM'S BIKE SHOP

Sam Clark is 24 and he has his own bike shop in the town centre. 'I loved bikes when I was a child,' he says. 'I always repaired my friends' bikes for free.'

After school, Sam worked in a big sports shop for three years. 'I learned a lot there, but I wanted to have my own business.' He opened his shop two years ago with money from his grandfather.

The shop sells new and second-hand bikes, and Sam repairs bikes too. 'Most of my customers are students,' he says. 'They don't have much money, so second-hand bikes are popular.'

Sam works six days a week. On Sundays he closes the shop and goes cycling in the hills with his friends. 'It's the best day of the week,' he says.""", items=[
    ("When did Sam start repairing bikes?", "When he was a child.", "When he finished school.|Two years ago."),
    ("Where did Sam work before?", "In a sports shop.", "In his grandfather's shop.|In a school."),
    ("Who helped Sam to open his shop?", "His grandfather.", "His friends.|His customers."),
    ("Why do students buy second-hand bikes?", "They are cheaper.", "They are faster.|They are new."),
    ("What does Sam do on Sundays?", "He rides his bike with friends.", "He repairs bikes.|He works in the shop."),
])),
ex("r_long", "El diario de Lucía", "Detalles en un texto personal", TF(
    """Monday, 3rd April

Today was a great day! In the morning we had a maths test. I studied a lot at the weekend, so I think it went well. At lunchtime I ate with Carla and Pedro in the garden because it was sunny.

After school I went to my guitar lesson. My teacher says I'm getting better, but I need to practise more at home. Then I went to the supermarket with Dad and we bought things for my brother's birthday party on Saturday.

In the evening I finished my English homework and watched a film with my family. I went to bed at ten, but I couldn't sleep because the film was scary!""",
    [("Lucía studied for the maths test.", True),
     ("She had lunch inside the school.", False, "Comió en el jardín."),
     ("Her guitar teacher thinks she plays perfectly.", False, "Dice que mejora pero debe practicar más."),
     ("The party is for her brother.", True),
     ("She did her homework before the film.", True),
     ("She fell asleep quickly.", False, "No podía dormir por la película.")])),
ex("r_long", "Las mascotas del colegio", "Preguntas de comprensión", C(passage="""OUR SCHOOL PETS

At Hillside School, every class has a pet. Class 3 has two rabbits called Snow and Pepper. The children take turns to feed them and clean their home every day.

In the holidays, the pets go home with different students. 'It's very popular,' says Mrs Patel, the head teacher. 'Everyone wants to take a pet home!' Students must ask their parents first, and they get a list of things to do.

Mrs Patel started the idea five years ago. 'Children learn to be responsible,' she says. 'And the pets help some students to feel calm and happy at school.'

Last year a parent had an idea: a school farm with chickens. Now the school sells eggs every Friday, and the money pays for food for all the animals.""", items=[
    ("Who looks after the rabbits?", "The students in Class 3.", "Mrs Patel.|The parents."),
    ("What must students do before they take a pet home?", "Ask their parents.", "Pay some money.|Buy a new home for it."),
    ("Why did Mrs Patel start the idea?", "To teach children to be responsible.", "To sell the pets.|Because she doesn't like rabbits."),
    ("Whose idea was the school farm?", "A parent's.", "Mrs Patel's.|The students'."),
    ("What does the school do with the egg money?", "It buys food for the animals.", "It buys new rabbits.|It pays the teachers."),
])),
ex("r_long", "Un viaje en tren", "Ordena el texto", SEQ([
    "Last summer my grandparents took me on a train journey across Scotland.",
    "We got on the train in Edinburgh early in the morning.",
    "For the first two hours we went past farms, rivers and small villages.",
    "At lunchtime we ate sandwiches and looked at the mountains from the window.",
    "In the afternoon we arrived in a small town by the sea.",
    "We stayed there for three nights before we went back home.",
], intro="Ordena las partes de este texto sobre un viaje.")),

# ══════════ READING PART 4 · Vocabulario en contexto (9) ══════════
ex("r_vocab", "Make, do, have, take", "Colocaciones básicas", SORT({
    "make": ["a cake", "a mistake", "friends", "a noise"],
    "do": ["homework", "the shopping", "exercise", "the washing-up"],
    "have": ["a shower", "lunch", "a good time", "a party"],
})),
ex("r_vocab", "La palabra correcta", "Vocabulario A2 en frases", C([
    ("Can you ___ me the salt, please?", "pass", "give up|take off", "'Pass' = pasar algo a alguien en la mesa."),
    ("I'm very ___. Can I have a sandwich?", "hungry", "angry|hurry"),
    ("We ___ the bus to school every day.", "take", "drive|go"),
    ("My brother is ___ than me. He's 1.90 m!", "taller", "longer|higher"),
    ("It's very cold. Put on your ___.", "coat", "shorts|sandals"),
    ("I'm going to ___ a photo of the beach.", "take", "make|do"),
    ("She ___ her keys, so she couldn't open the door.", "lost", "missed|spent"),
    ("The shop is ___ on Sundays, so we can't go.", "closed", "close|closing"),
])),
ex("r_vocab", "Contrarios", "Antónimos frecuentes", PAIRS([
    ("cheap", "expensive"), ("early", "late"), ("empty", "full"),
    ("noisy", "quiet"), ("easy", "difficult"), ("dangerous", "safe"), ("remember", "forget"),
], "Palabra", "Contrario")),
ex("r_vocab", "En casa", "Vocabulario de la casa", BANK(
    """Our flat is small but nice. In the [kitchen] there is a big [fridge] and an old cooker. In the living room we have a comfortable [sofa] where we watch TV. My bedroom has a [desk] where I do my homework and a [shelf] with all my books. We don't have a garden, but there's a small [balcony] with some plants.""",
    "bath|garage|pillow")),
ex("r_vocab", "El tiempo", "Weather vocabulary", C([
    ("Take your sunglasses. It's very ___ today.", "sunny", "foggy|snowy"),
    ("I can't see the road. It's very ___.", "foggy", "sunny|hot"),
    ("Hold your hat! It's really ___.", "windy", "wet|warm"),
    ("Don't forget your umbrella. It might ___ later.", "rain", "sun|wind"),
    ("The children made a snowman because it was ___.", "snowing", "raining|shining"),
    ("There was a big ___ last night with lots of thunder and lightning.", "storm", "cloud|shower"),
])),
ex("r_vocab", "En el restaurante", "Vocabulario cotidiano", TYPE(
    """At the restaurant
The waiter gave us the [menu] and we chose our food. I had chicken with chips and my sister had a salad. After the meal, my dad asked for the [bill|check] and paid by card. The food was [delicious|good|great|lovely|nice|excellent|amazing|fantastic|tasty|wonderful|perfect], so we left a [tip] for the waiter.""")),
ex("r_vocab", "Ropa y complementos", "Clasifica el vocabulario", SORT({
    "En los pies": ["boots", "trainers", "socks", "sandals"],
    "En la cabeza": ["cap", "hat", "helmet"],
    "En el cuerpo": ["jacket", "sweater", "dress", "shirt"],
})),
ex("r_vocab", "Caza el error de vocabulario", "Palabras que se confunden", ERR([
    "I {made>did} my homework after dinner. // Con 'homework' se usa 'do'.",
    "Can you {say>tell} me the time, please? // 'Tell someone something'.",
    "We {won>beat} the other team 3–1. // 'Beat' a un rival; 'win' un partido.",
    "She {lent>borrowed} a book from the library. // 'Borrow' = tomar prestado.",
    "I'm {boring>bored} — there's nothing to do. // 'Bored' = aburrido (cómo te sientes).",
    "It's very {hot>cold} — put on your coat and gloves! // Con abrigo y guantes, hace frío: 'cold'.",
    "Let's go {at>to} the cinema tonight. // 'Go to' + lugar.",
])),
ex("r_vocab", "Trabajos", "Profesiones y lo que hacen", PAIRS([
    ("a chef", "cooks food in a restaurant"),
    ("a pilot", "flies planes"),
    ("a nurse", "looks after people in hospital"),
    ("a mechanic", "repairs cars"),
    ("a farmer", "grows food and keeps animals"),
    ("a waiter", "brings food to your table"),
    ("a journalist", "writes for a newspaper"),
], "Trabajo", "Qué hace")),

# ══════════ READING PART 5 · Gramática (9) ══════════
ex("r_grammar", "Preposiciones de tiempo", "in / on / at", C([
    ("My birthday is ___ May.", "in", "on|at", "Meses: in."),
    ("The film starts ___ 8 o'clock.", "at", "in|on", "Horas: at."),
    ("We don't have school ___ Saturday.", "on", "in|at", "Días: on."),
    ("I always read ___ the evening.", "in", "on|at"),
    ("What do you do ___ the weekend?", "at", "in|for"),
    ("She was born ___ 2010.", "in", "on|at"),
    ("We open presents ___ Christmas Day.", "on", "in|at", "Fecha concreta: on."),
    ("I go to bed late ___ night.", "at", "in|on"),
])),
ex("r_grammar", "Un email desde Londres", "Open cloze: palabras gramaticales", TYPE(
    """Hi Ana,
Thank you [for] your email. I'm having a great time in London. Yesterday we went [to] the British Museum. It was very big and there [were] lots of interesting things to see. Today it is raining, [so] we are staying in the hotel. Tomorrow we are going to visit my aunt, [who] lives near the river. I'll send you some photos [when|after|once] I get home.
Love, Marta""")),
ex("r_grammar", "Pasado simple", "Verbos irregulares", PAIRS([
    ("go", "went"), ("buy", "bought"), ("see", "saw"), ("eat", "ate"),
    ("write", "wrote"), ("take", "took"), ("think", "thought"), ("come", "came"),
], "Infinitivo", "Pasado")),
ex("r_grammar", "Ordena la frase", "Orden de palabras", ORDER([
    ("I usually get up at seven o'clock.", "Normalmente me levanto a las siete."),
    ("Where did you go last weekend?", "¿Dónde fuiste el fin de semana pasado?"),
    ("She has never been to Italy.", "Ella nunca ha estado en Italia."),
    ("We are going to visit our grandparents.", "Vamos a visitar a nuestros abuelos."),
    ("Can you help me with my homework?", "¿Puedes ayudarme con mis deberes?"),
    ("My sister is older than me.", "Mi hermana es mayor que yo."),
])),
ex("r_grammar", "Caza el error gramatical", "Errores típicos A2", ERR([
    "She {go>goes} to school by bus. // Tercera persona del presente: añade -s.",
    "I didn't {went>go} to the party. // Después de 'didn't', infinitivo.",
    "There {is>are} two cats in the garden. // Plural: there are.",
    "This is the {goodest>best} pizza in town. // Superlativo irregular de good: the best.",
    "We {was>were} at home yesterday. // We + were.",
    "{Does>Do} you like chocolate? // Con 'you' se usa 'do'.",
    "I have {a>an} apple every day. // 'An' delante de sonido vocálico.",
])),
ex("r_grammar", "Comparativos y superlativos", "Banco de palabras", BANK(
    """Our town has three parks. Green Park is [bigger] than River Park, but Hill Park is the [biggest] of the three. River Park is the [most] beautiful because it is next to the water. Hill Park is [better] for running because it has long paths. In my opinion, the [worst] park is Green Park because it's always full of cars. It's [noisier] than the other two.""",
    "good|more|big|worse")),
ex("r_grammar", "Presente continuo o simple", "Elige el tiempo verbal", C([
    ("Look! It ___.", "is snowing", "snows|snow", "Algo que pasa ahora: presente continuo."),
    ("I ___ football every Saturday.", "play", "am playing|plays", "Rutina: presente simple."),
    ("Be quiet! The baby ___.", "is sleeping", "sleeps|sleep"),
    ("My dad ___ coffee in the morning.", "drinks", "is drinking|drink"),
    ("What ___ now?", "are you doing", "do you do|you do"),
    ("She usually ___ to work by car.", "goes", "is going|go"),
    ("We ___ dinner at the moment.", "are having", "have|has"),
])),
ex("r_grammar", "Pronombres y posesivos", "my / me / mine...", C([
    ("This isn't my pen. It's ___.", "yours", "your|you"),
    ("Can you give ___ the book, please?", "me", "my|I"),
    ("Tom and ___ sister are at the cinema.", "his", "he|him"),
    ("The dog is eating ___ dinner.", "its", "it's|it"),
    ("We love ___ new teacher.", "our", "us|we"),
    ("Is this bag ___? — Yes, it's mine.", "yours", "your|you're"),
])),
ex("r_grammar", "Escribe la forma correcta", "Verbos en pasado", TYPE(
    """Last Saturday I [went]{GO} to the beach with my friends. We [took]{TAKE} the train and [arrived]{ARRIVE} at ten. The sea [was]{BE} very cold, but we [swam]{SWIM} anyway. At lunchtime we [ate]{EAT} pizza in a small café. In the evening I [felt]{FEEL} very tired, so I went to bed early.""",
), instructions="Escribe el verbo en pasado simple."),

# ══════════ WRITING PART 6 · Email (6) ══════════
ex("w_email", "Partes de un email", "Ordena un email corto", SEQ([
    "Hi Jamie,",
    "Thanks for your email. I'd love to come to your party on Saturday!",
    "I can bring some music and a cake. What time does it start?",
    "See you soon,",
    "Alex",
], intro="Ordena este email para responder a una invitación.")),
ex("w_email", "Saludos y despedidas", "Principio o final de un email", SORT({
    "Para empezar": ["Hi Sam,", "Dear Laura,", "Hello Ben!", "Thanks for your email."],
    "Para terminar": ["See you soon!", "Write back soon.", "Love, Emma", "Bye for now!"],
})),
ex("w_email", "Conectores básicos", "and / but / because / so", C([
    ("I'd like to come, ___ I have to study.", "but", "because|so", "'But' para contrastar."),
    ("I can't come ___ I'm ill.", "because", "so|and", "'Because' da la razón."),
    ("It was raining, ___ we stayed at home.", "so", "because|but", "'So' da la consecuencia."),
    ("We went to the park ___ played football.", "and", "but|because"),
    ("I love pizza ___ my brother hates it.", "but", "so|because"),
    ("The tickets were cheap, ___ we bought four.", "so", "but|because"),
])),
ex("w_email", "Responder a cada pregunta", "Notas del email", PAIRS([
    ("What did you do last weekend?", "I went to the beach with my family."),
    ("What's your favourite food?", "I love pasta with tomato sauce."),
    ("When can we meet?", "Let's meet on Friday after school."),
    ("Where do you want to go?", "How about the new shopping centre?"),
    ("Who will you go with?", "I'll go with my cousin Rosa."),
    ("How do you get to school?", "I usually walk, but sometimes I take the bus."),
], "Pregunta", "Respuesta")),
ex("w_email", "Ordena frases útiles", "Frases para emails", ORDER([
    ("Thanks for your email.", "Gracias por tu email."),
    ("Would you like to come with me?", "¿Te gustaría venir conmigo?"),
    ("Let's meet at the station.", "Quedamos en la estación."),
    ("I can't wait to see you!", "¡Tengo muchas ganas de verte!"),
    ("Sorry, but I can't come on Friday.", "Lo siento, pero no puedo ir el viernes."),
    ("What time does it start?", "¿A qué hora empieza?"),
])),
ex("w_email", "Errores en emails", "Corrige el email", ERR([
    "Thank you {to>for} your email. // Se dice 'thank you for'.",
    "{Its>It's} a great idea! // It's = it is.",
    "See you {in>on} Saturday! // Días: on.",
    "I want {go>to go} to the cinema. // 'Want to' + verbo.",
    "My favourite film {are>is} Toy Story. // Sujeto singular: is.",
    "Can you {came>come} to my house? // Después de 'can', infinitivo.",
])),

# ══════════ WRITING PART 7 · Historia (6) ══════════
ex("w_story", "Ordena la historia de las imágenes", "Estructura de una historia", SEQ([
    "On Saturday, Ben and his dad went fishing at the lake.",
    "They sat by the water for two hours, but they didn't catch anything.",
    "Suddenly, Ben felt something pulling his fishing rod.",
    "He pulled very hard and a big fish came out of the water!",
    "They took a photo of the fish and then put it back in the lake.",
], intro="Ordena la historia que cuentan estas cinco imágenes.")),
ex("w_story", "Palabras para contar una historia", "Conectores de tiempo", BANK(
    """[First], Maria went to the supermarket to buy food for the picnic. [Then] she met her friends at the park. They ate sandwiches and played games. [Suddenly], it started to rain very hard! They ran under a big tree. [After] ten minutes the rain stopped. [Finally], they went home, wet but happy.""",
    "Before|Because|Yesterday")),
ex("w_story", "Sentimientos", "Adjetivos para historias", C([
    ("Tom found a 50 euro note in the street. He felt ___.", "happy", "sad|angry"),
    ("Lucy's cat was lost for two days. She was very ___.", "worried", "bored|excited"),
    ("The film was so long that we were ___.", "bored", "boring|excited"),
    ("Jake heard a strange noise in the dark. He was ___.", "scared", "tired|hungry"),
    ("After the long walk, everyone was very ___.", "tired", "tiring|surprised"),
    ("Anna opened the box and saw a puppy! She was so ___.", "surprised", "surprising|worried"),
])),
ex("w_story", "Historia en pasado", "Escribe los verbos", TYPE(
    """Yesterday Kate [woke]{WAKE} up early because it was her birthday. She [ran]{RUN} downstairs, but there was nobody in the kitchen. She [felt]{FEEL} a bit sad. Then she [heard]{HEAR} a noise in the garden. She opened the door and all her friends [shouted]{SHOUT} 'Happy birthday!'. It was the best surprise ever!"""
), instructions="Escribe el verbo en pasado simple."),
ex("w_story", "Ordena las frases de la historia", "Frases completas", ORDER([
    ("One day we went to the beach.", "Un día fuimos a la playa."),
    ("Suddenly the dog ran into the sea.", "De repente el perro corrió hacia el mar."),
    ("We were very surprised.", "Estábamos muy sorprendidos."),
    ("In the end everyone was happy.", "Al final todos estaban contentos."),
    ("It was the best day of the holidays.", "Fue el mejor día de las vacaciones."),
    ("After that we had lunch in a café.", "Después de eso comimos en un café."),
])),
ex("w_story", "Corrige la historia", "Errores al narrar en pasado", ERR([
    "Last Sunday I {go>went} to the zoo with my family. // Pasado: went.",
    "We {see>saw} lions and elephants. // Pasado de see: saw.",
    "My little brother {were>was} very excited. // He/she + was.",
    "We {eated>ate} ice cream at lunchtime. // Pasado irregular: ate.",
    "It {start>started} to rain in the afternoon. // Pasado regular: -ed.",
    "We {comed>came} home at six o'clock. // Pasado irregular: came.",
])),
]
