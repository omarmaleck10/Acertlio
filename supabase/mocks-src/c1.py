from common import *

EXAM = {
    "title": "C1 Advanced Mock 04 — Cities and urban life",
    "level": "C1",
    "mock_number": 4,
    "description": "Cuarto mock C1 Advanced. Tema: ciudades y vida urbana — plazas públicas, árboles en la calle, microapartamentos, arquitectura cotidiana, centros sin coches, redescubrir la propia ciudad, mudarse a otro país. Reading and Use of English (90 min · 56 preguntas · 8 parts) + Writing (90 min · 2 tareas). Contenido 100% original.",
    "total_time_minutes": 180,
}

SQUARE = """The quiet return of the city square

For much of the twentieth century, urban planners treated the traditional city square as something of an (1) ____ — a charming relic of an age before the motor car, but hardly a priority for cities that needed to move large numbers of people quickly from one place to another. Squares were turned into car parks, cut (2) ____ from the surrounding streets by busy roads, or simply allowed to fall into disrepair.

In recent decades, however, the tide has (3) ____ turned. Cities from Seville to Seoul have invested heavily in reclaiming public space for pedestrians, and the results have often (4) ____ even the most optimistic predictions. Shops and cafés around newly pedestrianised squares have reported significant increases in trade, while residents speak of a renewed sense of community.

Critics are quick to point out that such projects do not always (5) ____ the needs of everyone. Elderly and disabled residents, in particular, can find themselves at a (6) ____ when car access is restricted, and rising property prices around successful squares have, in some cases, forced out the very people the improvements were (7) ____ to benefit.

Nevertheless, the broader shift in thinking seems unlikely to be reversed. Planners increasingly accept that a city is not merely a machine for moving people around, but a place in which people want to linger — and that the humble square has a vital role to (8) ____ in making that possible."""

p1 = part("reading", 1, "Multiple choice cloze — The quiet return of the city square",
    "For questions 1-8, read the text below and decide which answer (A, B, C or D) best fits each gap.",
    {"expected_count": 8, "question_type_hint": "multiple_choice_cloze", "base_text": SQUARE},
    [
        mc_cloze(1, "Gap 1", "A", ["anachronism", "antiquity", "archive", "ancestry"]),
        mc_cloze(2, "Gap 2", "A", ["off", "out", "down", "up"]),
        mc_cloze(3, "Gap 3", "B", ["heavily", "decisively", "deeply", "strongly"]),
        mc_cloze(4, "Gap 4", "C", ["overtaken", "outrun", "exceeded", "overcome"]),
        mc_cloze(5, "Gap 5", "C", ["reach", "hold", "meet", "get"]),
        mc_cloze(6, "Gap 6", "B", ["loss", "disadvantage", "drawback", "shortage"]),
        mc_cloze(7, "Gap 7", "A", ["intended", "proposed", "devoted", "wished"]),
        mc_cloze(8, "Gap 8", "B", ["act", "play", "perform", "take"]),
    ])

TREES = """Why we need more trees in our streets

There is now a substantial body of evidence to suggest that street trees do far more (9) ____ simply make our cities look attractive. In summer, they can lower the temperature of the surrounding pavement by several degrees, and they help to reduce the risk of flooding (10) ____ absorbing rainwater that would otherwise run straight into overloaded drains.

The benefits are not only environmental. Studies have found that residents of tree-lined streets tend to report lower levels of stress, and (11) ____ is even some evidence that patients recover more quickly from surgery when they can see trees from their hospital windows.

Given all this, it might seem surprising that so (12) ____ cities have invested in planting more of them. Part of the explanation lies in cost: trees need to be maintained, and (13) ____ their roots are not managed carefully, they can damage pavements and underground pipes. Another problem is that the benefits of trees are spread across many different areas of public spending, (14) ____ means that no single department feels responsible for paying for them.

Some cities have begun to address this problem, (15) ____ instance by calculating the financial value of each tree in terms of reduced energy bills, lower health costs and so on. Once these figures are taken (16) ____ account, investing in trees starts to look less like a luxury and more like common sense."""

p2 = part("reading", 2, "Open cloze — Why we need more trees in our streets",
    "For questions 9-16, read the text below and think of the word which best fits each gap. Use only ONE word in each gap.",
    {"expected_count": 8, "question_type_hint": "open_cloze", "base_text": TREES},
    [
        open_q(9, "Gap 9", "than"),
        open_q(10, "Gap 10", "by"),
        open_q(11, "Gap 11", "there"),
        open_q(12, "Gap 12", "few"),
        open_q(13, "Gap 13", "if|when"),
        open_q(14, "Gap 14", "which"),
        open_q(15, "Gap 15", "for"),
        open_q(16, "Gap 16", "into"),
    ])

