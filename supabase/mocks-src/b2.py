from common import *

EXAM = {
    "title": "B2 First Mock 04 — Health & wellbeing",
    "level": "B2",
    "mock_number": 4,
    "description": "Cuarto mock B2 First. Tema: salud y bienestar — el sueño, correr en grupo, superalimentos, recetar jardinería, aprender a nadar de adulto, hábitos saludables. Reading and Use of English (75 min · 52 preguntas) + Writing (80 min · 2 tareas). Contenido 100% original.",
    "total_time_minutes": 155,
}

SLEEP = """Why we need more sleep

Most of us know that we should get around eight hours of sleep a night, but surprisingly few of us actually do. In a busy world, sleep is often the first thing we (1) ____ when there is too much to do. We stay up late to finish work, watch 'just one more' episode of a series, or check our phones in bed until well (2) ____ midnight.

Scientists now believe that this habit may be doing us more harm than we realise. Lack of sleep has been (3) ____ to a wide range of health problems, from weight gain to heart disease. It also has an immediate (4) ____ on our mood and our ability to concentrate. After a single bad night, most people find it harder to make decisions and are more likely to lose their (5) ____ with others.

The good news is that small changes can make a big difference. Experts recommend going to bed at the same time every night, even at weekends, and avoiding screens for at least an hour before sleep. Keeping the bedroom cool and dark also (6) ____ a part.

Perhaps the most important step, (7) ____, is to stop thinking of sleep as wasted time. Far from being lazy, a good night's sleep is one of the best things we can do for our health — and it doesn't (8) ____ a penny."""

p1 = part("reading", 1, "Multiple choice cloze — Why we need more sleep",
    "For questions 1-8, read the text below and decide which answer (A, B, C or D) best fits each gap.",
    {"expected_count": 8, "question_type_hint": "multiple_choice_cloze", "base_text": SLEEP},
    [
        mc_cloze(1, "Gap 1", "B", ["give", "sacrifice", "miss", "spend"]),
        mc_cloze(2, "Gap 2", "A", ["past", "across", "through", "above"]),
        mc_cloze(3, "Gap 3", "B", ["joined", "linked", "attached", "fixed"]),
        mc_cloze(4, "Gap 4", "C", ["result", "cause", "effect", "reason"]),
        mc_cloze(5, "Gap 5", "A", ["temper", "anger", "nerve", "calm"]),
        mc_cloze(6, "Gap 6", "B", ["takes", "plays", "makes", "has"]),
        mc_cloze(7, "Gap 7", "A", ["however", "although", "despite", "whereas"]),
        mc_cloze(8, "Gap 8", "C", ["pay", "spend", "cost", "charge"]),
    ])

RUN = """Running together on Saturday mornings

Every Saturday at nine o'clock, thousands of people gather in parks around the country to run five kilometres together. The events are free, they are organised entirely (9) ____ volunteers, and anyone can take part, whatever their age or fitness level.

What makes these runs so popular? For many participants, the answer has less to do with running (10) ____ with the people they meet. 'I came for the exercise, but I stay for the community,' says Jo, (11) ____ has taken part more than two hundred times. 'Some weeks I walk the whole way, and nobody minds at (12) ____.'

Doctors have welcomed the trend. Regular exercise in the open air is known to improve both physical and mental health, and the social side of the runs may be just (13) ____ important. Some doctors have even started recommending the events to patients who feel lonely, as (14) ____ as to those who have been inactive for a long time.

Of course, not everyone enjoys getting (15) ____ early at the weekend. But for those who do, Saturday mornings will never be the same (16) ____."""

p2 = part("reading", 2, "Open cloze — Running together on Saturday mornings",
    "For questions 9-16, read the text below and think of the word which best fits each gap. Use only ONE word in each gap.",
    {"expected_count": 8, "question_type_hint": "open_cloze", "base_text": RUN},
    [
        open_q(9, "Gap 9", "by"),
        open_q(10, "Gap 10", "than"),
        open_q(11, "Gap 11", "who"),
        open_q(12, "Gap 12", "all"),
        open_q(13, "Gap 13", "as"),
        open_q(14, "Gap 14", "well"),
        open_q(15, "Gap 15", "up"),
        open_q(16, "Gap 16", "again"),
    ])

