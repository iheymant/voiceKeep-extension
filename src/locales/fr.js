export default {
  meta: {
    name: "Français",
    locale: "fr",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "Paramètres",
    "history.title": "Réunions enregistrées",
    "format.label": "Format de téléchargement",
    "exporter.html": "Document HTML",
    "exporter.txt": "Texte brut",
    "exporter.clipboard-text": "Copier en tant que texte",
    "exporter.pdf": "Document PDF",

    "list.empty":
      "Rien d'enregistré pour le moment. Les réunions apparaissent ici une fois les sous-titres capturés.",
    "list.pruneNote": "Les anciennes réunions sont supprimées après {max}.",
    "list.pruneNotePending":
      "Les anciennes réunions sont supprimées après {max}. Non téléchargées : {pending}.",
    "list.recovered": "Récupérée après une interruption",
    "list.alsoActive": "Également active",
    "list.goToTab": "Aller à l'onglet",
    "list.meeting": "Réunion",

    "card.live": "En direct",
    "card.notDownloaded": "Non téléchargée",
    "card.messages.one": "{count} message",
    "card.messages.many": "{count} de messages",
    "card.messages.other": "{count} messages",
    "card.confirmGroup": "Confirmer la suppression",
    "card.deleteQuestion": "Supprimer cette transcription ?",
    "card.delete": "Supprimer",
    "card.keep": "Conserver",
    "card.download": "Télécharger",
    "card.otherTab": "Cette réunion est dans un autre onglet",

    // popup: numbers on the card
    "stat.meeting": "Réunion",
    "stat.messages": "Messages",
    "stat.speakers": "Intervenants",
    "stat.elapsed": "Temps écoulé",
    "stat.words": "Mots",

    // popup: buttons
    "btn.openMeet": "Ouvrir Google Meet",
    "btn.switch": "Aller à l'onglet de la réunion",
    "btn.gotIt": "Compris",
    "btn.start": "Démarrer la capture",
    "btn.pause": "Pause",
    "btn.resume": "Reprendre",
    "btn.copyDiagnostics": "Copier le diagnostic",
    "btn.download": "Télécharger la transcription",
    "btn.reloadTab": "Recharger l'onglet",
    "btn.endAndSave": "Terminer et enregistrer",
    "btn.clear": "Effacer",
    "btn.downloadSaved": "Télécharger ce qui est enregistré",
    "btn.notNow": "Pas maintenant",
    "btn.undo": "Annuler",

    // popup: the state card
    "state.noMeetingTab.pill": "Pas en réunion",
    "state.noMeetingTab.heading":
      "Ouvrez Google Meet pour commencer la capture",
    "state.noMeetingTab.helper":
      "VoiceKeep lit les sous-titres que Meet affiche déjà et conserve une transcription sur cet appareil. Aucun audio ni vidéo n'est enregistré.",

    "state.meetElsewhere.pill": "Réunion dans un autre onglet",
    "state.meetElsewhere.heading.home": "Meet est ouvert dans un autre onglet",
    "state.meetElsewhere.heading.ended":
      "Cette réunion est terminée et enregistrée",
    "state.meetElsewhere.heading.asleep": "Cet onglet est en veille",
    "state.meetElsewhere.heading.default":
      "Votre réunion est dans un autre onglet",
    "state.meetElsewhere.helper.lobby":
      "Vous êtes dans la salle d'attente de {code}. Passez à cet onglet pour participer et activer les sous-titres.",
    "state.meetElsewhere.helper.asleep": "Y accéder le réactive.",
    "state.meetElsewhere.helper.ended":
      "Passez à cet onglet ou téléchargez la transcription depuis la liste ci-dessous.",
    "state.meetElsewhere.helper.default":
      "Passez à cet onglet pour rejoindre ou démarrer un appel.",

    "state.onMeetIdle.lobby.pill": "Dans la salle d'attente",
    "state.onMeetIdle.lobby.heading": "Prêt à participer ?",
    "state.onMeetIdle.lobby.helper":
      "Rejoignez la réunion. La capture démarre quand les sous-titres sont activés.",
    "state.onMeetIdle.home.pill": "Sur Google Meet",
    "state.onMeetIdle.home.heading": "Rejoignez ou démarrez une réunion",
    "state.onMeetIdle.home.helper":
      "La capture démarre quand les sous-titres sont activés. Rien n'est enregistré depuis la page d'accueil.",

    "state.captionsOff.pill": "Sous-titres désactivés",
    "state.captionsOff.heading":
      "Activez les sous-titres (CC) pour commencer la capture",
    "state.captionsOff.helperSaved.one":
      "{count} message est enregistré. Réactivez les sous-titres pour continuer dans la même transcription.",
    "state.captionsOff.helperSaved.many":
      "{count} de messages sont enregistrés. Réactivez les sous-titres pour continuer dans la même transcription.",
    "state.captionsOff.helperSaved.other":
      "{count} messages sont enregistrés. Réactivez les sous-titres pour continuer dans la même transcription.",
    "state.captionsOff.helperEmpty":
      "Il n'y a rien à enregistrer tant que les sous-titres ne sont pas activés.",
    "state.captionsOff.tip":
      "Astuce : appuyez sur {key} pendant la réunion ou utilisez le bouton {label} en bas de l'écran.",

    "state.ready.pill": "Prêt à capturer",
    "state.ready.heading": "Sous-titres activés. Prêt à capturer",
    "state.ready.helper":
      "Rien n'est enregistré tant que vous n'appuyez pas sur Démarrer.",

    "state.capturing.pill": "Capture en cours",
    "state.capturing.heading": "Capture de cette réunion en cours",
    "state.capturing.helper":
      "Enregistrement automatique toutes les quelques secondes.",

    "state.paused.pill": "En pause",
    "state.paused.heading": "La capture est en pause",
    "state.paused.helper":
      "Les sous-titres prononcés pendant la pause ne sont pas enregistrés.",

    "state.captureBroken.pill": "Sous-titres illisibles",
    "state.captureBroken.heading":
      "Les sous-titres semblent activés, mais VoiceKeep ne peut pas les lire",
    "state.captureBroken.helper.one":
      "Meet a peut-être modifié sa page. Ce qui est enregistré jusqu'ici ({count} message) est en sécurité.",
    "state.captureBroken.helper.many":
      "Meet a peut-être modifié sa page. Vos {count} de messages jusqu'ici sont en sécurité.",
    "state.captureBroken.helper.other":
      "Meet a peut-être modifié sa page. Vos {count} messages jusqu'ici sont en sécurité.",

    "state.meetingEnded.pill": "Réunion terminée",
    "state.meetingEnded.heading": "Réunion terminée",
    "state.meetingEnded.helper":
      "Enregistrée sur cet appareil. Retrouvez-la plus tard dans Réunions enregistrées.",

    "state.needsReload.pill": "Rechargement requis",
    "state.needsReload.heading":
      "Rechargez cet onglet pour continuer la capture",
    "state.needsReload.helper":
      "VoiceKeep a été mis à jour et cet onglet exécute encore l'ancienne version. Tout ce qui a été capturé jusqu'à il y a quelques secondes est enregistré.",
    "state.needsReload.note":
      "Le rechargement vous fait quitter l'appel ; vous pouvez le rejoindre avec le même lien.",

    // popup: first run, banners, toasts
    "firstRun.title": "Bienvenue dans VoiceKeep",
    "firstRun.step1": "Ouvrez un appel Meet",
    "firstRun.step2": "Activez les sous-titres (CC)",
    "firstRun.step3": "Téléchargez votre transcription à la fin",
    "firstRun.privacy":
      "Tout reste sur cet appareil. VoiceKeep capture aussi ce que disent les autres : prévenez-les que vous prenez des notes.",
    "firstRun.reload": "Meet est déjà ouvert ? Rechargez cet onglet une fois.",

    "banner.dismiss": "Ignorer",
    "banner.save-retrying":
      "L'enregistrement prend plus de temps que d'habitude. Nouvelle tentative…",
    "banner.save-failing":
      "Impossible d'enregistrer sur cet appareil. Téléchargez maintenant pour ne rien perdre.",
    "banner.storage-full":
      "Le stockage du navigateur est plein. Supprimez d'anciennes réunions ou téléchargez celle-ci.",
    "banner.wiped":
      "Les données enregistrées ont été supprimées. Les nouveaux sous-titres sont enregistrés dans une nouvelle transcription.",

    "toast.unreachable":
      "Impossible de joindre l'onglet de la réunion. Rechargez-le et réessayez.",
    "toast.timeout": "Cela a pris trop de temps. Réessayez.",
    "toast.actionFailed": "Impossible de {verb} la capture : {reason}.",
    "toast.cleared": "Transcription effacée.",
    "toast.exportFailed": "Impossible de créer le fichier {format} : {reason}.",
    "toast.copied": "Copié dans le presse-papiers.",
    "toast.clipboardBlocked":
      "Impossible de copier. Téléchargez plutôt le fichier.",
    "toast.unknownState":
      "VoiceKeep ne sait pas ce que fait Meet. Vos réunions enregistrées sont en sécurité.",
    "toast.saved": "Enregistré. Vous pouvez le télécharger ci-dessous.",
    "toast.nothingSaved": "Rien n'est encore enregistré pour cette réunion.",
    "toast.meetingGone": "Cette réunion n'est plus enregistrée.",
    "toast.deleteFailed": "Impossible de supprimer : {reason}.",
    "toast.startFailed": "VoiceKeep n'a pas pu démarrer : {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "démarrer",
    "verb.pause": "mettre en pause",
    "verb.resume": "reprendre",
    "verb.end": "terminer",
    "verb.clear": "effacer",
    "verb.undo": "annuler",
    "verb.save": "enregistrer",
    "verb.update": "mettre à jour",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.one": "VoiceKeep - capture en cours, {count} message",
    "tooltip.capturing.many":
      "VoiceKeep - capture en cours, {count} de messages",
    "tooltip.capturing.other": "VoiceKeep - capture en cours, {count} messages",
    "tooltip.paused": "VoiceKeep - en pause",
    "tooltip.ready": "VoiceKeep - prêt à capturer",
    "tooltip.captionsOff": "VoiceKeep - sous-titres désactivés",
    "tooltip.captureBroken": "VoiceKeep - sous-titres illisibles",
    "tooltip.needsReload": "VoiceKeep - rechargez l'onglet",
    "tooltip.meetingEnded": "VoiceKeep - réunion enregistrée",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep : activez les sous-titres (CC) pour capturer cette réunion.",
    "hint.stale":
      "VoiceKeep a été mis à jour. Rechargez cet onglet pour continuer la capture.",
    "hint.dismiss": "Ignorer",

    // time
    "time.hm": "{h} h {m} min",
    "time.ms": "{m} min {s} s",
    "time.s": "{s} s",

    // settings page
    "options.title": "Paramètres de VoiceKeep",
    "options.intro":
      "Les modifications sont enregistrées au fur et à mesure. Ce que vous ne changez pas suit les valeurs par défaut, ce qui permet de les améliorer lors des prochaines mises à jour.",
    "options.showAdvanced": "Afficher les paramètres avancés",
    "options.export": "Exporter les paramètres",
    "options.import": "Importer les paramètres",
    "options.resetAll": "Tout réinitialiser",
    "options.saved": "Enregistré.",
    "options.couldntSave": "Impossible d'enregistrer : {reason}.",
    "options.imported": "Paramètres importés.",
    "options.couldntImport": "Impossible d'importer ce fichier : {reason}.",
    "options.notSettingsFile": "ce n'est pas un fichier de paramètres",
    "options.resetDone":
      "Tous les paramètres sont revenus à leurs valeurs par défaut.",
    "options.loadFailed": "Impossible de charger les paramètres : {reason}.",

    "settings.group.capture": "Capture",
    "settings.group.saving": "Enregistrement",
    "settings.group.export": "Exportation",
    "settings.group.appearance": "Apparence",
    "settings.group.popup": "Fenêtre contextuelle",
    "settings.group.hints": "Astuces",
    "settings.group.features": "Fonctionnalités",
    "settings.group.advanced": "Avancé",
    "settings.resetGroup": "Réinitialiser {group}",
    "settings.resetDefault": "Rétablir la valeur par défaut",
    "settings.applies.reload": "Rechargez les onglets Meet pour appliquer.",
    "settings.applies.nextSession": "S'applique à la prochaine réunion.",
    "settings.limit.range": "Valeurs autorisées : de {min} à {max} {unit}.",
    "settings.limit.rangeNoUnit": "Valeurs autorisées : de {min} à {max}.",
    "settings.limit.maxLength":
      "{max} caractères maximum ; lettres, chiffres et _ - . { } uniquement.",
    "settings.limit.invalid": "Cette valeur n'est pas autorisée.",
    "settings.unit.min": "min",
    "settings.unit.ms": "ms",
    "settings.unit.days": "jours",
    "settings.unit.words": "mots",

    // settings page: your data
    "data.title": "Vos données",
    "data.summary.one":
      "{count} réunion enregistrée, {used} utilisés sur environ {quota}.",
    "data.summary.many":
      "{count} de réunions enregistrées, {used} utilisés sur environ {quota}.",
    "data.summary.other":
      "{count} réunions enregistrées, {used} utilisés sur environ {quota}.",
    "data.meter": "{pct} % du stockage utilisé",
    "data.download": "Télécharger toutes les réunions (JSON)",
    "data.deleteAll": "Supprimer toutes les réunions",
    "data.confirm.one":
      "Supprimer {count} réunion enregistrée ? Cette action est irréversible.",
    "data.confirm.many":
      "Supprimer {count} de réunions enregistrées ? Cette action est irréversible.",
    "data.confirm.other":
      "Supprimer {count} réunions enregistrées ? Cette action est irréversible.",
    "data.deleteEverything": "Tout supprimer",
    "data.keep": "Conserver",
    "data.downloaded.one": "{count} réunion téléchargée.",
    "data.downloaded.many": "{count} de réunions téléchargées.",
    "data.downloaded.other": "{count} réunions téléchargées.",
    "data.couldntExport": "Impossible d'exporter : {reason}.",
    "data.allDeleted": "Toutes les réunions enregistrées ont été supprimées.",
    "data.couldntDelete": "Impossible de supprimer : {reason}.",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "Démarrer la capture automatiquement quand les sous-titres sont activés",

    "settings.capture.rejoinMergeMinutes.label":
      "Considérer une reconnexion dans ce délai comme la même transcription",
    "settings.capture.captionsOffGraceMs.label":
      "Attente avant de signaler des sous-titres désactivés",
    "settings.capture.unreadableAfterMs.label":
      "Attente avant de signaler des sous-titres illisibles",
    "settings.capture.stabilityDelayMs.label":
      "Délai de stabilisation des sous-titres",
    "settings.capture.stabilityDelayMs.help":
      "Un sous-titre doit rester inchangé pendant ce délai avant d'être enregistré.",
    "settings.capture.pollIntervalMs.label":
      "Intervalle de recherche de la zone de sous-titres",
    "settings.capture.scanThrottleMs.label":
      "Limitation de l'analyse des sous-titres",
    "settings.capture.captureAvatars.label":
      "Enregistrer les photos de profil des intervenants",
    "settings.capture.captureAvatars.help":
      "De petites copies sont stockées sur cet appareil avec la transcription et utilisées dans les téléchargements. Peut ne pas fonctionner dans la version actuelle (en construction).",

    "settings.merge.mode.label": "Sous-titres révisés",
    "settings.merge.mode.help":
      "overwrite met à jour une entrée quand Meet la révise. append-delta ajoute uniquement à la suite (comportement de 0.1.x).",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "Similarité des révisions",
    "settings.merge.continuationWindowMs.label": "Fenêtre de continuation",
    "settings.merge.minSlideWords.label": "Chevauchement minimal du défilement",

    "settings.storage.retentionDays.label":
      "Supprimer les réunions plus anciennes que (0 = jamais)",
    "settings.storage.saveDebounceMs.label":
      "Enregistrer ce délai après le dernier sous-titre",
    "settings.storage.autoSaveIntervalMs.label":
      "Intervalle d'enregistrement de sécurité",
    "settings.storage.autoPruneOnFull.label":
      "Quand le stockage est plein, supprimer la plus ancienne réunion",

    "settings.export.defaultFormat.label":
      "Format de téléchargement par défaut",
    "settings.export.defaultFormat.option.html": "Document HTML",
    "settings.export.defaultFormat.option.txt": "Texte brut",
    "settings.export.showTimestamps.label": "Inclure les horodatages",
    "settings.export.turnGapMs.label":
      "Pause qui commence un nouveau tour de parole",
    "settings.export.showAvatars.label":
      "Afficher les photos de profil dans les téléchargements",
    "settings.export.showAvatars.help":
      "Nécessite des photos capturées (voir Capture). Les intervenants sans photo affichent leurs initiales.",
    "settings.export.scrollTranscript.label":
      "Panneau de transcription défilant dans le document HTML",
    "settings.export.scrollTranscript.help":
      "L'impression et Enregistrer au format PDF utilisent toujours le texte complet en pages normales.",
    "settings.export.includeGaps.label":
      "Signaler les périodes de pause et de sous-titres désactivés dans les exportations",

    "settings.appearance.language.label": "Langue",
    "settings.appearance.language.help":
      "Automatique suit la langue de votre navigateur.",
    "settings.appearance.language.option.auto":
      "Automatique (langue du navigateur)",
    "settings.appearance.theme.label": "Thème",
    "settings.appearance.theme.option.system": "système",
    "settings.appearance.theme.option.light": "clair",
    "settings.appearance.theme.option.dark": "sombre",

    "settings.ui.showLastCaption.label":
      "Afficher le dernier sous-titre dans la fenêtre",
    "settings.ui.globalBadge.label":
      "Afficher REC sur chaque onglet pendant la capture",

    "settings.hints.inPageCaptionsHint.label":
      "Afficher une astuce dans Meet quand les sous-titres sont désactivés",
    "settings.hints.staleBanner.label":
      "Avertir dans Meet quand VoiceKeep doit être rechargé",

    "settings.debug.label": "Journal de débogage",

    "settings.features.word-count.enabled.label": "Compteur de mots",
    "settings.features.word-count.enabled.help":
      "Affiche un compteur de mots en direct pendant la capture et ajoute une ligne Mots aux exportations.",

    // downloaded document (HTML)
    "doc.print": "Imprimer / Enregistrer au format PDF",
    "doc.copy": "Copier la transcription",
    "doc.install": "Obtenez vos propres transcriptions gratuites",
    "doc.actions": "Actions du document",
    "doc.details": "Détails de la réunion",
    "doc.transcript": "Transcription",
    "doc.transcriptText": "Texte de la transcription",
    "doc.fact.platform": "Plateforme",
    "doc.fact.date": "Date",
    "doc.fact.duration": "Durée",
    "doc.fact.participants": "Participants",
    "doc.fact.messages": "Messages",
    "doc.participants": "Participants",
    "doc.participantsHint":
      "(sélectionnez-en un pour filtrer la transcription)",
    "doc.search": "Rechercher dans la transcription",
    "doc.timestamps": "Horodatages",
    "doc.noCaptions": "Aucun sous-titre n'a été enregistré.",
    "doc.noMatch":
      "Aucun résultat. Effacez la recherche ou le filtre d'intervenant.",
    "doc.backToTop": "Retour en haut",
    "doc.status": "État de l'enregistrement : {status}",
    "doc.status.interrupted": "interrompu",
    "doc.status.recording": "en cours",
    "doc.credit": "Enregistré avec VoiceKeep",
    "doc.promo.title": "Capturé avec VoiceKeep",
    "doc.promo.text":
      "Enregistre vos sous-titres Google Meet avec les noms des intervenants. Tout reste sur votre appareil.",
    "doc.promo.button": "Ajouter VoiceKeep à Chrome",
    "doc.gap": "{label}, de {from} à {to}",
    "doc.copied": "Copié",
    "doc.selectedToCopy": "Sélectionné. Appuyez sur Ctrl/Cmd+C pour copier",
    "doc.count.one": "{count} message",
    "doc.count.many": "{count} de messages",
    "doc.count.other": "{count} messages",
    "doc.countFiltered.one": "{shown} sur {total} message",
    "doc.countFiltered.many": "{shown} sur {total} de messages",
    "doc.countFiltered.other": "{shown} sur {total} messages",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "Transcription VoiceKeep | {platform}",
    "doc.footerDefault":
      "Généré par VoiceKeep le {generated} | Download Voicekeep - 0xhemant.com/builds/voicekeep",

    "gap.paused": "Capture en pause",
    "gap.captions-off": "Les sous-titres étaient désactivés",
    "gap.unreadable": "Impossible de lire les sous-titres",

    // downloaded document (plain text)
    "txt.participants": "Participants : {names}",
    "txt.noParticipants": "aucun enregistré",
    "txt.gap": "-- {label}, de {from} à {to} --",
  },
};
