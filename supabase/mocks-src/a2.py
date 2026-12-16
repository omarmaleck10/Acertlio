from common import *

EXAM = {
    "title": "A2 Key Mock 04 — Naturaleza y aire libre",
    "level": "A2",
    "mock_number": 4,
    "description": "Cuarto mock A2 Key. Tema: naturaleza y aire libre (parques, animales, el tiempo, excursiones y acampadas). Contenido 100% original.",
    "total_time_minutes": 60,
}

p1 = part("reading", 1, "Signs and short messages",
    "Read each text. What does it say? Choose the correct answer — A, B or C.",
    {"expected_count": 6, "question_type_hint": "multiple_choice"},
    [
        mc(1, "What does the notice say?", "B", [
            "You can drive into the park at 7 pm in summer.",
            "The park closes earlier in winter than in summer.",
            "The park is closed in winter.",
        ], {"notice_text": "Notice at the park entrance: PARK GATES CLOSE AT 6 PM IN WINTER AND 9 PM IN SUMMER. Cars cannot enter after 5 pm."}),
        mc(2, "Ana wants Tom to", "C", [
            "buy some food for the beach.",
            "go to the beach in the morning.",
            "bring something to drink.",
        ], {"notice_text": "Message from Ana to Tom: Hi Tom, it's going to rain tomorrow morning, so let's go to the beach after lunch instead. I'll bring the sandwiches if you bring drinks."}),
        mc(3, "Visitors to the zoo", "A", [
            "can watch the animals eating twice a day.",
            "can buy food for the animals at 11 am.",
            "must leave the zoo before 3 pm.",
        ], {"notice_text": "Notice at the zoo: Please do not give food to the animals. Our keepers feed them at 11 am and 3 pm — come and watch!"}),
        mc(4, "What has changed?", "B", [
            "the meeting place",
            "the day of the walk",
            "the time of the walk",
        ], {"notice_text": "Email to members of the Walking Club: Saturday's walk to Green Lake is now on Sunday because of the strong winds. We will meet at the same place, at the same time. Please wear good boots! — Maria"}),
        mc(5, "Campers can have a hot shower", "B", [
            "at any time of the day.",
            "in the morning or in the evening.",
            "for up to ten minutes.",
        ], {"notice_text": "Notice at the campsite: SHOWERS — hot water 7–10 am and 6–9 pm only. Please don't stay in the shower for longer than 5 minutes."}),
        mc(6, "Why is Leo writing to his mum?", "C", [
            "to tell her that the dog is very ill",
            "to ask her to take the dog to the vet",
            "to ask her to get something for the dog",
        ], {"notice_text": "Text message from Leo: Mum, I'm at the vet with Bobby. He's fine, he just needs some medicine. We'll be home by 5. Can you buy dog food on your way home?"}),
    ])

p2 = part("reading", 2, "People and outdoor activities matching",
    "Read the descriptions of seven young people who are looking for something to do outdoors. Then read the descriptions of eight activities (A–H). Decide which activity would be the most suitable for each person.",
    {"expected_count": 7, "question_type_hint": "multiple_matching", "matching_options": opts_list([
        ("A", "River kayaking — Two hours on the river with an instructor. You must be able to swim well. Ages 12 and over. All equipment included. Saturdays only."),
        ("B", "Bird-watching walk — A quiet walk through the forest at 6 am with a bird expert. Learn about the wild birds that live near our town. Binoculars provided. It's free!"),
        ("C", "Horse riding for beginners — One-hour lessons on a farm 10 km from town. No experience needed. A bus goes to the farm every hour. Helmets provided."),
        ("D", "Mountain bike tour — A full-day ride in the hills for experienced cyclists. Bring your own bike. Lunch at a mountain café included."),
        ("E", "Night sky evening — Learn about the stars and planets with a scientist at the old observatory. Starts at 10 pm. Hot drinks included."),
        ("F", "Animal rescue centre — Help us feed the dogs and cats and clean their rooms. Monday to Friday, 4–6 pm. No experience needed."),
        ("G", "Nature photography class — Learn to take better photos of flowers, birds and insects in the city gardens. Bring your own camera or phone."),
        ("H", "Beach clean-up day — Join our group and collect plastic from the beach on Sunday morning. Gloves and bags provided. Free lunch for everyone afterwards."),
    ])},
    [
        match(1, "Jack loves animals and wants to do something useful after school during the week.", "F"),
        match(2, "Mia gets up very early every day. She wants a free activity where she can learn about wild animals.", "B"),
        match(3, "Oscar has never been on a horse but would like to try. His family doesn't have a car.", "C"),
        match(4, "Lucy is fourteen and a very good swimmer. She wants to try a water sport this weekend.", "A"),
        match(5, "Sam is very interested in science and doesn't mind going to bed late.", "E"),
        match(6, "Emma has a new phone and wants to learn how to take good pictures of nature.", "G"),
        match(7, "Daniel wants to help the environment on Sunday and meet some new people.", "H"),
    ])