SMALL = """Living smaller

Across many of the world's major cities, a growing number of young professionals are choosing to live in so-called micro-apartments — homes of less than thirty square metres that make highly (17) ____ [EFFECT] use of every available centimetre. Fold-down beds, sliding walls and (18) ____ [GENUINE] clever storage solutions allow a single room to function as bedroom, office and living space.

Supporters argue that such homes offer an (19) ____ [AFFORD] route into city-centre living for people who would otherwise be forced to commute long distances. They also point to the environmental advantages: smaller homes require less energy to heat and encourage residents to accumulate fewer (20) ____ [POSSESS].

Critics, however, are less (21) ____ [ENTHUSIASM]. They worry that micro-apartments may become a convenient excuse for developers to charge high rents for spaces that would once have been considered (22) ____ [ACCEPT] small. There are also concerns about the long-term psychological effects of living in such confined conditions, particularly for those who work from home and have little (23) ____ [OPPORTUNE] to escape their surroundings.

What seems clear is that the micro-apartment is a symptom of a wider problem rather than a solution to it. Until cities find ways to make ordinary housing more widely (24) ____ [AVAIL], many residents will continue to accept less space as the price of living where they want to."""

p3 = part("reading", 3, "Word formation — Living smaller",
    "For questions 17-24, read the text below. Use the word given in capitals at the end of some of the lines to form a word that fits in the gap in the same line.",
    {"expected_count": 8, "question_type_hint": "word_formation", "base_text": SMALL},
    [
        word_form(17, "EFFECT", "effective|efficient"),
        word_form(18, "GENUINE", "genuinely"),
        word_form(19, "AFFORD", "affordable"),
        word_form(20, "POSSESS", "possessions"),
        word_form(21, "ENTHUSIASM", "enthusiastic"),
        word_form(22, "ACCEPT", "unacceptably"),
        word_form(23, "OPPORTUNE", "opportunity"),
        word_form(24, "AVAIL", "available"),
    ])

p4 = part("reading", 4, "Key word transformations",
    "For questions 25-30, complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between THREE and SIX words, including the word given.",
    {"expected_count": 6, "question_type_hint": "key_word_transformation", "points_per_question": 2},
    [
        kwt(25, "The council will probably approve the new cycle lanes next month.", "likely", "It is",
            "approve the new cycle lanes next month.", "likely that the council will"),
        kwt(26, "Residents only found out about the plan after construction had begun.", "until", "It was not",
            "that residents found out about the plan.",
            "until construction had begun|until after construction had begun|until construction began|until after construction began"),
        kwt(27, "The architect said she had not intended to upset local residents.", "intention",
            "The architect said that it had never", "local residents.", "been her intention to upset"),
        kwt(28, "The council cancelled the project because so many people complained.", "result",
            "The council cancelled the project", "number of complaints.",
            "as a result of the large|as a result of the high|as a result of the huge|as a result of the great"),
        kwt(29, "I'd prefer you not to park in front of the entrance.", "rather", "I'd",
            "in front of the entrance.", "rather you didn't park|rather you did not park"),
        kwt(30, "Hardly anyone uses the new bridge, despite all the publicity.", "use", "Very",
            "of the new bridge, despite all the publicity.",
            "few people make use|few people are making use|few people make any use"),
    ])

