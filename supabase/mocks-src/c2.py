from common import *

EXAM = {
    "title": "C2 Proficiency Mock 02 — Memory and the past",
    "level": "C2",
    "mock_number": 2,
    "description": "Segundo mock C2 Proficiency. Tema: memoria y pasado — fiabilidad de los recuerdos, archivos digitales, nostalgia política, aniversarios, historia familiar en archivos, escribir memorias. Reading and Use of English (90 min · 53 preguntas · 7 parts) + Writing (90 min · 2 tareas). Contenido 100% original.",
    "total_time_minutes": 180,
}

MEMORY = """The unreliable archive of memory

It is a curious feature of human memory that the recollections we hold with the greatest conviction are not necessarily those that are most accurate. Psychologists have long (1) ____ to terms with this paradox, but its full implications have only recently begun to (2) ____ home. Experiments in which participants are asked to recall vivid public events — where they were, whom they were with — have repeatedly shown that such memories drift considerably over time, even as the confidence with which they are held remains (3) ____ undiminished.

What makes these findings unsettling is not merely that memory is fallible; that much has been common knowledge for centuries. It is rather that the process of distortion appears to be largely invisible to the person concerned. Each time a memory is recalled, it is, in a sense, rebuilt, and the new version quietly takes the (4) ____ of the old. There is no internal record against which the reconstruction can be checked, and so the errors that (5) ____ in go unnoticed.

None of this means that memory is worthless as a (6) ____ to the past. Most of what we remember is broadly correct, and the gist of significant events tends to survive even when the details do not. But it does suggest that we would do well to hold our own recollections a little more lightly, particularly when they are (7) ____ to settle a dispute. The person who insists that they remember exactly what was said at a meeting ten years ago may be entirely sincere and entirely mistaken — and there is rarely any way of telling which is which without independent evidence to (8) ____ back on."""

p1 = part("reading", 1, "Multiple choice cloze — The unreliable archive of memory",
    "For questions 1-8, read the text below and decide which answer (A, B, C or D) best fits each gap.",
    {"expected_count": 8, "question_type_hint": "multiple_choice_cloze", "base_text": MEMORY},
    [
        mc_cloze(1, "Gap 1", "B", ["got", "come", "brought", "arrived"]),
        mc_cloze(2, "Gap 2", "C", ["land", "fall", "hit", "arrive"]),
        mc_cloze(3, "Gap 3", "A", ["largely", "greatly", "highly", "widely"]),
        mc_cloze(4, "Gap 4", "D", ["role", "part", "position", "place"]),
        mc_cloze(5, "Gap 5", "B", ["crawl", "creep", "slide", "drift"]),
        mc_cloze(6, "Gap 6", "D", ["lead", "pointer", "direction", "guide"]),
        mc_cloze(7, "Gap 7", "C", ["convened", "evoked", "invoked", "provoked"]),
        mc_cloze(8, "Gap 8", "D", ["lean", "draw", "count", "fall"]),
    ])

KEEP = """Why we keep everything

Archivists face a dilemma that grows more acute with every passing year. In the days when records were written on paper, the sheer physical cost of storage imposed a natural limit on what could be kept: decisions had to be made, and much was thrown away. Today, (9) ____ that almost everything is created digitally and storage costs next to nothing, the temptation is simply to keep it all.

This might seem, at first glance, to be an unqualified good. (10) ____ would want to destroy evidence that future historians might find valuable? Yet the archivists I spoke to were far from convinced. An archive that contains everything is, in practical terms, almost as unhelpful as one that contains nothing, (11) ____ the material is organised in such a way that it can actually be found and understood.

There is a further, less obvious difficulty. Digital files are considerably more fragile than they appear. Formats become obsolete, software ceases to be supported, and data that was perfectly legible a decade ago may now be all (12) ____ impossible to open. Preserving digital material, far (13) ____ being a matter of simply saving it, requires constant and costly attention.

Faced (14) ____ these problems, some archivists have begun to argue for a return to selective preservation — not out of nostalgia for the paper era, but in recognition of the fact that choosing what to keep is (15) ____ much a part of the archivist's job as keeping it. As one of them put it to me, 'The historians of the future will not thank us for leaving them a haystack with no indication of where the needles (16) ____ be.'"""

