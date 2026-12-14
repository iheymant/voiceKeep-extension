export default {
  meta: {
    name: "Deutsch",
    locale: "de",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "Einstellungen",
    "history.title": "Gespeicherte Meetings",
    "format.label": "Download-Format",
    "exporter.html": "HTML-Dokument",
    "exporter.txt": "Nur Text",
    "exporter.clipboard-text": "Als Text kopieren",
    "exporter.pdf": "PDF-Dokument",

    "list.empty":
      "Noch nichts gespeichert. Meetings erscheinen hier, sobald Untertitel erfasst werden.",
    "list.pruneNote":
      "Bei mehr als {max} Meetings werden die ältesten entfernt.",
    "list.pruneNotePending":
      "Bei mehr als {max} Meetings werden die ältesten entfernt. {pending} noch nicht heruntergeladen.",
    "list.recovered": "Nach einer Unterbrechung wiederhergestellt",
    "list.alsoActive": "Auch aktiv",
    "list.goToTab": "Zum Tab",
    "list.meeting": "Meeting",

    "card.live": "Live",
    "card.notDownloaded": "Nicht heruntergeladen",
    "card.messages.one": "{count} Nachricht",
    "card.messages.other": "{count} Nachrichten",
    "card.confirmGroup": "Löschen bestätigen",
    "card.deleteQuestion": "Dieses Transkript löschen?",
    "card.delete": "Löschen",
    "card.keep": "Behalten",
    "card.download": "Herunterladen",
    "card.otherTab": "Dieses Meeting ist in einem anderen Tab",

    // popup: numbers on the card
    "stat.meeting": "Meeting",
    "stat.messages": "Nachrichten",
    "stat.speakers": "Sprecher",
    "stat.elapsed": "Dauer",
    "stat.words": "Wörter",

    // popup: buttons
    "btn.openMeet": "Google Meet öffnen",
    "btn.switch": "Zum Meeting-Tab wechseln",
    "btn.gotIt": "Verstanden",
    "btn.start": "Erfassung starten",
    "btn.pause": "Pausieren",
    "btn.resume": "Fortsetzen",
    "btn.copyDiagnostics": "Diagnose kopieren",
    "btn.download": "Transkript herunterladen",
    "btn.reloadTab": "Tab neu laden",
    "btn.endAndSave": "Beenden und speichern",
    "btn.clear": "Leeren",
    "btn.downloadSaved": "Gespeichertes herunterladen",
    "btn.notNow": "Später",
    "btn.undo": "Rückgängig",

    // popup: the state card
    "state.noMeetingTab.pill": "Nicht in einem Meeting",
    "state.noMeetingTab.heading":
      "Google Meet öffnen, um die Erfassung zu starten",
    "state.noMeetingTab.helper":
      "VoiceKeep liest die Untertitel, die Meet bereits anzeigt, und speichert ein Transkript auf diesem Gerät. Es werden weder Audio noch Video aufgezeichnet.",

    "state.meetElsewhere.pill": "Meeting in anderem Tab",
    "state.meetElsewhere.heading.home":
      "Meet ist in einem anderen Tab geöffnet",
    "state.meetElsewhere.heading.ended":
      "Das Meeting ist beendet und gespeichert",
    "state.meetElsewhere.heading.asleep": "Dieser Tab ist inaktiv",
    "state.meetElsewhere.heading.default":
      "Das Meeting ist in einem anderen Tab",
    "state.meetElsewhere.helper.lobby":
      "Lobby von {code}: Zum Tab wechseln, beitreten und Untertitel aktivieren.",
    "state.meetElsewhere.helper.asleep": "Beim Wechseln wird er reaktiviert.",
    "state.meetElsewhere.helper.ended":
      "Zum Tab wechseln oder das Transkript unten in der Liste herunterladen.",
    "state.meetElsewhere.helper.default":
      "Zum Tab wechseln, um einem Anruf beizutreten oder einen zu starten.",

    "state.onMeetIdle.lobby.pill": "In der Lobby",
    "state.onMeetIdle.lobby.heading": "Bereit zum Beitreten?",
    "state.onMeetIdle.lobby.helper":
      "Dem Meeting beitreten. Die Erfassung startet, sobald Untertitel aktiviert sind.",
    "state.onMeetIdle.home.pill": "Auf Google Meet",
    "state.onMeetIdle.home.heading": "Meeting beitreten oder starten",
    "state.onMeetIdle.home.helper":
      "Die Erfassung startet, sobald Untertitel aktiviert sind. Auf der Startseite wird nichts gespeichert.",

    "state.captionsOff.pill": "Untertitel sind aus",
    "state.captionsOff.heading":
      "Untertitel (CC) aktivieren, um die Erfassung zu starten",
    "state.captionsOff.helperSaved.one":
      "{count} Nachricht ist gespeichert. Untertitel wieder aktivieren, um im selben Transkript fortzufahren.",
    "state.captionsOff.helperSaved.other":
      "{count} Nachrichten sind gespeichert. Untertitel wieder aktivieren, um im selben Transkript fortzufahren.",
    "state.captionsOff.helperEmpty":
      "Ohne Untertitel gibt es nichts zu speichern.",
    "state.captionsOff.tip":
      "Tipp: Im Meeting {key} drücken oder unten auf dem Bildschirm die Schaltfläche {label} verwenden.",

    "state.ready.pill": "Bereit zur Erfassung",
    "state.ready.heading": "Untertitel sind an. Bereit zur Erfassung",
    "state.ready.helper":
      "Es wird erst etwas gespeichert, wenn „Start“ gedrückt wird.",

    "state.capturing.pill": "Erfassung läuft",
    "state.capturing.heading": "Dieses Meeting wird erfasst",
    "state.capturing.helper":
      "Wird alle paar Sekunden automatisch gespeichert.",

    "state.paused.pill": "Pausiert",
    "state.paused.heading": "Erfassung ist pausiert",
    "state.paused.helper":
      "Während der Pause gesprochene Untertitel werden nicht gespeichert.",

    "state.captureBroken.pill": "Untertitel nicht lesbar",
    "state.captureBroken.heading":
      "Untertitel scheinen aktiv, aber VoiceKeep kann sie nicht lesen",
    "state.captureBroken.helper.one":
      "Meet hat möglicherweise seine Seite geändert. Die bisherige {count} Nachricht ist sicher.",
    "state.captureBroken.helper.other":
      "Meet hat möglicherweise seine Seite geändert. Die bisherigen {count} Nachrichten sind sicher.",

    "state.meetingEnded.pill": "Meeting beendet",
    "state.meetingEnded.heading": "Meeting beendet",
    "state.meetingEnded.helper":
      "Auf diesem Gerät gespeichert. Später unter „Gespeicherte Meetings“ zu finden.",

    "state.needsReload.pill": "Neuladen nötig",
    "state.needsReload.heading": "Tab neu laden, um weiter zu erfassen",
    "state.needsReload.helper":
      "VoiceKeep wurde aktualisiert, und dieser Tab nutzt noch die alte Version. Alles bis vor wenigen Sekunden Erfasste ist gespeichert.",
    "state.needsReload.note":
      "Beim Neuladen wird der Anruf verlassen; mit demselben Link ist ein erneuter Beitritt möglich.",

    // popup: first run, banners, toasts
    "firstRun.title": "Willkommen bei VoiceKeep",
    "firstRun.step1": "Meet-Anruf öffnen",
    "firstRun.step2": "Untertitel (CC) aktivieren",
    "firstRun.step3": "Transkript nach dem Ende herunterladen",
    "firstRun.privacy":
      "Alles bleibt auf diesem Gerät. VoiceKeep erfasst auch, was andere sagen. Daher die Teilnehmenden darüber informieren, dass mitgeschrieben wird.",
    "firstRun.reload": "Meet schon geöffnet? Diesen Tab einmal neu laden.",

    "banner.dismiss": "Schließen",
    "banner.save-retrying":
      "Das Speichern dauert länger als sonst. Neuer Versuch…",
    "banner.save-failing":
      "Speichern auf diesem Gerät nicht möglich. Jetzt herunterladen, damit nichts verloren geht.",
    "banner.storage-full":
      "Der Browser-Speicher ist voll. Alte Meetings löschen oder dieses herunterladen.",
    "banner.wiped":
      "Gespeicherte Daten wurden gelöscht. Neue Untertitel werden als neues Transkript gespeichert.",

    "toast.unreachable":
      "Meeting-Tab nicht erreichbar. Tab neu laden und erneut versuchen.",
    "toast.timeout": "Das hat zu lange gedauert. Bitte erneut versuchen.",
    "toast.actionFailed": "Die Erfassung ließ sich nicht {verb}: {reason}.",
    "toast.cleared": "Transkript geleert.",
    "toast.exportFailed":
      "Die {format}-Datei konnte nicht erstellt werden: {reason}.",
    "toast.copied": "In die Zwischenablage kopiert.",
    "toast.clipboardBlocked":
      "Kopieren nicht möglich. Stattdessen die Datei herunterladen.",
    "toast.unknownState":
      "VoiceKeep weiß nicht genau, was Meet gerade tut. Gespeicherte Meetings sind sicher.",
    "toast.saved": "Gespeichert. Der Download ist unten möglich.",
    "toast.nothingSaved": "Für dieses Meeting ist noch nichts gespeichert.",
    "toast.meetingGone": "Dieses Meeting ist nicht mehr gespeichert.",
    "toast.deleteFailed": "Löschen nicht möglich: {reason}.",
    "toast.startFailed": "VoiceKeep konnte nicht starten: {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "starten",
    "verb.pause": "pausieren",
    "verb.resume": "fortsetzen",
    "verb.end": "beenden",
    "verb.clear": "leeren",
    "verb.undo": "rückgängig machen",
    "verb.save": "speichern",
    "verb.update": "aktualisieren",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.one": "VoiceKeep - Erfassung läuft, {count} Nachricht",
    "tooltip.capturing.other":
      "VoiceKeep - Erfassung läuft, {count} Nachrichten",
    "tooltip.paused": "VoiceKeep - pausiert",
    "tooltip.ready": "VoiceKeep - bereit zur Erfassung",
    "tooltip.captionsOff": "VoiceKeep - Untertitel sind aus",
    "tooltip.captureBroken": "VoiceKeep - Untertitel nicht lesbar",
    "tooltip.needsReload": "VoiceKeep - Tab neu laden",
    "tooltip.meetingEnded": "VoiceKeep - Meeting gespeichert",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep: Untertitel (CC) aktivieren, um dieses Meeting zu erfassen.",
    "hint.stale":
      "VoiceKeep wurde aktualisiert. Tab neu laden, um weiter zu erfassen.",
    "hint.dismiss": "Schließen",

    // time
    "time.hm": "{h} Std. {m} Min.",
    "time.ms": "{m} Min. {s} Sek.",
    "time.s": "{s} Sek.",

    // settings page
    "options.title": "VoiceKeep-Einstellungen",
    "options.intro":
      "Änderungen werden sofort gespeichert. Nicht angepasste Einstellungen folgen den Standardwerten, sodass künftige Updates sie verbessern können.",
    "options.showAdvanced": "Erweiterte Einstellungen anzeigen",
    "options.export": "Einstellungen exportieren",
    "options.import": "Einstellungen importieren",
    "options.resetAll": "Alle zurücksetzen",
    "options.saved": "Gespeichert.",
    "options.couldntSave": "Speichern nicht möglich: {reason}.",
    "options.imported": "Einstellungen importiert.",
    "options.couldntImport":
      "Die Datei konnte nicht importiert werden: {reason}.",
    "options.notSettingsFile": "keine Einstellungsdatei",
    "options.resetDone":
      "Alle Einstellungen wurden auf die Standardwerte zurückgesetzt.",
    "options.loadFailed":
      "Einstellungen konnten nicht geladen werden: {reason}.",

    "settings.group.capture": "Erfassung",
    "settings.group.saving": "Speichern",
    "settings.group.export": "Export",
    "settings.group.appearance": "Darstellung",
    "settings.group.popup": "Popup",
    "settings.group.hints": "Hinweise",
    "settings.group.features": "Funktionen",
    "settings.group.advanced": "Erweitert",
    "settings.resetGroup": "{group} zurücksetzen",
    "settings.resetDefault": "Auf Standard zurücksetzen",
    "settings.applies.reload": "Zum Anwenden Meet-Tabs neu laden.",
    "settings.applies.nextSession": "Gilt ab dem nächsten Meeting.",
    "settings.limit.range": "Zulässig: {min} bis {max} {unit}.",
    "settings.limit.rangeNoUnit": "Zulässig: {min} bis {max}.",
    "settings.limit.maxLength":
      "Höchstens {max} Zeichen; nur Buchstaben, Ziffern und _ - . { }.",
    "settings.limit.invalid": "Dieser Wert ist nicht zulässig.",
    "settings.unit.min": "Min.",
    "settings.unit.ms": "ms",
    "settings.unit.days": "Tage",
    "settings.unit.words": "Wörter",

    // settings page: your data
    "data.title": "Daten",
    "data.summary.one":
      "{count} gespeichertes Meeting, {used} von ca. {quota} belegt.",
    "data.summary.other":
      "{count} gespeicherte Meetings, {used} von ca. {quota} belegt.",
    "data.meter": "{pct} % des Speichers belegt",
    "data.download": "Alle Meetings herunterladen (JSON)",
    "data.deleteAll": "Alle Meetings löschen",
    "data.confirm.one":
      "{count} gespeichertes Meeting löschen? Das lässt sich nicht rückgängig machen.",
    "data.confirm.other":
      "{count} gespeicherte Meetings löschen? Das lässt sich nicht rückgängig machen.",
    "data.deleteEverything": "Alles löschen",
    "data.keep": "Behalten",
    "data.downloaded.one": "{count} Meeting heruntergeladen.",
    "data.downloaded.other": "{count} Meetings heruntergeladen.",
    "data.couldntExport": "Export nicht möglich: {reason}.",
    "data.allDeleted": "Alle gespeicherten Meetings wurden gelöscht.",
    "data.couldntDelete": "Löschen nicht möglich: {reason}.",

    //  settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "Erfassung automatisch starten, sobald Untertitel aktiv sind",

    "settings.capture.rejoinMergeMinutes.label":
      "Erneuten Beitritt innerhalb dieser Zeit als dasselbe Transkript behandeln",
    "settings.capture.captionsOffGraceMs.label":
      "Wartezeit, bevor „Untertitel aus“ gemeldet wird",
    "settings.capture.unreadableAfterMs.label":
      "Wartezeit, bevor „Untertitel nicht lesbar“ gemeldet wird",
    "settings.capture.stabilityDelayMs.label": "Beruhigungszeit für Untertitel",
    "settings.capture.stabilityDelayMs.help":
      "Ein Untertitel muss so lange unverändert bleiben, bevor er gespeichert wird.",
    "settings.capture.pollIntervalMs.label":
      "Abfrageintervall für den Untertitelbereich",
    "settings.capture.scanThrottleMs.label": "Drosselung der Untertitelsuche",
    "settings.capture.captureAvatars.label":
      "Profilbilder der Sprecher speichern",
    "settings.capture.captureAvatars.help":
      "Kleine Kopien werden mit dem Transkript auf diesem Gerät gespeichert und in Downloads verwendet. Funktioniert in der aktuellen Version eventuell nicht (in Entwicklung).",

    "settings.merge.mode.label": "Überarbeitete Untertitel",
    "settings.merge.mode.help":
      "overwrite aktualisiert einen Eintrag, wenn Meet ihn überarbeitet. append-delta hängt nur an (Verhalten von 0.1.x).",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label":
      "Ähnlichkeit bei Überarbeitungen",
    "settings.merge.continuationWindowMs.label": "Fortsetzungsfenster",
    "settings.merge.minSlideWords.label": "Minimale Überlappung beim Scrollen",

    "settings.storage.retentionDays.label":
      "Meetings löschen, die älter sind als (0 = nie)",
    "settings.storage.saveDebounceMs.label":
      "Speichern nach dem letzten Untertitel nach",
    "settings.storage.autoSaveIntervalMs.label":
      "Intervall für Sicherheitsspeicherung",
    "settings.storage.autoPruneOnFull.label":
      "Bei vollem Speicher das älteste Meeting löschen",

    "settings.export.defaultFormat.label": "Standardformat für Downloads",
    "settings.export.defaultFormat.option.html": "HTML-Dokument",
    "settings.export.defaultFormat.option.txt": "Nur Text",
    "settings.export.showTimestamps.label": "Zeitstempel einbeziehen",
    "settings.export.turnGapMs.label":
      "Pause, die einen neuen Sprecherbeitrag beginnt",
    "settings.export.showAvatars.label": "Profilbilder in Downloads anzeigen",
    "settings.export.showAvatars.help":
      "Erfordert erfasste Bilder (siehe Erfassung). Sprecher ohne Bild erhalten ihre Initialen.",
    "settings.export.scrollTranscript.label":
      "Scrollbares Transkript-Fenster im HTML-Dokument",
    "settings.export.scrollTranscript.help":
      "Beim Drucken und bei „Als PDF speichern“ wird immer der vollständige Text auf normalen Seiten verwendet.",
    "settings.export.includeGaps.label":
      "Pausen und Zeiten ohne Untertitel in Exporten markieren",

    "settings.appearance.language.label": "Sprache",
    "settings.appearance.language.help":
      "„Automatisch“ folgt der Sprache des Browsers.",
    "settings.appearance.language.option.auto": "Automatisch (Browsersprache)",
    "settings.appearance.theme.label": "Design",
    "settings.appearance.theme.option.system": "System",
    "settings.appearance.theme.option.light": "Hell",
    "settings.appearance.theme.option.dark": "Dunkel",

    "settings.ui.showLastCaption.label": "Letzten Untertitel im Popup anzeigen",
    "settings.ui.globalBadge.label":
      "REC auf jedem Tab anzeigen, während erfasst wird",

    "settings.hints.inPageCaptionsHint.label":
      "Hinweis in Meet anzeigen, wenn Untertitel aus sind",
    "settings.hints.staleBanner.label":
      "In Meet warnen, wenn VoiceKeep neu geladen werden muss",

    "settings.debug.label": "Debug-Protokollierung",

    "settings.features.word-count.enabled.label": "Wortanzahl",
    "settings.features.word-count.enabled.help":
      "Zeigt während der Erfassung eine fortlaufende Wortanzahl und fügt Exporten eine Zeile „Wörter“ hinzu.",

    // downloaded document (HTML)
    "doc.print": "Drucken / Als PDF speichern",
    "doc.copy": "Transkript kopieren",
    "doc.install": "Eigene kostenlose Transkripte erhalten",
    "doc.actions": "Dokumentaktionen",
    "doc.details": "Meeting-Details",
    "doc.transcript": "Transkript",
    "doc.transcriptText": "Transkripttext",
    "doc.fact.platform": "Plattform",
    "doc.fact.date": "Datum",
    "doc.fact.duration": "Dauer",
    "doc.fact.participants": "Teilnehmende",
    "doc.fact.messages": "Nachrichten",
    "doc.participants": "Teilnehmende",
    "doc.participantsHint": "(Eintrag auswählen, um das Transkript zu filtern)",
    "doc.search": "Im Transkript suchen",
    "doc.timestamps": "Zeitstempel",
    "doc.noCaptions": "Es wurden keine Untertitel aufgezeichnet.",
    "doc.noMatch": "Keine Treffer. Suche oder Sprecherfilter zurücksetzen.",
    "doc.backToTop": "Nach oben",
    "doc.status": "Aufnahmestatus: {status}",
    "doc.status.interrupted": "unterbrochen",
    "doc.status.recording": "läuft",
    "doc.credit": "Aufgezeichnet mit VoiceKeep",
    "doc.promo.title": "Erfasst mit VoiceKeep",
    "doc.promo.text":
      "Speichert Google Meet-Untertitel mit Sprechernamen. Alles bleibt auf dem Gerät.",
    "doc.promo.button": "VoiceKeep zu Chrome hinzufügen",
    "doc.gap": "{label}, {from} bis {to}",
    "doc.copied": "Kopiert",
    "doc.selectedToCopy": "Ausgewählt. Zum Kopieren Strg/Cmd+C drücken",
    "doc.count.one": "{count} Nachricht",
    "doc.count.other": "{count} Nachrichten",
    "doc.countFiltered.one": "{shown} von {total} Nachricht",
    "doc.countFiltered.other": "{shown} von {total} Nachrichten",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "VoiceKeep-Transkript | {platform}",
    "doc.footerDefault":
      "Erstellt mit VoiceKeep am {generated} | VoiceKeep herunterladen - 0xhemant.com/builds/voicekeep",

    "gap.paused": "Erfassung pausiert",
    "gap.captions-off": "Untertitel waren aus",
    "gap.unreadable": "Untertitel konnten nicht gelesen werden",

    // downloaded document (plain text)
    "txt.participants": "Teilnehmende: {names}",
    "txt.noParticipants": "keine erfasst",
    "txt.gap": "-- {label}, {from} bis {to} --",
  },
};
