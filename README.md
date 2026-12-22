# Exámenes RAV 2.3 · paquete de evolución de la web ORIGINAL

Parte del `index 3.html` original del usuario y mantiene sus pantallas y el puente Firebase existente. Incluye aula musical, progreso y agenda sincronizados (2.1), recordatorios en página y exportación manual de práctica (2.2), y asistente de teoría musical **local basado en explicaciones predefinidas** (2.3). No es un asistente de IA.

## Uso
1. Respalda el código de producción y los datos de Firebase. No sustituyas la web pública sin pruebas.
2. Reemplaza el `firebase-config.js` de ejemplo por tu archivo funcional actual.
3. Si aún no incorporaste los bloques `firestore-additions.rules` en tu proyecto, revisa e intégralos en las reglas existentes. No reemplaces el conjunto completo.
4. Publica todos los archivos en una rama de revisión. Prueba acceso, exámenes, resultados, diplomas, aula y exportación desde dos dispositivos.
5. Revisa `SECURITY_PLAN.md` antes de usar notas oficiales.

## Alcance y limitaciones
- No se ha probado en Firebase real, Safari ni dispositivos físicos.
- No se implementó corrección de notas en servidor, QR verificable, push, IA, ni backups automáticos. Son integraciones con backend que requieren configuración y migración real.
- El progreso de práctica no equivale a una calificación oficial. Los cambios concurrentes de agenda pueden sobrescribirse.
- Los recordatorios aparecen solo dentro de la web abierta; el archivo JSON es una exportación manual parcial sin restauración.