BORING = """In praise of the boring building

For the past three decades, the architectural profession has been in thrall to the spectacular. Cities competing for tourists and investment have commissioned museums that look like crumpled paper, concert halls that resemble sails and office towers twisted into shapes that seem to defy gravity. Architects who can deliver such buildings have become celebrities, their names attached to projects as a guarantee of prestige. I have admired many of these buildings myself, and I do not wish to suggest that they have no place in our cities. But I have come to believe that our fascination with them has distracted us from something far more important.

The overwhelming majority of the buildings in any city are not landmarks. They are flats, schools, shops, surgeries and offices — the unremarkable fabric within which most people actually live their lives. Their quality matters more to the daily experience of the average city dweller than any number of iconic museums, and yet they receive a fraction of the attention. Architecture students, in my experience, dream of designing the next famous gallery; very few aspire to design a really good block of affordable flats.

This would matter less if ordinary buildings were, by and large, well designed. Too often, they are not. Walk through the newer districts of almost any European city and you will find streets lined with buildings that seem to have been designed with no thought for the people who will walk past them: blank ground floors, entrances hidden around corners, materials chosen for cheapness rather than durability. Such buildings are not ugly in any dramatic sense. Their failing is subtler — they make the street a slightly less pleasant place to be, and they do so for decades.

What would it mean to take ordinary buildings seriously? It would not, I think, mean making them more eye-catching. Quite the opposite: the best background buildings are those that recede politely, that respect their neighbours and that reveal their qualities slowly, over years of use. A good block of flats has generous windows, solid walls that keep out noise, and a front door that faces the street. None of this is glamorous, and none of it will win prizes. But it makes an enormous difference to the people who live there.

Part of the problem lies in the way buildings are commissioned and paid for. A developer who intends to sell a building as soon as it is completed has little incentive to invest in qualities that only become apparent over time. The costs of poor design are borne not by those who create it but by residents and passers-by, for generations. Some cities have attempted to address this through design codes and review panels, with mixed results. Rules can prevent the worst excesses, but they cannot by themselves produce good buildings.

Ultimately, I suspect, the change will have to come from within the profession. Architects need to recover a sense that designing the everyday is as worthy a challenge as designing the exceptional — perhaps more so, since the constraints are tighter and the margin for error smaller. There are encouraging signs. A number of younger practices have built their reputations on modest housing schemes rather than flamboyant cultural projects, and some of the most interesting recent prize-winners have been buildings that a casual observer might walk past without noticing.

That, perhaps, is the highest compliment one can pay to a background building: that it does its job so well that nobody notices it at all. It is not the kind of praise that makes headlines. But it is the kind on which good cities are built."""

p5 = part("reading", 5, "Long text — In praise of the boring building",
    "You are going to read an article about architecture. For questions 31-36, choose the answer (A, B, C or D) which you think fits best according to the text.",
    {"expected_count": 6, "question_type_hint": "multiple_choice", "reading_text": BORING},
    [
        mc(31, "In the first paragraph, the writer's attitude to spectacular buildings is that", "C", [
            "they have been a waste of public money.",
            "they are less impressive than they first appear.",
            "they have some merit but have received too much attention.",
            "they are built mainly to promote famous architects.",
        ]),
        mc(32, "What point does the writer make about architecture students?", "B", [
            "They are poorly prepared for designing ordinary buildings.",
            "Their ambitions reflect the priorities of the wider profession.",
            "They are more interested in housing than older architects are.",
            "They underestimate how difficult it is to design landmarks.",
        ]),
        mc(33, "According to the third paragraph, what is the main problem with many new ordinary buildings?", "C", [
            "Most people find their appearance shocking.",
            "They are built too quickly to last.",
            "They have a small but long-lasting negative effect on the street.",
            "They are designed for drivers rather than pedestrians.",
        ]),
        mc(34, "What does the writer mean by buildings that 'recede politely'?", "A", [
            "They avoid drawing attention to themselves.",
            "They are set back some distance from the street.",
            "They are smaller than the buildings around them.",
            "They are designed so that they can easily be altered.",
        ]),
        mc(35, "The writer suggests that design codes and review panels", "D", [
            "have made little difference to the quality of buildings.",
            "are resisted by most developers.",
            "should be given greater powers.",
            "are useful but not sufficient on their own.",
        ]),
        mc(36, "What does the writer see as an encouraging development?", "B", [
            "Developers are beginning to invest in long-term quality.",
            "Some recent awards have recognised understated buildings.",
            "Cultural projects are becoming more modest in scale.",
            "More students are choosing to specialise in housing.",
        ]),
    ])