FARM = """MY WEEKEND ON A FARM

My name is Carla and I live in a big city. Last month my class went on a school trip to a farm in the mountains. We stayed there for three days, from Friday to Sunday.

I was a bit worried before the trip because I don't like getting up early. On a farm, everybody starts work at six o'clock! But on the first morning I was so excited that I woke up before my alarm.

The farmer, Mr Hughes, showed us how to look after the animals. We gave food to the chickens and the goats, and I helped to clean the horses. My friend Paula was afraid of the big animals at first, but by Sunday she was riding a horse with a big smile on her face.

The best part for me was the cheese-making. Mrs Hughes taught us how to make cheese with milk from their goats. It was hard work and it took all afternoon, but the cheese was delicious. I took some home for my parents.

In the evenings we didn't watch TV or use our phones, because there was no internet on the farm. Instead, we played games and told stories next to the fire. I thought I would be bored, but I wasn't.

Now I want to go back with my family in the summer. My dad isn't sure — he says he likes holidays where he can sleep late!"""

p3 = part("reading", 3, "Long text — My weekend on a farm",
    "Read the text and questions below. For each question, choose the correct answer — A, B or C.",
    {"expected_count": 5, "question_type_hint": "multiple_choice", "reading_text": FARM},
    [
        mc(1, "Before the trip, Carla was worried because", "B", [
            "she didn't want to leave the city.",
            "she had to get up early.",
            "she was afraid of the animals.",
        ]),
        mc(2, "On the first morning, Carla", "A", [
            "woke up before her alarm.",
            "was late for work.",
            "felt very tired.",
        ]),
        mc(3, "What happened to Paula?", "C", [
            "She didn't want to ride a horse.",
            "She cleaned the horses with Carla.",
            "She stopped being afraid of the big animals.",
        ]),
        mc(4, "What does Carla say about the cheese-making?", "B", [
            "It was quick and easy.",
            "It took a long time.",
            "Her parents didn't like the cheese.",
        ]),
        mc(5, "What does Carla say about the evenings on the farm?", "A", [
            "She enjoyed them more than she expected.",
            "She missed watching TV.",
            "She was bored without her phone.",
        ]),
    ])

HEDGEHOG = """THE HEDGEHOG IN OUR GARDEN

Last autumn, my little brother found a hedgehog in our garden. It was very small and it (1) …… very hungry. We didn't know what to do, so we (2) …… an animal centre near our town.

A woman from the centre told us to put the hedgehog in a box with an old towel. She also said we should give it some cat food and a little water, but (3) …… milk, because milk is bad for hedgehogs.

The next day we took it to the centre. The people there were very (4) …… and they let us visit every weekend. The hedgehog got bigger and stronger, and my brother gave it a name: Spike.

In spring, the centre called us. Spike was ready to go back to nature! We took him home and let him go in the garden. Now we often (5) …… him at night, looking for food under the trees. My brother says Spike is his best friend, (6) …… I'm not sure Spike agrees!"""

