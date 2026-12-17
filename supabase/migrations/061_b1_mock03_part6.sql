-- ACERTLIO — B1 Preliminary Mock 03: añade la Reading Part 6 (open cloze) que faltaba.
-- Idempotente: no hace nada si la parte ya existe.
do $$
declare
  v_exam uuid := '8342749e-c2a9-4564-ae1e-a8e5f04d4a8d';
  v_paper uuid;
  v_part uuid;
begin
  if exists (select 1 from exam_parts where exam_id = v_exam and skill = 'reading' and part_number = 6) then
    return;
  end if;

  select paper_id into v_paper
  from exam_parts where exam_id = v_exam and skill = 'reading' and part_number = 5;

  insert into exam_parts (exam_id, paper_id, skill, part_number, title, instructions, time_minutes, order_index, settings)
  values (
    v_exam, v_paper, 'reading', 6,
    'Open cloze — Learning to swim at thirty',
    'Read the text below and think of the word which best fits each gap. Use only one word in each gap.',
    null, 5,
    jsonb_build_object(
      'expected_count', 6,
      'question_type_hint', 'open_cloze',
      'base_text', E'Learning to swim at thirty\n\nI have always been a little afraid (27) ____ water. As a child, I never had swimming lessons, and by the time I was an adult I felt too embarrassed to ask anyone for help.\n\nLast year, my doctor told me that swimming would be good for my back, (28) ____ I finally decided to do something about it. I found a class for adult beginners at the sports centre near my office. There were only six people in the group, and most of them were even more nervous (29) ____ I was.\n\nOur teacher, Marta, was very patient. In the first lesson, she didn''t ask us to swim at all. Instead, we just stood in the shallow end and practised breathing (30) ____ our faces in the water. Slowly, week by week, we began to feel more comfortable.\n\nAfter two months, I was able to swim a whole length of the pool without stopping. I couldn''t believe it! Now I go swimming twice a week, and I have (31) ____ had any problems with my back since I started.\n\nMy only regret is that I waited (32) ____ long before taking the first step. If you have always wanted to learn something but feel it is too late, my advice is simple: just try.'
    )
  )
  returning id into v_part;

  insert into questions (part_id, question_number, question_type, stem, context, correct_answer, points, order_index) values
    (v_part, 27, 'open_cloze', 'Gap 27', '{}'::jsonb, 'of',         1, 26),
    (v_part, 28, 'open_cloze', 'Gap 28', '{}'::jsonb, 'so|and',     1, 27),
    (v_part, 29, 'open_cloze', 'Gap 29', '{}'::jsonb, 'than',       1, 28),
    (v_part, 30, 'open_cloze', 'Gap 30', '{}'::jsonb, 'with',       1, 29),
    (v_part, 31, 'open_cloze', 'Gap 31', '{}'::jsonb, 'not|never',  1, 30),
    (v_part, 32, 'open_cloze', 'Gap 32', '{}'::jsonb, 'so|too',     1, 31);
end $$;