CARS = """Car-free city centres

Four experts give their views on removing cars from city centres.

A. DR LENA MARKOVIC, urban economist
The economic case for removing cars from city centres is now difficult to dispute. Study after study has shown that when streets are given back to pedestrians, the number of visitors rises and local shops and restaurants see their takings increase, often within the first year. The fear, so often expressed by traders, that customers arriving by car spend more than those on foot has simply not been borne out by the evidence. That said, such schemes only succeed if people from the suburbs can still reach the centre easily, and this means serious investment in buses, trams and safe cycle routes alongside any restrictions. Where cities get this right, the lesson is clear: bold action works better than timid experiments. Schemes introduced bit by bit, with endless trial periods and exceptions, tend to satisfy nobody and are frequently abandoned before their benefits have had time to appear.

B. JAMES OKAFOR, disability rights campaigner
I have no wish to defend the noise and pollution that traffic brings to our city centres, and I do not doubt that cafés and shops often do well once cars are removed. My concern is with who gets left behind. For many disabled and elderly people, a car or a taxi to the door is not a luxury but the only practical way of reaching the centre at all. Too often, car-free schemes are designed by planners who have never considered how someone in a wheelchair is supposed to cross a large pedestrianised square in the rain, or how far it is from the nearest bus stop to the doctor's surgery. Restrictions can work, but they need to be introduced in stages, with proper consultation at each step and clear exemptions for those who genuinely need vehicle access.

C. PROFESSOR RUTH ADEYEMI, urban historian
It is worth remembering that the car-dominated city centre is a remarkably recent invention. For most of their history, European towns were organised around walking, and the idea that their squares and streets should be given over to parked vehicles would have struck earlier generations as absurd. Removing cars is therefore less a radical experiment than a return to something older. I am rather less convinced than some of my colleagues by the claims made about the economic effects of such schemes; the studies are few, their methods vary, and it is hard to separate the impact of pedestrianisation from wider economic trends. What history does suggest is that lasting changes to the way people use cities tend to come about slowly. Sudden bans imposed from above have a way of provoking resentment and being quietly reversed.

D. MARK HOLLOWAY, transport engineer
Nobody who has walked through a newly pedestrianised centre can doubt its appeal, and the businesses located there undoubtedly benefit from the increased numbers of people on foot. What tends to be overlooked is what happens to the cars that no longer enter the centre. They do not simply disappear. In many cities, traffic has been pushed onto surrounding residential streets, often in less wealthy neighbourhoods whose residents have little say in the matter and none of the benefits. For this reason I favour a more gradual approach — charging drivers to enter the centre at peak times, for instance, while using the money raised to improve buses and trams. Without reliable public transport, any attempt to reduce car use is likely to fail, however attractive the result may look on an architect's drawing."""

p6 = part("reading", 6, "Cross-text multiple matching — Car-free city centres",
    "You are going to read four extracts from articles in which experts give their views on removing cars from city centres. For questions 37-40, choose from the extracts (A-D). The extracts may be chosen more than once.",
    {"expected_count": 4, "question_type_hint": "multiple_matching", "base_text": CARS, "matching_options": opts_list([
        ("A", "Lena Markovic"), ("B", "James Okafor"), ("C", "Ruth Adeyemi"), ("D", "Mark Holloway")])},
    [
        match(37, "Which expert shares the view of expert A that restrictions on cars must be accompanied by better public transport?", "D"),
        match(38, "Which expert expresses a different view from the others about the effect of car-free schemes on local businesses?", "C"),
        match(39, "Which expert shares the concern of expert D that the costs of car restrictions may fall unfairly on particular groups of people?", "B"),
        match(40, "Which expert takes a different view from the others on whether restrictions should be introduced gradually?", "A"),
    ])

WALK = """Rediscovering my city on foot

I have lived in the same city for almost twenty years, and until last spring I would have told you that I knew it well. I knew the quickest route to work, the best place to park near the station and which bakeries stayed open late. What I did not realise was how small a part of the city this knowledge actually covered.

(41) ____

The idea came from a friend who had done something similar in her own city. The rules were simple: every Saturday morning I would choose a street I had never walked along, follow it to the end, and then keep going wherever curiosity took me. No maps, no headphones, and no destination.

(42) ____

That first walk set the pattern for those that followed. Within half an hour of leaving the main road, I found myself in a quiet neighbourhood of narrow houses and tiny front gardens, many of them carefully tended. An elderly man was painting his front door a startling shade of green, and when I stopped to admire it he told me, without being asked, the entire history of the street.

(43) ____

Not every walk was so rewarding. Some weeks I trudged for two hours through industrial estates and retail parks and came home with nothing to show for it but sore feet. Yet even these walks taught me something. I began to understand how the city had grown, where the old village centres had been swallowed up by later development, and why certain areas felt cut off from the rest.

(44) ____

Perhaps the most unexpected effect was on my relationship with my own neighbourhood. Having seen how much life there was in streets I had never visited, I began to notice things closer to home that I had walked past every day without seeing: the carved stone faces above the doorway of the old post office, the community noticeboard covered in handwritten adverts, the family who sold vegetables from a table outside their house every Sunday.

(45) ____

I have now walked more than forty streets, and I have barely scratched the surface. Friends occasionally ask me what the point of it all is, and I find the question surprisingly hard to answer. I have not become an expert on the city's history, and I still get lost with alarming regularity.

(46) ____"""

