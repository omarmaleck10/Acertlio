# Genera los dos PDF para academias con la marca de Acertlio (A4).
import pathlib
D = pathlib.Path(__file__).parent
RD = (D / "rings_dark.svgfrag").read_text()
RM = (D / "rings_mint.svgfrag").read_text()

CSS = """
@font-face{font-family:Poppins;font-weight:500;src:url(poppins-latin-500-normal.woff2)}
@font-face{font-family:Poppins;font-weight:600;src:url(poppins-latin-600-normal.woff2)}
@font-face{font-family:Inter;font-weight:100 900;src:url(InterVariable.ttf)}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;color:#334155;font-size:10.5pt;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:18mm 18mm 22mm}
.page:last-child{page-break-after:auto}
h1,h2,h3,.d{font-family:Poppins,sans-serif;color:#071F44;font-weight:600;letter-spacing:-0.02em}
h1{font-size:34pt;line-height:1.04;letter-spacing:-0.035em}
h2{font-size:22pt;line-height:1.1;margin-bottom:5mm}
h3{font-size:12pt;line-height:1.25}
.lab{font-size:9pt;color:#334155;margin-bottom:4mm}.lab b{font-family:Poppins;color:#071F44}.lab i{color:#C9D5E3;font-style:normal;margin:0 2mm}
.navy{background:#071F44;color:rgba(255,255,255,.8)}.navy h1,.navy h2,.navy h3,.navy .d{color:#fff}
.mint{background:#1EC77A;color:#071F44}.soft{background:#E6F8EF}.paper{background:#F6F8FB}.n50{background:#EEF3FA}
.card{border-radius:6mm;padding:7mm}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm}
.pill{display:inline-block;border-radius:99px;padding:1.2mm 3.5mm;font-size:8.5pt}
.dot{display:inline-block;width:2mm;height:2mm;border-radius:50%;background:#1EC77A;margin-right:2mm;vertical-align:middle}
ul.ck{list-style:none}ul.ck li{padding-left:6mm;position:relative;margin:1.6mm 0}
ul.ck li:before{content:"";position:absolute;left:0;top:1.6mm;width:3mm;height:1.6mm;border-left:2px solid #1EC77A;border-bottom:2px solid #1EC77A;transform:rotate(-45deg)}
.foot{position:absolute;left:18mm;right:18mm;bottom:9mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#64748B}
.navy .foot{color:rgba(255,255,255,.5)}
.bg{position:absolute;inset:0;width:100%;height:100%}
table{width:100%;border-collapse:collapse;font-size:9.5pt}
td,th{padding:3mm 3.5mm;text-align:left;vertical-align:top;border-top:1px solid #E3EAF2}
th{font-weight:500;color:#334155;border-top:0}
.big{font-family:Poppins;font-weight:600;color:#071F44;letter-spacing:-0.04em}
.step{display:grid;grid-template-columns:11mm 1fr;gap:4mm;padding:4.2mm 0;border-top:1px solid #E3EAF2}
.step:first-child{border-top:0}
.num{width:11mm;height:11mm;border-radius:50%;background:#071F44;color:#fff;font-family:Poppins;font-weight:600;display:grid;place-items:center;font-size:10pt}
.path{font-size:8.5pt;color:#071F44;background:#EEF3FA;border-radius:2mm;padding:.6mm 2mm;display:inline-block;margin-top:1.5mm}
.line{border-bottom:1px solid rgba(7,31,68,.35);height:8mm}
small{font-size:8pt}
"""

def foot(n, total, dark=False, title="Acertlio para academias"):
    return f'<div class="foot"><span>{title} · acertlio.com</span><span>{n} / {total}</span></div>'

INDEP = ("Acertlio es una plataforma independiente de preparación. No está afiliada ni autorizada por "
         "Cambridge University Press &amp; Assessment. Los simulacros son contenido original con el formato de los exámenes Cambridge.")

