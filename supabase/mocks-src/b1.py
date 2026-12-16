from common import *

EXAM = {
    "title": "B1 Preliminary Mock 04 — Home and community",
    "level": "B1",
    "mock_number": 4,
    "description": "Cuarto mock B1 Preliminary. Tema: casa y comunidad — vecinos, voluntariado, mudarse a un pueblo, mercados locales y bibliotecas de barrio. Reading (45 min · 32 preguntas) + Writing (45 min · 2 tareas). Contenido 100% original.",
    "total_time_minutes": 90,
}

p1 = part("reading", 1, "Signs and short messages",
    "Look at the text in each question. What does it say? Choose the correct answer — A, B or C.",
    {"expected_count": 5, "question_type_hint": "multiple_choice"},
    [
        mc(1, "What is changing in the building?", "B", [
            "Residents will have to recycle glass for the first time.",
            "The bins will be emptied on a different day.",
            "The blue bin will no longer be used.",
        ], {"notice_text": "Notice in an apartment building: RECYCLING — From 1 March, glass must go in the green bin, not the blue one. Bins will now be emptied on Tuesdays instead of Fridays."}),
        mc(2, "What does Dani want Rosa to do?", "A", [
            "look after some of the plants in Dani's home",
            "move some plants into the kitchen",
            "leave the key under the mat after watering the plants",
        ], {"notice_text": "Text from Dani to Rosa: Could you water my plants while I'm away? The key's under the mat. Don't worry about the ones in the kitchen — I've already moved them outside."}),
        mc(3, "What must people do if they want to join the class?", "A", [
            "reserve a place in advance",
            "bring their own laptop",
            "arrive at reception on 15 May",
        ], {"notice_text": "Community centre: FREE COMPUTER CLASSES for over-60s, Wednesday mornings. Places are limited — please book at reception before 15 May. Bring your own laptop if you have one."}),
        mc(4, "The landlord wants tenants to", "B", [
            "stay at home on Thursday morning.",
            "tell him whether someone will be in when the plumber comes.",
            "collect a spare key on Wednesday evening.",
        ], {"notice_text": "Email from the landlord: The plumber is coming on Thursday between 9 and 12 to fix the shower. If nobody is at home, he can use the spare key — please let me know by Wednesday evening."}),
        mc(5, "What does the sign say about selling at the market?", "C", [
            "Artists can sell their work there every Sunday.",
            "Only artists from outside the area can take part.",
            "Artists pay nothing the first time they sell there.",
        ], {"notice_text": "Sign at the street market: STALLS AVAILABLE FOR LOCAL ARTISTS. Sell your work here on the first Sunday of every month. No charge for your first visit — €10 after that."}),
    ])

p2 = part("reading", 2, "Matching people to volunteering opportunities",
    "The people below all want to volunteer in their local community. Decide which opportunity (letters A–H) would be the most suitable for each person (questions 6–10).",
    {"expected_count": 5, "question_type_hint": "multiple_matching", "matching_options": opts_list([
        ("A", "READING FRIENDS — Spend one hour a week reading with children aged 6–9 at the local primary school. Mornings only, during term time. Training provided."),
        ("B", "COMMUNITY GARDEN — Help grow fruit and vegetables on an old piece of land behind the station. Outdoor work at weekends. Everything we grow is given to the local food bank."),
        ("C", "TECH HELP DESK — Teach older people how to use smartphones and make video calls. Tuesday and Thursday evenings at the library. You need to be patient and good with technology."),
        ("D", "DOG WALKERS — Walk dogs for elderly neighbours who can no longer do it themselves. Choose your own times. You must be over 18 and love animals."),
        ("E", "RADIO VOLUNTEERS — Help make programmes for our local radio station. Write news stories, interview residents or work on the technical side. Evenings and weekends."),
        ("F", "FOOD BANK DRIVERS — Collect food from supermarkets and deliver it to families in need. You need a driving licence and your own car. Saturday mornings."),
        ("G", "LANGUAGE CAFÉ — Chat in English with people who have recently moved to the area and are learning the language. Friendly and relaxed. Friday evenings in a café in the town centre."),
        ("H", "PARK RANGERS' ASSISTANTS — Help look after the local nature park: repair paths, count birds and pick up rubbish. Weekdays, 9 am – 1 pm."),
    ])},
    [
        match(6, "Tomás is a retired engineer. He likes being outside, especially in the morning, and wants to learn more about local wildlife while doing something useful. He isn't free at weekends.", "H"),
        match(7, "Grace is a university student who works in a shop during the week. She wants to do something outdoors at the weekend that helps people who don't have much money. She can't drive.", "B"),
        match(8, "Kenji moved here two years ago and remembers how hard it was to make friends at first. He is free on Friday nights and would like to help new arrivals feel at home.", "G"),
        match(9, "Laura is 25 and works from home, so she can choose her own hours. She has always had pets, but she isn't allowed to have one in her flat.", "D"),
        match(10, "Ahmed is studying journalism. He wants to get some practical experience and is happy to give up his evenings to do it.", "E"),
    ])

