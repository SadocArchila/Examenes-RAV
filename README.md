# Exámenes RAV 2.2 · actualización incremental para pruebas

Se mantiene el sitio original y el módulo 2.1. Se añade un panel de herramientas visible al iniciar sesión:
- Recordatorios **dentro de la página**, mostrando actividades de la agenda de los próximos 7 días. No son notificaciones push ni se muestran con la web cerrada.
- Exportación manual a JSON del progreso de práctica y agenda de la cuenta conectada. No incluye exámenes, diplomas ni notas oficiales. No es una copia de seguridad automática ni incluye restauración.

## Instalación segura
1. Haz copia de tu sitio publicado. Sube esta versión solo a una rama de pruebas y usa un proyecto Firebase de pruebas.
2. Conserva tu `firebase-config.js` funcional; el incluido es solo ejemplo.
3. Mantén las reglas existentes y añade `firestore-additions.rules` en el bloque de documentos de Firestore si aún no lo hiciste en 2.1. No reemplaces todas las reglas con ese fragmento.
4. Sube los archivos juntos, incluyendo `rav21.js` y `rav22.js`. Recarga la página sin caché.
5. Inicia sesión con una cuenta ficticia, crea una actividad, comprueba recordatorios y descarga el JSON. Prueba la sincronización en otro dispositivo.

## Pendiente
- Calificaciones oficiales y claves de respuesta seguras: requiere rediseño del almacenamiento y corrección confiable en servidor.
- Diplomas con QR verificable: requiere servicio de verificación real, no un QR meramente decorativo.
- Notificaciones push, asistente IA y copias automáticas: no implementados.
- Las actividades editadas simultáneamente aún pueden sobrescribirse.
- No se han realizado pruebas con tu Firebase real ni en dispositivos físicos.
