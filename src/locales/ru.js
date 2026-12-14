export default {
  meta: {
    name: "Русский",
    locale: "ru",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "Настройки",
    "history.title": "Сохранённые встречи",
    "format.label": "Формат загрузки",
    "exporter.html": "Документ HTML",
    "exporter.txt": "Простой текст",
    "exporter.clipboard-text": "Копировать как текст",
    "exporter.pdf": "Документ PDF",

    "list.empty":
      "Пока ничего не сохранено. Встречи появятся здесь после записи субтитров.",
    "list.pruneNote": "Старые встречи удаляются через {max}.",
    "list.pruneNotePending":
      "Старые встречи удаляются через {max}. Ещё не скачано: {pending}.",
    "list.recovered": "Восстановлено после сбоя",
    "list.alsoActive": "Также активна",
    "list.goToTab": "Перейти на вкладку",
    "list.meeting": "Встреча",

    "card.live": "Идёт сейчас",
    "card.notDownloaded": "Не скачано",
    "card.messages.one": "{count} сообщение",
    "card.messages.few": "{count} сообщения",
    "card.messages.many": "{count} сообщений",
    "card.messages.other": "{count} сообщения",
    "card.confirmGroup": "Подтвердите удаление",
    "card.deleteQuestion": "Удалить эту транскрипцию?",
    "card.delete": "Удалить",
    "card.keep": "Оставить",
    "card.download": "Скачать",
    "card.otherTab": "Эта встреча на другой вкладке",

    // popup: numbers on the card
    "stat.meeting": "Встреча",
    "stat.messages": "Сообщения",
    "stat.speakers": "Участники",
    "stat.elapsed": "Прошло",
    "stat.words": "Слова",

    // popup: buttons
    "btn.openMeet": "Открыть Google Meet",
    "btn.switch": "Перейти на вкладку встречи",
    "btn.gotIt": "Понятно",
    "btn.start": "Начать запись",
    "btn.pause": "Приостановить",
    "btn.resume": "Продолжить",
    "btn.copyDiagnostics": "Копировать диагностику",
    "btn.download": "Скачать транскрипцию",
    "btn.reloadTab": "Обновить вкладку",
    "btn.endAndSave": "Завершить и сохранить",
    "btn.clear": "Очистить",
    "btn.downloadSaved": "Скачать сохранённое",
    "btn.notNow": "Не сейчас",
    "btn.undo": "Отменить",

    // popup: the state card
    "state.noMeetingTab.pill": "Вне встречи",
    "state.noMeetingTab.heading": "Откройте Google Meet, чтобы начать запись",
    "state.noMeetingTab.helper":
      "VoiceKeep считывает субтитры, которые уже показывает Meet, и хранит транскрипцию на этом устройстве. Аудио и видео не записываются.",

    "state.meetElsewhere.pill": "Встреча на другой вкладке",
    "state.meetElsewhere.heading.home": "Meet открыт на другой вкладке",
    "state.meetElsewhere.heading.ended": "Встреча завершена и сохранена",
    "state.meetElsewhere.heading.asleep": "Вкладка неактивна",
    "state.meetElsewhere.heading.default": "Ваша встреча на другой вкладке",
    "state.meetElsewhere.helper.lobby":
      "Вы в зале ожидания встречи {code}. Перейдите на её вкладку, чтобы присоединиться и включить субтитры.",
    "state.meetElsewhere.helper.asleep":
      "При переходе на неё вкладка снова станет активной.",
    "state.meetElsewhere.helper.ended":
      "Перейдите на неё или скачайте транскрипцию из списка ниже.",
    "state.meetElsewhere.helper.default":
      "Перейдите на неё, чтобы присоединиться к звонку или начать его.",

    "state.onMeetIdle.lobby.pill": "В зале ожидания",
    "state.onMeetIdle.lobby.heading": "Готовы присоединиться?",
    "state.onMeetIdle.lobby.helper":
      "Присоединитесь к встрече. Запись начнётся, когда будут включены субтитры.",
    "state.onMeetIdle.home.pill": "В Google Meet",
    "state.onMeetIdle.home.heading": "Присоединитесь к встрече или начните её",
    "state.onMeetIdle.home.helper":
      "Запись начнётся, когда будут включены субтитры. С главной страницы ничего не сохраняется.",

    "state.captionsOff.pill": "Субтитры выключены",
    "state.captionsOff.heading": "Включите субтитры (CC), чтобы начать запись",
    "state.captionsOff.helperSaved.one":
      "Сохранено {count} сообщение. Снова включите субтитры, чтобы продолжить в той же транскрипции.",
    "state.captionsOff.helperSaved.few":
      "Сохранено {count} сообщения. Снова включите субтитры, чтобы продолжить в той же транскрипции.",
    "state.captionsOff.helperSaved.many":
      "Сохранено {count} сообщений. Снова включите субтитры, чтобы продолжить в той же транскрипции.",
    "state.captionsOff.helperSaved.other":
      "Сохранено {count} сообщения. Снова включите субтитры, чтобы продолжить в той же транскрипции.",
    "state.captionsOff.helperEmpty":
      "Пока субтитры выключены, сохранять нечего.",
    "state.captionsOff.tip":
      "Подсказка: нажмите {key} во время встречи или кнопку «{label}» в нижней части экрана.",

    "state.ready.pill": "Готово к записи",
    "state.ready.heading": "Субтитры включены. Можно начинать запись",
    "state.ready.helper": "Пока вы не нажмёте «Начать», ничего не сохраняется.",

    "state.capturing.pill": "Идёт запись",
    "state.capturing.heading": "Запись этой встречи",
    "state.capturing.helper":
      "Автоматически сохраняется каждые несколько секунд.",

    "state.paused.pill": "Пауза",
    "state.paused.heading": "Запись приостановлена",
    "state.paused.helper":
      "Субтитры, появившиеся во время паузы, не сохраняются.",

    "state.captureBroken.pill": "Не удаётся считать субтитры",
    "state.captureBroken.heading":
      "Субтитры включены, но VoiceKeep не может их считать",
    "state.captureBroken.helper.one":
      "Возможно, Meet изменил страницу. Ваше {count} сообщение в безопасности.",
    "state.captureBroken.helper.few":
      "Возможно, Meet изменил страницу. Ваши {count} сообщения в безопасности.",
    "state.captureBroken.helper.many":
      "Возможно, Meet изменил страницу. Ваши {count} сообщений в безопасности.",
    "state.captureBroken.helper.other":
      "Возможно, Meet изменил страницу. Ваши {count} сообщения в безопасности.",

    "state.meetingEnded.pill": "Встреча завершена",
    "state.meetingEnded.heading": "Встреча завершена",
    "state.meetingEnded.helper":
      "Сохранено на этом устройстве. Позже её можно найти в разделе «Сохранённые встречи».",

    "state.needsReload.pill": "Нужно обновить",
    "state.needsReload.heading": "Обновите вкладку, чтобы продолжить запись",
    "state.needsReload.helper":
      "VoiceKeep обновился, а на этой вкладке всё ещё работает старая версия. Всё, что было записано до последних нескольких секунд, сохранено.",
    "state.needsReload.note":
      "При обновлении вы выйдете из звонка, но сможете вернуться по той же ссылке.",

    // popup: first run, banners, toasts
    "firstRun.title": "Добро пожаловать в VoiceKeep",
    "firstRun.step1": "Откройте звонок в Meet",
    "firstRun.step2": "Включите субтитры (CC)",
    "firstRun.step3": "Скачайте транскрипцию после встречи",
    "firstRun.privacy":
      "Всё хранится на этом устройстве. VoiceKeep также записывает слова других участников, поэтому предупредите их, что ведёте заметки.",
    "firstRun.reload": "Meet уже открыт? Один раз обновите эту вкладку.",

    "banner.dismiss": "Закрыть",
    "banner.save-retrying":
      "Сохранение идёт дольше обычного. Повторяем попытку…",
    "banner.save-failing":
      "Не удаётся сохранить на устройстве. Скачайте файл сейчас, чтобы ничего не потерять.",
    "banner.storage-full":
      "Хранилище браузера заполнено. Удалите старые встречи или скачайте эту.",
    "banner.wiped":
      "Сохранённые данные удалены. Новые субтитры сохранятся в новой транскрипции.",

    "toast.unreachable":
      "Не удалось связаться с вкладкой встречи. Обновите её и повторите попытку.",
    "toast.timeout": "Слишком долго. Повторите попытку.",
    "toast.actionFailed": "Не удалось {verb} запись: {reason}.",
    "toast.cleared": "Транскрипция очищена.",
    "toast.exportFailed": "Не удалось создать файл {format}: {reason}.",
    "toast.copied": "Скопировано в буфер обмена.",
    "toast.clipboardBlocked": "Не удалось скопировать. Скачайте файл.",
    "toast.unknownState":
      "VoiceKeep не уверен, что сейчас происходит в Meet. Ваши сохранённые встречи в безопасности.",
    "toast.saved": "Сохранено. Скачать можно ниже.",
    "toast.nothingSaved": "Для этой встречи пока ничего не сохранено.",
    "toast.meetingGone": "Эта встреча больше не сохранена.",
    "toast.deleteFailed": "Не удалось удалить: {reason}.",
    "toast.startFailed": "VoiceKeep не удалось запустить: {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "начать",
    "verb.pause": "приостановить",
    "verb.resume": "возобновить",
    "verb.end": "завершить",
    "verb.clear": "очистить",
    "verb.undo": "отменить",
    "verb.save": "сохранить",
    "verb.update": "обновить",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.one": "VoiceKeep - запись, {count} сообщение",
    "tooltip.capturing.few": "VoiceKeep - запись, {count} сообщения",
    "tooltip.capturing.many": "VoiceKeep - запись, {count} сообщений",
    "tooltip.capturing.other": "VoiceKeep - запись, {count} сообщения",
    "tooltip.paused": "VoiceKeep - пауза",
    "tooltip.ready": "VoiceKeep - готово к записи",
    "tooltip.captionsOff": "VoiceKeep - субтитры выключены",
    "tooltip.captureBroken": "VoiceKeep - не удаётся считать субтитры",
    "tooltip.needsReload": "VoiceKeep - обновите вкладку",
    "tooltip.meetingEnded": "VoiceKeep - встреча сохранена",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep: включите субтитры (CC), чтобы записать эту встречу.",
    "hint.stale":
      "VoiceKeep обновился. Обновите эту вкладку, чтобы продолжить запись.",
    "hint.dismiss": "Закрыть",

    // time
    "time.hm": "{h} ч {m} мин",
    "time.ms": "{m} мин {s} с",
    "time.s": "{s} с",

    // settings page
    "options.title": "Настройки VoiceKeep",
    "options.intro":
      "Изменения сохраняются сразу. Всё, что вы не меняли, использует значения по умолчанию, поэтому будущие обновления смогут их улучшить.",
    "options.showAdvanced": "Показать дополнительные настройки",
    "options.export": "Экспортировать настройки",
    "options.import": "Импортировать настройки",
    "options.resetAll": "Сбросить всё",
    "options.saved": "Сохранено.",
    "options.couldntSave": "Не удалось сохранить: {reason}.",
    "options.imported": "Настройки импортированы.",
    "options.couldntImport": "Не удалось импортировать файл: {reason}.",
    "options.notSettingsFile": "это не файл настроек",
    "options.resetDone": "Все настройки сброшены до значений по умолчанию.",
    "options.loadFailed": "Не удалось загрузить настройки: {reason}.",

    "settings.group.capture": "Запись",
    "settings.group.saving": "Сохранение",
    "settings.group.export": "Экспорт",
    "settings.group.appearance": "Оформление",
    "settings.group.popup": "Всплывающее окно",
    "settings.group.hints": "Подсказки",
    "settings.group.features": "Функции",
    "settings.group.advanced": "Дополнительно",
    "settings.resetGroup": "Сбросить: {group}",
    "settings.resetDefault": "Вернуть по умолчанию",
    "settings.applies.reload": "Чтобы применить, обновите вкладки Meet.",
    "settings.applies.nextSession": "Применится к следующей встрече.",
    "settings.limit.range": "Допустимо: от {min} до {max} {unit}.",
    "settings.limit.rangeNoUnit": "Допустимо: от {min} до {max}.",
    "settings.limit.maxLength":
      "Не более {max} символов; только буквы, цифры и _ - . { }.",
    "settings.limit.invalid": "Это значение недопустимо.",
    "settings.unit.min": "мин",
    "settings.unit.ms": "ms",
    "settings.unit.days": "дн.",
    "settings.unit.words": "слов",

    // settings page: your data
    "data.title": "Ваши данные",
    "data.summary.one":
      "{count} сохранённая встреча, использовано {used} из примерно {quota}.",
    "data.summary.few":
      "{count} сохранённые встречи, использовано {used} из примерно {quota}.",
    "data.summary.many":
      "{count} сохранённых встреч, использовано {used} из примерно {quota}.",
    "data.summary.other":
      "{count} сохранённой встречи, использовано {used} из примерно {quota}.",
    "data.meter": "Использовано {pct}% хранилища",
    "data.download": "Скачать все встречи (JSON)",
    "data.deleteAll": "Удалить все встречи",
    "data.confirm.one":
      "Удалить {count} сохранённую встречу? Это действие нельзя отменить.",
    "data.confirm.few":
      "Удалить {count} сохранённые встречи? Это действие нельзя отменить.",
    "data.confirm.many":
      "Удалить {count} сохранённых встреч? Это действие нельзя отменить.",
    "data.confirm.other":
      "Удалить {count} сохранённой встречи? Это действие нельзя отменить.",
    "data.deleteEverything": "Удалить всё",
    "data.keep": "Оставить",
    "data.downloaded.one": "Скачана {count} встреча.",
    "data.downloaded.few": "Скачано {count} встречи.",
    "data.downloaded.many": "Скачано {count} встреч.",
    "data.downloaded.other": "Скачано {count} встречи.",
    "data.couldntExport": "Не удалось экспортировать: {reason}.",
    "data.allDeleted": "Все сохранённые встречи удалены.",
    "data.couldntDelete": "Не удалось удалить: {reason}.",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "Автоматически начинать запись, когда включены субтитры",

    "settings.capture.rejoinMergeMinutes.label":
      "Считать повторное подключение в течение этого времени той же транскрипцией",
    "settings.capture.captionsOffGraceMs.label":
      "Ожидание перед сообщением о выключенных субтитрах",
    "settings.capture.unreadableAfterMs.label":
      "Ожидание перед сообщением о нечитаемых субтитрах",
    "settings.capture.stabilityDelayMs.label": "Время стабилизации субтитров",
    "settings.capture.stabilityDelayMs.help":
      "Субтитр должен оставаться неизменным столько времени, прежде чем он будет сохранён.",
    "settings.capture.pollIntervalMs.label":
      "Интервал поиска области субтитров",
    "settings.capture.scanThrottleMs.label":
      "Ограничение частоты сканирования субтитров",
    "settings.capture.captureAvatars.label":
      "Сохранять фото профиля участников",
    "settings.capture.captureAvatars.help":
      "Уменьшенные копии хранятся на этом устройстве вместе с транскрипцией и используются в загружаемых файлах. В текущей версии может не работать (в разработке).",

    "settings.merge.mode.label": "Исправленные субтитры",
    "settings.merge.mode.help":
      "overwrite обновляет запись, когда Meet её исправляет. append-delta только дописывает (поведение версии 0.1.x).",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "Схожесть исправлений",
    "settings.merge.continuationWindowMs.label": "Окно продолжения",
    "settings.merge.minSlideWords.label":
      "Минимальное перекрытие при прокрутке",

    "settings.storage.retentionDays.label":
      "Удалять встречи старше этого срока (0 = никогда)",
    "settings.storage.saveDebounceMs.label":
      "Сохранять спустя это время после последнего субтитра",
    "settings.storage.autoSaveIntervalMs.label":
      "Интервал страховочного сохранения",
    "settings.storage.autoPruneOnFull.label":
      "Если хранилище заполнено, удалять самую старую встречу",

    "settings.export.defaultFormat.label": "Формат загрузки по умолчанию",
    "settings.export.defaultFormat.option.html": "Документ HTML",
    "settings.export.defaultFormat.option.txt": "Простой текст",
    "settings.export.showTimestamps.label": "Добавлять метки времени",
    "settings.export.turnGapMs.label":
      "Пауза, с которой начинается новая реплика",
    "settings.export.showAvatars.label":
      "Показывать фото профиля в загружаемых файлах",
    "settings.export.showAvatars.help":
      "Нужны сохранённые фото (см. «Запись»). У участников без фото будут показаны инициалы.",
    "settings.export.scrollTranscript.label":
      "Прокручиваемая панель транскрипции в документе HTML",
    "settings.export.scrollTranscript.help":
      "При печати и сохранении в PDF всегда используется полный текст на обычных страницах.",
    "settings.export.includeGaps.label":
      "Отмечать в экспорте периоды паузы и выключенных субтитров",

    "settings.appearance.language.label": "Язык",
    "settings.appearance.language.help":
      "«Автоматически» использует язык вашего браузера.",
    "settings.appearance.language.option.auto": "Автоматически (язык браузера)",
    "settings.appearance.theme.label": "Тема",
    "settings.appearance.theme.option.system": "системная",
    "settings.appearance.theme.option.light": "светлая",
    "settings.appearance.theme.option.dark": "тёмная",

    "settings.ui.showLastCaption.label":
      "Показывать последний субтитр во всплывающем окне",
    "settings.ui.globalBadge.label":
      "Показывать REC на всех вкладках во время записи",

    "settings.hints.inPageCaptionsHint.label":
      "Показывать подсказку в Meet, когда субтитры выключены",
    "settings.hints.staleBanner.label":
      "Предупреждать в Meet, когда VoiceKeep нужно обновить",

    "settings.debug.label": "Журнал отладки",

    "settings.features.word-count.enabled.label": "Подсчёт слов",
    "settings.features.word-count.enabled.help":
      "Показывает счётчик слов во время записи и добавляет строку «Слова» в экспорт.",

    // downloaded document (HTML)
    "doc.print": "Печать / Сохранить как PDF",
    "doc.copy": "Копировать транскрипцию",
    "doc.install": "Получите свои бесплатные транскрипции",
    "doc.actions": "Действия с документом",
    "doc.details": "Сведения о встрече",
    "doc.transcript": "Транскрипция",
    "doc.transcriptText": "Текст транскрипции",
    "doc.fact.platform": "Платформа",
    "doc.fact.date": "Дата",
    "doc.fact.duration": "Длительность",
    "doc.fact.participants": "Участники",
    "doc.fact.messages": "Сообщения",
    "doc.participants": "Участники",
    "doc.participantsHint":
      "(выберите участника, чтобы отфильтровать транскрипцию)",
    "doc.search": "Поиск по транскрипции",
    "doc.timestamps": "Метки времени",
    "doc.noCaptions": "Субтитры не записаны.",
    "doc.noMatch": "Ничего не найдено. Очистите поиск или фильтр по участнику.",
    "doc.backToTop": "Наверх",
    "doc.status": "Статус записи: {status}",
    "doc.status.interrupted": "прервана",
    "doc.status.recording": "идёт запись",
    "doc.credit": "Записано с помощью VoiceKeep",
    "doc.promo.title": "Записано с помощью VoiceKeep",
    "doc.promo.text":
      "Сохраняет субтитры Google Meet с именами говорящих. Всё остаётся на вашем устройстве.",
    "doc.promo.button": "Добавить VoiceKeep в Chrome",
    "doc.gap": "{label}, с {from} до {to}",
    "doc.copied": "Скопировано",
    "doc.selectedToCopy": "Выделено. Нажмите Ctrl/Cmd+C, чтобы скопировать",
    "doc.count.one": "{count} сообщение",
    "doc.count.few": "{count} сообщения",
    "doc.count.many": "{count} сообщений",
    "doc.count.other": "{count} сообщения",
    "doc.countFiltered.one": "{shown} из {total} сообщения",
    "doc.countFiltered.few": "{shown} из {total} сообщений",
    "doc.countFiltered.many": "{shown} из {total} сообщений",
    "doc.countFiltered.other": "{shown} из {total} сообщения",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "Транскрипция VoiceKeep | {platform}",
    "doc.footerDefault":
      "Создано в VoiceKeep: {generated} | Скачать Voicekeep - 0xhemant.com/builds/voicekeep",

    "gap.paused": "Запись приостановлена",
    "gap.captions-off": "Субтитры были выключены",
    "gap.unreadable": "Не удалось считать субтитры",

    // downloaded document (plain text)
    "txt.participants": "Участники: {names}",
    "txt.noParticipants": "не записаны",
    "txt.gap": "-- {label}, с {from} до {to} --",
  },
};