p7 = part("reading", 7, "Gapped text — Rediscovering my city on foot",
    "You are going to read an article about exploring a city on foot. Six paragraphs have been removed from the article. Choose from paragraphs A-G the one which fits each gap (41-46). There is one extra paragraph which you do not need to use.",
    {"expected_count": 6, "question_type_hint": "multiple_matching", "base_text": WALK, "matching_options": opts_list([
        ("A", "It struck me, on the way home, that I had probably driven past the end of that street hundreds of times. In all those years, it had never once occurred to me to wonder what lay beyond the corner."),
        ("B", "I was sceptical at first. I am not a natural walker, and the thought of wandering aimlessly for hours seemed faintly ridiculous. But I was also, I realised, slightly bored, and the experiment would cost me nothing but time."),
        ("C", "That realisation came, oddly enough, during a power cut. With the trams out of action and my phone almost dead, I had to walk home across an unfamiliar part of town, and I was astonished by how little of it I recognised."),
        ("D", "Gradually, I also began to talk to people more. A walker moving slowly through a residential street is, it turns out, far more approachable than a driver or a commuter hurrying to a station."),
        ("E", "I started stopping to chat to the vegetable sellers, and discovered that they had been growing food on an allotment at the edge of the city for three generations. I now buy all my potatoes from them."),
        ("F", "What I can say is that the city feels larger, stranger and more interesting than it did a year ago — and that, it seems to me, is reason enough to keep walking."),
        ("G", "The city council has since published a series of official walking routes, and I have followed several of them with my children at weekends."),
    ])},
    [gap(41, "C"), gap(42, "B"), gap(43, "A"), gap(44, "D"), gap(45, "E"), gap(46, "F")])

MOVE = """Moving cities

Four people describe what they learned when they moved to a city in another country.

A. SOFIA, moved from Lisbon to Helsinki
I had assumed the hardest thing about Helsinki would be the winter, and in a sense I was right, although not for the reason I expected. The cold itself I could cope with; what I hadn't anticipated was the darkness, and the way it seemed to slow everything down, including me. My Finnish colleagues were sympathetic but faintly amused, and it took me a while to realise that what I was experiencing was not a personal failing but something nearly everyone goes through in their first year. What helped, in the end, was adopting their habits rather than resisting them: saunas, long walks at lunchtime to catch what little light there was, and a willingness to spend evenings at home without feeling I was missing out. By my second winter I had come to rather enjoy it.

B. DAVID, moved from Manchester to Mexico City
Everybody warned me about the size of the city, the traffic and the pollution, and all of those things turned out to be real. What nobody mentioned was how quickly a city of more than twenty million people can start to feel like a village, provided you stay in one neighbourhood. Within a month I knew the woman who sold tamales on the corner, the man who ran the hardware shop and half the dogs in the local park. I had expected anonymity, and what I found was the opposite. The real challenge was the language. I had studied Spanish for two years before I came, and I was humbled to discover how little use it was when faced with the speed and slang of everyday conversation.

C. MEI, moved from Shanghai to Copenhagen
Coming from a city where everything is open late and nobody thinks twice about working until nine at night, I found Copenhagen's rhythm baffling at first. Offices empty at four, shops close early, and my colleagues seemed genuinely shocked when I sent them emails at the weekend. I spent the first few months feeling vaguely guilty, as if I were somehow not working hard enough. What changed my mind was noticing that my Danish colleagues were, by any measure, extremely productive; they simply concentrated their effort into fewer hours. I now leave the office at half past four without a second thought, and I've taken up rowing, something I would never have had time for at home. I'm not sure I could go back.

D. OMAR, moved from Casablanca to Montreal
I chose Montreal partly because I already spoke French, and I imagined that this would make everything straightforward. It did help, but the French spoken in Quebec turned out to be different enough from what I knew to cause a few embarrassing misunderstandings during my first weeks. More importantly, I underestimated how much I would miss the informality of life at home, where friends drop round without warning and meals are rarely planned in advance. Here, people are warm but they schedule everything, sometimes weeks ahead, and for a long time I felt that my social life had become a series of appointments. Things improved when I joined a football team — there is nothing like losing a match together to break down a few barriers."""

