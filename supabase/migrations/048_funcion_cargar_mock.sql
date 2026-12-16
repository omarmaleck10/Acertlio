-- ACERTLIO — Función interna para cargar mocks desde un documento JSON.
-- Solo la puede ejecutar el propietario de la base de datos (no anon ni authenticated).

create or replace function _acertlio_load_mock(doc jsonb) returns uuid
language plpgsql set search_path = public, pg_temp as $fn$
declare
  ex_id uuid; prt jsonb; q jsonb; v_part_id uuid; v_q_id uuid; pi int := 0;
begin
  if exists (
    select 1 from exams
     where level = (doc->'exam'->>'level')::cambridge_level
       and mock_number = (doc->'exam'->>'mock_number')::int
  ) then
    raise exception 'Ya existe un mock % nº %', doc->'exam'->>'level', doc->'exam'->>'mock_number';
  end if;

  insert into exams (title, level, mock_number, description, total_time_minutes, is_published, version)
  values (
    doc->'exam'->>'title',
    (doc->'exam'->>'level')::cambridge_level,
    (doc->'exam'->>'mock_number')::int,
    doc->'exam'->>'description',
    (doc->'exam'->>'total_time_minutes')::int,
    true, 1
  ) returning id into ex_id;

  for prt in select value from jsonb_array_elements(doc->'parts') loop
    insert into exam_parts (exam_id, skill, part_number, title, instructions, time_minutes, order_index, settings)
    values (
      ex_id,
      (prt->>'skill')::exam_skill,
      (prt->>'part_number')::int,
      prt->>'title',
      prt->>'instructions',
      nullif(prt->>'time_minutes', '')::int,
      pi,
      prt->'settings'
    ) returning id into v_part_id;
    pi := pi + 1;

    for q in select value from jsonb_array_elements(prt->'questions') loop
      insert into questions (part_id, question_number, question_type, stem, context, correct_answer, points, order_index)
      values (
        v_part_id,
        (q->>'number')::int,
        (q->>'type')::question_type,
        q->>'stem',
        coalesce(q->'context', '{}'::jsonb),
        q->>'correct',
        (q->>'points')::numeric,
        (q->>'number')::int - 1
      ) returning id into v_q_id;

      if q ? 'options' then
        insert into question_options (question_id, letter, text, is_correct, order_index)
        select v_q_id, o->>'letter', o->>'text', (o->>'letter') = (q->>'correct'), (ord - 1)::int
          from jsonb_array_elements(q->'options') with ordinality as t(o, ord);
      end if;
    end loop;
  end loop;

  return ex_id;
end;
$fn$;

revoke all on function _acertlio_load_mock(jsonb) from public, anon, authenticated;