SUPER = """The truth about superfoods

Walk into any supermarket and you will see shelves full of so-called 'superfoods' — berries, seeds and powders that promise to improve your health in (17) ____ [BELIEVE] ways. But how much of this is science, and how much is clever (18) ____ [ADVERTISE]?

According to most nutrition experts, there is no such thing as a single food with magical powers. Many of the products sold as superfoods are (19) ____ [DOUBT] good for us, but so are ordinary fruit and vegetables that cost a fraction of the price. The (20) ____ [DIFFER] between a fashionable berry imported from the other side of the world and a local apple is often much smaller than the labels suggest.

What really matters, experts say, is the (21) ____ [VARY] of what we eat over weeks and months, rather than any one ingredient. A diet that is properly (22) ____ [BALANCE], with plenty of vegetables, wholegrains and water, will do far more for our health than an expensive powder added to a morning smoothie.

None of this means that superfoods are (23) ____ [HARM]. But it does suggest that we should be a little more (24) ____ [SCEPTIC] the next time a product promises to change our lives."""

p3 = part("reading", 3, "Word formation — The truth about superfoods",
    "For questions 17-24, read the text below. Use the word given in capitals at the end of some of the lines to form a word that fits in the gap in the same line.",
    {"expected_count": 8, "question_type_hint": "word_formation", "base_text": SUPER},
    [
        word_form(17, "BELIEVE", "unbelievable"),
        word_form(18, "ADVERTISE", "advertising"),
        word_form(19, "DOUBT", "undoubtedly"),
        word_form(20, "DIFFER", "difference"),
        word_form(21, "VARY", "variety"),
        word_form(22, "BALANCE", "balanced"),
        word_form(23, "HARM", "harmful"),
        word_form(24, "SCEPTIC", "sceptical|skeptical"),
    ])

p4 = part("reading", 4, "Key word transformations",
    "For questions 25-30, complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between TWO and FIVE words, including the word given.",
    {"expected_count": 6, "question_type_hint": "key_word_transformation", "points_per_question": 2},
    [
        kwt(25, "I last went to the gym three months ago.", "been", "I", "to the gym for three months.",
            "haven't been|have not been"),
        kwt(26, "'Why don't you try yoga?' my doctor said to me.", "suggested", "My doctor", "yoga.",
            "suggested trying|suggested that I try|suggested I try|suggested I should try|suggested that I should try|suggested doing"),
        kwt(27, "The morning was so cold that I didn't go running.", "too", "It was", "go running that morning.",
            "too cold for me to|too cold to"),
        kwt(28, "Sam is sorry that he didn't stretch before the race.", "wishes", "Sam", "before the race.",
            "wishes he had stretched|wishes he'd stretched"),
        kwt(29, "People say that the new sports centre is excellent.", "said", "The new sports centre", "excellent.",
            "is said to be"),
        kwt(30, "Although she was tired, Maria finished the marathon.", "spite", "In", "tired, Maria finished the marathon.",
            "spite of being|spite of feeling"),
    ])