# ─────────────────────────── Documento 1: dossier ───────────────────────────
dossier = f"""
<section class="page navy">
  <svg class="bg" viewBox="0 0 595 842" preserveAspectRatio="xMidYMid slice">{RD}</svg>
  <div style="position:relative">
    <img src="logo-acertlio-blanco.svg" style="height:9mm">
    <div style="margin-top:62mm">
      <span class="pill" style="border:1px solid rgba(255,255,255,.2);color:rgba(255,255,255,.8)"><span class="dot"></span>Para academias de idiomas</span>
      <h1 style="margin-top:7mm;font-size:40pt;max-width:150mm">Simulacros tipo Cambridge para tu academia.</h1>
      <p style="margin-top:7mm;font-size:13pt;max-width:135mm;line-height:1.5">
        Del A2 Key al C2 Proficiency, en el formato del examen por ordenador. Reading y Use of English
        se corrigen al instante, y el Writing recibe una primera corrección con IA que el profesor puede revisar.</p>
    </div>
    <div style="position:absolute;top:226mm;left:0;right:0;display:flex;gap:4mm">
      <span class="pill mint" style="font-weight:600">18 simulacros</span>
      <span class="pill mint" style="font-weight:600">250 ejercicios</span>
      <span class="pill mint" style="font-weight:600">Panel del profesor</span>
    </div>
  </div>
  <p class="foot" style="display:block;font-size:7pt;line-height:1.45">{INDEP}</p>
</section>

<section class="page">
  <p class="lab"><b>01</b><i>/</i>Qué incluye</p>
  <h2 style="max-width:150mm">Todo lo que necesitan tus alumnos para llegar al examen sin sorpresas.</h2>
  <div class="grid3" style="margin-top:8mm">
    <div class="card mint"><p style="font-size:9pt">Simulacros</p><p class="big" style="font-size:40pt;line-height:1.1">18</p>
      <p class="d" style="font-size:11pt;color:#071F44">completos</p><p style="margin-top:2mm;font-size:9pt">4 por nivel de A2 a C1 y 2 en C2.</p></div>
    <div class="card soft"><p style="font-size:9pt">Práctica</p><p class="big" style="font-size:40pt;line-height:1.1">250</p>
      <p class="d" style="font-size:11pt">ejercicios</p><p style="margin-top:2mm;font-size:9pt">50 por nivel, por partes del examen, con explicación en español.</p></div>
    <div class="card navy"><p style="font-size:9pt;color:rgba(255,255,255,.6)">Writing con IA</p><p class="big" style="font-size:40pt;line-height:1.1;color:#fff;white-space:nowrap">&lt;1&#8239;<span style="font-size:22pt">min</span></p>
      <p class="d" style="font-size:11pt">por corrección</p><p style="margin-top:2mm;font-size:9pt">Nota orientativa y feedback, que el profesor puede revisar.</p></div>
  </div>
  <div class="grid2" style="margin-top:4mm">
    <div class="card paper"><h3>Para los alumnos</h3><ul class="ck" style="margin-top:3mm">
      <li>El formato del examen por ordenador: reloj, preguntas marcadas y contador de palabras.</li>
      <li>Reading y Use of English corregidos al instante, con nota estimada en la Cambridge English Scale.</li>
      <li>Writing corregido con los 4 criterios públicos de evaluación de Cambridge: Content, Communicative Achievement, Organisation y Language.</li>
      <li>Explicaciones y feedback en español.</li></ul></div>
    <div class="card n50"><h3>Para profesores y dirección</h3><ul class="ck" style="margin-top:3mm">
      <li>Cada profesor ve sus grupos y sus alumnos.</li>
      <li>Asignaciones de un simulacro completo o de una parte, por grupo o por alumno.</li>
      <li>Aviso por email con cada Writing entregado y una propuesta de nota de la IA. Si el profesor no llega, la IA lo corrige.</li>
      <li>Informes por alumno y por grupo. La dirección ve toda la academia.</li></ul></div>
  </div>
  <div class="card" style="margin-top:4mm;border:1px solid #E3EAF2;display:flex;gap:8mm">
    <div style="flex:1"><h3>Datos alojados en la UE</h3><p style="margin-top:1.5mm;font-size:9.5pt">Base de datos en Frankfurt, cifrada en reposo y en tránsito. Cada academia solo ve sus datos. Tratamiento según el RGPD y la LOPDGDD.</p></div>
    <div style="flex:1"><h3>Qué no incluye todavía</h3><p style="margin-top:1.5mm;font-size:9.5pt">Listening y Speaking. Hoy los simulacros cubren Reading, Use of English y Writing.</p></div>
  </div>
  {foot(2,4)}
</section>

<section class="page">
  <p class="lab"><b>02</b><i>/</i>Cómo funciona</p>
  <h2>Cuatro pasos. Sin instalar nada.</h2>
  <div class="grid2" style="margin-top:6mm;grid-template-columns:1fr 1fr 1fr 1fr">
    {''.join(f'<div class="card {c}" style="padding:5.5mm"><p class="big" style="font-size:20pt;color:{nc}">{n}</p><h3 style="margin-top:3mm;font-size:10.5pt{";color:#fff" if c=="navy" else ""}">{t}</h3><p style="margin-top:1.5mm;font-size:8.5pt">{b}</p></div>'
      for c,nc,n,t,b in [
        ("navy","#1EC77A","01","Das de alta la academia","En unos minutos, desde la web. Sin tarjeta."),
        ("soft","#071F44","02","Invitas a profesores y alumnos","Por email, desde el panel. Cada uno crea su contraseña."),
        ("n50","#071F44","03","Los profesores asignan","Un simulacro o una parte, por grupo o a un alumno."),
        ("mint","#071F44","04","Ves los resultados","Notas al momento e informes por alumno y grupo.")])}
  </div>
  <p class="lab" style="margin-top:12mm"><b>03</b><i>/</i>Antes y después</p>
  <h2>El día a día del profesor.</h2>
  <table style="margin-top:2mm">
    <tr><th style="width:34%">Tarea</th><th>Sin Acertlio</th><th style="background:#071F44;color:#fff;border-radius:3mm 3mm 0 0">Con Acertlio</th></tr>
    {''.join(f'<tr><td style="color:#071F44;font-weight:500">{a}</td><td>{b}</td><td style="background:#EEF3FA;color:#071F44">{c}</td></tr>' for a,b,c in [
      ("Corregir un Writing de B2 First","15–20 minutos por texto","Primera corrección con IA en menos de un minuto; el profesor la revisa"),
      ("Preparar un simulacro completo","Buscar material, fotocopiar y cronometrar","18 simulacros de A2 a C2 y 250 ejercicios listos"),
      ("Ver el progreso de un alumno","Repasar el cuaderno o una hoja de cálculo","Un clic en el panel del profesor"),
      ("Practicar el examen por ordenador","Reservar el aula de informática","Cada alumno lo hace desde casa")])}
  </table>
  <div class="card mint" style="margin-top:8mm;display:flex;gap:8mm;align-items:center">
    <p class="big" style="font-size:44pt;white-space:nowrap">16 h</p>
    <p style="font-size:9.5pt"><b class="d" style="font-size:11pt">a la semana por profesor, solo corrigiendo Writings.</b><br>
    Ejemplo calculado: 4 grupos de 8 alumnos, 2 Writings por semana cada uno y unos 15 minutos por texto.</p>
  </div>
  {foot(3,4)}
</section>

<section class="page">
  <p class="lab"><b>04</b><i>/</i>Planes y precios</p>
  <h2>Precio cerrado por tramo de plazas.</h2>
  <p style="max-width:150mm">Cada plan incluye un número de plazas de alumno. Cuando un alumno termina el curso, su plaza se libera para otro. Sin permanencia. Con el pago anual pagas 10 mensualidades y tienes 12 meses.</p>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3.5mm;margin-top:7mm">
    {''.join(f'<div class="card {c}" style="padding:5.5mm"><h3{" style=color:#fff" if c=="navy" else ""}>{n}</h3><p style="font-size:8.5pt">{pl}</p><p class="big" style="font-size:20pt;margin-top:4mm{";color:#fff" if c=="navy" else ""}">{pre}{p}</p><p style="font-size:8pt">al mes + IVA</p><p style="font-size:8pt;margin-top:1mm">o {y}</p></div>'
      for c,n,pl,pre,p,y in [
        ("paper","Starter","20 plazas","","49,95 €","499,50 €/año + IVA"),
        ("navy","Pro","50 plazas","","89,95 €","899,50 €/año + IVA"),
        ("paper","Business","100 plazas","","149,95 €","1.499,50 €/año + IVA"),
        ("soft","Enterprise","Más de 100 plazas",'<span style="font-size:9pt;font-weight:500;margin-right:1.5mm">desde</span>',"250 €","precio anual a medida")])}
  </div>
  <p style="font-size:8.5pt;margin-top:2.5mm">Precios sin IVA (21 %). Prueba gratis de 14 días, sin tarjeta.</p>

  <div class="card navy" style="margin-top:9mm;position:relative;overflow:hidden">
    <span class="pill mint" style="font-weight:600">Programa de academias piloto</span>
    <h2 style="margin-top:4mm;font-size:18pt">Si has recibido una invitación personal, tu academia lo prueba gratis durante el periodo que indique (normalmente 2 meses).</h2>
    <ul class="ck" style="margin-top:3mm;color:rgba(255,255,255,.85)">
      <li>Sin tarjeta y sin compromiso.</li>
      <li>Unas dos semanas antes del final te escribimos para preguntarte si quieres seguir.</li>
      <li>Si no seguís, la cuenta se da de baja al terminar y no se cobra nada.</li></ul>
  </div>

  <div class="grid2" style="margin-top:6mm">
    <div class="card soft"><h3>Pide una demo de 30 minutos</h3><p style="margin-top:1.5mm;font-size:9.5pt">Por videollamada: el panel del profesor, la corrección con IA y cómo asignar simulacros.</p>
      <p class="d" style="margin-top:3mm;font-size:10.5pt">acertlio.com/contacto</p></div>
    <div class="card paper"><h3>Escríbenos</h3><p style="margin-top:1.5mm;font-size:9.5pt">Omar Maleck, fundador. Respondemos en un día laborable.</p>
      <p class="d" style="margin-top:3mm;font-size:10.5pt">hola@acertlio.com</p></div>
  </div>
  <p style="position:absolute;left:18mm;right:18mm;bottom:16mm;font-size:7pt;color:#64748B">{INDEP}</p>
  {foot(4,4)}
</section>
"""