p4 = part("reading", 4, "Multiple-choice cloze — The hedgehog in our garden",
    "Read the text below and decide which answer (A, B or C) best fits each gap.",
    {"expected_count": 6, "question_type_hint": "multiple_choice_cloze", "base_text": HEDGEHOG},
    [
        mc_cloze(1, "gap 1 — verb + adjective", "A", ["looked", "saw", "watched"]),
        mc_cloze(2, "gap 2 — phone verb", "C", ["spoke", "talked", "phoned"]),
        mc_cloze(3, "gap 3 — negative", "B", ["no", "not", "none"]),
        mc_cloze(4, "gap 4 — adjective", "B", ["lazy", "helpful", "boring"]),
        mc_cloze(5, "gap 5 — verb", "A", ["see", "know", "think"]),
        mc_cloze(6, "gap 6 — linking word", "C", ["so", "because", "but"]),
    ])

CAMPING = """From: Leo
To: Hannah
Subject: Camping trip

Hi Hannah,

Thanks for your email. I'm really happy you can come camping (1) …… us next weekend!

We're going to a campsite next to a lake. It's about two hours from here (2) …… car. My dad is going to drive us there on Saturday morning.

You don't need to bring a tent because we've got a big one. But please bring a sleeping bag and some warm clothes. It can be very cold at night, (3) …… in the summer.

There are lots of things to do there. You can swim in the lake, go fishing or walk in the forest. Last year I saw (4) …… deer near our tent! I hope we see one again.

Can you tell me (5) …… there is any food you don't eat? My mum wants to plan the meals.

See you on Saturday. We (6) …… pick you up at eight o'clock.

Leo"""

p5 = part("reading", 5, "Open cloze — Camping trip",
    "Read the email below and write the missing words. Write ONE word for each gap.",
    {"expected_count": 6, "question_type_hint": "open_cloze", "base_text": CAMPING},
    [
        open_q(1, "gap 1 — preposition", "with"),
        open_q(2, "gap 2 — preposition (transport)", "by"),
        open_q(3, "gap 3 — adverb", "even"),
        open_q(4, "gap 4 — article", "a"),
        open_q(5, "gap 5 — conjunction", "if|whether"),
        open_q(6, "gap 6 — modal / future", "will|can|could|shall|'ll"),
    ])

p6 = part("writing", 6, "Writing 1 — Guided email",
    "You are going to write an email to your English friend, Sam. Read the message from Sam and the notes you have made. Write an email to Sam using all the notes.",
    {"expected_count": 1, "question_type_hint": "writing_task"},
    [writing(1,
        "From: Sam — Subject: Weekend in the countryside\r\n\r\nHi! I'm going to spend next weekend in the countryside with my family. Do you like going to the countryside? What do you usually do there? What should I take with me?\r\n\r\nSam\r\n\r\nWrite an email to Sam using ALL the notes below.",
        {"notes": ["Say if you like the countryside", "What you usually do there", "Tell Sam what to take"],
         "task_type": "email", "word_count_min": 25, "word_count_max": 40},
        points=15)],
    time_minutes=15)

p7 = part("writing", 7, "Writing 2 — Story",
    "Your English teacher has asked you to write a story. Your story must begin with the sentence below. Write your story in about 35 words.",
    {"expected_count": 1, "question_type_hint": "writing_task"},
    [writing(1,
        "Write a short story that begins with the sentence: \"When we opened the tent in the morning, there was snow everywhere.\"",
        {"task_type": "story", "word_count_min": 30, "word_count_max": 45,
         "opening_sentence": "When we opened the tent in the morning, there was snow everywhere."},
        points=15)],
    time_minutes=15)

DOC = {"exam": EXAM, "parts": [p1, p2, p3, p4, p5, p6, p7], "kwt_range": (0, 0)}
EXPECTED = [(6, "multiple_choice"), (7, "multiple_matching"), (5, "multiple_choice"),
            (6, "multiple_choice_cloze"), (6, "open_cloze"), (1, "writing_task"), (1, "writing_task")]