DOCTOR = """The doctor who prescribes gardening

When Dr Amira Hassan first suggested to a patient that she should spend two afternoons a week working in a community garden, the woman looked at her as if she had lost her mind. 'She had come in expecting a prescription for sleeping pills,' Hassan remembers, smiling. 'Instead I was handing her a leaflet about growing tomatoes.'

That was six years ago. Today, Hassan's practice in the north of the city runs one of the country's most successful 'green prescription' schemes, in which doctors send patients to outdoor activities — gardening, conservation work, walking groups — as part of their treatment. The idea is not to replace medicine, Hassan stresses, but to recognise that many of the problems she sees every day cannot be solved by medicine alone.

'A large number of the people who come to see me are not really ill in the traditional sense,' she explains. 'They're lonely, they're stressed, they don't sleep well, they haven't been outside properly in weeks. I can give them tablets that will help with some of the symptoms, but I can't give them a reason to get up in the morning.'

The garden, which occupies a former car park behind the surgery, was built almost entirely by volunteers. At first, Hassan admits, she had serious doubts about whether patients would keep coming. Many of them had not done any physical activity for years, and the idea of digging in the rain did not, on the face of it, sound very appealing. 'I thought we'd be lucky if half of them came twice,' she says. In fact, more than seventy per cent of the patients sent there in the first year were still attending after six months.

What keeps them coming back? According to the patients themselves, it is rarely the gardening itself. Instead, they talk about the conversations over a cup of tea, the satisfaction of watching something they planted grow, and the feeling of being part of a group. One former patient, a retired bus driver who had been struggling since the death of his wife, now runs the Tuesday morning sessions. 'I came here because the doctor told me to,' he says. 'I stay because these people have become my friends.'

Not everyone is convinced. Some colleagues have argued that doctors' time would be better spent on conditions that require medical expertise, and that schemes like Hassan's are difficult to evaluate scientifically. Hassan accepts that the evidence is still limited, but she points out that patients involved in the scheme visit the surgery less often and use fewer prescription medicines. 'If that isn't evidence,' she says, 'I'm not sure what is.'

Her biggest frustration is money. The scheme depends on small grants that have to be renewed every year, and there is no guarantee that the money will continue. 'Everyone tells me what a wonderful idea it is,' she says, 'but very few people are willing to pay for it.' Still, she remains optimistic. Three other surgeries in the city have started similar projects in the past year, and she regularly receives visits from doctors who want to learn from her experience.

As for the patient who expected sleeping pills, she still comes to the garden every week. Last summer, Hassan says, she brought a bag of tomatoes to the surgery — 'the first thing she'd ever grown in her life'."""

p5 = part("reading", 5, "Long text — The doctor who prescribes gardening",
    "You are going to read an article about a doctor. For questions 31-36, choose the answer (A, B, C or D) which you think fits best according to the text.",
    {"expected_count": 6, "question_type_hint": "multiple_choice", "reading_text": DOCTOR},
    [
        mc(31, "Why did Hassan's first patient react as she did?", "A", [
            "She had hoped to be given medicine.",
            "She had no interest in being outdoors.",
            "She thought the doctor was joking.",
            "She did not have enough free time.",
        ]),
        mc(32, "In the second paragraph, Hassan makes it clear that the scheme", "C", [
            "is intended to replace traditional treatments.",
            "was the first of its kind in the country.",
            "is meant to work alongside conventional medicine.",
            "is only suitable for patients with mild illnesses.",
        ]),
        mc(33, "What does Hassan suggest about many of her patients in the third paragraph?", "B", [
            "They exaggerate their symptoms.",
            "Their problems are partly caused by the way they live.",
            "They would prefer not to take any tablets.",
            "They rarely follow her advice.",
        ]),
        mc(34, "How did Hassan feel when the garden first opened?", "D", [
            "confident that it would be a great success",
            "worried that it would cost too much",
            "concerned that the weather would be a problem",
            "doubtful that many patients would continue to attend",
        ]),
        mc(35, "According to the fifth paragraph, why do most patients continue to attend?", "C", [
            "They enjoy the physical exercise.",
            "They can take vegetables home.",
            "They value the social side of the sessions.",
            "Their doctor encourages them to.",
        ]),
        mc(36, "What does Hassan say about the future of the scheme?", "B", [
            "She is worried it will have to close next year.",
            "She feels positive despite the uncertainty about money.",
            "She thinks other doctors should pay for it.",
            "She plans to take it to other cities herself.",
        ]),
    ])