p2 = part("reading", 2, "Open cloze — Why we keep everything",
    "For questions 9-16, read the text below and think of the word which best fits each gap. Use only ONE word in each gap.",
    {"expected_count": 8, "question_type_hint": "open_cloze", "base_text": KEEP},
    [
        open_q(9, "Gap 9", "now"),
        open_q(10, "Gap 10", "who"),
        open_q(11, "Gap 11", "unless"),
        open_q(12, "Gap 12", "but"),
        open_q(13, "Gap 13", "from"),
        open_q(14, "Gap 14", "with"),
        open_q(15, "Gap 15", "as"),
        open_q(16, "Gap 16", "might|may|could|would|will|should"),
    ])

NOSTALGIA = """The politics of nostalgia

Nostalgia was once regarded as a medical condition. Seventeenth-century physicians described it as a potentially fatal illness afflicting soldiers and sailors far from home, and for much of the following two centuries it retained an air of something faintly (17) ____ [HEALTH]. Only relatively recently have psychologists begun to argue that a degree of nostalgia may in fact be beneficial, providing a sense of continuity and meaning in the face of (18) ____ [PRECEDENT] change.

The political uses of nostalgia, however, are rather more (19) ____ [PROBLEM]. Appeals to a lost golden age have a long and (20) ____ [HONOUR] history, and they share a characteristic tendency to (21) ____ [SIMPLE] the past, stripping it of the conflicts and hardships that those who lived through it would have recognised all too well.

What makes such appeals so persuasive is their (22) ____ [EMOTION] force. Arguments based on statistics can be countered with other statistics; a sense of loss is altogether harder to refute. Historians who point out that the past was not, in fact, as harmonious as it is portrayed are frequently accused of a kind of (23) ____ [PATRIOT] disloyalty, as though accuracy were itself a form of betrayal.

None of this means that nostalgia should be dismissed out of hand. But a healthy relationship with the past requires a (24) ____ [WILLING] to see it whole — its achievements and its injustices alike."""

p3 = part("reading", 3, "Word formation — The politics of nostalgia",
    "For questions 17-24, read the text below. Use the word given in capitals at the end of some of the lines to form a word that fits in the gap in the same line.",
    {"expected_count": 8, "question_type_hint": "word_formation", "base_text": NOSTALGIA},
    [
        word_form(17, "HEALTH", "unhealthy"),
        word_form(18, "PRECEDENT", "unprecedented"),
        word_form(19, "PROBLEM", "problematic"),
        word_form(20, "HONOUR", "dishonourable|dishonorable"),
        word_form(21, "SIMPLE", "oversimplify|simplify"),
        word_form(22, "EMOTION", "emotional"),
        word_form(23, "PATRIOT", "unpatriotic"),
        word_form(24, "WILLING", "willingness"),
    ])

p4 = part("reading", 4, "Key word transformations",
    "For questions 25-30, complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between THREE and EIGHT words, including the word given.",
    {"expected_count": 6, "question_type_hint": "key_word_transformation", "points_per_question": 2},
    [
        kwt(25, "I had no idea that the letters still existed.", "aware", "Little",
            "that the letters still existed.", "was I aware"),
        kwt(26, "There was widespread public anger when the museum decided to close its archive.", "storm",
            "The museum's decision to close its archive", "of public protest.",
            "provoked a storm|caused a storm|sparked a storm|unleashed a storm|was met with a storm|met with a storm|led to a storm|gave rise to a storm"),
        kwt(27, "It's possible that the diary was written much later than people think.", "may", "The diary",
            "much later than people think.", "may have been written"),
        kwt(28, "As soon as the documents were released, journalists began examining them.", "sooner", "No",
            "than journalists began examining them.",
            "sooner had the documents been released|sooner were the documents released"),
        kwt(29, "Historians do not all agree about what caused the fire.", "divided", "Opinion among historians",
            "the cause of the fire.",
            "is divided as to|is divided over|is divided about|is divided on|remains divided as to|remains divided over|remains divided on|remains divided about"),
        kwt(30, "She only agreed to be interviewed because her name would not be published.", "condition",
            "She agreed to be interviewed", "name was not published.",
            "on condition that her|on the condition that her|only on condition that her|only on the condition that her"),
    ])

