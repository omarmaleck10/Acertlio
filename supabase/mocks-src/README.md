# Fuente de los mocks (desde A2-04 / B1-04 / B2-04 / C1-04 / C2-02)

Cada mock está escrito como datos en Python (`a2.py`, `b1.py`…), con el mismo formato que usa el simulador.

- `python3 build.py` valida todos los mocks y regenera los SQL en `../migrations/049…053`. Comprueba:
  - el número de preguntas y que las respuestas existan entre las opciones;
  - que cada hueco aparezca en el texto;
  - que no se repitan opciones en los gapped text;
  - el rango de palabras en las key word transformations.
- Para cargarlos se usa la función `_acertlio_load_mock(jsonb)` (migración 048). Solo la puede ejecutar el propietario de la base de datos.
- `fp.py` calcula una huella por parte para comprobar que lo cargado en Supabase coincide exactamente con la fuente.

Para crear un mock nuevo: copia el archivo del nivel, cambia `mock_number` y el contenido, ejecuta `build.py` y aplica el SQL generado.