p8 = part("reading", 8, "Multiple matching — Moving cities",
    "You are going to read an article in which four people describe moving to a city in another country. For questions 47-56, choose from the people (A-D). The people may be chosen more than once.",
    {"expected_count": 10, "question_type_hint": "multiple_matching", "base_text": MOVE, "matching_options": opts_list([
        ("A", "Sofia"), ("B", "David"), ("C", "Mei"), ("D", "Omar")])},
    [
        match(47, "Who initially felt that following local working habits made them seem lazy?", "C"),
        match(48, "Who had studied a language specifically in preparation for the move?", "B"),
        match(49, "Who came to understand that a difficulty they were experiencing was a common one?", "A"),
        match(50, "Who mentions that a team sport helped them form relationships?", "D"),
        match(51, "Who was surprised to find a sense of community in a very large city?", "B"),
        match(52, "Who chose their destination partly because of an ability they already had?", "D"),
        match(53, "Who has taken up an activity that they would not have had time for previously?", "C"),
        match(54, "Who noticed that local people found their struggles slightly amusing?", "A"),
        match(55, "Who missed the spontaneity of social life in their home country?", "D"),
        match(56, "Who says that adopting local habits helped them deal with a challenging season?", "A"),
    ])

p9 = part("writing", 9, "Writing Part 1 — Essay",
    "You must answer this question. Write your answer in 220-260 words in an appropriate style.",
    {"expected_count": 1, "question_type_hint": "writing_task"},
    [writing(57,
        "Your class has recently attended a panel discussion on how cities can be made better places to live. You have made the notes below.",
        {"opinions": [
            {"text": "", "label": "Some opinions expressed in the discussion"},
            {"text": "'If people can't afford to live in the city, nothing else really matters.'"},
            {"text": "'A good bus network does more for equality than almost any other policy.'"},
            {"text": "'Parks are the only places in a city where everyone is equal.'"},
         ],
         "task_type": "essay",
         "essay_notes": [
            {"text": "Areas city authorities could prioritise:", "label": "Notes"},
            {"text": "affordable housing", "label": "1"},
            {"text": "public transport", "label": "2"},
            {"text": "green spaces", "label": "3"},
         ],
         "essay_question": "Which area should city authorities prioritise in order to improve residents' quality of life?",
         "word_count_min": 220, "word_count_max": 260,
         "task_instruction": "Write an essay discussing TWO of the areas in your notes. You should explain which area you consider more important for city authorities to prioritise, giving reasons to support your opinion. You may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible. Write in 220-260 words."})])

p10 = part("writing", 10, "Writing Part 2 — Letter, proposal or review",
    "Write an answer to ONE of the questions in this part. Write your answer in 220-260 words in an appropriate style.",
    {"expected_count": 1, "question_type_hint": "writing_task", "choice_required": True},
    [writing(58,
        "Choose ONE of the tasks (A, B or C) and write your answer in 220-260 words.",
        {"choices": [
            {"type": "letter", "title": "Letter to a local newspaper", "letter": "A",
             "prompt": "You have read the following extract from an article in your local English-language newspaper:\n\n\"The council's plan to build two hundred new flats on the old Riverside Park is a sensible response to the city's housing crisis. A city cannot afford to keep large areas of land empty when so many families are struggling to find somewhere to live.\"\n\nWrite a letter to the editor of the newspaper responding to the article. Explain to what extent you agree with the plan, describe what you think would be lost or gained, and suggest an alternative or a compromise.\n\nWrite your letter."},
            {"type": "proposal", "title": "Proposal for improving a neighbourhood", "letter": "B",
             "prompt": "Your local council has set aside a budget to improve one neighbourhood in your town and has invited residents to submit proposals. Write a proposal for the council in which you:\n\n- identify the neighbourhood and its main problems\n- suggest how the money should be spent\n- explain how residents would benefit\n\nWrite your proposal."},
            {"type": "review", "title": "Review of a city break", "letter": "C",
             "prompt": "You have seen this notice on an English-language travel website:\n\nREVIEWS WANTED\n\nHave you recently spent a few days in a city you had never visited before? Write us a review of your trip, saying what made the city distinctive, what disappointed you, and what kind of traveller would enjoy it most.\n\nWrite your review."},
         ],
         "task_type": "letter_proposal_or_review", "word_count_min": 220, "word_count_max": 260,
         "task_instruction": "You must choose ONE of the three options below."})])

DOC = {"exam": EXAM, "parts": [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10], "kwt_range": (3, 6)}
EXPECTED = [(8, "multiple_choice_cloze"), (8, "open_cloze"), (8, "word_formation"), (6, "key_word_transformation"),
            (6, "multiple_choice"), (4, "multiple_matching"), (6, "multiple_matching"),
            (10, "multiple_matching"), (1, "writing_task"), (1, "writing_task")]
