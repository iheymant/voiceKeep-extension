export default {
  meta: {
    name: "English", // how this language is named in the language picker (always in its own language)
    locale: "en", // used for plural rules
    timeLocale: "en-US", // clock format, "03:30 PM"
    dateLocale: "en-GB", // date format, "27 Nov 2026"
    hour12: true, // omit to use the language's own habit
    dir: "ltr", // "rtl" for Arabic,
  },

  strings: {
    //  popup: header and lists
    "popup.settings": "Settings",
    "history.title": "Saved meetings",
    "format.label": "Download format",
    "exporter.html": "HTML document",
    "exporter.txt": "Plain text",
    "exporter.clipboard-text": "Copy as text",
    "exporter.pdf": "PDF document",

    "list.empty":
      "Nothing saved yet. Meetings appear here once captions are captured.",
    "list.pruneNote": "Older meetings are removed after {max}.",
    "list.pruneNotePending":
      "Older meetings are removed after {max}. {pending} not downloaded yet.",
    "list.recovered": "Recovered after an interruption",
    "list.alsoActive": "Also active",
    "list.goToTab": "Go to tab",
    "list.meeting": "Meeting",

    "card.live": "Live",
    "card.notDownloaded": "Not downloaded",
    "card.messages.one": "{count} message",
    "card.messages.other": "{count} messages",
    "card.confirmGroup": "Confirm delete",
    "card.deleteQuestion": "Delete this transcript?",
    "card.delete": "Delete",
    "card.keep": "Keep",
    "card.download": "Download",
    "card.otherTab": "This meeting is in another tab",

    // popup: numbers on the card
    "stat.meeting": "Meeting",
    "stat.messages": "Messages",
    "stat.speakers": "Speakers",
    "stat.elapsed": "Elapsed",
    "stat.words": "Words",

    // popup: buttons
    "btn.openMeet": "Open Google Meet",
    "btn.switch": "Go to the meeting tab",
    "btn.gotIt": "Got it",
    "btn.start": "Start capture",
    "btn.pause": "Pause",
    "btn.resume": "Resume",
    "btn.copyDiagnostics": "Copy diagnostics",
    "btn.download": "Download transcript",
    "btn.reloadTab": "Reload tab",
    "btn.endAndSave": "End and save",
    "btn.clear": "Clear",
    "btn.downloadSaved": "Download what is saved",
    "btn.notNow": "Not now",
    "btn.undo": "Undo",

    // popup: the state card
    "state.noMeetingTab.pill": "Not in a meeting",
    "state.noMeetingTab.heading": "Open Google Meet to start capturing",
    "state.noMeetingTab.helper":
      "VoiceKeep reads the captions Meet already shows and keeps a transcript on this device. No audio or video is recorded.",

    "state.meetElsewhere.pill": "Meeting is in another tab",
    "state.meetElsewhere.heading.home": "Meet is open in another tab",
    "state.meetElsewhere.heading.ended": "That meeting has ended and is saved",
    "state.meetElsewhere.heading.asleep": "That tab is asleep",
    "state.meetElsewhere.heading.default": "Your meeting is in another tab",
    "state.meetElsewhere.helper.lobby":
      "You're in the lobby of {code}. Switch to it to join and turn on captions.",
    "state.meetElsewhere.helper.asleep": "Switching to it wakes it up.",
    "state.meetElsewhere.helper.ended":
      "Switch to it, or download the transcript from the list below.",
    "state.meetElsewhere.helper.default":
      "Switch to it to join or start a call.",

    "state.onMeetIdle.lobby.pill": "In the lobby",
    "state.onMeetIdle.lobby.heading": "Ready to join?",
    "state.onMeetIdle.lobby.helper":
      "Join the meeting. Capture starts when captions are on.",
    "state.onMeetIdle.home.pill": "On Google Meet",
    "state.onMeetIdle.home.heading": "Join or start a meeting",
    "state.onMeetIdle.home.helper":
      "Capture starts when captions are on. Nothing is saved from the home page.",

    "state.captionsOff.pill": "Captions are off",
    "state.captionsOff.heading": "Turn on captions (CC) to start capturing",
    "state.captionsOff.helperSaved.one":
      "{count} message is saved. Turn captions back on to continue in the same transcript.",
    "state.captionsOff.helperSaved.other":
      "{count} messages are saved. Turn captions back on to continue in the same transcript.",
    "state.captionsOff.helperEmpty":
      "There is nothing to save until captions are on.",
    "state.captionsOff.tip":
      "Tip: press {key} in the meeting, or use the {label} button at the bottom of the screen.",

    "state.ready.pill": "Ready to capture",
    "state.ready.heading": "Captions are on. Ready to capture",
    "state.ready.helper": "Nothing is saved until you press Start.",

    "state.capturing.pill": "Capturing",
    "state.capturing.heading": "Capturing this meeting",
    "state.capturing.helper": "Saved automatically every few seconds.",

    "state.paused.pill": "Paused",
    "state.paused.heading": "Capture is paused",
    "state.paused.helper": "Captions spoken while paused are not saved.",

    "state.captureBroken.pill": "Can't read captions",
    "state.captureBroken.heading":
      "Captions look on, but VoiceKeep can't read them",
    "state.captureBroken.helper.one":
      "Meet may have changed its page. Your {count} message so far is safe.",
    "state.captureBroken.helper.other":
      "Meet may have changed its page. Your {count} messages so far are safe.",

    "state.meetingEnded.pill": "Meeting ended",
    "state.meetingEnded.heading": "Meeting ended",
    "state.meetingEnded.helper":
      "Saved on this device. Find it later under Saved meetings.",

    "state.needsReload.pill": "Reload needed",
    "state.needsReload.heading": "Reload this tab to keep capturing",
    "state.needsReload.helper":
      "VoiceKeep was updated and this tab is still running the old version. Everything captured up to a few seconds ago is saved.",
    "state.needsReload.note":
      "Reloading makes you leave the call; you can rejoin with the same link.",

    // popup: first run, banners, toasts
    "firstRun.title": "Welcome to VoiceKeep",
    "firstRun.step1": "Open a Meet call",
    "firstRun.step2": "Turn on captions (CC)",
    "firstRun.step3": "Download your transcript when it ends",
    "firstRun.privacy":
      "Everything stays on this device. VoiceKeep also captures what others say, so let people know you're taking notes.",
    "firstRun.reload": "Already have Meet open? Reload that tab once.",

    "banner.dismiss": "Dismiss",
    "banner.save-retrying": "Saving is taking longer than usual. Retrying…",
    "banner.save-failing":
      "Can't save to this device. Download now so nothing is lost.",
    "banner.storage-full":
      "Browser storage is full. Delete old meetings or download this one.",
    "banner.wiped":
      "Saved data was deleted. New captions are saved as a new transcript.",

    "toast.unreachable":
      "Couldn't reach the meeting tab. Reload it and try again.",
    "toast.timeout": "That took too long. Try again.",
    "toast.actionFailed": "Couldn't {verb} capture: {reason}.",
    "toast.cleared": "Transcript cleared.",
    "toast.exportFailed": "Couldn't create the {format} file: {reason}.",
    "toast.copied": "Copied to clipboard.",
    "toast.clipboardBlocked": "Couldn't copy. Download the file instead.",
    "toast.unknownState":
      "VoiceKeep isn't sure what Meet is doing. Your saved meetings are safe.",
    "toast.saved": "Saved. You can download it below.",
    "toast.nothingSaved": "Nothing is saved for this meeting yet.",
    "toast.meetingGone": "That meeting is no longer saved.",
    "toast.deleteFailed": "Couldn't delete: {reason}.",
    "toast.startFailed": "VoiceKeep couldn't start: {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "start",
    "verb.pause": "pause",
    "verb.resume": "resume",
    "verb.end": "end",
    "verb.clear": "clear",
    "verb.undo": "undo",
    "verb.save": "save",
    "verb.update": "update",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.one": "VoiceKeep - capturing, {count} message",
    "tooltip.capturing.other": "VoiceKeep - capturing, {count} messages",
    "tooltip.paused": "VoiceKeep - paused",
    "tooltip.ready": "VoiceKeep - ready to capture",
    "tooltip.captionsOff": "VoiceKeep - captions are off",
    "tooltip.captureBroken": "VoiceKeep - can't read captions",
    "tooltip.needsReload": "VoiceKeep - reload the tab",
    "tooltip.meetingEnded": "VoiceKeep - meeting saved",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep: turn on captions (CC) to capture this meeting.",
    "hint.stale": "VoiceKeep was updated. Reload this tab to keep capturing.",
    "hint.dismiss": "Dismiss",

    // time
    "time.hm": "{h}h {m}m",
    "time.ms": "{m}m {s}s",
    "time.s": "{s}s",

    // settings page
    "options.title": "VoiceKeep settings",
    "options.intro":
      "Changes are saved as you make them. Anything you leave alone follows the defaults, so future updates can improve them.",
    "options.showAdvanced": "Show advanced settings",
    "options.export": "Export settings",
    "options.import": "Import settings",
    "options.resetAll": "Reset all",
    "options.saved": "Saved.",
    "options.couldntSave": "Couldn't save: {reason}.",
    "options.imported": "Settings imported.",
    "options.couldntImport": "Couldn't import that file: {reason}.",
    "options.notSettingsFile": "not a settings file",
    "options.resetDone": "All settings are back to their defaults.",
    "options.loadFailed": "Couldn't load settings: {reason}.",

    "settings.group.capture": "Capture",
    "settings.group.saving": "Saving",
    "settings.group.export": "Export",
    "settings.group.appearance": "Appearance",
    "settings.group.popup": "Popup",
    "settings.group.hints": "Hints",
    "settings.group.features": "Features",
    "settings.group.advanced": "Advanced",
    "settings.resetGroup": "Reset {group}",
    "settings.resetDefault": "Reset to default",
    "settings.applies.reload": "Reload Meet tabs to apply.",
    "settings.applies.nextSession": "Applies to the next meeting.",
    "settings.limit.range": "Allowed: {min} to {max} {unit}.",
    "settings.limit.rangeNoUnit": "Allowed: {min} to {max}.",
    "settings.limit.maxLength":
      "At most {max} characters; letters, digits and _ - . { } only.",
    "settings.limit.invalid": "That value is not allowed.",
    "settings.unit.min": "min",
    "settings.unit.ms": "ms",
    "settings.unit.days": "days",
    "settings.unit.words": "words",

    // settings page: your data
    "data.title": "Your data",
    "data.summary.one": "{count} saved meeting, {used} of about {quota} used.",
    "data.summary.other":
      "{count} saved meetings, {used} of about {quota} used.",
    "data.meter": "{pct}% of storage used",
    "data.download": "Download all meetings (JSON)",
    "data.deleteAll": "Delete all meetings",
    "data.confirm.one": "Delete {count} saved meeting? This cannot be undone.",
    "data.confirm.other":
      "Delete {count} saved meetings? This cannot be undone.",
    "data.deleteEverything": "Delete everything",
    "data.keep": "Keep",
    "data.downloaded.one": "Downloaded {count} meeting.",
    "data.downloaded.other": "Downloaded {count} meetings.",
    "data.couldntExport": "Couldn't export: {reason}.",
    "data.allDeleted": "All saved meetings were deleted.",
    "data.couldntDelete": "Couldn't delete: {reason}.",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "Start capturing automatically when captions are on",

    "settings.capture.rejoinMergeMinutes.label":
      "Treat a rejoin within this time as the same transcript",
    "settings.capture.captionsOffGraceMs.label":
      "Wait before reporting captions off",
    "settings.capture.unreadableAfterMs.label":
      "Wait before reporting captions unreadable",
    "settings.capture.stabilityDelayMs.label": "Caption settle time",
    "settings.capture.stabilityDelayMs.help":
      "A caption must stay unchanged this long before it is stored.",
    "settings.capture.pollIntervalMs.label": "Caption area lookup interval",
    "settings.capture.scanThrottleMs.label": "Caption scan throttle",
    "settings.capture.captureAvatars.label": "Save speakers' profile pictures",
    "settings.capture.captureAvatars.help":
      "Small copies are stored on this device with the transcript and used in downloads. Might not work in current version (under building).",

    "settings.merge.mode.label": "Revised captions",
    "settings.merge.mode.help":
      "overwrite updates an entry when Meet revises it. append-delta only ever appends (0.1.x behaviour).",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "Revision similarity",
    "settings.merge.continuationWindowMs.label": "Continuation window",
    "settings.merge.minSlideWords.label": "Minimum scroll overlap",

    "settings.storage.retentionDays.label":
      "Delete meetings older than this (0 = never)",
    "settings.storage.saveDebounceMs.label":
      "Save this long after the last caption",
    "settings.storage.autoSaveIntervalMs.label": "Safety save interval",
    "settings.storage.autoPruneOnFull.label":
      "When storage is full, delete the oldest meeting",

    "settings.export.defaultFormat.label": "Default download format",
    "settings.export.defaultFormat.option.html": "HTML document",
    "settings.export.defaultFormat.option.txt": "Plain text",
    "settings.export.showTimestamps.label": "Include timestamps",
    "settings.export.turnGapMs.label": "Pause that starts a new speaker turn",
    "settings.export.showAvatars.label": "Show profile pictures in downloads",
    "settings.export.showAvatars.help":
      "Needs captured pictures (see Capture). Speakers without one get their initials.",
    "settings.export.scrollTranscript.label":
      "Scrollable transcript panel in the HTML document",
    "settings.export.scrollTranscript.help":
      "Printing and Save as PDF always use the full text as normal pages.",
    "settings.export.includeGaps.label":
      "Mark paused and captions-off periods in exports",

    "settings.appearance.language.label": "Language",
    "settings.appearance.language.help":
      "Automatic follows your browser's language.",
    "settings.appearance.language.option.auto": "Automatic (browser language)",
    "settings.appearance.theme.label": "Theme",
    "settings.appearance.theme.option.system": "system",
    "settings.appearance.theme.option.light": "light",
    "settings.appearance.theme.option.dark": "dark",

    "settings.ui.showLastCaption.label": "Show the latest caption in the popup",
    "settings.ui.globalBadge.label": "Show REC on every tab while capturing",

    "settings.hints.inPageCaptionsHint.label":
      "Show a hint in Meet when captions are off",
    "settings.hints.staleBanner.label":
      "Warn in Meet when VoiceKeep needs a reload",

    "settings.debug.label": "Debug logging",

    "settings.features.word-count.enabled.label": "Word count",
    "settings.features.word-count.enabled.help":
      "Shows a running word count while capturing and adds a Words row to exports.",

    // downloaded document (HTML)
    "doc.print": "Print / Save as PDF",
    "doc.copy": "Copy transcript",
    "doc.install": "Get your own free transcripts",
    "doc.actions": "Document actions",
    "doc.details": "Meeting details",
    "doc.transcript": "Transcript",
    "doc.transcriptText": "Transcript text",
    "doc.fact.platform": "Platform",
    "doc.fact.date": "Date",
    "doc.fact.duration": "Duration",
    "doc.fact.participants": "Participants",
    "doc.fact.messages": "Messages",
    "doc.participants": "Participants",
    "doc.participantsHint": "(select one to filter the transcript)",
    "doc.search": "Search the transcript",
    "doc.timestamps": "Timestamps",
    "doc.noCaptions": "No captions were recorded.",
    "doc.noMatch": "Nothing matches. Clear the search or the speaker filter.",
    "doc.backToTop": "Back to top",
    "doc.status": "Recording status: {status}",
    "doc.status.interrupted": "interrupted",
    "doc.status.recording": "recording",
    "doc.credit": "Recorded with VoiceKeep",
    "doc.promo.title": "Captured with VoiceKeep",
    "doc.promo.text":
      "Saves your Google Meet captions with speaker names. Everything stays on your device.",
    "doc.promo.button": "Add VoiceKeep to Chrome",
    "doc.gap": "{label}, {from} to {to}",
    "doc.copied": "Copied",
    "doc.selectedToCopy": "Selected. Press Ctrl/Cmd+C to copy",
    "doc.count.one": "{count} message",
    "doc.count.other": "{count} messages",
    "doc.countFiltered.one": "{shown} of {total} message",
    "doc.countFiltered.other": "{shown} of {total} messages",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "VoiceKeep Transcript | {platform}",
    "doc.footerDefault":
      "Generated by VoiceKeep on {generated} | Download Voicekeep - 0xhemant.com/builds/voicekeep",

    "gap.paused": "Capture paused",
    "gap.captions-off": "Captions were off",
    "gap.unreadable": "Captions could not be read",

    // downloaded document (plain text)
    "txt.participants": "Participants: {names}",
    "txt.noParticipants": "none recorded",
    "txt.gap": "-- {label}, {from} to {to} --",
  },
};
