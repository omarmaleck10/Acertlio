from common import *

LEVEL = "C1"

EX = [
# ══════════ USE OF ENGLISH 1 · Vocabulario y colocaciones (7) ══════════
ex("uoe_vocab", "Colocaciones C1", "Adjetivo + sustantivo", PAIRS([
    ("a heated", "debate"),
    ("a vested", "interest"),
    ("a sweeping", "generalisation"),
    ("a far-reaching", "consequence"),
    ("a tough", "decision"),
    ("a narrow", "escape"),
    ("a golden", "opportunity"),
    ("a burning", "question"),
], "Adjetivo", "Sustantivo")),
ex("uoe_vocab", "La palabra precisa", "Matices de vocabulario C1", C([
    ("The government has come under ___ for its handling of the crisis.", "fire", "flame|blame|charge", "'Come under fire' = recibir duras críticas."),
    ("Her argument doesn't really ___ water.", "hold", "keep|carry|contain", "'Hold water' = ser convincente."),
    ("The scheme was ___ to failure from the outset.", "doomed", "bound|sentenced|ruled"),
    ("He made a ___ attempt to apologise, but nobody believed him.", "half-hearted", "half-minded|half-timed|half-willed"),
    ("The new evidence ___ doubt on his version of events.", "casts", "throws out|puts|sets"),
    ("It goes without ___ that safety is our top priority.", "saying", "telling|speaking|mentioning"),
    ("She was ___ aware of the risks involved.", "acutely", "sharply|strongly|heavily"),
    ("The minister refused to ___ to pressure from the media.", "bow", "lean|fold|kneel"),
])),
ex("uoe_vocab", "Expresiones idiomáticas", "Significado", PAIRS([
    ("to cut corners", "to do something cheaply or carelessly"),
    ("to bite off more than you can chew", "to take on too much"),
    ("to be on the fence", "to be undecided"),
    ("to call it a day", "to stop working on something"),
    ("to break the ice", "to make people feel more relaxed"),
    ("to have second thoughts", "to start to doubt a decision"),
    ("to get the hang of something", "to learn how to do it"),
], "Expresión", "Significado")),
ex("uoe_vocab", "Colocaciones con verbos de alto nivel", "Clasifica", SORT({
    "raise": ["awareness", "concerns", "funds", "the question"],
    "draw": ["a conclusion", "attention to", "a distinction", "inspiration from"],
    "meet": ["a deadline", "the requirements", "demand", "expectations"],
    "pose": ["a threat", "a challenge", "a risk"],
})),
ex("uoe_vocab", "Texto con colocaciones", "Banco de palabras", BANK(
    """The report has [sparked] a fierce debate about the future of public transport. Critics argue that the proposals [fall] short of what is needed, while supporters insist that they [pave] the way for real change. What is beyond [dispute] is that the current system is under enormous [strain]. Unless action is taken soon, the situation is likely to [deteriorate] further.""",
    "lit|reach|argue|stretch")),
ex("uoe_vocab", "Phrasal verbs C1", "Escribe la partícula", TYPE(
    """1. The negotiations broke [down] after three days of talks.
2. We need to iron [out] a few problems before the launch.
3. She was taken [in] by his charming manner — she didn't realise he was lying.
4. The company is trying to phase [out] plastic packaging.
5. His behaviour doesn't square [with] what he said in public.
6. It took her months to get [over] the shock.
7. The minister played [down] the seriousness of the situation.
8. I can't make [out] what he's written — his handwriting is terrible."""
), instructions="Escribe la partícula (preposición o adverbio) que falta."),
ex("uoe_vocab", "Falsos amigos y confusiones", "Caza el error", ERR([
    "The conference was {assisted>attended} by over 500 delegates. // Attend = asistir; assist = ayudar.",
    "She's very {sensible>sensitive} to criticism. // Sensitive = sensible (que se ofende).",
    "We need to {realise>conduct} a survey before launching the product. // Realise = darse cuenta; conduct/carry out a survey.",
    "The {eventual>possible} consequences are hard to predict. // Eventual = final; possible = eventual.",
    "He {pretends>intends} to study medicine next year. // Pretend = fingir; intend = tener intención.",
    "I'll {contest>answer} your email as soon as possible. // Contest = impugnar.",
])),

# ══════════ USE OF ENGLISH 2 · Gramática (7) ══════════
ex("uoe_grammar", "Open cloze: la economía colaborativa", "Palabras gramaticales C1", TYPE(
    """The so-called sharing economy has grown rapidly, [with] millions of people now renting out their homes, cars and even their skills online. [For|To] its supporters, it represents a more efficient use of resources. Critics, [on] the other hand, warn that it allows companies to avoid the obligations [that|which] come with traditional employment. [Whatever] one's view, there is no denying [that] it has transformed several industries. [Nor|Neither] is there any sign that its growth is slowing down. On the [contrary], new platforms appear almost every week.""")),
ex("uoe_grammar", "Inversión y énfasis", "Estructuras C1", C([
    ("___ had I left the house than it started to pour.", "No sooner", "Hardly|As soon|Barely"),
    ("Under no circumstances ___ leave the building.", "should you", "you should|you must|must"),
    ("Little ___ that his life was about to change.", "did he know", "he knew|knew he|he did know"),
    ("Not until the next morning ___ the truth.", "did she discover", "she discovered|discovered she|she did discover"),
    ("Only when you've finished ___ go home.", "can you", "you can|you could|could"),
    ("___ he to apologise, I might forgive him.", "Were", "If|Should|Had"),
    ("Rarely ___ such a talented young player.", "have I seen", "I have seen|I saw|seen I have"),
])),
ex("uoe_grammar", "Partículas y conectores", "Banco de palabras", BANK(
    """[Given] the circumstances, the team performed remarkably well. [Had] they not lost their captain to injury, they might even have won. [As] it was, they finished a respectable third. The coach, [for] her part, refused to make excuses. [Rather] than blaming bad luck, she praised the younger players, [many] of whom had never played at this level before.""",
    "Unless|Since|Whereas|which")),
ex("uoe_grammar", "Ordena la frase C1", "Estructuras complejas", ORDER([
    ("What surprised me most was how calm she remained.", "Lo que más me sorprendió fue lo tranquila que se mantuvo."),
    ("It was only later that I realised my mistake.", "Solo más tarde me di cuenta de mi error."),
    ("Not only is it cheaper, but it is also faster.", "No solo es más barato, sino también más rápido."),
    ("Had it not been for her help, we would have failed.", "De no haber sido por su ayuda, habríamos fracasado."),
    ("The film is said to have been inspired by a true story.", "Se dice que la película se inspiró en una historia real."),
    ("Much as I admire his work, I can't agree with him.", "Por mucho que admire su trabajo, no puedo estar de acuerdo con él."),
])),
ex("uoe_grammar", "Errores gramaticales C1", "Caza el error", ERR([
    "Hardly had we arrived {than>when} the alarm went off. // Hardly... when (no 'than'; 'than' va con 'No sooner').",
    "It's high time we {leave>left}. // It's high time + pasado.",
    "The committee {have>has} reached its decision. // 'Its' indica singular.",
    "She would rather we {don't>didn't} discuss it now. // Would rather + sujeto + pasado.",
    "Were I {know>to know} the answer, I'd tell you. // Were + sujeto + to + infinitivo.",
    "Seldom {we have>have we} seen such talent in someone so young. // Tras 'Seldom' inicial, inversión: have we seen.",
])),
ex("uoe_grammar", "Open cloze en frases C1", "Gramática avanzada", TYPE(
    """1. [Should] you need any help, don't hesitate to call.
2. She works hard, [whereas|while|whilst] her brother does nothing.
3. [Much] as I'd like to come, I'm afraid I can't.
4. The house, [which] was built in 1850, is now a museum.
5. He left early [lest] he miss the train.
6. [As] far as I know, the meeting is still on.
7. It's not [so] much the cost that worries me as the time.
8. [Come] what may, I'll support you."""
)),
ex("uoe_grammar", "Mixed conditionals", "Condicionales mixtos y alternativos", C([
    ("If I ___ harder at school, I'd have a better job now.", "had studied", "studied|have studied|would study", "Pasado → consecuencia presente."),
    ("If she weren't so stubborn, she ___ that job last year.", "would have accepted", "would accept|accepted|had accepted"),
    ("___ you need anything, just ask.", "Should", "Would|Had|Were"),
    ("I'll lend you the car ___ you drive carefully.", "provided that", "unless|in case|even if"),
    ("Take an umbrella ___ it rains.", "in case", "provided|unless|as long"),
    ("___ for your advice, I would have made a terrible mistake.", "But", "Without|Unless|Except"),
])),

# ══════════ USE OF ENGLISH 3 · Formación de palabras (6) ══════════
ex("uoe_wordform", "Formación de palabras: liderazgo", "Texto C1", TYPE(
    """Good leaders are often described as [charismatic]{CHARISMA}, but research suggests that charm alone is [insufficient]{SUFFICE}. What matters more is the ability to make difficult decisions under pressure and to accept [responsibility]{RESPONSIBLE} when things go wrong. Employees value [consistency]{CONSIST} and [transparency]{TRANSPARENT} far more than inspiring speeches. Leaders who are [approachable]{APPROACH} and willing to listen tend to earn greater [loyalty]{LOYAL}. Ultimately, leadership is less about personality than about [behaviour|behavior]{BEHAVE}."""
)),
ex("uoe_wordform", "Sufijos de sustantivo", "-ness / -ity / -ment / -ance / -ence", SORT({
    "-ness": ["aware", "willing", "effective", "conscious"],
    "-ity": ["curious", "generous", "secure", "complex"],
    "-ment": ["achieve", "commit", "acknowledge", "disappoint"],
    "-ance / -ence": ["tolerate", "persist", "resist", "interfere"],
})),
ex("uoe_wordform", "Familias de palabras C1", "Une la palabra con su derivado", PAIRS([
    ("deceive", "deception"),
    ("persuade", "persuasive"),
    ("doubt", "indubitably"),
    ("comprehend", "comprehensive"),
    ("vary", "invariably"),
    ("repute", "reputable"),
    ("justify", "unjustifiable"),
    ("compare", "comparatively"),
], "Base", "Derivado")),
ex("uoe_wordform", "Formación de palabras en frases", "Cambios múltiples", TYPE(
    """1. The plan was [fundamentally]{FUNDAMENT} flawed.
2. His [reluctance]{RELUCTANT} to answer raised suspicions.
3. The film was a [disappointment]{APPOINT}.
4. Prices vary [considerably]{CONSIDER} from region to region.
5. The decision was taken [unanimously]{UNANIMOUS}.
6. Her [refusal]{REFUSE} to compromise ended the talks.
7. The instructions were [misleading]{LEAD}.
8. There is growing [dissatisfaction]{SATISFY} with the service."""
)),
ex("uoe_wordform", "Prefijos C1", "mis- / over- / under- / out- / counter-", C([
    ("The project ran out of money because they had ___estimated the costs.", "under", "mis|out|counter", "Underestimate = subestimar."),
    ("I think you've ___understood me.", "mis", "under|over|out"),
    ("The benefits clearly ___weigh the risks.", "out", "over|under|mis"),
    ("He tends to ___react to small problems.", "over", "out|under|counter"),
    ("The new law is ___productive — it creates more problems than it solves.", "counter", "over|mis|under"),
    ("Some patients were ___diagnosed and given the wrong treatment.", "mis", "out|counter|over"),
])),
ex("uoe_wordform", "Errores de formación", "Caza el error", ERR([
    "There was a {noticeably>noticeable} improvement in her work. // Adjetivo ante sustantivo.",
    "The {maintainance>maintenance} costs are very high. // Maintain → maintenance.",
    "His explanation was completely {unbelievably>unbelievable}. // Tras 'was', adjetivo.",
    "We were impressed by the {originalness>originality} of her ideas. // Original → originality.",
    "The two theories are {mutual>mutually} exclusive. // Adverbio que modifica a adjetivo.",
    "She spoke with great {convince>conviction}. // Sustantivo: conviction.",
])),

# ══════════ USE OF ENGLISH 4 · Transformaciones (6) ══════════
ex("uoe_transform", "Transformaciones C1 · I", "Estructuras típicas del CAE", TR([
    ("I didn't realise how serious the problem was until later.", "only", "It was", "how serious the problem was.", "only later that I realised|only later that i realized"),
    ("People think the painting was stolen in the 1970s.", "thought", "The painting", "in the 1970s.", "is thought to have been stolen"),
    ("She was determined to finish the race.", "intention", "She had", "the race.", "every intention of finishing"),
    ("It's possible that he didn't receive my message.", "may", "He", "my message.", "may not have received|may not have got|may not have gotten"),
    ("They didn't tell us anything about the changes.", "dark", "We were", "about the changes.", "kept in the dark"),
    ("I'd prefer you not to mention it to anyone.", "rather", "I'd", "mention it to anyone.", "rather you didn't|rather you did not"),
])),
ex("uoe_transform", "Transformaciones C1 · II", "Expresiones y colocaciones", TR([
    ("His behaviour was completely unacceptable.", "means", "His behaviour was", "acceptable.", "by no means"),
    ("Everyone was surprised when she resigned.", "came", "Her resignation", "to everyone.", "came as a surprise|came as a complete surprise|came as a shock"),
    ("I find it hard to concentrate with all this noise.", "difficulty", "I have", "with all this noise.", "difficulty concentrating|difficulty in concentrating"),
    ("There's a chance that the event will be cancelled.", "likelihood", "There's a", "the event being cancelled.", "likelihood of"),
    ("He never expected to win the award.", "occurred", "It never", "he would win the award.", "occurred to him that"),
    ("We had to postpone the trip because of the strike.", "put", "The strike", "the trip.", "forced us to put off|made us put off|meant we had to put off"),
])),
ex("uoe_transform", "Estructuras equivalentes C1", "Une las frases que significan lo mismo", PAIRS([
    ("She's bound to find out.", "She will certainly find out."),
    ("It's no use complaining.", "Complaining won't help."),
    ("He's on the verge of leaving.", "He's about to leave."),
    ("I've had my fill of meetings.", "I've had enough meetings."),
    ("It slipped my mind.", "I forgot about it."),
    ("She took me by surprise.", "I didn't expect what she did."),
    ("They're at odds over the plan.", "They disagree about the plan."),
], "Frase", "Equivalente")),
ex("uoe_transform", "¿Mismo significado?", "Precisión en la paráfrasis", C([
    ("'He's unlikely to accept the offer.' Which means the same?", "There's little chance of him accepting the offer.", "He's sure to accept the offer.|He has already rejected the offer.|He might accept or reject it equally."),
    ("'I had no sooner sat down than the phone rang.' Which means the same?", "The phone rang immediately after I sat down.", "I sat down after the phone rang.|The phone rang while I was standing.|I didn't sit down because the phone rang."),
    ("'She is by no means an expert.' Which means the same?", "She is definitely not an expert.", "She is a real expert.|She is nearly an expert.|She wants to be an expert."),
    ("'There's no point in arguing.' Which means the same?", "Arguing is pointless.", "We must argue.|Arguing is useful.|Nobody is arguing."),
    ("'He's been known to lose his temper.' Which means the same?", "He sometimes loses his temper.", "He never loses his temper.|Everyone knows he's angry now.|He lost his temper only once."),
    ("'Her success was due to hard work.' Which means the same?", "She succeeded because she worked hard.", "She worked hard despite succeeding.|She succeeded without effort.|She will succeed if she works hard."),
])),
ex("uoe_transform", "Transformaciones C1 · III", "Inversión y énfasis", TR([
    ("I had never seen such a beautiful place.", "never", "", "such a beautiful place.", "Never had I seen|Never before had I seen"),
    ("We only understood the problem when the report was published.", "until", "Not", "published that we understood the problem.", "until the report was"),
    ("You mustn't open this door under any circumstances.", "should", "Under no circumstances", "this door.", "should you open"),
    ("He didn't apologise, and he didn't explain either.", "nor", "He didn't apologise,", "explain.", "nor did he"),
    ("As soon as she arrived, the meeting started.", "sooner", "No", "than the meeting started.", "sooner had she arrived|sooner did she arrive"),
    ("I didn't know that he was ill.", "little", "", "that he was ill.", "Little did I know|Little did I realise|Little did I realize"),
])),
ex("uoe_transform", "Ordena la frase enfática", "Cleft sentences", ORDER([
    ("What I need is a long holiday.", "Lo que necesito son unas largas vacaciones."),
    ("It was Sarah who told me the news.", "Fue Sarah quien me dio la noticia."),
    ("All I want is a bit of peace and quiet.", "Lo único que quiero es un poco de paz."),
    ("The reason why I left was the salary.", "La razón por la que me fui fue el sueldo."),
    ("What annoys me is his constant complaining.", "Lo que me molesta es que se queje constantemente."),
    ("It was not until midnight that they arrived.", "No llegaron hasta medianoche."),
])),

# ══════════ READING PART 5 · Comprensión (6) ══════════
ex("r_long", "El mito de la multitarea", "Comprensión C1", C(passage="""THE MYTH OF MULTITASKING

We like to think of ourselves as accomplished multitaskers, effortlessly answering emails while sitting in meetings and scrolling through the news over breakfast. The uncomfortable truth, according to a growing body of research, is that very few of us are anything of the sort.

What feels like doing several things at once is, in most cases, rapid switching between tasks. Each switch carries a cost: the brain needs time to disengage from one set of rules and adopt another. These costs are small — often just fractions of a second — but they accumulate. Over the course of a working day, they can add up to a significant loss of productivity, not to mention a noticeable increase in errors.

Perhaps more worrying is the finding that heavy multitaskers are often the worst at it. In one widely cited study, people who regularly juggled several forms of media were more easily distracted by irrelevant information than those who rarely did so. The researchers had expected the opposite: that practice would make perfect. Instead, it seemed to make people worse at filtering out distractions.

None of this means we should never do two things at once. Listening to music while running or chatting while cooking poses little problem, because one of the tasks is largely automatic. The difficulty arises when both activities demand our conscious attention. The lesson, if there is one, may simply be to resist the temptation to fill every moment with more than one demand on our minds.""", items=[
    ("In the first paragraph, the writer suggests that most people", "overestimate their ability to multitask.", "are naturally good at multitasking.|enjoy doing several things at once.|have stopped trying to multitask."),
    ("According to the second paragraph, switching between tasks", "has small costs that build up over time.", "takes several minutes each time.|has no real effect on productivity.|only causes problems in meetings."),
    ("What surprised the researchers in the study?", "Frequent multitaskers handled distractions worse.", "Multitasking improved with practice.|Nobody could multitask at all.|Media use had no effect."),
    ("The phrase 'practice would make perfect' refers to the researchers'", "original expectation.", "final conclusion.|advice to readers.|criticism of the participants."),
    ("According to the final paragraph, doing two things at once is acceptable when", "one task requires little conscious thought.", "both tasks are enjoyable.|the tasks are very short.|you have practised a lot."),
])),
ex("r_long", "La economía de la atención", "Verdadero o falso", TF(
    """THE ATTENTION ECONOMY

Every app on your phone is competing for the same scarce resource: your attention. Technology companies make money not by selling products to you but by selling your attention to advertisers. The longer you stay on a platform, the more valuable you become.

To keep users engaged, designers borrow techniques from psychology. Infinite scrolling removes natural stopping points; notifications create a sense of urgency; unpredictable rewards, such as likes, work in much the same way as a slot machine.

Not everyone accepts this bleak picture. Some argue that users are perfectly capable of making their own choices, and that blaming technology is a convenient way of avoiding personal responsibility. Others point out that the same design techniques can be used for positive purposes, such as encouraging people to exercise or save money.

What seems undeniable is that the balance of power is uneven. A single user has limited willpower; the companies employ thousands of engineers whose job is to capture it.""",
    [("Tech companies mainly earn money by selling apps to users.", False, "Venden la atención del usuario a anunciantes."),
     ("Infinite scrolling makes it harder to stop using an app.", True, "Elimina los puntos naturales para parar."),
     ("The writer compares unpredictable rewards to gambling machines.", True),
     ("Everyone agrees that technology companies are to blame.", False, "Algunos dicen que es una excusa para no asumir responsabilidad."),
     ("Some people believe these design techniques can be beneficial.", True),
     ("The writer thinks users and companies are on equal terms.", False, "Dice que el equilibrio de poder es desigual.")])),
ex("r_long", "Tono y actitud del autor", "Inferencia C1", C([
    ("'The council's latest plan to \"revitalise\" the high street involves, as far as I can tell, painting the benches a different colour.' The writer's tone is", "sarcastic.", "admiring.|neutral.|nostalgic."),
    ("'I'm not suggesting the critics are wrong, merely that they may have overlooked something.' The writer is being", "cautious.", "aggressive.|indifferent.|humorous."),
    ("'Few could have predicted the extraordinary success of what began as a hobby in a garden shed.' The writer feels", "impressed.", "suspicious.|bored.|irritated."),
    ("'It would be easy to dismiss the idea as naive. That would be a mistake.' The writer", "defends the idea.", "rejects the idea.|is unsure about the idea.|has not heard of the idea."),
    ("'Looking back on those years, I feel a curious mixture of affection and relief that they are over.' The writer's feelings are", "ambivalent.", "entirely positive.|purely negative.|indifferent."),
    ("'Whether this is progress or simply change for its own sake remains an open question.' The writer is", "undecided.", "convinced it is progress.|certain it is a mistake.|uninterested."),
])),
ex("r_long", "Vocabulario en contexto C1", "Deducir el significado", C([
    ("'The proposal met with a lukewarm response.' 'Lukewarm' means", "unenthusiastic.", "very positive.|angry.|immediate."),
    ("'The company has been plagued by technical problems.' 'Plagued' means", "repeatedly troubled.", "rarely affected.|slightly improved.|financially supported."),
    ("'Her account of events was riddled with inconsistencies.' 'Riddled with' means", "full of.", "free from.|explained by.|hidden by."),
    ("'The decision was a watershed moment for the industry.' 'Watershed' means", "a turning point.", "a disaster.|a small change.|a celebration."),
    ("'He gave a perfunctory nod and walked away.' 'Perfunctory' means", "done with little interest or effort.", "very enthusiastic.|extremely rude.|slow and careful."),
    ("'The two reports paint a starkly different picture.' 'Starkly' means", "very clearly and sharply.", "slightly.|similarly.|artistically."),
])),
ex("r_long", "Ordena el artículo de opinión", "Coherencia argumentativa", SEQ([
    "It has become fashionable to claim that reading is in decline.",
    "Yet the figures tell a more complicated story: book sales have remained surprisingly stable for over a decade.",
    "What has changed is not how much we read, but how and where we do so.",
    "Audiobooks, e-readers and online articles have joined the printed book rather than replacing it.",
    "Some critics worry that this kind of reading is shallower and more fragmented.",
    "That may be true, but it is hardly evidence that we have stopped reading altogether.",
], intro="Ordena las frases de este artículo de opinión.")),
ex("r_long", "La ciudad de 15 minutos", "Comprensión de artículo", C(passage="""THE FIFTEEN-MINUTE CITY

The idea is disarmingly simple: everything a resident needs — shops, schools, parks, doctors, even workplaces — should be within a fifteen-minute walk or bike ride of their home. First popularised by urban planners in Paris, the concept has since been adopted, at least in principle, by cities as far apart as Melbourne and Bogotá.

Its advocates point to a long list of benefits. Fewer car journeys mean cleaner air and less congestion; walkable neighbourhoods encourage physical activity; and local high streets, they argue, foster a stronger sense of community than out-of-town shopping centres ever could.

The concept has not been without controversy, however. In some places, it has become entangled in wider debates about personal freedom, with opponents claiming — wrongly, according to planners — that it is a pretext for restricting where people can travel. More grounded criticism focuses on cost: retrofitting existing suburbs, designed entirely around the car, is an enormous and expensive undertaking.

Perhaps the most persuasive argument in its favour is that, for most of history, this is simply how cities worked. The fifteen-minute city, in other words, may be less a radical innovation than a return to something we lost.""", items=[
    ("According to the first paragraph, the fifteen-minute city concept", "has spread internationally.", "is only used in Paris.|has been rejected by most cities.|was invented in Bogotá."),
    ("Supporters claim that local high streets", "help to build community ties.", "are cheaper than shopping centres.|attract more tourists.|reduce the need for parks."),
    ("How does the writer view the claim that the concept restricts travel?", "As unfounded.", "As fully justified.|As partly true.|As the main problem with it."),
    ("What practical difficulty is mentioned?", "Adapting car-dependent suburbs is costly.", "Residents refuse to walk.|There are not enough planners.|Cities have too many parks."),
    ("In the final paragraph, the writer suggests that the idea", "reflects how cities used to be.", "is completely new.|will never work.|is mainly about technology."),
])),

# ══════════ READING PART 7 · Coherencia (5) ══════════
ex("r_gapped", "¿Qué párrafo encaja?", "Pistas de cohesión entre párrafos", C([
    ("'...The expedition seemed doomed. ___ Within weeks, they had reached the summit.' Which sentence fits?", "Then, against all expectations, the weather cleared.", "The team decided to go home immediately.|This was the third expedition that year.|The summit is 8,000 metres high."),
    ("'Critics dismissed the novel as sentimental. ___ It has now sold over ten million copies.' Which sentence fits?", "Readers, however, took a very different view.", "The author agreed with them.|It was her first novel.|Nobody bought it at first, which proved them right."),
    ("'The first prototype was a disaster. ___ The second, by contrast, worked almost perfectly.' Which sentence fits?", "It overheated within minutes and had to be abandoned.", "It was praised by everyone who saw it.|It was cheap to make.|It was designed by a student."),
    ("'Many assume that introverts dislike people. ___ They simply recharge their energy by spending time alone.' Which sentence fits?", "In reality, this is rarely the case.", "This is undoubtedly true.|Extroverts, on the other hand, love parties.|Most introverts live in cities."),
    ("'The town's economy depended almost entirely on the mine. ___ Today, tourism has taken its place.' Which sentence fits?", "When it closed in 1985, thousands lost their jobs.", "The mine is still the largest employer.|Mining is a dangerous job.|Tourists rarely visit the town."),
])),
ex("r_gapped", "Ordena los párrafos", "Gapped text C1", SEQ([
    "When Marta Ruiz opened a bookshop in a village of 400 people, her friends assumed she had lost her mind.",
    "Their scepticism was understandable. The nearest town already had two bookshops, and both were struggling.",
    "Marta, however, had noticed something they hadn't: the village attracted thousands of walkers every summer.",
    "She stocked maps, guidebooks and nature writing, and added a small café where hikers could rest.",
    "Within two years, the shop had become a destination in its own right, mentioned in travel guides across Europe.",
    "Her friends, she notes with some satisfaction, now visit regularly — and always buy something.",
])),
ex("r_gapped", "Conectores C1", "Banco de palabras", BANK(
    """The policy was introduced with the best of intentions. [Nonetheless], its effects have been far from positive. [Far] from reducing inequality, it appears to have widened the gap between rich and poor. [Admittedly], some families have benefited. [Yet] these gains have been outweighed by the costs to others. [Consequently], many experts are now calling for it to be scrapped, or [at] the very least, substantially revised.""",
    "Whereas|Despite|Unless|In")),
ex("r_gapped", "Pistas léxicas", "Relaciona la frase con su continuación", PAIRS([
    ("The idea was initially dismissed as absurd.", "That scepticism soon gave way to grudging admiration."),
    ("Two main explanations have been proposed.", "The first focuses on genetics; the second on environment."),
    ("She spent years trying to secure funding.", "Her persistence finally paid off in 2019."),
    ("The results were, to put it mildly, disappointing.", "Not a single target had been met."),
    ("Such criticism is not entirely unfair.", "There are, after all, genuine weaknesses in the plan."),
    ("This was not always the case.", "A century ago, the region was one of the poorest in Europe."),
], "Frase", "Continuación")),
ex("r_gapped", "Referencias C1", "¿A qué se refiere?", C([
    ("'The museum acquired the painting in 1952. Its authenticity has been questioned ever since.' 'Its' refers to", "the painting.", "the museum.|1952.|the question."),
    ("'Several solutions were proposed, none of which proved practical.' 'None of which' refers to", "the solutions.", "the problems.|the people.|the proposals' authors."),
    ("'He promised to change. Such assurances had been given before.' 'Such assurances' refers to", "promises to change.", "warnings.|apologies from others.|threats."),
    ("'The former was cheaper; the latter more reliable.' The text compares", "two options mentioned earlier.", "two people.|past and future.|two prices."),
    ("'This, in turn, led to a fall in prices.' 'This' refers to", "an event or situation just described.", "a person.|a price.|the next paragraph."),
])),

# ══════════ READING PARTS 6/8 · Relacionar (4) ══════════
ex("r_matching", "Cuatro opiniones sobre la IA en educación", "Cross-text matching", C(passage="""A. DR LEE: AI tools can give students instant feedback, which teachers simply don't have time to provide. Used well, they are a gift.
B. PROF. GRANT: My concern is that students will outsource their thinking. Writing is not just a product; it is how we learn to think.
C. MS OKAFOR: Banning these tools is pointless — students will use them anyway. Schools should teach how to use them responsibly.
D. MR SILVA: Like Professor Grant, I worry about over-reliance, but I accept that, with clear rules, AI could support weaker students.""", items=[
    ("Which expert shares B's concern about over-dependence?", "D", "A|C"),
    ("Which expert focuses on the practical impossibility of a ban?", "C", "A|B|D"),
    ("Which expert sees the most benefit in speed of feedback?", "A", "B|C|D"),
    ("Which expert sees writing as essential to learning to think?", "B", "A|C|D"),
    ("Which expert mentions benefits for less able students?", "D", "A|B|C"),
])),
ex("r_matching", "Paráfrasis C1", "Mismo significado, otras palabras", PAIRS([
    ("felt vindicated", "It turned out I'd been right all along."),
    ("was taken aback", "I hadn't seen it coming at all."),
    ("had reservations", "I wasn't entirely convinced."),
    ("downplayed the difficulties", "I told everyone it would be easy, which wasn't quite true."),
    ("found it liberating", "For the first time, I felt free."),
    ("acknowledged a weakness", "I admit my planning wasn't great."),
    ("resented the interference", "I didn't appreciate them meddling."),
], "Pregunta", "Texto")),
ex("r_matching", "Cuatro emprendedores", "Verdadero o falso", TF(
    """A. ISABEL: I'd never have started the business without my redundancy money. Losing my job was a blessing in disguise.
B. KARIM: The first two years were brutal. I worked seven days a week and nearly gave up more than once.
C. LUCY: My advice is to start small. I tested the idea at a local market before investing a penny.
D. OWEN: I underestimated how lonely it would be. I miss having colleagues to bounce ideas off.""",
    [("Isabel now sees losing her job as a positive event.", True),
     ("Karim found the early years easy.", False, "Fueron durísimos."),
     ("Lucy invested a lot of money at the start.", False, "Probó la idea antes de invertir."),
     ("Owen expected to feel isolated.", False, "Subestimó lo solo que se sentiría."),
     ("Karim considered quitting.", True),
     ("Lucy tested her product before committing money.", True)])),
ex("r_matching", "Distinguir opiniones", "¿De acuerdo o en desacuerdo?", SORT({
    "Agrees with the previous writer": ["I'd go further than A on this point.", "B makes a valid point, which I fully endorse.", "Like C, I believe the risks are exaggerated."],
    "Disagrees with the previous writer": ["Unlike A, I see no evidence of this.", "B's argument doesn't stand up to scrutiny.", "I take issue with C's conclusion."],
    "Partly agrees": ["A has a point, up to a certain point.", "While I share some of B's concerns, I think she overstates them.", "C is right in principle, but wrong in practice."],
})),

# ══════════ WRITING PART 1 · Essay (5) ══════════
ex("w_essay", "Estructura del essay C1", "Ordena el essay", SEQ([
    "In recent years, there has been considerable debate about how governments can best encourage healthier lifestyles.",
    "One approach that has gained traction is taxing unhealthy food and drink.",
    "Proponents argue that such taxes reduce consumption and raise revenue that can be invested in healthcare.",
    "A second option is to invest in public education campaigns, which aim to change behaviour through information rather than cost.",
    "While education has the advantage of respecting individual choice, its effects tend to be slower and harder to measure.",
    "On balance, I would argue that taxation is the more effective measure, provided that the revenue is used transparently.",
], intro="Ordena este essay que compara dos medidas y elige la más eficaz.")),
ex("w_essay", "Lenguaje para el essay C1", "Funciones", SORT({
    "Introducir un argumento": ["It is often argued that...", "One could make the case that...", "A key consideration is..."],
    "Matizar": ["To a certain extent,", "This is not to say that...", "While this may be true,"],
    "Concluir": ["On balance,", "All things considered,", "Weighing up both sides,"],
    "Dar énfasis": ["Crucially,", "It is worth stressing that...", "Above all,"],
})),
ex("w_essay", "Eleva el registro", "De B2 a C1", PAIRS([
    ("a big problem", "a pressing issue"),
    ("more and more", "increasingly"),
    ("get rid of", "eliminate"),
    ("very important", "crucial"),
    ("think about", "consider"),
    ("bad effects", "detrimental effects"),
    ("deal with", "tackle"),
], "Básico", "C1")),
ex("w_essay", "Errores en el essay C1", "Caza el error", ERR([
    "This measure would have a {big>significant} impact on society. // En un essay formal, mejor 'significant'.",
    "{Firstly>First} of all, we must consider the costs. // 'First of all' o 'Firstly', nunca 'Firstly of all'.",
    "The government should take {measurements>measures} to reduce pollution. // Measures = medidas.",
    "This would {benefits>benefit} everyone. // Would + infinitivo.",
    "{Concluding>To conclude}, both options have merit. // 'To conclude' o 'In conclusion'.",
    "There is a growing {concernment>concern} about obesity. // Concern (no existe 'concernment' en este uso).",
])),
ex("w_essay", "Frases de essay C1", "Ordena las palabras", ORDER([
    ("It could be argued that this approach is too costly.", "Se podría argumentar que este enfoque es demasiado costoso."),
    ("This is not to say that education is unimportant.", "Esto no quiere decir que la educación no sea importante."),
    ("On balance, the benefits outweigh the drawbacks.", "En conjunto, las ventajas superan a los inconvenientes."),
    ("A key consideration is the impact on young people.", "Una consideración clave es el impacto en los jóvenes."),
    ("Such measures are likely to prove unpopular.", "Es probable que tales medidas resulten impopulares."),
    ("Weighing up both sides, I favour the first option.", "Sopesando ambas partes, me inclino por la primera opción."),
])),

# ══════════ WRITING PART 2 · Carta, informe, propuesta, review (4) ══════════
ex("w_part2", "¿Informe, propuesta o review?", "Reconoce el género C1", SORT({
    "Report": ["The aim of this report is to evaluate...", "It was found that most respondents...", "Findings"],
    "Proposal": ["The purpose of this proposal is to suggest...", "I would therefore recommend that the council...", "Benefits of the scheme"],
    "Review": ["What sets this novel apart is...", "Fans of the genre will not be disappointed.", "If I had one criticism, it would be..."],
    "Formal letter": ["I am writing in response to your article...", "I would urge you to reconsider...", "Yours faithfully,"],
})),
ex("w_part2", "Ordena el informe", "Estructura de un report", SEQ([
    "Introduction: The aim of this report is to assess the facilities available to students at the language centre.",
    "Study areas: Most students consider the library well equipped, although several mentioned that it is often too crowded.",
    "Technology: The computer room is outdated, and nearly half of the respondents reported problems with the Wi-Fi.",
    "Social spaces: There is currently no area where students can relax between classes.",
    "Recommendations: It is recommended that the centre upgrades its computers and converts an unused classroom into a common room.",
], intro="Ordena las secciones de este informe.")),
ex("w_part2", "Lenguaje de la propuesta", "Banco de palabras", BANK(
    """The [purpose] of this proposal is to suggest ways of improving the town's cultural life. At present, there are few [opportunities] for young people to take part in creative activities. I would therefore [recommend] converting the old library into an arts centre. This would not only [provide] a space for workshops, but would also [attract] visitors to the town centre. I [firmly] believe that the benefits would far outweigh the costs.""",
    "reason|occasions|suggest to|strong")),
ex("w_part2", "Hipérbole y matiz en la review", "Elige la mejor frase", C([
    ("Which sentence best expresses a balanced criticism in a review?", "Although the plot sags slightly in the middle, the ending more than makes up for it.", "The plot is bad.|The middle is boring and I hated it.|Everything about it is perfect."),
    ("Which is the most effective final recommendation?", "Whether you're a lifelong fan or new to the genre, this is not to be missed.", "You should watch it maybe.|That's my review.|It's a film."),
    ("Which phrase best describes acting in a C1 review?", "The lead gives a nuanced, quietly devastating performance.", "The actor is good.|He acts very nice.|The acting is ok."),
    ("Which opening best hooks the reader?", "It's not often that a debut novel leaves me speechless, but this one did.", "I am going to review a book.|This review is about a novel.|I read a book last month."),
    ("Which sentence is too informal for a review in a serious publication?", "Honestly, it's like, totally amazing, you guys!", "It is, quite simply, a triumph.|It deserves every award it has won.|It is a remarkable achievement."),
])),
]
