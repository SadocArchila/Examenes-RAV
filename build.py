from pathlib import Path
import zipfile,shutil,json
p=Path('/mnt/data/work21');s=Path('/mnt/data/index 3.html').read_text();s=s.replace('</body></html>','<script defer src="rav21.js"></script></body></html>');(p/'index.html').write_text(s)
shutil.copy('/mnt/data/firebase-bridge.js',p/'firebase-bridge.js')
(p/'firebase-config.js').write_text("// Copia aquí el firebase-config.js que ya funciona en tu web.\nexport const firebaseConfig={apiKey:'REEMPLAZAR',authDomain:'REEMPLAZAR',projectId:'REEMPLAZAR',appId:'REEMPLAZAR'};\nexport const ADMIN_UID='REEMPLAZAR_UID_ADMIN';\n")
(p/'rav21.js').write_text('''(()=>{'use strict';const main=document.querySelector('main');if(!main)return;const st=document.createElement('style');st.textContent='.rav21{max-width:950px;margin:16px auto;padding:16px;background:#fff;border:1px solid #a9d8d4;border-radius:16px}.rav21 button{margin:5px}.rav21 .keys{display:flex;flex-wrap:wrap;gap:4px}.rav21 .keys button{min-width:45px}.rav21 input{padding:10px;max-width:100%}.rav21[hidden]{display:none!important}';document.head.append(st);const entry=document.createElement('button');entry.textContent='🎹 Aula RAV 2.1';entry.type='button';entry.hidden=true;entry.style.cssText='display:block;margin:12px auto';const pane=document.createElement('section');pane.className='rav21';pane.hidden=true;pane.innerHTML='<h2>🌊 Aula Musical RAV 2.1</h2><p>Práctica musical, progreso y agenda personal sincronizados entre dispositivos.</p><button id="r21back">← Volver</button><div class="keys" id="r21keys"></div><button id="r21ear">🎧 Escuchar nota sorpresa</button><select id="r21guess"><option value="">Selecciona una nota</option></select><button id="r21check">Comprobar</button><h3>🥁 Metrónomo</h3><label>BPM <input id="r21bpm" type="number" min="40" max="220" value="80"></label><button id="r21metro">Iniciar / detener</button><h3>📊 Progreso e insignias</h3><p id="r21progress">Cargando...</p><h3>📅 Mi agenda</h3><input type="date" id="r21date"><input id="r21task" maxlength="100" placeholder="Actividad musical"><button id="r21add">Añadir</button><ul id="r21list"></ul><h3>📚 Ayuda musical</h3><p>Escala de Do mayor: Do Re Mi Fa Sol La Si. Una negra equivale a un pulso en 4/4.</p><p id="r21msg" role="status" aria-live="polite"></p>';main.after(entry,pane);const $=id=>document.getElementById(id),notes=['Do','Do♯','Re','Re♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'];let ctx,metro,secret=0,cloud=null,progress={correct:0},agenda=[];function msg(x){$('r21msg').textContent=x}function play(i,d=.3){try{ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=261.626*Math.pow(2,i/12);g.gain.value=.12;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)}catch(e){msg('El audio no está disponible')}}notes.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>play(i);$('r21keys').append(b);const opt=document.createElement('option');opt.value=i;opt.textContent=n;$('r21guess').append(opt)});$('r21ear').onclick=()=>{secret=Math.floor(Math.random()*12);play(secret)};$('r21check').onclick=()=>{if($('r21guess').value==='')return msg('Selecciona una nota');if(Number($('r21guess').value)===secret){progress.correct++;renderProgress();cloud?.saveProgress(progress);msg('¡Correcto!')}else msg('Inténtalo de nuevo')};function renderProgress(){$('r21progress').textContent='Aciertos: '+progress.correct+' · '+(progress.correct>=10?'🏆 Maestro del oído':progress.correct>=5?'🥈 Constancia':progress.correct>=1?'🎵 Primer logro':'Sin insignias todavía')}function renderAgenda(){$('r21list').replaceChildren();agenda.forEach((e,i)=>{const li=document.createElement('li');li.textContent=e.date+' · '+e.task+' ';const b=document.createElement('button');b.type='button';b.textContent='Eliminar';b.onclick=()=>{agenda.splice(i,1);renderAgenda();cloud?.saveAgenda(agenda)};li.append(b);$('r21list').append(li)})}$('r21add').onclick=()=>{const date=$('r21date').value,task=$('r21task').value.trim();if(!date||!task)return msg('Introduce fecha y actividad');agenda.push({date,task});agenda=agenda.slice(-50);renderAgenda();cloud?.saveAgenda(agenda);$('r21task').value=''};$('r21metro').onclick=()=>{if(metro){clearInterval(metro);metro=null;msg('Metrónomo detenido');return}const bpm=Math.min(220,Math.max(40,Number($('r21bpm').value)||80));$('r21bpm').value=bpm;play(12,.08);metro=setInterval(()=>play(12,.08),60000/bpm);msg('Metrónomo: '+bpm+' BPM')};function close(){if(metro){clearInterval(metro);metro=null}pane.hidden=true;main.hidden=false;entry.hidden=false}entry.onclick=()=>{main.hidden=true;entry.hidden=true;pane.hidden=false};$('r21back').onclick=close;window.rav21CloudReady=c=>{cloud=c;if(c){c.onProgress(x=>{progress=x||{correct:0};renderProgress()});c.onAgenda(x=>{agenda=Array.isArray(x)?x:[];renderAgenda()})}else{progress={correct:0};agenda=[];renderProgress();renderAgenda();close()}};const badge=$('badge');if(badge)new MutationObserver(()=>{const logged=!badge.classList.contains('hidden');if(pane.hidden)entry.hidden=!logged;if(!logged)close()}).observe(badge,{attributes:true,attributeFilter:['class']});})();''')
# add Firebase sync separate user-owned documents, no official grades touched
bridge=(p/'firebase-bridge.js').read_text()
bridge=bridge.replace("window.ravCloudReady?.(null,false);return", "window.rav21CloudReady?.(null);window.ravCloudReady?.(null,false);return")
bridge=bridge.replace("window.ravCloudReady?.(u,isAdmin);", """window.ravCloudReady?.(u,isAdmin);
 const personal=doc(db,'ravPractice',u.uid);const schedule=doc(db,'ravAgenda',u.uid);
 const sync={onProgress:fn=>unsub.push(onSnapshot(personal,d=>fn(d.exists()?d.data():{correct:0}),console.error)),onAgenda:fn=>unsub.push(onSnapshot(schedule,d=>fn(d.exists()?d.data().items:[]),console.error)),saveProgress:d=>setDoc(personal,{correct:Math.max(0,Math.min(999999,Number(d.correct)||0))}).catch(console.error),saveAgenda:items=>setDoc(schedule,{items:items.slice(-50)}).catch(console.error)};
 window.rav21CloudReady?.(sync);""")