MILLBROOK = """Our first year in Millbrook

When my husband and I decided to leave the city and move to Millbrook, a town of just four thousand people, most of our friends thought we were making a mistake. 'You'll be bored in a month,' one of them told me. I must admit I was worried she might be right. I had lived in big cities all my life, and I wasn't sure I knew how to live anywhere else.

The reason for the move was simple: we couldn't afford a bigger flat in the city, and with our second baby on the way, we needed more space. In Millbrook we found an old house with a garden for less than we were paying in rent. The house needed a lot of work, but we were excited about the challenge.

What surprised me most in the first few weeks was how friendly everyone was. In the city, I had lived next to the same neighbours for six years and didn't even know their names. Here, on our second day, the woman next door knocked on our door with a cake and a list of useful phone numbers — the plumber, the doctor, the best person to fix a roof. It was a small thing, but it made us feel welcome immediately.

Of course, not everything was easy. There is only one supermarket in town, and it closes at seven. The nearest cinema is forty minutes away by car, and the bus to the city only runs three times a day. For the first few months I missed being able to go out for dinner without planning it, and I often felt that I was missing the things my old friends were doing.

What changed things for me was joining the town's community choir. I had never sung in public before and I was terribly nervous at my first rehearsal, but nobody seemed to care whether I could sing well or not. Through the choir I met people of all ages, and some of them have become close friends.

A year later, I can honestly say that we made the right decision. Our children have space to play, I know the names of the people I meet in the street, and I no longer feel the need to be busy all the time. The friend who said I'd be bored came to visit last month. On her last day, she asked me how much houses cost in the area."""

p3 = part("reading", 3, "Long text — Our first year in Millbrook",
    "Read the text and questions below. For each question, choose the correct answer — A, B, C or D.",
    {"expected_count": 5, "question_type_hint": "multiple_choice", "reading_text": MILLBROOK},
    [
        mc(11, "Before the move, the writer", "B", [
            "was sure she would enjoy living in a small town.",
            "had doubts about whether she could adapt.",
            "agreed with her friends that the move was a mistake.",
            "had lived in a small town as a child.",
        ]),
        mc(12, "Why did the family move to Millbrook?", "A", [
            "They needed a bigger home that they could afford.",
            "They wanted their children to go to a better school.",
            "They wanted to live closer to their relatives.",
            "They had always wanted to repair an old house.",
        ]),
        mc(13, "What does the writer say about her neighbour?", "C", [
            "She was the first person the writer met in the town.",
            "She helped the writer to find a job.",
            "She made the family feel welcome in a practical way.",
            "She reminded the writer of her neighbours in the city.",
        ]),
        mc(14, "What did the writer find difficult in her first months?", "D", [
            "finding a good doctor",
            "making friends with her neighbours",
            "getting used to the town's only supermarket",
            "not being able to do things without planning them",
        ]),
        mc(15, "What does the last paragraph suggest about the writer's friend?", "B", [
            "She regretted saying the writer would be bored.",
            "She was thinking about moving to the area herself.",
            "She was shocked by the price of houses in the city.",
            "She wanted to visit the town again soon.",
        ]),
    ])