MARSH = """The historian who distrusts anniversaries

There is a particular kind of telephone call that Professor Helena Marsh has learned to dread. It usually comes about eighteen months before some significant anniversary — a war, a revolution, the birth of a famous writer — and it is invariably from a television producer, a newspaper editor or the organiser of a public commemoration, asking whether she would be willing to contribute. 'They always sound so delighted to have found me,' she says, 'and I always end up disappointing them.'

Marsh, who has spent most of her career studying the way societies remember their pasts, is not opposed to commemoration as such. What troubles her is the peculiar distortion that anniversaries seem to introduce into public understanding of history. 'An anniversary takes a single date and invests it with enormous significance,' she explains. 'But history rarely happens on a single date. The events we commemorate were usually the culmination of processes that unfolded over years, and their consequences took decades to work themselves out. By focusing on the day itself, we lose sight of almost everything that made it matter.'

She is equally wary of the tendency of anniversaries to produce a single, agreed story. Commemorations, by their nature, require a degree of consensus: a ceremony cannot easily accommodate competing interpretations of the event it marks. The result, in her view, is that the messier and more contested aspects of the past are quietly set aside in favour of a version that everyone can comfortably endorse. 'Commemoration is very good at producing a sense of unity,' she says. 'It is much less good at producing understanding, and the two are often in tension.'

None of this, Marsh insists, is an argument for historians to retreat from public life. On the contrary, she believes that academics have a responsibility to engage with the wider public, and she is openly critical of colleagues who regard popular history as beneath them. Her objection is to the terms on which that engagement usually takes place. 'What I'm generally asked for is a soundbite that confirms what the programme has already decided to say,' she says. 'I'm happy to talk for as long as anyone likes about what actually happened. I'm less happy to lend my name to a story I think is misleading.'

This stance has not always made her popular. A former colleague, who asked not to be named, described her as 'admirably principled and occasionally exhausting', and Marsh herself acknowledges that her refusals have sometimes been interpreted as arrogance. She is aware, too, of a certain irony in her position: her reputation as a sceptic of commemoration has made her one of the most frequently invited historians in the country, as producers seek out a dissenting voice to give their programmes an appearance of balance. 'I have become,' she says with a wry smile, 'the official representative of the unofficial view.'

Her current project, a study of how a single provincial town has remembered a nineteenth-century industrial disaster, is in some ways an attempt to show what a different approach might look like. Rather than focusing on the anniversary commemorations themselves, she has spent three years examining the private ways in which the disaster was remembered — in family stories, in the names given to children, in the decisions of local people about where to live and work. What has emerged, she says, is a picture far richer and more ambivalent than any public ceremony could convey.

'People assume that forgetting is the opposite of remembering,' she says. 'But in practice the two are bound up with each other. Every act of commemoration involves choosing what to leave out, and the choices we make tell us at least as much about ourselves as about the past. If I've learned anything from this work, it's that the question of what a society chooses not to remember is just as interesting as the question of what it does.'"""

p5 = part("reading", 5, "Long text — The historian who distrusts anniversaries",
    "You are going to read an article about a historian. For questions 31-36, choose the answer (A, B, C or D) which you think fits best according to the text.",
    {"expected_count": 6, "question_type_hint": "multiple_choice", "reading_text": MARSH},
    [
        mc(31, "Why does Marsh say that she 'always ends up disappointing' the people who call her?", "B", [
            "She is usually too busy to accept their invitations.",
            "She is unwilling to provide what they are hoping for.",
            "She knows too little about the events being commemorated.",
            "She disapproves of public interest in history.",
        ]),
        mc(32, "What is Marsh's main objection to anniversaries in the second paragraph?", "C", [
            "They encourage people to forget less important dates.",
            "They lead to events being commemorated too frequently.",
            "They obscure the longer processes that give events their importance.",
            "They reflect a lack of serious interest in the past.",
        ]),
        mc(33, "According to Marsh, the need for consensus in commemorations", "B", [
            "helps to bring divided communities together.",
            "results in a simplified version of events.",
            "is a relatively recent development.",
            "is often imposed by political authorities.",
        ]),
        mc(34, "What does the fourth paragraph reveal about Marsh's attitude to public engagement?", "C", [
            "She believes historians should avoid working with the media.",
            "She feels that popular history is generally of poor quality.",
            "She supports it in principle but objects to the way it is usually conducted.",
            "She is prepared to take part only if she controls the final programme.",
        ]),
        mc(35, "What irony does Marsh acknowledge about her own situation?", "A", [
            "Her scepticism has made her more, not less, in demand.",
            "Her colleagues admire her more than the public does.",
            "She has become known for opinions she does not actually hold.",
            "Her refusals have damaged her academic reputation.",
        ]),
        mc(36, "What has Marsh's current research led her to conclude?", "D", [
            "Public ceremonies are an unreliable source of historical information.",
            "Private memories of the disaster contradict the official accounts.",
            "Family stories tend to be more accurate than written records.",
            "What a community chooses to forget is as revealing as what it remembers.",
        ]),
    ])