(p/'firebase-bridge.js').write_text(bridge)
(p/'firestore-additions.rules').write_text('''// Añade ESTOS dos match dentro de match /databases/{database}/documents
// sin borrar las reglas existentes. Son datos de práctica, NO calificaciones oficiales.
match /ravPractice/{uid} {
 allow read: if request.auth != null && request.auth.uid == uid;
 allow create, update: if request.auth != null && request.auth.uid == uid && request.resource.data.keys().hasOnly(['correct']) && request.resource.data.correct is int && request.resource.data.correct >= 0 && request.resource.data.correct <= 999999;
 allow delete: if false;
}
match /ravAgenda/{uid} {
 allow read: if request.auth != null && request.auth.uid == uid;
 allow create, update: if request.auth != null && request.auth.uid == uid && request.resource.data.keys().hasOnly(['items']) && request.resource.data.items is list && request.resource.data.items.size() <= 50;
 allow delete: if false;
}
''')
(p/'README.md').write_text('''# Exámenes RAV 2.1 · actualización de pruebas

## Mejoras
- Aula de práctica con piano, oído y metrónomo.
- Progreso de práctica e insignias sincronizados en Firestore por UID.
- Agenda personal sincronizada en Firestore por UID.
- Conserva el código de la web original, sus diplomas y su sistema de exámenes.

## Para instalar
1. Haz copia de seguridad de tu web y datos. Prueba en una rama separada.
2. **Reemplaza el archivo de ejemplo `firebase-config.js` por el tuyo que ya funciona.** Nunca uses los valores REEMPLAZAR.
3. En Firestore Rules agrega los dos bloques de `firestore-additions.rules` dentro de la regla principal; no pegues ese fragmento como archivo completo.
4. Publica los archivos `index.html`, `firebase-bridge.js`, `rav21.js` y el resto de archivos PWA en la rama de pruebas.
5. Prueba con cuentas ficticias desde dos dispositivos.

## Limitaciones
- Las insignias son de práctica, no calificaciones oficiales; el usuario puede incrementar su progreso y no debe usarse como evaluación.
- La agenda sincronizada puede perder cambios si se edita simultáneamente desde varios dispositivos.
- **La seguridad de las calificaciones y respuestas del sistema original no se ha corregido**; siguen siendo necesarios cambios de modelo y corrección confiable en servidor.
- No se incluyen todavía notificaciones push, QR verificables, asistente IA ni backups automáticos.
- No se ha realizado prueba real contra Firebase. No sustituir la versión pública sin verificar.
''')
from PIL import Image
im=Image.open('/mnt/data/9527875C-CA98-4AB2-B958-7827D90A1998_1_105_c.jpeg').convert('RGB')
for n in (192,512):im.resize((n,n)).save(p/f'icon-{n}.png')
(p/'manifest.webmanifest').write_text(json.dumps({'name':'Exámenes RAV 2.1','short_name':'RAV','start_url':'./index.html','display':'standalone','theme_color':'#145d69','background_color':'#f1faf9','icons':[{'src':f'icon-{n}.png','sizes':f'{n}x{n}','type':'image/png'} for n in (192,512)]},ensure_ascii=False))
(p/'sw.js').write_text("self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));")
with zipfile.ZipFile('/mnt/data/Examenes_RAV_2_1_Sincronizacion_Practica.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in p.iterdir():
  if f.is_file() and f.name!='build.py':z.write(f,f.name)
print('built')
