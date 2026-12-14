export default {
  meta: {
    name: "Español",
    locale: "es",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "Ajustes",
    "history.title": "Reuniones guardadas",
    "format.label": "Formato de descarga",
    "exporter.html": "Documento HTML",
    "exporter.txt": "Texto sin formato",
    "exporter.clipboard-text": "Copiar como texto",
    "exporter.pdf": "Documento PDF",

    "list.empty":
      "Aún no hay nada guardado. Las reuniones aparecen aquí cuando se capturan los subtítulos.",
    "list.pruneNote": "Las reuniones anteriores se eliminan después de {max}.",
    "list.pruneNotePending":
      "Las reuniones anteriores se eliminan después de {max}. {pending} aún sin descargar.",
    "list.recovered": "Recuperada tras una interrupción",
    "list.alsoActive": "También activa",
    "list.goToTab": "Ir a la pestaña",
    "list.meeting": "Reunión",

    "card.live": "En vivo",
    "card.notDownloaded": "Sin descargar",
    "card.messages.one": "{count} mensaje",
    "card.messages.many": "{count} de mensajes",
    "card.messages.other": "{count} mensajes",
    "card.confirmGroup": "Confirmar eliminación",
    "card.deleteQuestion": "¿Eliminar esta transcripción?",
    "card.delete": "Eliminar",
    "card.keep": "Conservar",
    "card.download": "Descargar",
    "card.otherTab": "Esta reunión está en otra pestaña",

    // popup: numbers on the card
    "stat.meeting": "Reunión",
    "stat.messages": "Mensajes",
    "stat.speakers": "Hablantes",
    "stat.elapsed": "Transcurrido",
    "stat.words": "Palabras",

    // popup: buttons
    "btn.openMeet": "Abrir Google Meet",
    "btn.switch": "Ir a la pestaña de la reunión",
    "btn.gotIt": "Entendido",
    "btn.start": "Iniciar captura",
    "btn.pause": "Pausar",
    "btn.resume": "Reanudar",
    "btn.copyDiagnostics": "Copiar diagnóstico",
    "btn.download": "Descargar transcripción",
    "btn.reloadTab": "Recargar pestaña",
    "btn.endAndSave": "Finalizar y guardar",
    "btn.clear": "Borrar",
    "btn.downloadSaved": "Descargar lo guardado",
    "btn.notNow": "Ahora no",
    "btn.undo": "Deshacer",

    // popup: the state card
    "state.noMeetingTab.pill": "Sin reunión",
    "state.noMeetingTab.heading": "Abre Google Meet para empezar a capturar",
    "state.noMeetingTab.helper":
      "VoiceKeep lee los subtítulos que Meet ya muestra y guarda una transcripción en este dispositivo. No se graba audio ni video.",

    "state.meetElsewhere.pill": "La reunión está en otra pestaña",
    "state.meetElsewhere.heading.home": "Meet está abierto en otra pestaña",
    "state.meetElsewhere.heading.ended": "Esa reunión terminó y está guardada",
    "state.meetElsewhere.heading.asleep": "Esa pestaña está inactiva",
    "state.meetElsewhere.heading.default": "Tu reunión está en otra pestaña",
    "state.meetElsewhere.helper.lobby":
      "Estás en la sala de espera de {code}. Cambia a esa pestaña para unirte y activar los subtítulos.",
    "state.meetElsewhere.helper.asleep": "Al cambiar a ella, se reactiva.",
    "state.meetElsewhere.helper.ended":
      "Cambia a ella o descarga la transcripción desde la lista de abajo.",
    "state.meetElsewhere.helper.default":
      "Cambia a ella para unirte a una llamada o iniciarla.",

    "state.onMeetIdle.lobby.pill": "En la sala de espera",
    "state.onMeetIdle.lobby.heading": "¿Listo para unirte?",
    "state.onMeetIdle.lobby.helper":
      "Únete a la reunión. La captura empieza cuando los subtítulos están activados.",
    "state.onMeetIdle.home.pill": "En Google Meet",
    "state.onMeetIdle.home.heading": "Únete a una reunión o inicia una",
    "state.onMeetIdle.home.helper":
      "La captura empieza cuando los subtítulos están activados. No se guarda nada desde la página de inicio.",

    "state.captionsOff.pill": "Subtítulos desactivados",
    "state.captionsOff.heading":
      "Activa los subtítulos (CC) para empezar a capturar",
    "state.captionsOff.helperSaved.one":
      "Hay {count} mensaje guardado. Vuelve a activar los subtítulos para continuar en la misma transcripción.",
    "state.captionsOff.helperSaved.many":
      "Hay {count} de mensajes guardados. Vuelve a activar los subtítulos para continuar en la misma transcripción.",
    "state.captionsOff.helperSaved.other":
      "Hay {count} mensajes guardados. Vuelve a activar los subtítulos para continuar en la misma transcripción.",
    "state.captionsOff.helperEmpty":
      "No hay nada que guardar hasta que los subtítulos estén activados.",
    "state.captionsOff.tip":
      "Consejo: pulsa {key} en la reunión o usa el botón {label} en la parte inferior de la pantalla.",

    "state.ready.pill": "Listo para capturar",
    "state.ready.heading":
      "Los subtítulos están activados. Listo para capturar",
    "state.ready.helper": "No se guarda nada hasta que pulses Iniciar.",

    "state.capturing.pill": "Capturando",
    "state.capturing.heading": "Capturando esta reunión",
    "state.capturing.helper": "Se guarda automáticamente cada pocos segundos.",

    "state.paused.pill": "En pausa",
    "state.paused.heading": "La captura está en pausa",
    "state.paused.helper":
      "Los subtítulos que se dicen durante la pausa no se guardan.",

    "state.captureBroken.pill": "No se leen los subtítulos",
    "state.captureBroken.heading":
      "Los subtítulos parecen activados, pero VoiceKeep no puede leerlos",
    "state.captureBroken.helper.one":
      "Es posible que Meet haya cambiado su página. Tu mensaje guardado hasta ahora está a salvo.",
    "state.captureBroken.helper.many":
      "Es posible que Meet haya cambiado su página. Tus {count} de mensajes hasta ahora están a salvo.",
    "state.captureBroken.helper.other":
      "Es posible que Meet haya cambiado su página. Tus {count} mensajes hasta ahora están a salvo.",

    "state.meetingEnded.pill": "Reunión finalizada",
    "state.meetingEnded.heading": "Reunión finalizada",
    "state.meetingEnded.helper":
      "Guardada en este dispositivo. Encuéntrala después en Reuniones guardadas.",

    "state.needsReload.pill": "Hay que recargar",
    "state.needsReload.heading": "Recarga esta pestaña para seguir capturando",
    "state.needsReload.helper":
      "VoiceKeep se actualizó y esta pestaña aún ejecuta la versión anterior. Todo lo capturado hasta hace unos segundos está guardado.",
    "state.needsReload.note":
      "Al recargar, saldrás de la llamada; puedes volver a unirte con el mismo enlace.",

    // popup: first run, banners, toasts
    "firstRun.title": "Te damos la bienvenida a VoiceKeep",
    "firstRun.step1": "Abre una llamada de Meet",
    "firstRun.step2": "Activa los subtítulos (CC)",
    "firstRun.step3": "Descarga tu transcripción al terminar",
    "firstRun.privacy":
      "Todo se queda en este dispositivo. VoiceKeep también captura lo que dicen los demás, así que avisa que estás tomando notas.",
    "firstRun.reload": "¿Ya tienes Meet abierto? Recarga esa pestaña una vez.",

    "banner.dismiss": "Cerrar",
    "banner.save-retrying":
      "Guardar está tardando más de lo normal. Reintentando…",
    "banner.save-failing":
      "No se puede guardar en este dispositivo. Descarga ahora para no perder nada.",
    "banner.storage-full":
      "El almacenamiento del navegador está lleno. Elimina reuniones antiguas o descarga esta.",
    "banner.wiped":
      "Se borraron los datos guardados. Los subtítulos nuevos se guardan como una transcripción nueva.",

    "toast.unreachable":
      "No se pudo conectar con la pestaña de la reunión. Recárgala e inténtalo de nuevo.",
    "toast.timeout": "Tardó demasiado. Inténtalo de nuevo.",
    "toast.actionFailed": "No se pudo {verb} la captura: {reason}.",
    "toast.cleared": "Transcripción borrada.",
    "toast.exportFailed": "No se pudo crear el archivo {format}: {reason}.",
    "toast.copied": "Copiado al portapapeles.",
    "toast.clipboardBlocked":
      "No se pudo copiar. Descarga el archivo en su lugar.",
    "toast.unknownState":
      "VoiceKeep no está seguro de lo que hace Meet. Tus reuniones guardadas están a salvo.",
    "toast.saved": "Guardado. Puedes descargarlo abajo.",
    "toast.nothingSaved": "Aún no hay nada guardado de esta reunión.",
    "toast.meetingGone": "Esa reunión ya no está guardada.",
    "toast.deleteFailed": "No se pudo eliminar: {reason}.",
    "toast.startFailed": "VoiceKeep no pudo iniciarse: {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "iniciar",
    "verb.pause": "pausar",
    "verb.resume": "reanudar",
    "verb.end": "finalizar",
    "verb.clear": "borrar",
    "verb.undo": "deshacer",
    "verb.save": "guardar",
    "verb.update": "actualizar",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.one": "VoiceKeep - capturando, {count} mensaje",
    "tooltip.capturing.many": "VoiceKeep - capturando, {count} de mensajes",
    "tooltip.capturing.other": "VoiceKeep - capturando, {count} mensajes",
    "tooltip.paused": "VoiceKeep - en pausa",
    "tooltip.ready": "VoiceKeep - listo para capturar",
    "tooltip.captionsOff": "VoiceKeep - subtítulos desactivados",
    "tooltip.captureBroken": "VoiceKeep - no se leen los subtítulos",
    "tooltip.needsReload": "VoiceKeep - recarga la pestaña",
    "tooltip.meetingEnded": "VoiceKeep - reunión guardada",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep: activa los subtítulos (CC) para capturar esta reunión.",
    "hint.stale":
      "VoiceKeep se actualizó. Recarga esta pestaña para seguir capturando.",
    "hint.dismiss": "Cerrar",

    // time
    "time.hm": "{h} h {m} min",
    "time.ms": "{m} min {s} s",
    "time.s": "{s} s",

    // settings page
    "options.title": "Ajustes de VoiceKeep",
    "options.intro":
      "Los cambios se guardan al instante. Lo que no modifiques sigue los valores predeterminados, así que las próximas actualizaciones pueden mejorarlos.",
    "options.showAdvanced": "Mostrar ajustes avanzados",
    "options.export": "Exportar ajustes",
    "options.import": "Importar ajustes",
    "options.resetAll": "Restablecer todo",
    "options.saved": "Guardado.",
    "options.couldntSave": "No se pudo guardar: {reason}.",
    "options.imported": "Ajustes importados.",
    "options.couldntImport": "No se pudo importar ese archivo: {reason}.",
    "options.notSettingsFile": "no es un archivo de ajustes",
    "options.resetDone":
      "Todos los ajustes volvieron a sus valores predeterminados.",
    "options.loadFailed": "No se pudieron cargar los ajustes: {reason}.",

    "settings.group.capture": "Captura",
    "settings.group.saving": "Guardado",
    "settings.group.export": "Exportación",
    "settings.group.appearance": "Apariencia",
    "settings.group.popup": "Ventana emergente",
    "settings.group.hints": "Sugerencias",
    "settings.group.features": "Funciones",
    "settings.group.advanced": "Avanzado",
    "settings.resetGroup": "Restablecer {group}",
    "settings.resetDefault": "Restablecer valor predeterminado",
    "settings.applies.reload": "Recarga las pestañas de Meet para aplicar.",
    "settings.applies.nextSession": "Se aplica a la próxima reunión.",
    "settings.limit.range": "Permitido: de {min} a {max} {unit}.",
    "settings.limit.rangeNoUnit": "Permitido: de {min} a {max}.",
    "settings.limit.maxLength":
      "Máximo {max} caracteres; solo letras, dígitos y _ - . { }.",
    "settings.limit.invalid": "Ese valor no está permitido.",
    "settings.unit.min": "min",
    "settings.unit.ms": "ms",
    "settings.unit.days": "días",
    "settings.unit.words": "palabras",

    // settings page: your data
    "data.title": "Tus datos",
    "data.summary.one":
      "{count} reunión guardada, {used} de unos {quota} en uso.",
    "data.summary.many":
      "{count} de reuniones guardadas, {used} de unos {quota} en uso.",
    "data.summary.other":
      "{count} reuniones guardadas, {used} de unos {quota} en uso.",
    "data.meter": "{pct}% del almacenamiento en uso",
    "data.download": "Descargar todas las reuniones (JSON)",
    "data.deleteAll": "Eliminar todas las reuniones",
    "data.confirm.one":
      "¿Eliminar {count} reunión guardada? Esta acción no se puede deshacer.",
    "data.confirm.many":
      "¿Eliminar {count} de reuniones guardadas? Esta acción no se puede deshacer.",
    "data.confirm.other":
      "¿Eliminar {count} reuniones guardadas? Esta acción no se puede deshacer.",
    "data.deleteEverything": "Eliminar todo",
    "data.keep": "Conservar",
    "data.downloaded.one": "Se descargó {count} reunión.",
    "data.downloaded.many": "Se descargaron {count} de reuniones.",
    "data.downloaded.other": "Se descargaron {count} reuniones.",
    "data.couldntExport": "No se pudo exportar: {reason}.",
    "data.allDeleted": "Se eliminaron todas las reuniones guardadas.",
    "data.couldntDelete": "No se pudo eliminar: {reason}.",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "Iniciar la captura automáticamente cuando los subtítulos estén activados",

    "settings.capture.rejoinMergeMinutes.label":
      "Tratar un reingreso dentro de este tiempo como la misma transcripción",
    "settings.capture.captionsOffGraceMs.label":
      "Espera antes de avisar que los subtítulos están desactivados",
    "settings.capture.unreadableAfterMs.label":
      "Espera antes de avisar que los subtítulos no se pueden leer",
    "settings.capture.stabilityDelayMs.label":
      "Tiempo de estabilización del subtítulo",
    "settings.capture.stabilityDelayMs.help":
      "Un subtítulo debe permanecer sin cambios este tiempo antes de guardarse.",
    "settings.capture.pollIntervalMs.label":
      "Intervalo de búsqueda del área de subtítulos",
    "settings.capture.scanThrottleMs.label": "Límite de escaneo de subtítulos",
    "settings.capture.captureAvatars.label":
      "Guardar las fotos de perfil de los hablantes",
    "settings.capture.captureAvatars.help":
      "Se guardan copias pequeñas en este dispositivo junto con la transcripción y se usan en las descargas. Puede que no funcione en la versión actual (en desarrollo).",

    "settings.merge.mode.label": "Subtítulos revisados",
    "settings.merge.mode.help":
      "overwrite actualiza una entrada cuando Meet la revisa. append-delta solo agrega al final (comportamiento de 0.1.x).",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "Similitud de revisión",
    "settings.merge.continuationWindowMs.label": "Ventana de continuación",
    "settings.merge.minSlideWords.label":
      "Superposición mínima de desplazamiento",

    "settings.storage.retentionDays.label":
      "Eliminar reuniones anteriores a este plazo (0 = nunca)",
    "settings.storage.saveDebounceMs.label":
      "Guardar este tiempo después del último subtítulo",
    "settings.storage.autoSaveIntervalMs.label":
      "Intervalo de guardado de seguridad",
    "settings.storage.autoPruneOnFull.label":
      "Si el almacenamiento está lleno, eliminar la reunión más antigua",

    "settings.export.defaultFormat.label": "Formato de descarga predeterminado",
    "settings.export.defaultFormat.option.html": "Documento HTML",
    "settings.export.defaultFormat.option.txt": "Texto sin formato",
    "settings.export.showTimestamps.label": "Incluir marcas de tiempo",
    "settings.export.turnGapMs.label":
      "Pausa que inicia un nuevo turno de habla",
    "settings.export.showAvatars.label":
      "Mostrar fotos de perfil en las descargas",
    "settings.export.showAvatars.help":
      "Requiere fotos capturadas (consulta Captura). Los hablantes sin foto muestran sus iniciales.",
    "settings.export.scrollTranscript.label":
      "Panel de transcripción con desplazamiento en el documento HTML",
    "settings.export.scrollTranscript.help":
      "Imprimir y Guardar como PDF siempre usan el texto completo en páginas normales.",
    "settings.export.includeGaps.label":
      "Marcar en las exportaciones los periodos en pausa y sin subtítulos",

    "settings.appearance.language.label": "Idioma",
    "settings.appearance.language.help":
      "Automático sigue el idioma de tu navegador.",
    "settings.appearance.language.option.auto":
      "Automático (idioma del navegador)",
    "settings.appearance.theme.label": "Tema",
    "settings.appearance.theme.option.system": "sistema",
    "settings.appearance.theme.option.light": "claro",
    "settings.appearance.theme.option.dark": "oscuro",

    "settings.ui.showLastCaption.label":
      "Mostrar el último subtítulo en la ventana emergente",
    "settings.ui.globalBadge.label":
      "Mostrar REC en todas las pestañas mientras se captura",

    "settings.hints.inPageCaptionsHint.label":
      "Mostrar una sugerencia en Meet cuando los subtítulos estén desactivados",
    "settings.hints.staleBanner.label":
      "Avisar en Meet cuando VoiceKeep necesite recargarse",

    "settings.debug.label": "Registro de depuración",

    "settings.features.word-count.enabled.label": "Conteo de palabras",
    "settings.features.word-count.enabled.help":
      "Muestra un conteo de palabras en tiempo real durante la captura y agrega una fila de Palabras a las exportaciones.",

    // downloaded document (HTML)
    "doc.print": "Imprimir / Guardar como PDF",
    "doc.copy": "Copiar transcripción",
    "doc.install": "Obtén tus propias transcripciones gratis",
    "doc.actions": "Acciones del documento",
    "doc.details": "Detalles de la reunión",
    "doc.transcript": "Transcripción",
    "doc.transcriptText": "Texto de la transcripción",
    "doc.fact.platform": "Plataforma",
    "doc.fact.date": "Fecha",
    "doc.fact.duration": "Duración",
    "doc.fact.participants": "Participantes",
    "doc.fact.messages": "Mensajes",
    "doc.participants": "Participantes",
    "doc.participantsHint": "(selecciona uno para filtrar la transcripción)",
    "doc.search": "Buscar en la transcripción",
    "doc.timestamps": "Marcas de tiempo",
    "doc.noCaptions": "No se registró ningún subtítulo.",
    "doc.noMatch":
      "No hay coincidencias. Borra la búsqueda o el filtro de hablante.",
    "doc.backToTop": "Volver arriba",
    "doc.status": "Estado de la grabación: {status}",
    "doc.status.interrupted": "interrumpida",
    "doc.status.recording": "grabando",
    "doc.credit": "Grabado con VoiceKeep",
    "doc.promo.title": "Capturado con VoiceKeep",
    "doc.promo.text":
      "Guarda tus subtítulos de Google Meet con los nombres de los hablantes. Todo se queda en tu dispositivo.",
    "doc.promo.button": "Agregar VoiceKeep a Chrome",
    "doc.gap": "{label}, de {from} a {to}",
    "doc.copied": "Copiado",
    "doc.selectedToCopy": "Seleccionado. Pulsa Ctrl/Cmd+C para copiar",
    "doc.count.one": "{count} mensaje",
    "doc.count.many": "{count} de mensajes",
    "doc.count.other": "{count} mensajes",
    "doc.countFiltered.one": "{shown} de {total} mensaje",
    "doc.countFiltered.many": "{shown} de {total} de mensajes",
    "doc.countFiltered.other": "{shown} de {total} mensajes",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "Transcripción de VoiceKeep | {platform}",
    "doc.footerDefault":
      "Generado por VoiceKeep el {generated} | Download Voicekeep - 0xhemant.com/builds/voicekeep",

    "gap.paused": "Captura en pausa",
    "gap.captions-off": "Los subtítulos estaban desactivados",
    "gap.unreadable": "No se pudieron leer los subtítulos",

    // downloaded document (plain text)
    "txt.participants": "Participantes: {names}",
    "txt.noParticipants": "ninguno registrado",
    "txt.gap": "-- {label}, de {from} a {to} --",
  },
};