GRANDFATHER = """In search of a great-grandfather

When I began researching my family history, I assumed it would be a relatively straightforward matter of filling in names and dates. My mother had always spoken vaguely of a great-grandfather who had 'come from somewhere in the north' and 'worked on the railways', and I imagined that a few weeks with online records would be enough to turn these fragments into a coherent story.

(37) ____

The first surprise was how quickly the trail went cold. Census records placed my great-grandfather in a small town in the north-east in 1901, working as a railway porter, but in the census taken ten years later he had vanished entirely. There was no death record, no record of emigration, and no trace of him in any of the neighbouring towns.

(38) ____

It was at this point that I realised I would have to go beyond the digitised records and visit the archives in person. The county record office occupies a dreary modern building on the edge of a ring road, and I confess my heart sank a little when I first saw it. Inside, however, I found a team of archivists whose patience and expertise were, quite simply, extraordinary.

(39) ____

Among the papers she brought me was a ledger from the railway company's staff office, recording disciplinary matters among its employees. It was here, in faded copperplate handwriting, that I found my great-grandfather's name once again — dismissed in the spring of 1906 for 'conduct unbecoming', with no further explanation.

(40) ____

Over the following months, piece by piece, a picture emerged. A local newspaper report described a strike at the town's railway yard that same spring, and listed several porters who had been identified as its organisers. My great-grandfather was among them. A later letter, preserved in a union archive two hundred miles away, revealed that he had moved south in search of work under a slightly altered surname.

(41) ____

I have often wondered why this story was never passed down. My mother's family were not, as far as I know, ashamed of their trade-union connections; if anything, they were rather proud of them. Perhaps the details were simply lost, as details so often are, in the transmission from one generation to the next.

(42) ____

What strikes me most, looking back, is how much of the story depended on documents that nobody had thought worth preserving for their own sake. The disciplinary ledger, the local newspaper, the union correspondence — none of these was created with posterity in mind. They survived largely by chance, kept by institutions that happened not to throw things away.

(43) ____"""

p6 = part("reading", 6, "Gapped text — In search of a great-grandfather",
    "You are going to read an article about researching family history. Seven paragraphs have been removed from the article. Choose from paragraphs A-H the one which fits each gap (37-43). There is one extra paragraph which you do not need to use.",
    {"expected_count": 7, "question_type_hint": "multiple_matching", "base_text": GRANDFATHER, "matching_options": opts_list([
        ("A", "The archivist assigned to help me, a quietly spoken woman in her sixties, listened to my story without interrupting, then disappeared into the stacks for almost an hour. When she returned, she was pushing a trolley laden with boxes."),
        ("B", "It was, I would later learn, the key to everything that followed — though at the time it seemed only to deepen the mystery. What conduct? And why had a man dismissed from his job apparently vanished from the official record altogether?"),
        ("C", "I could not have been more wrong. What began as a hobby to fill the long evenings of a cold winter turned into a three-year obsession, and took me to places — both literal and metaphorical — that I had never expected to visit."),
        ("D", "It is a sobering thought that, had any of those institutions been a little more efficient in clearing out their storerooms, my great-grandfather would have remained a name in a single census return. I have not looked at an old box of papers in quite the same way since."),
        ("E", "That change of name explained why the trail had gone cold. Under it, he married, raised five children and worked for nearly thirty years in a London goods yard, eventually becoming a respected figure in the union he had once risked so much to support."),
        ("F", "For several weeks I tried every search I could think of, without success. Friends who had done similar research suggested that he had probably died in a workhouse or emigrated under a false name, and that I should accept that some questions have no answer."),
        ("G", "Or perhaps, as my mother suggested when I finally told her what I had found, it was simply that nobody had ever thought to ask. 'He was just Grandad,' she said. 'He didn't talk about the past, and we didn't think to wonder about it.'"),
        ("H", "The record office has since digitised a large part of its railway collection, which can now be consulted online from anywhere in the world."),
    ])},
    [gap(37, "C"), gap(38, "F"), gap(39, "A"), gap(40, "B"), gap(41, "E"), gap(42, "G"), gap(43, "D")])