SWIM = """Learning to swim at fifty

For most of my life, I had a secret that I was quite embarrassed about: I couldn't swim. As a child, I had been frightened of water after nearly drowning on a family holiday, and somehow I never got round to learning. (37) ____ I would sit by the pool reading while my children splashed around, and I always had an excuse ready when friends suggested a swim in the sea.

Things changed on my fiftieth birthday. My daughter gave me a present I wasn't expecting: a course of ten swimming lessons for adults. (38) ____ But she had already paid, and I didn't want to waste her money, so I agreed to give it a try.

The first lesson was terrifying. There were six of us in the group, all adults, all beginners, all looking just as nervous as I felt. Our teacher, a calm woman called Rosa, didn't ask us to swim at all. (39) ____ It sounds silly, but for some of us that alone was a huge achievement.

Over the next few weeks, Rosa took us step by step. We learned to float, to breathe properly and to kick our legs. (40) ____ Every time I panicked, she would remind me to stop, stand up and breathe slowly, because the water at that end of the pool only came up to my waist.

By the eighth lesson, I could swim a whole length of the pool without stopping. I can't describe how proud I felt. (41) ____ The others in the group cheered, and Rosa gave me a high five.

Now I swim twice a week, and I've even been in the sea on holiday. I'm not fast, and I don't look elegant, but that doesn't matter. (42) ____ If you've always been afraid to try something, my advice is simple: it's never too late."""

p6 = part("reading", 6, "Gapped text — Learning to swim at fifty",
    "You are going to read an article about an adult who learned to swim. Six sentences have been removed from the article. Choose from the sentences A-G the one which fits each gap (37-42). There is one extra sentence which you do not need to use.",
    {"expected_count": 6, "question_type_hint": "multiple_matching", "base_text": SWIM, "matching_options": opts_list([
        ("A", "My first reaction, I'm ashamed to say, was to ask whether I could change it for something else."),
        ("B", "Instead, she simply asked us to put our faces in the water and blow bubbles."),
        ("C", "It was much harder than it looked, and I often wanted to give up."),
        ("D", "What matters is that I'm no longer afraid."),
        ("E", "As I got older, it became harder and harder to admit."),
        ("F", "I had tears in my eyes when I reached the other end."),
        ("G", "Swimming is one of the best forms of exercise for people of any age."),
    ])},
    [gap(37, "E"), gap(38, "A"), gap(39, "B"), gap(40, "C"), gap(41, "F"), gap(42, "D")])

FOUR = """Four people, four ways to stay healthy

A. MARCO, 34, software developer
I spent most of my twenties sitting in front of a screen for ten or twelve hours a day, and I didn't think much about it until I started getting terrible back pain. A physiotherapist told me that the problem wasn't my back at all — it was the way I was sitting, and the fact that I hardly ever moved. She suggested I set an alarm to remind me to stand up every half hour. I laughed at first, because it seemed far too simple to make any difference. But I tried it, and within a month the pain had almost gone. I've since bought a desk that lets me work standing up, and my colleagues, who used to make jokes about it, have started copying me.

B. HELEN, 52, nurse
Working night shifts for over twenty years did real damage to my sleep. I would come home exhausted but lie awake for hours, and I relied on coffee to get through the day. Eventually my own doctor told me, quite directly, that I needed to change something before my health got seriously worse. I switched to day shifts, which meant taking a small cut in pay, and that was a difficult decision for our family. The first few weeks were hard, because my body seemed to have forgotten how to sleep at night. Now I sleep seven hours most nights, and I've cut down to one coffee a day. I only wish I'd made the change ten years earlier.

C. TOMASZ, 19, university student
When I started university I was living on pizza and energy drinks, and I put on almost ten kilos in my first year. I didn't really care until I went home for the summer and my little brother, who is eleven, beat me easily in a race on the beach. That was embarrassing! When I went back to university I joined the cooking club, which I'd only really chosen because a friend was in it. I discovered that I actually love cooking, and that healthy food can be cheap if you plan it properly. These days my flatmates often ask me to cook for them, which I take as a compliment.

D. AISHA, 41, teacher
I've never enjoyed sport, and for years I felt guilty about not going to the gym like everybody else seemed to. What finally worked for me was forgetting about 'exercise' altogether and finding something I enjoyed for its own sake. A colleague invited me to a salsa class, and although I was the worst dancer in the room, I had more fun than I'd had in ages. I now go three times a week. I don't think of it as exercise at all, which is probably why I've kept going. My doctor tells me my blood pressure is lower than it's been for years, but honestly, that's just a bonus."""