# ─────────────────────────── Documento 2: guía de inicio ───────────────────────────
steps = [
  ("Activa la cuenta de la academia", "Abre el enlace de tu invitación, rellena el formulario y crea tu contraseña. Entrarás como director de la academia.", "acertlio.com/invitacion/tu-código"),
  ("Invita a tus profesores", "Escribe el email de cada profesor. Les llega un correo para crear su contraseña. Si no lo encuentran, que miren en spam.", "Panel de academia → Profesores → Invitar profesor"),
  ("Da de alta a tus alumnos", "Invita a cada alumno por email con su nivel. Cada alumno ocupa una plaza; cuando termina el curso, puedes liberarla.", "Panel de academia → Alumnos → Invitar alumno"),
  ("Crea los grupos", "Cada profesor crea sus grupos y añade a sus alumnos. El director también puede asignar alumnos a un profesor.", "Panel del profesor → Grupos → Crear grupo"),
  ("Asigna simulacros y ejercicios", "Un simulacro completo o solo una parte, a un grupo entero o a alumnos concretos. Los alumnos lo ven al entrar.", "Panel del profesor → Asignaciones → Crear nueva asignación"),
  ("Corrige los Writings", "Cuando un alumno entrega un Writing te llega un email. La IA deja una propuesta de nota que solo ves tú: guárdala tal cual o cámbiala. Si no lo corriges en el plazo de tu academia (48 h por defecto), se publica la corrección de la IA.", "Panel del profesor → Writings"),
  ("Sigue el progreso", "Notas por alumno, por parte del examen y por grupo. El director ve además el resumen de toda la academia.", "Estadísticas"),
]
step_html = "".join(
  f'<div class="step"><div class="num">{i+1}</div><div><h3>{t}</h3><p style="margin-top:1mm;font-size:9.5pt">{b}</p><span class="path">{p}</span></div></div>'
  for i,(t,b,p) in enumerate(steps))

