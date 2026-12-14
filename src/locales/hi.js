export default {
  meta: {
    name: "हिन्दी",
    locale: "hi",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "सेटिंग्स",
    "history.title": "सेव की गई मीटिंग",
    "format.label": "डाउनलोड फ़ॉर्मैट",
    "exporter.html": "HTML दस्तावेज़",
    "exporter.txt": "सादा टेक्स्ट",
    "exporter.clipboard-text": "टेक्स्ट के रूप में कॉपी करें",
    "exporter.pdf": "PDF दस्तावेज़",

    "list.empty":
      "अभी कुछ सेव नहीं है। कैप्शन कैप्चर होने पर मीटिंग यहाँ दिखेंगी।",
    "list.pruneNote": "{max} से ज़्यादा होने पर पुरानी मीटिंग हटा दी जाती हैं।",
    "list.pruneNotePending":
      "{max} से ज़्यादा होने पर पुरानी मीटिंग हटा दी जाती हैं। {pending} अभी डाउनलोड नहीं हुईं।",
    "list.recovered": "रुकावट के बाद वापस पाई गई",
    "list.alsoActive": "यह भी सक्रिय",
    "list.goToTab": "टैब पर जाएँ",
    "list.meeting": "मीटिंग",

    "card.live": "लाइव",
    "card.notDownloaded": "डाउनलोड नहीं हुआ",
    "card.messages.one": "{count} संदेश",
    "card.messages.other": "{count} संदेश",
    "card.confirmGroup": "हटाने की पुष्टि करें",
    "card.deleteQuestion": "यह ट्रांसक्रिप्ट हटाएँ?",
    "card.delete": "हटाएँ",
    "card.keep": "रखें",
    "card.download": "डाउनलोड करें",
    "card.otherTab": "यह मीटिंग दूसरे टैब में है",

    // popup: numbers on the card
    "stat.meeting": "मीटिंग",
    "stat.messages": "संदेश",
    "stat.speakers": "वक्ता",
    "stat.elapsed": "बीता समय",
    "stat.words": "शब्द",

    // popup: buttons
    "btn.openMeet": "Google Meet खोलें",
    "btn.switch": "मीटिंग टैब पर जाएँ",
    "btn.gotIt": "समझ गया",
    "btn.start": "कैप्चर शुरू करें",
    "btn.pause": "रोकें",
    "btn.resume": "फिर शुरू करें",
    "btn.copyDiagnostics": "डायग्नोस्टिक्स कॉपी करें",
    "btn.download": "ट्रांसक्रिप्ट डाउनलोड करें",
    "btn.reloadTab": "टैब रीलोड करें",
    "btn.endAndSave": "समाप्त करें और सेव करें",
    "btn.clear": "साफ़ करें",
    "btn.downloadSaved": "सेव किया हुआ डाउनलोड करें",
    "btn.notNow": "अभी नहीं",
    "btn.undo": "पूर्ववत करें",

    // popup: the state card
    "state.noMeetingTab.pill": "मीटिंग में नहीं",
    "state.noMeetingTab.heading": "कैप्चर शुरू करने के लिए Google Meet खोलें",
    "state.noMeetingTab.helper":
      "VoiceKeep वही कैप्शन पढ़ता है जो Meet पहले से दिखाता है, और ट्रांसक्रिप्ट इसी डिवाइस पर रखता है। कोई ऑडियो या वीडियो रिकॉर्ड नहीं होता।",

    "state.meetElsewhere.pill": "मीटिंग दूसरे टैब में है",
    "state.meetElsewhere.heading.home": "Meet दूसरे टैब में खुला है",
    "state.meetElsewhere.heading.ended": "वह मीटिंग खत्म हो चुकी है और सेव है",
    "state.meetElsewhere.heading.asleep": "वह टैब निष्क्रिय है",
    "state.meetElsewhere.heading.default": "आपकी मीटिंग दूसरे टैब में है",
    "state.meetElsewhere.helper.lobby":
      "आप {code} के लॉबी में हैं। जुड़ने और कैप्शन चालू करने के लिए उस टैब पर जाएँ।",
    "state.meetElsewhere.helper.asleep":
      "उस पर जाने से वह फिर सक्रिय हो जाएगा।",
    "state.meetElsewhere.helper.ended":
      "उस पर जाएँ, या नीचे की सूची से ट्रांसक्रिप्ट डाउनलोड करें।",
    "state.meetElsewhere.helper.default":
      "कॉल में जुड़ने या शुरू करने के लिए उस पर जाएँ।",

    "state.onMeetIdle.lobby.pill": "लॉबी में",
    "state.onMeetIdle.lobby.heading": "जुड़ने के लिए तैयार?",
    "state.onMeetIdle.lobby.helper":
      "मीटिंग से जुड़ें। कैप्शन चालू होते ही कैप्चर शुरू हो जाएगा।",
    "state.onMeetIdle.home.pill": "Google Meet पर",
    "state.onMeetIdle.home.heading": "मीटिंग में जुड़ें या शुरू करें",
    "state.onMeetIdle.home.helper":
      "कैप्शन चालू होते ही कैप्चर शुरू हो जाएगा। होम पेज से कुछ सेव नहीं होता।",

    "state.captionsOff.pill": "कैप्शन बंद हैं",
    "state.captionsOff.heading":
      "कैप्चर शुरू करने के लिए कैप्शन (CC) चालू करें",
    "state.captionsOff.helperSaved.one":
      "{count} संदेश सेव है। उसी ट्रांसक्रिप्ट में जारी रखने के लिए कैप्शन फिर चालू करें।",
    "state.captionsOff.helperSaved.other":
      "{count} संदेश सेव हैं। उसी ट्रांसक्रिप्ट में जारी रखने के लिए कैप्शन फिर चालू करें।",
    "state.captionsOff.helperEmpty":
      "कैप्शन चालू होने तक सेव करने के लिए कुछ नहीं है।",
    "state.captionsOff.tip":
      "सुझाव: मीटिंग में {key} दबाएँ, या स्क्रीन के नीचे {label} बटन इस्तेमाल करें।",

    "state.ready.pill": "कैप्चर के लिए तैयार",
    "state.ready.heading": "कैप्शन चालू हैं। कैप्चर के लिए तैयार",
    "state.ready.helper": "शुरू करें दबाने तक कुछ सेव नहीं होता।",

    "state.capturing.pill": "कैप्चर हो रहा है",
    "state.capturing.heading": "यह मीटिंग कैप्चर हो रही है",
    "state.capturing.helper": "हर कुछ सेकंड में अपने आप सेव होता है।",

    "state.paused.pill": "रुका हुआ",
    "state.paused.heading": "कैप्चर रुका हुआ है",
    "state.paused.helper": "रुके रहने के दौरान बोले गए कैप्शन सेव नहीं होते।",

    "state.captureBroken.pill": "कैप्शन नहीं पढ़ सकते",
    "state.captureBroken.heading":
      "कैप्शन चालू लगते हैं, पर VoiceKeep उन्हें पढ़ नहीं पा रहा",
    "state.captureBroken.helper.one":
      "Meet ने शायद अपना पेज बदल दिया है। अब तक का आपका {count} संदेश सुरक्षित है।",
    "state.captureBroken.helper.other":
      "Meet ने शायद अपना पेज बदल दिया है। अब तक के आपके {count} संदेश सुरक्षित हैं।",

    "state.meetingEnded.pill": "मीटिंग खत्म हुई",
    "state.meetingEnded.heading": "मीटिंग खत्म हुई",
    "state.meetingEnded.helper":
      "इस डिवाइस पर सेव है। बाद में 'सेव की गई मीटिंग' में देखें।",

    "state.needsReload.pill": "रीलोड ज़रूरी",
    "state.needsReload.heading": "कैप्चर जारी रखने के लिए यह टैब रीलोड करें",
    "state.needsReload.helper":
      "VoiceKeep अपडेट हो गया है और यह टैब अभी पुराना वर्शन चला रहा है। कुछ सेकंड पहले तक का सब कुछ सेव है।",
    "state.needsReload.note":
      "रीलोड करने पर आप कॉल से बाहर हो जाएँगे; उसी लिंक से दोबारा जुड़ सकते हैं।",

    // popup: first run, banners, toasts
    "firstRun.title": "VoiceKeep में आपका स्वागत है",
    "firstRun.step1": "Meet कॉल खोलें",
    "firstRun.step2": "कैप्शन (CC) चालू करें",
    "firstRun.step3": "कॉल खत्म होने पर अपना ट्रांसक्रिप्ट डाउनलोड करें",
    "firstRun.privacy":
      "सब कुछ इसी डिवाइस पर रहता है। VoiceKeep दूसरों की बात भी कैप्चर करता है, इसलिए लोगों को बता दें कि आप नोट्स ले रहे हैं।",
    "firstRun.reload": "Meet पहले से खुला है? उस टैब को एक बार रीलोड करें।",

    "banner.dismiss": "बंद करें",
    "banner.save-retrying":
      "सेव करने में सामान्य से ज़्यादा समय लग रहा है। दोबारा कोशिश हो रही है…",
    "banner.save-failing":
      "इस डिवाइस पर सेव नहीं हो पा रहा। अभी डाउनलोड करें ताकि कुछ खोए नहीं।",
    "banner.storage-full":
      "ब्राउज़र स्टोरेज भर गया है। पुरानी मीटिंग हटाएँ या इसे डाउनलोड करें।",
    "banner.wiped":
      "सेव किया डेटा हटा दिया गया था। नए कैप्शन नए ट्रांसक्रिप्ट के रूप में सेव होंगे।",

    "toast.unreachable":
      "मीटिंग टैब तक नहीं पहुँच सके। उसे रीलोड करके फिर कोशिश करें।",
    "toast.timeout": "इसमें बहुत समय लगा। फिर कोशिश करें।",
    "toast.actionFailed": "कैप्चर को {verb} में समस्या आई: {reason}।",
    "toast.cleared": "ट्रांसक्रिप्ट साफ़ हो गया।",
    "toast.exportFailed": "{format} फ़ाइल नहीं बन सकी: {reason}।",
    "toast.copied": "क्लिपबोर्ड पर कॉपी हो गया।",
    "toast.clipboardBlocked": "कॉपी नहीं हो सका। इसके बजाय फ़ाइल डाउनलोड करें।",
    "toast.unknownState":
      "VoiceKeep को पक्का पता नहीं कि Meet में क्या हो रहा है। आपकी सेव की गई मीटिंग सुरक्षित हैं।",
    "toast.saved": "सेव हो गया। आप इसे नीचे से डाउनलोड कर सकते हैं।",
    "toast.nothingSaved": "इस मीटिंग के लिए अभी कुछ सेव नहीं है।",
    "toast.meetingGone": "यह मीटिंग अब सेव नहीं है।",
    "toast.deleteFailed": "हटा नहीं सके: {reason}।",
    "toast.startFailed": "VoiceKeep शुरू नहीं हो सका: {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "शुरू करने",
    "verb.pause": "रोकने",
    "verb.resume": "फिर शुरू करने",
    "verb.end": "समाप्त करने",
    "verb.clear": "साफ़ करने",
    "verb.undo": "पूर्ववत करने",
    "verb.save": "सेव करने",
    "verb.update": "अपडेट करने",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.one": "VoiceKeep - कैप्चर हो रहा है, {count} संदेश",
    "tooltip.capturing.other": "VoiceKeep - कैप्चर हो रहा है, {count} संदेश",
    "tooltip.paused": "VoiceKeep - रुका हुआ",
    "tooltip.ready": "VoiceKeep - कैप्चर के लिए तैयार",
    "tooltip.captionsOff": "VoiceKeep - कैप्शन बंद हैं",
    "tooltip.captureBroken": "VoiceKeep - कैप्शन नहीं पढ़ सकते",
    "tooltip.needsReload": "VoiceKeep - टैब रीलोड करें",
    "tooltip.meetingEnded": "VoiceKeep - मीटिंग सेव हुई",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep: इस मीटिंग को कैप्चर करने के लिए कैप्शन (CC) चालू करें।",
    "hint.stale":
      "VoiceKeep अपडेट हो गया है। कैप्चर जारी रखने के लिए यह टैब रीलोड करें।",
    "hint.dismiss": "बंद करें",

    // time
    "time.hm": "{h} घंटे {m} मिनट",
    "time.ms": "{m} मिनट {s} सेकंड",
    "time.s": "{s} सेकंड",

    // settings page
    "options.title": "VoiceKeep सेटिंग्स",
    "options.intro":
      "बदलाव करते ही सेव हो जाते हैं। जिन्हें आप नहीं बदलते वे डिफ़ॉल्ट का पालन करते हैं, ताकि आगे के अपडेट उन्हें बेहतर बना सकें।",
    "options.showAdvanced": "एडवांस्ड सेटिंग्स दिखाएँ",
    "options.export": "सेटिंग्स एक्सपोर्ट करें",
    "options.import": "सेटिंग्स इंपोर्ट करें",
    "options.resetAll": "सब रीसेट करें",
    "options.saved": "सेव हो गया।",
    "options.couldntSave": "सेव नहीं हो सका: {reason}।",
    "options.imported": "सेटिंग्स इंपोर्ट हो गईं।",
    "options.couldntImport": "वह फ़ाइल इंपोर्ट नहीं हो सकी: {reason}।",
    "options.notSettingsFile": "यह सेटिंग्स फ़ाइल नहीं है",
    "options.resetDone": "सभी सेटिंग्स डिफ़ॉल्ट पर लौट आई हैं।",
    "options.loadFailed": "सेटिंग्स लोड नहीं हो सकीं: {reason}।",

    "settings.group.capture": "कैप्चर",
    "settings.group.saving": "सेविंग",
    "settings.group.export": "एक्सपोर्ट",
    "settings.group.appearance": "दिखावट",
    "settings.group.popup": "पॉपअप",
    "settings.group.hints": "संकेत",
    "settings.group.features": "फ़ीचर",
    "settings.group.advanced": "एडवांस्ड",
    "settings.resetGroup": "{group} रीसेट करें",
    "settings.resetDefault": "डिफ़ॉल्ट पर रीसेट करें",
    "settings.applies.reload": "लागू करने के लिए Meet टैब रीलोड करें।",
    "settings.applies.nextSession": "अगली मीटिंग से लागू होगा।",
    "settings.limit.range": "मान्य: {min} से {max} {unit}।",
    "settings.limit.rangeNoUnit": "मान्य: {min} से {max}।",
    "settings.limit.maxLength":
      "अधिकतम {max} अक्षर; सिर्फ़ अक्षर, अंक और _ - . { }।",
    "settings.limit.invalid": "यह मान मान्य नहीं है।",
    "settings.unit.min": "मिनट",
    "settings.unit.ms": "ms",
    "settings.unit.days": "दिन",
    "settings.unit.words": "शब्द",

    // settings page: your data
    "data.title": "आपका डेटा",
    "data.summary.one":
      "{count} सेव की गई मीटिंग, लगभग {quota} में से {used} उपयोग में।",
    "data.summary.other":
      "{count} सेव की गई मीटिंग, लगभग {quota} में से {used} उपयोग में।",
    "data.meter": "{pct}% स्टोरेज उपयोग में",
    "data.download": "सभी मीटिंग डाउनलोड करें (JSON)",
    "data.deleteAll": "सभी मीटिंग हटाएँ",
    "data.confirm.one":
      "{count} सेव की गई मीटिंग हटाएँ? इसे वापस नहीं किया जा सकता।",
    "data.confirm.other":
      "{count} सेव की गई मीटिंग हटाएँ? इसे वापस नहीं किया जा सकता।",
    "data.deleteEverything": "सब कुछ हटाएँ",
    "data.keep": "रखें",
    "data.downloaded.one": "{count} मीटिंग डाउनलोड हुई।",
    "data.downloaded.other": "{count} मीटिंग डाउनलोड हुईं।",
    "data.couldntExport": "एक्सपोर्ट नहीं हो सका: {reason}।",
    "data.allDeleted": "सभी सेव की गई मीटिंग हटा दी गईं।",
    "data.couldntDelete": "हटा नहीं सके: {reason}।",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "कैप्शन चालू होते ही अपने आप कैप्चर शुरू करें",

    "settings.capture.rejoinMergeMinutes.label":
      "इतने समय के भीतर दोबारा जुड़ने को उसी ट्रांसक्रिप्ट का हिस्सा मानें",
    "settings.capture.captionsOffGraceMs.label":
      "कैप्शन बंद बताने से पहले प्रतीक्षा",
    "settings.capture.unreadableAfterMs.label":
      "कैप्शन न पढ़ पाने की सूचना से पहले प्रतीक्षा",
    "settings.capture.stabilityDelayMs.label": "कैप्शन स्थिर होने का समय",
    "settings.capture.stabilityDelayMs.help":
      "कैप्शन को सेव होने से पहले इतनी देर तक बिना बदलाव के रहना होगा।",
    "settings.capture.pollIntervalMs.label": "कैप्शन क्षेत्र खोजने का अंतराल",
    "settings.capture.scanThrottleMs.label": "कैप्शन स्कैन थ्रॉटल",
    "settings.capture.captureAvatars.label":
      "वक्ताओं की प्रोफ़ाइल फ़ोटो सेव करें",
    "settings.capture.captureAvatars.help":
      "छोटी कॉपी ट्रांसक्रिप्ट के साथ इसी डिवाइस पर रखी जाती हैं और डाउनलोड में इस्तेमाल होती हैं। मौजूदा वर्शन में शायद काम न करे (निर्माणाधीन)।",

    "settings.merge.mode.label": "संशोधित कैप्शन",
    "settings.merge.mode.help":
      "overwrite तब एंट्री अपडेट करता है जब Meet उसे संशोधित करता है। append-delta सिर्फ़ जोड़ता है (0.1.x जैसा व्यवहार)।",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "संशोधन समानता",
    "settings.merge.continuationWindowMs.label": "निरंतरता अवधि",
    "settings.merge.minSlideWords.label": "स्क्रोल का न्यूनतम ओवरलैप",

    "settings.storage.retentionDays.label":
      "इससे पुरानी मीटिंग हटाएँ (0 = कभी नहीं)",
    "settings.storage.saveDebounceMs.label":
      "आख़िरी कैप्शन के इतनी देर बाद सेव करें",
    "settings.storage.autoSaveIntervalMs.label": "सुरक्षा सेव का अंतराल",
    "settings.storage.autoPruneOnFull.label":
      "स्टोरेज भरने पर सबसे पुरानी मीटिंग हटाएँ",

    "settings.export.defaultFormat.label": "डिफ़ॉल्ट डाउनलोड फ़ॉर्मैट",
    "settings.export.defaultFormat.option.html": "HTML दस्तावेज़",
    "settings.export.defaultFormat.option.txt": "सादा टेक्स्ट",
    "settings.export.showTimestamps.label": "टाइमस्टैम्प शामिल करें",
    "settings.export.turnGapMs.label": "नया वक्ता-टर्न शुरू करने वाला विराम",
    "settings.export.showAvatars.label": "डाउनलोड में प्रोफ़ाइल फ़ोटो दिखाएँ",
    "settings.export.showAvatars.help":
      "कैप्चर की गई फ़ोटो चाहिए (कैप्चर देखें)। जिन वक्ताओं की फ़ोटो नहीं है उनके नाम के पहले अक्षर दिखते हैं।",
    "settings.export.scrollTranscript.label":
      "HTML दस्तावेज़ में स्क्रोल होने वाला ट्रांसक्रिप्ट पैनल",
    "settings.export.scrollTranscript.help":
      "प्रिंट और PDF के रूप में सेव करने पर हमेशा पूरा टेक्स्ट सामान्य पेजों में आता है।",
    "settings.export.includeGaps.label":
      "एक्सपोर्ट में रुके हुए और कैप्शन बंद रहने के समय चिह्नित करें",

    "settings.appearance.language.label": "भाषा",
    "settings.appearance.language.help":
      "ऑटोमैटिक में आपके ब्राउज़र की भाषा इस्तेमाल होती है।",
    "settings.appearance.language.option.auto": "ऑटोमैटिक (ब्राउज़र की भाषा)",
    "settings.appearance.theme.label": "थीम",
    "settings.appearance.theme.option.system": "सिस्टम",
    "settings.appearance.theme.option.light": "लाइट",
    "settings.appearance.theme.option.dark": "डार्क",

    "settings.ui.showLastCaption.label": "पॉपअप में नवीनतम कैप्शन दिखाएँ",
    "settings.ui.globalBadge.label": "कैप्चर के दौरान हर टैब पर REC दिखाएँ",

    "settings.hints.inPageCaptionsHint.label":
      "कैप्शन बंद होने पर Meet में संकेत दिखाएँ",
    "settings.hints.staleBanner.label":
      "VoiceKeep को रीलोड की ज़रूरत होने पर Meet में चेतावनी दें",

    "settings.debug.label": "डीबग लॉगिंग",

    "settings.features.word-count.enabled.label": "शब्द गिनती",
    "settings.features.word-count.enabled.help":
      "कैप्चर के दौरान शब्दों की चालू गिनती दिखाता है और एक्सपोर्ट में शब्द की एक पंक्ति जोड़ता है।",

    // downloaded document (HTML)
    "doc.print": "प्रिंट करें / PDF के रूप में सेव करें",
    "doc.copy": "ट्रांसक्रिप्ट कॉपी करें",
    "doc.install": "अपने मुफ़्त ट्रांसक्रिप्ट पाएँ",
    "doc.actions": "दस्तावेज़ की कार्रवाइयाँ",
    "doc.details": "मीटिंग का ब्योरा",
    "doc.transcript": "ट्रांसक्रिप्ट",
    "doc.transcriptText": "ट्रांसक्रिप्ट टेक्स्ट",
    "doc.fact.platform": "प्लैटफ़ॉर्म",
    "doc.fact.date": "तारीख़",
    "doc.fact.duration": "अवधि",
    "doc.fact.participants": "प्रतिभागी",
    "doc.fact.messages": "संदेश",
    "doc.participants": "प्रतिभागी",
    "doc.participantsHint": "(ट्रांसक्रिप्ट फ़िल्टर करने के लिए एक चुनें)",
    "doc.search": "ट्रांसक्रिप्ट में खोजें",
    "doc.timestamps": "टाइमस्टैम्प",
    "doc.noCaptions": "कोई कैप्शन रिकॉर्ड नहीं हुआ।",
    "doc.noMatch": "कुछ नहीं मिला। खोज या वक्ता फ़िल्टर हटाएँ।",
    "doc.backToTop": "ऊपर जाएँ",
    "doc.status": "रिकॉर्डिंग की स्थिति: {status}",
    "doc.status.interrupted": "बाधित",
    "doc.status.recording": "रिकॉर्ड हो रही है",
    "doc.credit": "VoiceKeep से रिकॉर्ड किया गया",
    "doc.promo.title": "VoiceKeep से कैप्चर किया गया",
    "doc.promo.text":
      "आपके Google Meet कैप्शन को वक्ताओं के नाम के साथ सेव करता है। सब कुछ आपके डिवाइस पर रहता है।",
    "doc.promo.button": "VoiceKeep को Chrome में जोड़ें",
    "doc.gap": "{label}, {from} से {to}",
    "doc.copied": "कॉपी हो गया",
    "doc.selectedToCopy": "चुना गया। कॉपी करने के लिए Ctrl/Cmd+C दबाएँ",
    "doc.count.one": "{count} संदेश",
    "doc.count.other": "{count} संदेश",
    "doc.countFiltered.one": "{total} में से {shown} संदेश",
    "doc.countFiltered.other": "{total} में से {shown} संदेश",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "VoiceKeep ट्रांसक्रिप्ट | {platform}",
    "doc.footerDefault":
      "VoiceKeep द्वारा {generated} को बनाया गया | VoiceKeep डाउनलोड करें - 0xhemant.com/builds/voicekeep",

    "gap.paused": "कैप्चर रुका था",
    "gap.captions-off": "कैप्शन बंद थे",
    "gap.unreadable": "कैप्शन पढ़े नहीं जा सके",

    // downloaded document (plain text)
    "txt.participants": "प्रतिभागी: {names}",
    "txt.noParticipants": "कोई रिकॉर्ड नहीं",
    "txt.gap": "-- {label}, {from} से {to} --",
  },
};