MEMOIR = """Four writers on the memoir

A. LUCIA FERRANTE-HOLT, novelist
When I began writing about my childhood, I assumed the difficult part would be deciding what to include. In fact, the hardest thing was accepting how little I genuinely remembered. Whole years had reduced themselves to a handful of images, and I found myself constantly tempted to fill the gaps with plausible invention. In the end I decided to make the uncertainty itself part of the book, marking clearly where memory ended and conjecture began. Some readers found this frustrating; one reviewer complained that I seemed to spend more time doubting my recollections than describing them. But I could not, in good conscience, have written it any other way, and I have since received letters from readers who said the book helped them make peace with the unreliability of their own pasts.

B. GRAHAM OYELARAN, former diplomat
I kept a diary throughout my thirty years in the foreign service, and when I came to write my memoirs I imagined I would simply be transcribing it. What I had not anticipated was how often the diary would contradict my memory. On several occasions I discovered that conversations I recalled with complete clarity had either not taken place as I remembered them or, in one case, had involved an entirely different person. It was a humbling experience, and it made me considerably more sympathetic to the colleagues whose own memoirs I had privately dismissed as self-serving. We are all, it seems, the heroes of our own recollections, whether we intend to be or not.

C. SUNITA RAGHAVAN, poet
I resisted writing a memoir for many years, largely because I was wary of the genre's assumption that a life can be turned into a coherent story. My experience has never felt like a story to me; it has felt like a series of episodes with very little connecting them. When I finally agreed to write the book, I chose to arrange it as a collection of fragments, some only a few lines long, without any attempt to link them into a narrative. My publisher was nervous about this, and I understand why — it is not an easy book to sell. But I am convinced that it is more truthful than a conventional memoir would have been, precisely because it does not pretend to an order that was never there.

D. PATRICK DELACROIX, journalist
My memoir was, in a sense, a collaborative effort, although that is not how it appears on the cover. Before writing a word, I spent the best part of a year interviewing my siblings, old schoolfriends and former colleagues, and I quickly discovered that almost every significant event in my life was remembered differently by different people. Some of these discrepancies were trivial; others were not. I chose to include several of the conflicting accounts side by side, which some critics saw as a lack of nerve — an unwillingness to commit to my own version of events. I see it differently. I am no longer sure that my version has any special claim to be the true one, simply because it happens to be mine."""

p7 = part("reading", 7, "Multiple matching — Four writers on the memoir",
    "You are going to read an article in which four writers talk about writing a memoir. For questions 44-53, choose from the writers (A-D). The writers may be chosen more than once.",
    {"expected_count": 10, "question_type_hint": "multiple_matching", "base_text": MEMOIR, "matching_options": opts_list([
        ("A", "Lucia"), ("B", "Graham"), ("C", "Sunita"), ("D", "Patrick")])},
    [
        match(44, "Which writer was criticised for apparently lacking the courage to commit to a single account?", "D"),
        match(45, "Which writer found that a written record undermined their confidence in their own memory?", "B"),
        match(46, "Which writer acknowledges that their book may have limited commercial appeal?", "C"),
        match(47, "Which writer says that the experience changed their view of other people's accounts of the past?", "B"),
        match(48, "Which writer chose to distinguish openly between what they remembered and what they imagined?", "A"),
        match(49, "Which writer had long been reluctant to write a memoir at all?", "C"),
        match(50, "Which writer gathered other people's recollections before beginning to write?", "D"),
        match(51, "Which writer mentions the effect their book has had on some of its readers?", "A"),
        match(52, "Which writer suggests that giving a life a clear structure would be a form of distortion?", "C"),
        match(53, "Which writer questions whether their own perspective deserves priority over other people's?", "D"),
    ])