guia = f"""
<section class="page" style="padding-top:0">
  <div class="navy" style="margin:0 -18mm;padding:16mm 18mm 12mm;position:relative;overflow:hidden">
    <svg class="bg" viewBox="0 0 595 230" preserveAspectRatio="xMidYMid slice" style="opacity:.9">{RD}</svg>
    <div style="position:relative">
      <img src="logo-acertlio-blanco.svg" style="height:7.5mm">
      <h1 style="margin-top:12mm;font-size:30pt">Guía de inicio para academias</h1>
      <p style="margin-top:3mm;font-size:12pt">De la invitación a tu primer simulacro asignado, en siete pasos.</p>
    </div>
  </div>
  <div class="card soft" style="margin-top:8mm">
    <p class="d" style="font-size:11pt">Tu invitación</p>
    <div style="display:grid;grid-template-columns:28mm 1fr;gap:2mm 4mm;margin-top:3mm;align-items:end;font-size:9.5pt">
      <span>Academia</span><div class="line"></div>
      <span>Enlace</span><div class="line" style="position:relative"><span style="position:absolute;bottom:1.5mm;color:#071F44">acertlio.com/invitacion/</span></div>
      <span>Gratis hasta</span><div class="line"></div>
    </div>
    <p style="margin-top:3mm;font-size:8.5pt">La invitación es personal y de un solo uso. No necesitas tarjeta.</p>
  </div>
  <p class="lab" style="margin-top:8mm"><b>Los primeros pasos</b></p>
  {''.join(f'<div class="step"><div class="num">{i+1}</div><div><h3>{t}</h3><p style="margin-top:1mm;font-size:9.5pt">{b}</p><span class="path">{p}</span></div></div>' for i,(t,b,p) in enumerate(steps[:3]))}
  {foot(1,2,title="Guía de inicio para academias")}
</section>

<section class="page">
  {''.join(f'<div class="step"><div class="num">{i+4}</div><div><h3>{t}</h3><p style="margin-top:1mm;font-size:9.5pt">{b}</p><span class="path">{p}</span></div></div>' for i,(t,b,p) in enumerate(steps[3:]))}
  <div class="grid2" style="margin-top:7mm">
    <div class="card navy"><h3>Cuando termine la prueba</h3>
      <p style="margin-top:2mm;font-size:9.5pt">Unas dos semanas antes te escribimos para preguntarte si queréis seguir, y otra vez 3 días antes.
      Para seguir, elige un plan en <b style="color:#fff">Panel de academia → Facturación</b>. Si no hacéis nada, la cuenta se da de baja al terminar y no se cobra nada.</p></div>
    <div class="card paper"><h3>Consejos para la primera semana</h3>
      <ul class="ck" style="margin-top:2mm;font-size:9.5pt">
        <li>Empieza con un grupo y una parte del examen, no con un simulacro entero.</li>
        <li>Revisa juntos en clase el primer Writing corregido.</li>
        <li>Elige el plazo para corregir los Writings en Panel de academia → Configuración.</li></ul></div>
  </div>
  <div class="card mint" style="margin-top:4mm;display:flex;justify-content:space-between;align-items:center">
    <div><h3>¿Dudas o algo no funciona?</h3><p style="font-size:9.5pt;margin-top:1mm">Escríbenos y te respondemos en un día laborable.</p></div>
    <p class="d" style="font-size:13pt">hola@acertlio.com</p>
  </div>
  <p style="margin-top:6mm;font-size:7pt;color:#64748B">{INDEP} Por ahora los simulacros no incluyen Listening ni Speaking.</p>
  {foot(2,2,title="Guía de inicio para academias")}
</section>
"""

for name, body, title in [("dossier", dossier, "Acertlio para academias"), ("guia", guia, "Guía de inicio para academias")]:
    (D / f"{name}.html").write_text(f'<!doctype html><html lang="es"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}</style></head><body>{body}</body></html>')
print("ok")
