from common import *

LEVEL = "C2"

EX = [
# ══════════ USE OF ENGLISH 1 · Vocabulario y colocaciones (7) ══════════
ex("uoe_vocab", "Colocaciones C2", "Combinaciones de alto nivel", PAIRS([
    ("to wreak", "havoc"),
    ("to harbour", "a grudge"),
    ("to curry", "favour"),
    ("to stem", "the tide"),
    ("to allay", "fears"),
    ("to incur", "costs"),
    ("to quell", "unrest"),
    ("to foster", "cooperation"),
], "Verbo", "Complemento")),
ex("uoe_vocab", "La palabra exacta C2", "Matices finos", C([
    ("The scandal ___ the minister's reputation beyond repair.", "tarnished", "stained|blotted|smudged", "'Tarnish a reputation' = manchar la reputación."),
    ("Her argument was ___ with contradictions.", "riddled", "packed|crammed|stuffed"),
    ("He has a ___ for exaggeration.", "penchant", "custom|habit|liking"),
    ("The decision was made in the ___ of the moment.", "heat", "fire|warmth|flame"),
    ("The new rules have been met with ___ resistance.", "stiff", "hard|rigid|steep"),
    ("She has an ___ eye for detail.", "unerring", "unending|unswerving|undying"),
    ("The company is ___ on the brink of collapse.", "teetering", "trembling|wobbling|swaying"),
    ("His remarks were ___ out of context.", "taken", "put|brought|drawn"),
])),
ex("uoe_vocab", "Modismos C2", "Significado", PAIRS([
    ("to be a far cry from", "to be very different from"),
    ("to fly in the face of", "to contradict"),
    ("to be par for the course", "to be normal or expected"),
    ("to steal someone's thunder", "to take attention away from someone"),
    ("to be at a loose end", "to have nothing to do"),
    ("to go against the grain", "to be contrary to one's nature"),
    ("to take something in your stride", "to deal with it calmly"),
], "Expresión", "Significado")),
ex("uoe_vocab", "Colocaciones con 'come' y 'bring'", "Clasifica", SORT({
    "come": ["to terms with", "into effect", "to light", "under scrutiny", "to a head"],
    "bring": ["to an end", "into question", "to bear", "about change", "to justice"],
})),
ex("uoe_vocab", "Texto con colocaciones C2", "Banco de palabras", BANK(
    """The report makes for [sobering] reading. It paints a [bleak] picture of an industry in [terminal] decline, one that has failed to [adapt] to changing consumer habits. While the authors stop [short] of predicting outright collapse, they warn that without radical reform, the sector's [prospects] are grim.""",
    "sobered|dull|final|adopt|little|perspectives")),
ex("uoe_vocab", "Palabras que se confunden C2", "Caza el error", ERR([
    "The new tax will {affect>effect} a change in consumer behaviour. // 'Effect a change' = producir un cambio.",
    "He was {adverse>averse} to taking any risks. // Averse = reacio; adverse = adverso.",
    "The question was designed to {illicit>elicit} an honest answer. // Elicit = provocar, obtener; illicit = ilícito.",
    "The new regulations were {flaunted>flouted} by several companies. // Flout = desobedecer abiertamente; flaunt = presumir.",
    "She was {discrete>discreet} about her personal life. // Discreet = discreto; discrete = separado.",
    "The two theories are {complimentary>complementary}. // Complementary = complementarias.",
    "He {lead>led} the team to victory last season. // Pasado de lead: led.",
])),
ex("uoe_vocab", "Phrasal verbs C2", "Escribe la partícula", TYPE(
    """1. The scandal threatened to bring [down] the government.
2. She was never one to shy [away] from controversy.
3. His theory doesn't stand [up] to close scrutiny.
4. The talks have been bogged [down] in technical details.
5. We'll have to fall [back] on our savings.
6. The new evidence bears [out] her version of events.
7. He tried to gloss [over] his mistakes.
8. The novelty soon wore [off]."""
), instructions="Escribe la partícula que falta."),

# ══════════ USE OF ENGLISH 2 · Gramática (7) ══════════
ex("uoe_grammar", "Open cloze: la memoria colectiva", "Palabras gramaticales C2", TYPE(
    """Societies, [much|just] like individuals, tend to remember selectively. Events that flatter a nation's self-image are celebrated, [while|whereas] those that cast it in a less favourable light are quietly forgotten. [Nor] is this always deliberate; often it is simply a matter of [which|what] stories get told and retold. Historians, for [their] part, have long argued that confronting uncomfortable truths is essential, [however] painful the process may be. Only [then], they insist, can a society hope to learn from its past, rather [than] repeat it.""")),
ex("uoe_grammar", "Estructuras C2", "Elige la forma correcta", C([
    ("___ it not for her intervention, the project would have collapsed.", "Were", "Had|If|Should"),
    ("So ___ the response that the organisers added extra dates.", "overwhelming was", "was overwhelming|overwhelmingly was|overwhelming it was"),
    ("Try ___ he might, he couldn't open the door.", "as", "though|however|so"),
    ("It is essential that every member ___ informed.", "be", "is|will be|would be", "Subjuntivo tras 'essential that'."),
    ("___ to his own devices, he would never leave the house.", "Left", "Leaving|To leave|Having left"),
    ("Not a single complaint ___ received.", "has been", "have been|it has been|was it"),
    ("I'd sooner you ___ that to anyone.", "didn't mention", "don't mention|won't mention|not mention"),
])),
ex("uoe_grammar", "Partículas C2", "Banco de palabras", BANK(
    """[Insofar] as the evidence allows us to judge, the reforms have been a success. [That] said, it would be premature to declare victory. [Whilst] some indicators have improved, others remain stubbornly unchanged. [Were] the government to relax its efforts now, much of the progress could be lost. [Hence] the need for continued vigilance, [lest] complacency set in.""",
    "Despite|Unless|Thus far|Should|Albeit")),
ex("uoe_grammar", "Ordena la frase C2", "Sintaxis avanzada", ORDER([
    ("Rarely has a debut novel received such universal acclaim.", "Rara vez una primera novela ha recibido tal aclamación."),
    ("Little did they suspect what lay ahead.", "Poco sospechaban lo que les esperaba."),
    ("Such was his fury that he could barely speak.", "Tal era su furia que apenas podía hablar."),
    ("Were it not for the rain, we would have finished.", "Si no fuera por la lluvia, habríamos terminado."),
    ("Only by working together can we solve this problem.", "Solo trabajando juntos podemos resolver este problema."),
    ("Much as I respect her, I cannot support this decision.", "Por mucho que la respete, no puedo apoyar esta decisión."),
])),
ex("uoe_grammar", "Errores gramaticales C2", "Caza el error", ERR([
    "Scarcely had the meeting begun {than>when} the fire alarm sounded. // Scarcely... when (no 'than').",
    "Not only {he lied>did he lie} to the police, but he also destroyed evidence. // Not only + inversión.",
    "It's vital that he {attends>attend} the meeting. // Subjuntivo: that he attend.",
    "Had I {knew>known} the truth, I would have acted differently. // Had + participio.",
    "Seldom {we have>have we} witnessed such a dramatic shift in public opinion. // Seldom inicial + inversión.",
    "Never before {the city had>had the city} seen such crowds. // Never before + inversión.",
])),
ex("uoe_grammar", "Open cloze en frases C2", "Gramática de nivel Proficiency", TYPE(
    """1. [Be] that as it may, we still need a decision.
2. He is, [if] anything, more stubborn than his father.
3. The plan, [such] as it is, has little chance of success.
4. She left without [so] much as a goodbye.
5. [Little] did we know what was about to happen.
6. It was all I could do [to] stop myself laughing.
7. The more I think about it, the [less] I like it.
8. [For] all his faults, he is a loyal friend."""
)),
ex("uoe_grammar", "Matices de los modales", "Deducción y especulación", C([
    ("She ___ have taken the train — her car is still in the garage.", "must", "can't|should|ought"),
    ("You ___ have told me! I'd have helped you.", "might", "must|can|would"),
    ("He ___ have seen us; he walked right past without saying hello.", "can't", "must|should|ought to"),
    ("They ___ be home by now, but there's no answer.", "should", "can't|mustn't|needn't"),
    ("You ___ have bothered — we'd already finished.", "needn't", "mustn't|couldn't|daren't"),
    ("I ___ well be wrong, but I think she's lying.", "may", "must|shall|ought"),
])),

# ══════════ USE OF ENGLISH 3 · Formación de palabras (6) ══════════
ex("uoe_wordform", "Formación de palabras: la ciencia", "Texto C2", TYPE(
    """Science is often portrayed as a [relentless]{RELENT} march towards truth. In reality, its progress is far more [haphazard]{HAZARD}. Major discoveries have frequently been met with [scepticism|skepticism]{SCEPTIC} or even outright [hostility]{HOSTILE}. Theories that now seem [indisputable]{DISPUTE} were once considered [heretical]{HERESY}. What distinguishes science is not [infallibility]{FALLIBLE} but its capacity for self-[correction]{CORRECT}."""
)),
ex("uoe_wordform", "Familias de palabras C2", "Une base y derivado", PAIRS([
    ("prevail", "prevalence"),
    ("vigilant", "vigilance"),
    ("deter", "deterrent"),
    ("resolve", "irresolute"),
    ("concede", "concession"),
    ("pretend", "pretentious"),
    ("contempt", "contemptuous"),
    ("sustain", "unsustainable"),
], "Base", "Derivado")),
ex("uoe_wordform", "Formación de palabras en frases C2", "Cambios complejos", TYPE(
    """1. The proposal was rejected on the grounds of its [impracticality]{PRACTICE}.
2. Her [outspokenness]{SPEAK} has made her many enemies.
3. The two accounts are [irreconcilable]{RECONCILE}.
4. He spoke with [disarming]{ARM} honesty.
5. The [inevitability]{EVITABLE} of the outcome was clear to all.
6. The film was [overrated]{RATE} — I found it rather dull.
7. Their [estrangement]{STRANGE} lasted for over a decade.
8. Prices rose [exponentially]{EXPONENT}."""
)),
ex("uoe_wordform", "¿Qué prefijo o sufijo?", "Elige la forma correcta", C([
    ("The evidence was ___ — it proved nothing either way.", "inconclusive", "unconclusive|disconclusive|nonconclusive"),
    ("Her claims were completely ___.", "unfounded", "infounded|disfounded|misfounded"),
    ("He is notoriously ___.", "indecisive", "undecisive|misdecisive|disdecisive"),
    ("The damage was ___.", "irreparable", "unreparable|disreparable|inreparable"),
    ("It was an ___ mistake.", "understandable", "inunderstandable|disunderstandable|ununderstanding"),
    ("The situation is ___ — something must change.", "untenable", "intenable|distenable|nontenable"),
])),
ex("uoe_wordform", "Sustantivos abstractos", "Clasifica por sufijo", SORT({
    "-ance / -ence": ["relevant", "negligent", "abundant", "diligent"],
    "-ity": ["curious", "anonymous", "spontaneous", "hostile"],
    "-ness": ["ruthless", "aloof", "callous", "reckless"],
    "-ism / -y": ["sceptic", "hypocrite", "pessimist"],
})),
ex("uoe_wordform", "Errores de formación C2", "Caza el error", ERR([
    "The {spontaneousness>spontaneity} of her reaction was charming. // Spontaneous → spontaneity.",
    "His {incapability>inability} to listen was frustrating. // Inability to do something.",
    "The rules were applied {arbitrary>arbitrarily} and without warning. // Adverbio: arbitrarily.",
    "Her {hypocrisity>hypocrisy} was obvious to everyone. // Hypocrite → hypocrisy.",
    "There was a {noticable>noticeable} lack of enthusiasm. // Notice → noticeable.",
    "Their {pessimistic>pessimism} was justified in the end. // Sustantivo: pessimism.",
])),

# ══════════ USE OF ENGLISH 4 · Transformaciones (6) ══════════
ex("uoe_transform", "Transformaciones C2 · I", "Estructuras CPE", TR([
    ("I was shocked by how rude he was.", "aback", "I was", "his rudeness.", "taken aback by"),
    ("She couldn't possibly have known about the plan.", "way", "There's", "have known about the plan.", "no way she could|no way that she could"),
    ("They say the castle was built in the 12th century.", "reputed", "The castle", "in the 12th century.", "is reputed to have been built"),
    ("I didn't expect him to resign.", "came", "His resignation", "to me.", "came as a surprise|came as a complete surprise|came as a shock"),
    ("He felt he had to apologise.", "obliged", "He felt", "apologise.", "obliged to"),
    ("It's pointless trying to convince her.", "use", "It's", "to convince her.", "no use trying|of no use trying"),
])),
ex("uoe_transform", "Transformaciones C2 · II", "Expresiones idiomáticas", TR([
    ("The news made her extremely happy.", "moon", "She was", "the news.", "over the moon about|over the moon at|over the moon with"),
    ("I'm too busy to help you right now.", "hands", "I've got my", "right now.", "hands full"),
    ("He finally understood what she meant.", "penny", "The", "he understood what she meant.", "penny finally dropped and|penny dropped and"),
    ("We have very little chance of winning.", "odds", "The", "us winning.", "odds are against|odds are stacked against"),
    ("She disagreed strongly with everyone else.", "loggerheads", "She was", "everyone else.", "at loggerheads with"),
    ("He was very nervous before the interview.", "edge", "He was", "before the interview.", "on edge"),
])),
ex("uoe_transform", "Paráfrasis C2", "Une las frases equivalentes", PAIRS([
    ("It's a foregone conclusion.", "The result is already certain."),
    ("She was none the wiser.", "She didn't understand any better."),
    ("It's neither here nor there.", "It's not important."),
    ("He's had a change of heart.", "He's changed his opinion."),
    ("I'm in two minds about it.", "I can't decide."),
    ("It stands to reason.", "It's logical."),
    ("She's at her wits' end.", "She doesn't know what else to do."),
], "Frase", "Equivalente")),
ex("uoe_transform", "¿Mismo significado? C2", "Precisión semántica", C([
    ("'He's anything but lazy.' Which means the same?", "He's extremely hard-working.", "He's very lazy.|He's lazy about some things.|Nobody knows if he's lazy."),
    ("'She could have been more tactful.' Which means the same?", "She wasn't tactful enough.", "She was very tactful.|She can't be tactful.|She will be tactful next time."),
    ("'There was no love lost between them.' Which means the same?", "They disliked each other.", "They were in love.|They lost touch.|They loved each other deeply."),
    ("'The plan is far from perfect.' Which means the same?", "The plan has significant flaws.", "The plan is perfect.|The plan is almost perfect.|The plan is far away."),
    ("'I'd be hard pressed to name a better film.' Which means the same?", "I can hardly think of a better film.", "I can name many better films.|I'm under pressure to choose a film.|The film was hard to watch."),
    ("'His story doesn't add up.' Which means the same?", "His story isn't believable.", "His story is too long.|He can't do maths.|His story is very funny."),
])),
ex("uoe_transform", "Transformaciones C2 · III", "Inversión y estructuras formales", TR([
    ("You should not touch the exhibits under any circumstances.", "account", "On", "be touched.", "no account should the exhibits|no account are the exhibits to"),
    ("He left the room immediately after she arrived.", "sooner", "No", "than he left the room.", "sooner had she arrived|sooner did she arrive"),
    ("The price is irrelevant to me.", "matter", "The price", "to me.", "doesn't matter|does not matter|is of no matter"),
    ("We only realised the danger when it was too late.", "realise", "Only when it was too late", "the danger.", "did we realise"),
    ("She is extremely talented, but she lacks discipline.", "talented", "However", "she lacks discipline.", "talented she is,|talented she may be,|talented she is|talented she may be"),
    ("If you should need any help, call me.", "should", "", "any help, call me.", "Should you need|Should you require"),
])),
ex("uoe_transform", "Ordena la estructura enfática C2", "Énfasis y fronting", ORDER([
    ("What really matters is how we respond.", "Lo que realmente importa es cómo respondemos."),
    ("Exhausted though she was, she kept going.", "Aunque estaba agotada, siguió adelante."),
    ("Nowhere is this more evident than in politics.", "En ningún sitio es esto más evidente que en política."),
    ("So complex was the problem that nobody could solve it.", "Tan complejo era el problema que nadie pudo resolverlo."),
    ("Try as I might, I couldn't remember her name.", "Por más que lo intentaba, no recordaba su nombre."),
    ("Hardly a day goes by without some new scandal.", "Apenas pasa un día sin un nuevo escándalo."),
])),

# ══════════ READING PART 5 · Comprensión (6) ══════════
ex("r_long", "El elogio de la lentitud", "Comprensión C2", C(passage="""IN PRAISE OF SLOWNESS

There is a peculiar arrogance in the modern assumption that faster is invariably better. We have engineered our lives to eliminate waiting: food is delivered within minutes, films stream instantly, and replies to emails are expected almost before they have been read. Yet the more time we save, the less of it we seem to have.

This paradox has not gone unnoticed. A loose collection of movements — slow food, slow travel, slow reading — has emerged in recent decades, united less by any coherent ideology than by a shared unease. Their adherents are frequently caricatured as nostalgic eccentrics, yearning for a pre-industrial idyll that never existed. The caricature is not wholly unfair; some of the rhetoric does lapse into sentimentality.

But to dismiss the underlying critique would be a mistake. Its central insight is not that speed is bad, but that it is not neutral. Certain experiences — a conversation, a meal, a difficult book — cannot be accelerated without being fundamentally altered. A novel skimmed is not merely a novel read quickly; it is, in an important sense, a different and lesser thing.

The challenge, then, is not to abandon speed but to recover the capacity to choose. The problem with our accelerated culture is not that it allows us to do things quickly, but that it increasingly makes slowness feel like a failure — something to be apologised for rather than chosen.""", items=[
    ("In the first paragraph, the writer points out that", "saving time has not left us with more of it.", "modern technology wastes time.|people enjoy waiting less than before.|faster services are rarely available."),
    ("How does the writer regard the caricature of slow movements?", "As containing some truth.", "As entirely unjustified.|As a deliberate lie.|As the movements' own creation."),
    ("According to the writer, the 'central insight' of these movements is that", "speed changes the nature of some experiences.", "speed is always harmful.|people should live as they did before industry.|reading quickly is impossible."),
    ("The example of the novel is used to illustrate", "how an experience can be diminished by haste.", "the decline of reading.|the benefits of skimming.|the writer's favourite book."),
    ("What does the writer see as the real problem?", "Slowness is increasingly seen as inadequacy.", "People can no longer do things quickly.|Slow movements are too popular.|Technology is too expensive."),
])),
ex("r_long", "Lectura entre líneas", "Implicación y actitud", C([
    ("'His autobiography is, shall we say, economical with the truth.' The writer suggests the book", "is not entirely honest.", "is very cheap.|is extremely detailed.|is well written."),
    ("'The minister's apology was a masterclass in saying sorry without admitting anything.' The writer's attitude is", "cynical.", "admiring without reservation.|sympathetic.|indifferent."),
    ("'One hesitates to call the plan foolish. Misguided, perhaps.' The writer is", "being diplomatically critical.", "praising the plan.|calling the plan foolish outright.|unsure what the plan is."),
    ("'The sequel is, if nothing else, mercifully short.' The writer implies the film", "is not very good.", "is far too long.|is excellent.|is better than the original."),
    ("'For a man who claims to hate publicity, he gives a remarkable number of interviews.' The writer is pointing out", "an inconsistency.", "his shyness.|his popularity.|his honesty."),
    ("'The restaurant's prices are as ambitious as its menu.' The writer suggests the restaurant is", "expensive.", "cheap.|unambitious.|badly located."),
])),
ex("r_long", "El valor de la incertidumbre", "Verdadero o falso", TF(
    """THE VIRTUE OF NOT KNOWING

Public figures are rarely rewarded for admitting uncertainty. A politician who says 'I don't know' is accused of weakness; a scientist who acknowledges the limits of the evidence is quoted out of context by those eager to dismiss the entire field. Small wonder, then, that confident simplicity so often triumphs over careful nuance.

Yet there is a growing body of research suggesting that the most accurate forecasters are precisely those most comfortable with doubt. In a series of long-running studies, individuals who expressed their predictions as probabilities, and who revised them readily in the light of new information, consistently outperformed experts who spoke in certainties.

This is not an argument for indecision. Decisions must still be taken, often on the basis of incomplete information. The point is rather that the confidence with which a view is held is a poor guide to its reliability, and that a willingness to say 'I might be wrong' is less a weakness than a prerequisite for being right.""",
    [("Admitting uncertainty usually earns public figures praise.", False, "Rara vez se recompensa."),
     ("Scientists' caution is sometimes exploited by their critics.", True),
     ("The best forecasters tended to express predictions as probabilities.", True),
     ("Experts who spoke with certainty performed best in the studies.", False, "Les superaron quienes dudaban."),
     ("The writer argues that we should avoid making decisions.", False, "Dice explícitamente que no es un argumento a favor de la indecisión."),
     ("According to the writer, confidence is not a reliable indicator of accuracy.", True)])),
ex("r_long", "Vocabulario en contexto C2", "Deducir el significado", C([
    ("'His rise to power was meteoric.' 'Meteoric' means", "extremely rapid.", "slow and steady.|unexpected and brief.|dangerous."),
    ("'The negotiations reached an impasse.' 'Impasse' means", "a deadlock.", "an agreement.|a crisis.|a celebration."),
    ("'She delivered a scathing critique of the report.' 'Scathing' means", "severely critical.", "mildly positive.|long and detailed.|humorous."),
    ("'The town has an air of faded grandeur.' This suggests the town", "was once impressive but has declined.", "is new and modern.|has never been important.|is being rebuilt."),
    ("'His explanation was somewhat specious.' 'Specious' means", "seemingly plausible but actually false.", "very detailed.|clearly true.|extremely short."),
    ("'The policy has been an unmitigated disaster.' 'Unmitigated' means", "complete, absolute.", "partial.|unexpected.|temporary."),
])),
ex("r_long", "Ordena el ensayo", "Lógica argumentativa C2", SEQ([
    "It is a commonplace that technology has made us more connected than ever before.",
    "On one level, this is undeniable: we can communicate instantly with almost anyone, anywhere.",
    "Yet connection, in the sense that matters most, is not a matter of frequency or speed.",
    "It depends on attention — on the willingness to be fully present with another person.",
    "And attention is precisely what our devices, designed to fragment it, make hardest to give.",
    "The paradox, then, is that the tools which promise connection may be quietly eroding its foundations.",
], intro="Ordena las frases de este breve ensayo.")),
ex("r_long", "El oficio del traductor", "Comprensión de perfil", C(passage="""THE INVISIBLE ART

Translators, the old joke goes, are only noticed when they make a mistake. Ana Ferreira, who has translated over forty novels from Portuguese into English, does not entirely disagree. 'If I've done my job well, readers forget I exist,' she says. 'That's the paradox of the profession: success is measured by invisibility.'

She is quick to dismiss the notion that translation is a mechanical process. 'People imagine you simply swap one word for another. In reality, every sentence involves dozens of decisions — about rhythm, tone, connotation. Sometimes the most faithful translation is the least literal one.'

The rise of machine translation, she admits, has unsettled many in the field. Yet she is sceptical of predictions that it will render human translators obsolete. 'Machines are remarkably good at conveying information. Literature isn't information. It's voice, ambiguity, music. Those are precisely the things machines struggle with.'

Her greatest frustration lies elsewhere: in the persistent failure of publishers to credit translators on book covers. 'We're co-authors in all but name,' she says, with a smile that does not quite conceal her irritation.""", items=[
    ("What is the 'paradox' Ana refers to?", "Good translation goes unnoticed.", "Translators are rarely paid.|Mistakes make translators famous.|Readers prefer original texts."),
    ("What does Ana say about literal translation?", "It is not always the most faithful.", "It is always the best approach.|It is what machines do badly.|It is easier for novels."),
    ("How does she view machine translation?", "Useful for information but limited for literature.", "A complete replacement for humans.|Useless in every context.|Better than human translation."),
    ("What frustrates her most?", "Translators' names being left off covers.", "Machine translation.|Low pay.|Readers' complaints."),
    ("The description of her smile suggests she is", "more annoyed than she appears.", "genuinely amused.|indifferent.|embarrassed."),
])),

# ══════════ READING PART 6 · Coherencia (5) ══════════
ex("r_gapped", "¿Qué párrafo encaja? C2", "Cohesión fina", C([
    ("'...the experiment had failed spectacularly. ___ It was this failure, paradoxically, that led to the breakthrough.' Which sentence fits?", "Reviewing the data, however, she noticed an anomaly that nobody had thought to investigate.", "She decided to abandon science altogether.|The equipment had cost a fortune.|Her colleagues congratulated her warmly."),
    ("'The architect's early buildings were widely derided. ___ Today, the same buildings are protected as national monuments.' Which sentence fits?", "Critics called them brutal, inhuman and ugly.", "They were universally admired.|He designed over two hundred buildings.|Most were built in the 1960s."),
    ("'The theory explained almost everything. ___ It was this small inconsistency that eventually brought it down.' Which sentence fits?", "Almost — but not quite.", "Scientists accepted it immediately.|It was proposed in 1905.|Everything fitted perfectly."),
    ("'For decades, the manuscript was believed lost. ___ Its discovery made headlines around the world.' Which sentence fits?", "Then, in 2011, it turned up in an attic in Lyon.", "Nobody had ever searched for it.|It was written in Latin.|Historians doubted it had ever existed, and they were right."),
    ("'Her first novel sold fewer than 500 copies. ___ The rest, as they say, is history.' Which sentence fits?", "Her second became an international bestseller.", "She never wrote again.|It was published in 1990.|Critics ignored it completely, as they did her later work."),
])),
ex("r_gapped", "Ordena los párrafos C2", "Gapped text de nivel Proficiency", SEQ([
    "My grandfather was a man of few words, which made the ones he did choose all the more memorable.",
    "Chief among them was a phrase he repeated whenever any of us complained: 'The world doesn't owe you anything.'",
    "As a teenager, I found this infuriating — a convenient excuse, I thought, for the injustices he never bothered to challenge.",
    "It was only years later, after his death, that I learned how much he had in fact challenged, quietly and at considerable personal cost.",
    "The phrase, I came to understand, was not resignation but its opposite: a refusal to wait for permission to act.",
    "I find myself repeating it now to my own children, who find it, predictably, infuriating.",
])),
ex("r_gapped", "Conectores C2", "Banco de palabras", BANK(
    """The reforms were widely welcomed. [Even so], doubts remained about how they would be funded. [Notwithstanding] these concerns, the government pressed ahead. [Inasmuch] as the economy has since recovered, the gamble appears to have paid off. [Be] that as it may, critics argue that the benefits have been unevenly distributed, [not least] in rural areas, where unemployment remains stubbornly high.""",
    "Albeit|Hitherto|Despite of|Whereby")),
ex("r_gapped", "Pistas léxicas C2", "Relaciona frase y continuación", PAIRS([
    ("The verdict was greeted with disbelief.", "Few had expected so lenient a sentence."),
    ("He was, by all accounts, a difficult man.", "Yet those who knew him best spoke of his kindness."),
    ("The arguments on both sides have merit.", "Neither, however, tells the whole story."),
    ("The policy backfired spectacularly.", "Far from reducing crime, it appeared to increase it."),
    ("Her silence was eloquent.", "It said more than any speech could have."),
    ("Such optimism proved short-lived.", "Within a year, the company had collapsed."),
], "Frase", "Continuación")),
ex("r_gapped", "Referencias y sustitución C2", "¿A qué se refiere?", C([
    ("'He insisted he was innocent, a claim few took seriously.' 'A claim' refers to", "his insistence that he was innocent.", "an accusation against him.|a claim for money.|a later confession."),
    ("'Both explanations are plausible, though neither is conclusive.' 'Neither' refers to", "the explanations.", "the people involved.|the conclusions.|the plausibility."),
    ("'She criticised the plan, as did most of her colleagues.' 'As did' means", "her colleagues also criticised it.", "her colleagues supported it.|she criticised her colleagues.|her colleagues made the plan."),
    ("'The first edition was riddled with errors; the second, less so.' 'Less so' means", "the second had fewer errors.", "the second had more errors.|the second was shorter.|the second was never published."),
    ("'Some regard him as a genius; others, a fraud.' The omitted words after 'others' are", "regard him as", "are|think it|call them"),
])),

# ══════════ READING PART 7 · Relacionar (4) ══════════
ex("r_matching", "Cuatro críticos y una novela", "Matching de opiniones", C(passage="""A. ELENA: The prose is exquisite, but beauty alone cannot sustain four hundred pages. By the midpoint, I was longing for something to happen.
B. FRANK: Readers expecting a conventional plot will be disappointed; those willing to surrender to its rhythm will be richly rewarded.
C. GRACE: It is, quite simply, the most important novel of the decade, and those who find it slow have missed the point entirely.
D. HUGO: Its ambition is admirable, its execution uneven. The final chapters, however, are among the finest I have read in years.""", items=[
    ("Which critic finds the novel too long for its content?", "Elena", "Frank|Grace|Hugo"),
    ("Which critic suggests the reader's attitude determines their experience?", "Frank", "Elena|Grace|Hugo"),
    ("Which critic is dismissive of readers who criticise its pace?", "Grace", "Elena|Frank|Hugo"),
    ("Which critic praises the ending in particular?", "Hugo", "Elena|Frank|Grace"),
    ("Which critic offers the most unreserved praise?", "Grace", "Elena|Frank|Hugo"),
    ("Which critic praises the style but not the plot?", "Elena", "Frank|Grace|Hugo"),
])),
ex("r_matching", "Reformulaciones C2", "Mismo significado, otras palabras", PAIRS([
    ("was vindicated", "History proved me right in the end."),
    ("had misgivings", "Something about it didn't sit right with me."),
    ("was disillusioned", "The reality fell far short of my ideals."),
    ("felt complacent", "I'd assumed success would simply continue."),
    ("conceded a point", "I'll grant that she had a point there."),
    ("was undeterred", "The setbacks only made me more determined."),
    ("felt ambivalent", "I was torn between relief and regret."),
], "Pregunta", "Texto")),
ex("r_matching", "Cuatro científicos sobre el riesgo", "Verdadero o falso", TF(
    """A. PROF. ADAMS: The public's perception of risk is wildly inconsistent. People fear flying yet think nothing of driving, which is far more dangerous.
B. DR BHATT: It's too easy to call the public irrational. Fear of rare catastrophes is, in evolutionary terms, perfectly sensible.
C. PROF. CHEN: Scientists bear much of the blame. We communicate risk in percentages that most people find meaningless.
D. DR DUNN: I share Professor Chen's frustration, but the media bear at least as much responsibility as we do.""",
    [("Adams thinks people assess risk consistently.", False, "Dice que la percepción es muy inconsistente."),
     ("Bhatt defends the public against accusations of irrationality.", True),
     ("Chen believes scientists communicate risk effectively.", False, "Dice que los científicos tienen gran parte de la culpa."),
     ("Dunn partly agrees with Chen.", True),
     ("Dunn blames the media exclusively.", False, "Dice que los medios tienen al menos tanta responsabilidad, no toda."),
     ("Adams uses a comparison between two forms of transport.", True)])),
ex("r_matching", "Matices de opinión C2", "Clasifica la postura", SORT({
    "Strong agreement": ["I couldn't agree more.", "She hits the nail on the head.", "That is precisely my view."],
    "Qualified agreement": ["There's some truth in that, up to a point.", "I'd go along with that, with reservations.", "Broadly speaking, yes, though not entirely."],
    "Disagreement": ["That doesn't bear close scrutiny.", "I take a rather different view.", "With respect, that's wide of the mark."],
})),

# ══════════ WRITING PART 1 · Essay (5) ══════════
ex("w_essay", "Estructura del essay C2", "Resumir y evaluar dos textos", SEQ([
    "Both texts address the question of whether cities should prioritise economic growth or quality of life.",
    "The first argues that growth is a precondition for everything else, since without prosperity there can be no investment in public services.",
    "The second, by contrast, contends that growth pursued at all costs erodes the very things that make cities worth living in.",
    "In my view, the first text underestimates the hidden costs of unchecked development.",
    "At the same time, the second risks romanticising a slower, less prosperous way of life that many residents would not choose.",
    "Ultimately, the most persuasive position lies between the two: growth, yes, but growth measured against its human impact.",
], intro="Ordena este essay que resume y evalúa dos textos.")),
ex("w_essay", "Lenguaje para evaluar textos", "Funciones del essay C2", SORT({
    "Resumir": ["The writer contends that...", "The central claim is that...", "According to the first text,"],
    "Evaluar": ["This argument is undermined by...", "The writer's case is persuasive insofar as...", "This overlooks the fact that..."],
    "Contrastar textos": ["The second text, by contrast,", "Whereas the first writer..., the second...", "Both writers concur that..."],
})),
ex("w_essay", "Registro C2", "Del C1 al C2", PAIRS([
    ("shows", "demonstrates"),
    ("very important", "paramount"),
    ("not very convincing", "unpersuasive"),
    ("ignores", "disregards"),
    ("a big change", "a sea change"),
    ("makes worse", "exacerbates"),
    ("goes against", "runs counter to"),
], "C1", "C2")),
ex("w_essay", "Errores sutiles C2", "Caza el error", ERR([
    "The writer {infers>implies} that the policy has failed. // Implies = da a entender (el que escribe); infer = deducir (el que lee).",
    "The judge must remain {uninterested>disinterested} in the outcome of the case. // Disinterested = imparcial; uninterested = sin interés.",
    "The {principle>principal} reason is economic. // Principal = principal; principle = principio.",
    "This has a {flow-on>knock-on} effect on prices. // 'Knock-on effect' en inglés británico.",
    "The writer {refutes>disputes} the claim but offers no evidence. // Refute = demostrar que algo es falso; dispute = cuestionar.",
    "{Irregardless>Regardless} of the cost, the project must go ahead. // 'Irregardless' no se acepta en registro formal.",
])),
ex("w_essay", "Frases de essay C2", "Ordena las palabras", ORDER([
    ("The writer's argument rests on a questionable assumption.", "El argumento del autor descansa sobre una suposición cuestionable."),
    ("This claim does not withstand close scrutiny.", "Esta afirmación no resiste un examen detallado."),
    ("Both writers concur that change is inevitable.", "Ambos autores coinciden en que el cambio es inevitable."),
    ("The second text offers a more nuanced perspective.", "El segundo texto ofrece una perspectiva más matizada."),
    ("Ultimately, neither position is entirely satisfactory.", "En última instancia, ninguna postura es del todo satisfactoria."),
    ("This overlooks the wider social implications.", "Esto pasa por alto las implicaciones sociales más amplias."),
])),

# ══════════ WRITING PART 2 · Artículo, carta, informe, review (4) ══════════
ex("w_part2", "Elige el registro adecuado", "Adecuación al lector", C([
    ("Which opening suits a letter to the editor of a serious newspaper?", "Your recent editorial on housing policy, while thought-provoking, overlooks a crucial point.", "Hey, I read your thing about houses.|I want to say something about houses.|Houses are a problem, I think."),
    ("Which sentence suits a report for a committee?", "It is recommended that the scheme be extended to all branches.", "I reckon we should do it everywhere.|Let's go for it!|Everybody loves the scheme, so yeah."),
    ("Which sentence best suits a magazine article for young adults?", "Ever felt like your phone owns you rather than the other way round?", "It is hereby noted that phones are used.|Phones: a report.|The aim of this article is to discuss phones."),
    ("Which closing is best for a formal letter of complaint?", "I trust this matter will receive your prompt attention.", "Sort it out, please.|Bye!|That's all I have to say."),
    ("Which sentence best suits a literary review?", "Its quiet, unhurried prose rewards patient readers.", "It's a really nice book.|The book has many pages.|I liked it a lot, it was good."),
])),
ex("w_part2", "Ordena el artículo C2", "Coherencia y estilo", SEQ([
    "There is a particular silence that falls over a city in the hour before dawn.",
    "It is not the absence of sound, exactly — the hum of distant traffic never quite disappears — but a kind of collective pause.",
    "I discovered it by accident, during a period of insomnia that I would not wish on anyone.",
    "What began as a torment gradually became something closer to a ritual: a walk through empty streets, before the world woke up and claimed me.",
    "I sleep better now, but I still set my alarm, once a month, to keep that appointment with the sleeping city.",
], intro="Ordena este artículo descriptivo.")),
ex("w_part2", "Vocabulario evaluativo", "Banco de palabras", BANK(
    """The exhibition is an [ambitious] undertaking, bringing together over two hundred works from collections across the world. The curators have made the [bold] decision to arrange them thematically rather than chronologically, a choice that is largely [vindicated] by the unexpected connections it reveals. If there is a [quibble], it is that the final rooms feel somewhat [cramped]. Nevertheless, this is an exhibition that [rewards] repeated visits.""",
    "ambiguous|vindictive|complaint about|awards|daring to")),
ex("w_part2", "Recursos de estilo", "Une cada técnica con su ejemplo", PAIRS([
    ("rhetorical question", "Who among us has never told a white lie?"),
    ("understatement", "The weather was not exactly ideal for a picnic."),
    ("vivid imagery", "The sea was a sheet of hammered silver."),
    ("direct address", "You may think you know your city. Think again."),
    ("anecdote", "I'll never forget the day my grandmother missed her own wedding."),
    ("contrast", "By day, a bustling market; by night, a ghost town."),
], "Técnica", "Ejemplo")),
]