LIBRARY = """The street that started a library

Two years ago, Hannah Price put an old wooden box on a post outside her house and filled it with books she had already read. She added a small sign: 'Take a book, leave a book.' (16) ____ Within a week, the box was empty, and Hannah had to bring out more books from her shelves.

Then something unexpected happened. Neighbours started leaving their own books in the box — cookery books, detective stories, children's picture books. (17) ____ Some people even left notes inside the books, recommending them to the next reader.

Soon the little box was too small. A retired carpenter who lived at the end of the street offered to build a bigger one, with a roof to keep the rain out. (18) ____ Children from the local school painted it in bright colours, and it quickly became the most photographed object in the street.

Hannah says the best thing about the library is not the books themselves. 'People stop and talk now,' she explains. '(19) ____ I've met more of my neighbours in the last two years than in the ten years before.'

The idea has now spread to other parts of the town. There are eleven little libraries in different streets, and the town council has made a map showing where they are. (20) ____ Hannah is delighted. 'It all started with a few old books,' she says, 'and look what it became.'"""

p4 = part("reading", 4, "Gapped text — The street that started a library",
    "Five sentences have been removed from the text below. For each question, choose the correct sentence from A–H. There are three extra sentences you do not need.",
    {"expected_count": 5, "question_type_hint": "multiple_matching", "base_text": LIBRARY, "matching_options": opts_list([
        ("A", "He refused to take any money for his work, saying it was his present to the street."),
        ("B", "She didn't really expect anyone to notice it."),
        ("C", "Before, everyone just hurried past each other on the way to the bus."),
        ("D", "Soon there were more books going in than coming out."),
        ("E", "Some visitors now walk around the town just to find all of them."),
        ("F", "Hannah has worked as a librarian for most of her life."),
        ("G", "Unfortunately, the council asked her to take the box away."),
        ("H", "All the books in the box were brand new."),
    ])},
    [gap(16, "B"), gap(17, "D"), gap(18, "A"), gap(19, "C"), gap(20, "E")])

MARKET = """Our Saturday market

Every Saturday morning, the square in front of our town hall (21) ____ into a busy market. Local farmers bring fresh fruit and vegetables, and there are stalls selling bread, cheese and homemade cakes.

The market was started ten years ago by a group of residents who wanted to (22) ____ local producers. At first there were only six stalls, but now there are more than forty, and people (23) ____ from nearby villages to do their shopping there.

What I like most is that the market is not just a place to buy food. It's also a place to (24) ____ up with friends. People stand around chatting for hours, and there is often live music in the corner of the square.

Last year I started helping on my aunt's stall, where she sells honey from her own bees. At first I found it hard to (25) ____ the customers' questions, because I didn't know much about bees. Now I can talk about them for hours!

If you visit our town, make (26) ____ you come on a Saturday. You won't regret it."""

p5 = part("reading", 5, "Multiple choice cloze — Our Saturday market",
    "Read the text below and choose the correct word for each gap. For each question, choose the correct answer — A, B, C or D.",
    {"expected_count": 6, "question_type_hint": "multiple_choice_cloze", "base_text": MARKET},
    [
        mc_cloze(21, "Gap 21", "B", ["becomes", "turns", "comes", "makes"]),
        mc_cloze(22, "Gap 22", "C", ["hold", "carry", "support", "stand"]),
        mc_cloze(23, "Gap 23", "C", ["reach", "get", "travel", "visit"]),
        mc_cloze(24, "Gap 24", "A", ["catch", "get", "put", "take"]),
        mc_cloze(25, "Gap 25", "B", ["reply", "answer", "respond", "tell"]),
        mc_cloze(26, "Gap 26", "C", ["true", "right", "sure", "clear"]),
    ])