p8 = part("writing", 8, "Writing Part 1 — Essay",
    "You must answer this question. Read the two texts below and write an essay of 240-280 words in an appropriate style.",
    {"expected_count": 1, "question_type_hint": "writing_task"},
    [writing(54,
        "Read the two texts below. Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer. Write 240-280 words.",
        {"task_instruction": "Read both texts, then write an essay in 240-280 words that: (1) summarises the key points from each text, (2) evaluates those points against each other, and (3) offers your own conclusion. Use your own words as far as possible.",
         "task_type": "essay", "word_count_min": 240, "word_count_max": 280,
         "essay_question": "Should societies actively preserve and commemorate the most painful episodes in their history?",
         "source_texts": [
             {"title": "Text 1 — The duty to remember",
              "text": "A society that allows its darkest episodes to fade from public memory does a disservice both to those who suffered and to those who come after. Memorials, museums and days of remembrance are not exercises in self-punishment; they are a way of ensuring that hard-won lessons are not lost as the last witnesses die. The alternative is not neutral silence but a vacuum, and vacuums of this kind are rarely left empty for long. Where honest public memory is absent, myths and grievances tend to fill the space — often in forms far more dangerous than the truth they replace."},
             {"title": "Text 2 — The burden of the past",
              "text": "There is a point at which remembrance ceases to illuminate the past and begins instead to imprison the present. Communities that organise their public life around old injuries may find it difficult to imagine a shared future, particularly when the descendants of victims and perpetrators live side by side. This is not an argument for erasing history, which should be studied rigorously and taught honestly. It is an argument for distinguishing between historical understanding, which is always valuable, and ritual commemoration, which can harden old divisions into permanent identities."},
         ]})])

p9 = part("writing", 9, "Writing Part 2 — Article, letter, report or review",
    "Write an answer to ONE of the questions in this part. Write your answer in 280-320 words in an appropriate style.",
    {"expected_count": 1, "question_type_hint": "writing_task", "choice_required": True},
    [writing(55,
        "Choose ONE of the tasks (A, B or C) and write your answer in 280-320 words.",
        {"task_instruction": "You must choose ONE of the three options below.",
         "task_type": "article_letter_report_or_review", "word_count_min": 280, "word_count_max": 320,
         "choices": [
             {"letter": "A", "type": "article", "title": "Article for a cultural magazine",
              "prompt": "An international cultural magazine has invited readers to contribute to a series called 'Places that keep the past alive'. Write an article describing a place you know — a building, a street, a museum or a landscape — that gives visitors a genuine sense of the past. Explain what makes it effective and consider whether places of this kind risk presenting a misleading picture of history.\n\nWrite your article."},
             {"letter": "B", "type": "report", "title": "Report for a heritage committee",
              "prompt": "You are a member of a committee responsible for a small local history museum. Visitor numbers among people under thirty have fallen sharply over the past five years. The committee has asked you to write a report explaining the possible reasons for this decline and recommending practical measures to make the museum more attractive to younger visitors without compromising its educational purpose.\n\nWrite your report."},
             {"letter": "C", "type": "review", "title": "Review of a book, film or exhibition about the past",
              "prompt": "A website for readers of serious non-fiction has invited reviews of books, films or exhibitions that deal with the way we remember the past — personal, family or national memory. Write a review of one such work, explaining what it sets out to do, assessing how successfully it does so, and saying what it contributes to our understanding of memory.\n\nWrite your review."},
         ]})])

DOC = {"exam": EXAM, "parts": [p1, p2, p3, p4, p5, p6, p7, p8, p9], "kwt_range": (3, 8)}
EXPECTED = [(8, "multiple_choice_cloze"), (8, "open_cloze"), (8, "word_formation"), (6, "key_word_transformation"),
            (6, "multiple_choice"), (7, "multiple_matching"), (10, "multiple_matching"), (1, "writing_task"), (1, "writing_task")]
