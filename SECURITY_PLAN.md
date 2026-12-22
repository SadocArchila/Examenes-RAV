# Seguridad: acciones imprescindibles antes de usar calificaciones oficiales

La estructura original `ravShared/melodyquiz-tests` permite leer los exámenes a cualquier usuario autenticado, y puede incluir las respuestas correctas. Las entregas de `ravStudentSubmissions/{uid}` son editables por el estudiante. Por ello **NO** son calificaciones oficiales confiables.

## Migración recomendada (no aplicada automáticamente)
1. Crear `ravPublicTests/{testId}` con enunciados SIN soluciones, accesibles a alumnos asignados.
2. Crear `ravAnswerKeys/{testId}` con soluciones, accesibles solo al administrador y a Cloud Functions con Admin SDK.
3. Crear `ravAttempts/{uid}/items/{attemptId}` con respuestas y metadatos mínimos; solo el estudiante propietario puede crear un intento, sin campos `score`, `grade` o `correctAnswers`.
4. Implementar función backend que valide sesión, asignación, fecha, límite de intentos, evalúe con clave privada y escriba `ravGrades/{uid}/items/{attemptId}` con Admin SDK. El estudiante solo lee su nota; únicamente el servidor puede escribirla.
5. Migrar datos antiguos y revisar que las vistas de la web lean el nuevo esquema ANTES de bloquear las rutas antiguas.
6. Desplegar reglas y función de forma coordinada, ensayar con cuentas ficticias y comprobar intentos de escritura prohibidos.

No es seguro publicar reglas restrictivas nuevas sobre el modelo viejo sin actualizar el cliente: rompería funciones existentes. Este ZIP no cambia las reglas productivas ni pretende proteger las notas existentes.

## Diplomas con QR verificable
Requiere identificador aleatorio de certificado, registro emitido por administrador en base de datos y página pública de validación que solo muestre datos autorizados. Un QR sin registro verificable no prueba autenticidad. No implementado aquí.

## IA, push y backups automáticos
IA necesita backend que custodie claves, filtros y límites; push necesita suscripción/autorización del usuario y backend para enviar; copias automáticas requieren programación y almacenamiento seguro. No se incluyen servicios simulados.