LITTER = """Why I joined a litter-picking group

Last spring I noticed that the park near my flat was getting dirtier and dirtier. There were plastic bottles under the benches and empty crisp packets (27) ____ over the grass. I complained about it to my friends, but one of them said, 'Why don't you do something about it (28) ____ of just complaining?'

So I did. I found a local group online that meets (29) ____ the first Sunday of every month to clean up parks and streets. I was nervous before my first meeting because I didn't know anyone, but everyone was really friendly.

We spent three hours in the park and collected more (30) ____ twenty bags of rubbish. I was shocked by how much we found. At the end, we all had a cup of tea together and talked about the next clean-up.

I've been going every month (31) ____ then, and I've made some good friends. The park looks much better now, and I feel proud every time I walk through it. If there's a group like this where you live, I'd really recommend (32) ____ it."""

p6 = part("reading", 6, "Open cloze — Why I joined a litter-picking group",
    "Read the text below and think of the word which best fits each gap. Use only one word in each gap.",
    {"expected_count": 6, "question_type_hint": "open_cloze", "base_text": LITTER},
    [
        open_q(27, "Gap 27", "all"),
        open_q(28, "Gap 28", "instead"),
        open_q(29, "Gap 29", "on"),
        open_q(30, "Gap 30", "than"),
        open_q(31, "Gap 31", "since"),
        open_q(32, "Gap 32", "joining"),
    ])

RUBRIC = "Content, Communicative Achievement, Organisation, Language — Cambridge Preliminary standard rubric (0-5 per criterion, 20 total)."

p7 = part("writing", 7, "Writing Part 1 — Email",
    "You must answer this question. Write your answer in about 100 words.",
    {"expected_count": 1, "question_type_hint": "writing_task"},
    [writing(33,
        "Read this email from your English-speaking friend Chris and the notes you have made.\n\nFrom: Chris\nSubject: Your new flat\n\nHi!\n\nI heard you've moved to a new flat — congratulations! What's it like?  [Describe it]\n\nAnd what's the neighbourhood like? Is there much to do?  [Tell Chris]\n\nI'll be in your town next month. Could I come and see your new place?  [Yes — suggest a day]\n\nSee you soon,\nChris\n\nWrite your email to Chris using ALL the notes.",
        {"notes": ["Describe your new flat", "Tell Chris about the neighbourhood", "Say yes and suggest a day for the visit"],
         "task_type": "email", "rubric_focus": RUBRIC, "word_count_min": 90, "word_count_max": 120})])

p8 = part("writing", 8, "Writing Part 2 — Article or Story",
    "Choose one of the two questions below. Write your answer in about 100 words.",
    {"expected_count": 1, "question_type_hint": "writing_task"},
    [writing(34,
        "Choose ONE of the two tasks below and write your answer.\n\n──────────────────────────────────────────────\nQUESTION 34a — ARTICLE\n\nYou see this notice in an English-language magazine:\n\n\"Articles wanted!\nTHE BEST THING ABOUT WHERE I LIVE\n\nWhat do you like most about your town or neighbourhood? Is there a special place or a special event? Would you recommend it to visitors?\n\nWrite an article answering these questions. We will publish the most interesting articles in our next issue.\"\n\n──────────────────────────────────────────────\nQUESTION 34b — STORY\n\nYour English teacher has asked you to write a story. Your story MUST begin with this sentence:\n\n\"When I opened the door, I saw that my new neighbour was holding my cat.\"\n\nWrite your story.\n──────────────────────────────────────────────",
        {"task_type": "choice_article_or_story", "rubric_focus": RUBRIC,
         "choice_options": [
             {"code": "34a", "type": "article", "title": "The best thing about where I live",
              "points": ["What you like most about your town or neighbourhood", "A special place or event", "Whether you would recommend it to visitors"]},
             {"code": "34b", "type": "story", "title": "Story with fixed opening sentence",
              "opening_sentence": "When I opened the door, I saw that my new neighbour was holding my cat."},
         ],
         "word_count_min": 90, "word_count_max": 120})])

DOC = {"exam": EXAM, "parts": [p1, p2, p3, p4, p5, p6, p7, p8], "kwt_range": (0, 0)}
EXPECTED = [(5, "multiple_choice"), (5, "multiple_matching"), (5, "multiple_choice"), (5, "multiple_matching"),
            (6, "multiple_choice_cloze"), (6, "open_cloze"), (1, "writing_task"), (1, "writing_task")]
