// Mensajes del portfolio: guarda cada envío del formulario en la hoja "Pedidos".
// Después de cambiar este código: Implementar > Administrar implementaciones >
// lápiz > Versión: Nueva versión > Implementar.

const HOJA = 'Pedidos';

function doPost(e) {
  const p = e.parameter;
  if (p.web) return responder(true); // campo trampa: solo lo completan los bots
  if (!p.nombre || !p.email || !p.mensaje) return responder(false);

  // El apóstrofo evita que un texto que empiece con "=" se ejecute como fórmula
  const limpiar = (t) => "'" + String(t).slice(0, 3000);

  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = libro.getSheetByName(HOJA);
  if (!hoja) return responder(false);
  // Columnas: Fecha, Estado, Nombre, Email, Mensaje (Próximo paso y Notas las completás vos)
  hoja.appendRow([new Date(), 'Nuevo', limpiar(p.nombre), limpiar(p.email), limpiar(p.mensaje)]);

  // El aviso no debe hacer fallar el envío: el mensaje ya quedó guardado
  try {
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      replyTo: p.email,
      subject: 'Mensaje nuevo en tu portfolio: ' + p.nombre,
      body: p.nombre + ' (' + p.email + '):\n\n' + p.mensaje + '\n\n' + libro.getUrl(),
    });
  } catch (error) {
    console.error(error);
  }

  return responder(true);
}

function responder(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
