-- 065 · Quita «rúbrica oficial» de las instrucciones del Writing (regla de marca)
-- y aclara quién corrige: el profesor en una academia, la IA si el alumno va por libre.
CREATE OR REPLACE FUNCTION public._acertlio_create_papers_for_exam(p_exam_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  ex             record;
  p_rw_id        uuid;
  p_reading_id   uuid;
  p_writing_id   uuid;
  reading_dur    int;
  writing_dur    int;
  listening_dur  int;
  rw_dur         int;
  reading_code   text;
  reading_title  text;
begin
  -- Solo si el examen existe y NO tiene papers todavía
  select id, level, title
    into ex
    from exams
    where id = p_exam_id
      and not exists (select 1 from exam_papers where exam_id = p_exam_id);

  if not found then
    return; -- El examen no existe o ya tiene papers
  end if;

  -- ─── Parámetros según nivel ─────────────────────────────
  if ex.level = 'A2' then
    rw_dur := 60;
    listening_dur := 30;
  elsif ex.level = 'B1' then
    reading_dur := 45;
    writing_dur := 45;
    listening_dur := 35;
    reading_code := 'reading';
    reading_title := 'Reading';
  elsif ex.level = 'B2' then
    reading_dur := 75;
    writing_dur := 80;
    listening_dur := 40;
    reading_code := 'reading_use_english';
    reading_title := 'Reading & Use of English';
  elsif ex.level in ('C1', 'C2') then
    reading_dur := 90;
    writing_dur := 90;
    listening_dur := 40;
    reading_code := 'reading_use_english';
    reading_title := 'Reading & Use of English';
  else
    return; -- Nivel desconocido
  end if;


  -- ═════════════════════════════════════════════════
  -- CASO A2: 1 paper R&W + Listening
  -- ═════════════════════════════════════════════════
  if ex.level = 'A2' then

    insert into exam_papers (
      exam_id, code, title, short_description, duration_minutes,
      order_index, is_available, instructions
    ) values (
      ex.id, 'reading_writing', 'Reading & Writing',
      'Textos, señales, preguntas de opción múltiple y dos tareas de expresión escrita.',
      rw_dur, 0, true,
      E'## Reading & Writing\n\nEste paper combina Reading y Writing en una sola sesión de 60 minutos.\n\n**Reading** (aprox. 30 min): 7 partes con textos cortos y largos, preguntas de opción múltiple, matching y huecos.\n\n**Writing** (aprox. 30 min): 2 tareas de expresión escrita.\n\n**Instrucciones**\n- Puedes navegar libremente entre las partes.\n- Puedes marcar preguntas para revisarlas después.\n- El timer se pausa si cierras el navegador y continúa al volver.\n- Cuando pulses **Start**, el timer arrancará y no podrás detenerlo.'
    )
    returning id into p_rw_id;

    insert into exam_papers (
      exam_id, code, title, short_description, duration_minutes,
      order_index, unlocks_after_paper_id, is_available, unavailable_reason,
      instructions
    ) values (
      ex.id, 'listening', 'Listening',
      'Escucha grabaciones y responde preguntas.',
      listening_dur, 1, p_rw_id, false, 'Próximamente',
      E'## Listening\n\nEste paper aún no está disponible. Estamos preparando los audios.'
    );

    update exam_parts
      set paper_id = p_rw_id
      where exam_id = ex.id and skill in ('reading', 'writing');


  -- ═════════════════════════════════════════════════
  -- CASO B1/B2/C1/C2: 3 papers separados
  -- ═════════════════════════════════════════════════
  else

    -- Paper 1: Reading (o Reading & Use of English)
    insert into exam_papers (
      exam_id, code, title, short_description, duration_minutes,
      order_index, is_available, instructions
    ) values (
      ex.id, reading_code, reading_title,
      case
        when reading_code = 'reading' then 'Textos cortos y largos, matching, huecos y opción múltiple.'
        else 'Textos, uso del inglés, huecos, transformación de palabras y opción múltiple.'
      end,
      reading_dur, 0, true,
      format(
        E'## %s\n\nDuración: %s minutos.\n\n**Instrucciones**\n- Puedes navegar libremente entre las partes.\n- Puedes marcar preguntas para revisarlas después.\n- El timer se pausa si cierras el navegador y continúa al volver.\n- Cuando pulses **Start**, el timer arrancará y no podrás detenerlo.\n- El paper se cerrará automáticamente cuando se acabe el tiempo.',
        reading_title, reading_dur
      )
    )
    returning id into p_reading_id;

    -- Paper 2: Writing (bloqueado hasta terminar Reading)
    insert into exam_papers (
      exam_id, code, title, short_description, duration_minutes,
      order_index, unlocks_after_paper_id, is_available, instructions
    ) values (
      ex.id, 'writing', 'Writing',
      'Dos tareas de expresión escrita, corregidas con los criterios públicos de Cambridge.',
      writing_dur, 1, p_reading_id, true,
      format(
        E'## Writing\n\nDuración: %s minutos.\n\nDos tareas de expresión escrita. La primera es obligatoria; en la segunda puedes elegir entre varias opciones.\n\n**Instrucciones**\n- Puedes navegar libremente entre las dos tareas.\n- Tu escrito se corrige con los 4 criterios públicos de evaluación de Cambridge: en una academia lo corrige tu profesor, y si te preparas por tu cuenta, la IA.\n- El timer se pausa si cierras el navegador y continúa al volver.\n- Cuando pulses **Start**, el timer arrancará y no podrás detenerlo.',
        writing_dur
      )
    )
    returning id into p_writing_id;

    -- Paper 3: Listening (bloqueado + no disponible)
    insert into exam_papers (
      exam_id, code, title, short_description, duration_minutes,
      order_index, unlocks_after_paper_id, is_available, unavailable_reason,
      instructions
    ) values (
      ex.id, 'listening', 'Listening',
      'Escucha grabaciones y responde preguntas.',
      listening_dur, 2, p_writing_id, false, 'Próximamente',
      E'## Listening\n\nEste paper aún no está disponible. Estamos preparando los audios.'
    );

    -- Asignar exam_parts según skill
    update exam_parts
      set paper_id = p_reading_id
      where exam_id = ex.id and skill in ('reading', 'use_of_english');

    update exam_parts
      set paper_id = p_writing_id
      where exam_id = ex.id and skill = 'writing';

  end if;

  raise notice 'Papers creados para: % (nivel %)', ex.title, ex.level;
end;
$function$
;

update public.exam_papers
set instructions = replace(instructions, '- Tu profesor corregirá tu escrito con la rúbrica oficial Cambridge.',
      '- Tu escrito se corrige con los 4 criterios públicos de evaluación de Cambridge: en una academia lo corrige tu profesor, y si te preparas por tu cuenta, la IA.'),
    short_description = replace(short_description, 'Dos tareas de expresión escrita corregidas por tu profesor.',
      'Dos tareas de expresión escrita, corregidas con los criterios públicos de Cambridge.')
where code = 'writing';