p7 = part("reading", 7, "Multiple matching — Four people, four ways to stay healthy",
    "You are going to read an article in which four people talk about changes they made to improve their health. For questions 43-52, choose from the people (A-D). The people may be chosen more than once.",
    {"expected_count": 10, "question_type_hint": "multiple_matching", "base_text": FOUR, "matching_options": opts_list([
        ("A", "Marco"), ("B", "Helen"), ("C", "Tomasz"), ("D", "Aisha")])},
    [
        match(43, "Which person made a change that had a financial cost?", "B"),
        match(44, "Which person was motivated by an embarrassing moment with a family member?", "C"),
        match(45, "Which person did not believe at first that some advice would work?", "A"),
        match(46, "Which person says that a health benefit is not their main reason for continuing?", "D"),
        match(47, "Which person found the early stages of the change physically difficult?", "B"),
        match(48, "Which person learned that eating well does not have to be expensive?", "C"),
        match(49, "Which person has influenced the behaviour of the people they work with?", "A"),
        match(50, "Which person used to feel bad about not doing what other people seemed to do?", "D"),
        match(51, "Which person regrets not acting sooner?", "B"),
        match(52, "Which person mentions that other people now think they are good at something?", "C"),
    ])

p8 = part("writing", 8, "Writing Part 1 — Essay",
    "You must answer this question. Write your answer in 140-190 words in an appropriate style.",
    {"expected_count": 1, "question_type_hint": "writing_task"},
    [writing(53,
        "In your English class you have been talking about health and lifestyle. Now, your English teacher has asked you to write an essay.",
        {"task_type": "essay",
         "essay_notes": [
             {"text": "Write about:", "label": "Notes"},
             {"text": "food and drink", "label": "1"},
             {"text": "exercise and sport", "label": "2"},
             {"text": "____________ (your own idea)", "label": "3"},
         ],
         "essay_question": "Some people say that it is the government's job to make sure people live healthy lives. Others believe it is up to each person. What do you think?",
         "word_count_min": 140, "word_count_max": 190,
         "task_instruction": "You must answer this question. Write your essay in 140-190 words in an appropriate style. You must use ALL the notes."})])

p9 = part("writing", 9, "Writing Part 2 — Article, email or review",
    "Write an answer to ONE of the questions in this part. Write your answer in 140-190 words in an appropriate style.",
    {"expected_count": 1, "question_type_hint": "writing_task", "choice_required": True},
    [writing(54,
        "Choose ONE of the tasks (A, B or C) and write your answer in 140-190 words.",
        {"choices": [
            {"type": "article", "title": "Article for a health website", "letter": "A",
             "prompt": "You see this announcement on an English-language website about healthy living:\n\nARTICLES WANTED\n\nA small change that made a big difference\n\nHave you made a small change to your daily routine that has had a big effect on your health or happiness? Tell us what the change was, why you made it, and what difference it has made.\n\nThe best articles will be published on our home page.\n\nWrite your article."},
            {"type": "email", "title": "Email to an English-speaking friend", "letter": "B",
             "prompt": "You have received this email from your English-speaking friend Jordan:\n\n\"Hi! I've decided I want to get fitter before my summer holiday, but I really don't like gyms and I don't have much free time. What do you think I could do? Have you got any tips for staying motivated?\"\n\nWrite your email to Jordan."},
            {"type": "review", "title": "Review of a sports centre, class or app", "letter": "C",
             "prompt": "You have seen this notice on an English-language website for young people:\n\nREVIEWS WANTED\n\nHave you tried a sports centre, an exercise class or a fitness app recently? Write us a review saying what it offers, what you liked and didn't like about it, and who you would recommend it to.\n\nWrite your review."},
         ],
         "task_type": "article_email_or_review", "word_count_min": 140, "word_count_max": 190,
         "task_instruction": "You must choose ONE of the three options below."})])

DOC = {"exam": EXAM, "parts": [p1, p2, p3, p4, p5, p6, p7, p8, p9], "kwt_range": (2, 5)}
EXPECTED = [(8, "multiple_choice_cloze"), (8, "open_cloze"), (8, "word_formation"), (6, "key_word_transformation"),
            (6, "multiple_choice"), (6, "multiple_matching"), (10, "multiple_matching"), (1, "writing_task"), (1, "writing_task")]
