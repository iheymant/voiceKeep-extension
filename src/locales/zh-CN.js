export default {
  meta: {
    name: "简体中文",
    locale: "zh-CN",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "设置",
    "history.title": "已保存的会议",
    "format.label": "下载格式",
    "exporter.html": "HTML 文档",
    "exporter.txt": "纯文本",
    "exporter.clipboard-text": "复制为文本",
    "exporter.pdf": "PDF 文档",

    "list.empty": "尚无已保存内容。捕获字幕后，会议会显示在这里。",
    "list.pruneNote": "较早的会议将在 {max} 后移除。",
    "list.pruneNotePending":
      "较早的会议将在 {max} 后移除。尚未下载：{pending}。",
    "list.recovered": "中断后已恢复",
    "list.alsoActive": "同时进行中",
    "list.goToTab": "转到标签页",
    "list.meeting": "会议",

    "card.live": "进行中",
    "card.notDownloaded": "未下载",
    "card.messages.other": "{count} 条消息",
    "card.confirmGroup": "确认删除",
    "card.deleteQuestion": "删除此转录文本？",
    "card.delete": "删除",
    "card.keep": "保留",
    "card.download": "下载",
    "card.otherTab": "此会议在另一个标签页中",

    // popup: numbers on the card
    "stat.meeting": "会议",
    "stat.messages": "消息",
    "stat.speakers": "发言人",
    "stat.elapsed": "已用时间",
    "stat.words": "字数",

    // popup: buttons
    "btn.openMeet": "打开 Google Meet",
    "btn.switch": "转到会议标签页",
    "btn.gotIt": "知道了",
    "btn.start": "开始记录",
    "btn.pause": "暂停",
    "btn.resume": "继续",
    "btn.copyDiagnostics": "复制诊断信息",
    "btn.download": "下载转录文本",
    "btn.reloadTab": "重新加载标签页",
    "btn.endAndSave": "结束并保存",
    "btn.clear": "清除",
    "btn.downloadSaved": "下载已保存内容",
    "btn.notNow": "以后再说",
    "btn.undo": "撤销",

    // popup: the state card
    "state.noMeetingTab.pill": "不在会议中",
    "state.noMeetingTab.heading": "打开 Google Meet 以开始记录",
    "state.noMeetingTab.helper":
      "VoiceKeep 读取 Meet 已显示的字幕，并将转录文本保存在此设备上。不会录制音频或视频。",

    "state.meetElsewhere.pill": "会议在另一个标签页",
    "state.meetElsewhere.heading.home": "Meet 已在另一个标签页中打开",
    "state.meetElsewhere.heading.ended": "该会议已结束并已保存",
    "state.meetElsewhere.heading.asleep": "该标签页处于休眠状态",
    "state.meetElsewhere.heading.default": "您的会议在另一个标签页中",
    "state.meetElsewhere.helper.lobby":
      "您正在 {code} 的等候室。请切换到该标签页以加入会议并开启字幕。",
    "state.meetElsewhere.helper.asleep": "切换到该标签页即可唤醒它。",
    "state.meetElsewhere.helper.ended":
      "请切换到该标签页，或在下方列表中下载转录文本。",
    "state.meetElsewhere.helper.default": "请切换到该标签页以加入或发起通话。",

    "state.onMeetIdle.lobby.pill": "在等候室",
    "state.onMeetIdle.lobby.heading": "准备加入了吗？",
    "state.onMeetIdle.lobby.helper": "加入会议。开启字幕后将开始记录。",
    "state.onMeetIdle.home.pill": "在 Google Meet 中",
    "state.onMeetIdle.home.heading": "加入或发起会议",
    "state.onMeetIdle.home.helper":
      "开启字幕后将开始记录。不会保存主页上的任何内容。",

    "state.captionsOff.pill": "字幕已关闭",
    "state.captionsOff.heading": "开启字幕 (CC) 以开始记录",
    "state.captionsOff.helperSaved.other":
      "已保存 {count} 条消息。重新开启字幕即可在同一份转录文本中继续。",
    "state.captionsOff.helperEmpty": "开启字幕之前，没有可保存的内容。",
    "state.captionsOff.tip":
      "提示：在会议中按 {key}，或使用屏幕底部的{label}按钮。",

    "state.ready.pill": "可以开始记录",
    "state.ready.heading": "字幕已开启，可以开始记录",
    "state.ready.helper": "点击“开始”之前不会保存任何内容。",

    "state.capturing.pill": "记录中",
    "state.capturing.heading": "正在记录此会议",
    "state.capturing.helper": "每隔几秒自动保存。",

    "state.paused.pill": "已暂停",
    "state.paused.heading": "记录已暂停",
    "state.paused.helper": "暂停期间的字幕不会保存。",

    "state.captureBroken.pill": "无法读取字幕",
    "state.captureBroken.heading": "字幕似乎已开启，但 VoiceKeep 无法读取",
    "state.captureBroken.helper.other":
      "Meet 可能更改了页面。目前已记录的 {count} 条消息是安全的。",

    "state.meetingEnded.pill": "会议已结束",
    "state.meetingEnded.heading": "会议已结束",
    "state.meetingEnded.helper":
      "已保存在此设备上。稍后可在“已保存的会议”中找到。",

    "state.needsReload.pill": "需要重新加载",
    "state.needsReload.heading": "重新加载此标签页以继续记录",
    "state.needsReload.helper":
      "VoiceKeep 已更新，但此标签页仍在运行旧版本。截至几秒钟前的所有记录都已保存。",
    "state.needsReload.note":
      "重新加载会使您退出通话，您可以使用同一链接重新加入。",

    // popup: first run, banners, toasts
    "firstRun.title": "欢迎使用 VoiceKeep",
    "firstRun.step1": "打开 Meet 通话",
    "firstRun.step2": "开启字幕 (CC)",
    "firstRun.step3": "会议结束后下载转录文本",
    "firstRun.privacy":
      "所有内容都保存在此设备上。VoiceKeep 也会记录他人的发言，请告知大家您正在做记录。",
    "firstRun.reload": "已经打开了 Meet？请将该标签页重新加载一次。",

    "banner.dismiss": "关闭",
    "banner.save-retrying": "保存耗时比平时长，正在重试…",
    "banner.save-failing": "无法保存到此设备。请立即下载，以免丢失内容。",
    "banner.storage-full": "浏览器存储空间已满。请删除旧会议或下载此会议。",
    "banner.wiped": "已保存的数据已被删除。新字幕将保存为新的转录文本。",

    "toast.unreachable": "无法连接到会议标签页。请重新加载后再试。",
    "toast.timeout": "耗时过长，请重试。",
    "toast.actionFailed": "无法{verb}记录：{reason}。",
    "toast.cleared": "转录文本已清除。",
    "toast.exportFailed": "无法创建 {format} 文件：{reason}。",
    "toast.copied": "已复制到剪贴板。",
    "toast.clipboardBlocked": "无法复制。请改为下载文件。",
    "toast.unknownState":
      "VoiceKeep 无法确定 Meet 的状态。您已保存的会议是安全的。",
    "toast.saved": "已保存。您可以在下方下载。",
    "toast.nothingSaved": "此会议尚未保存任何内容。",
    "toast.meetingGone": "该会议已不在保存列表中。",
    "toast.deleteFailed": "无法删除：{reason}。",
    "toast.startFailed": "VoiceKeep 无法启动：{reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "开始",
    "verb.pause": "暂停",
    "verb.resume": "继续",
    "verb.end": "结束",
    "verb.clear": "清除",
    "verb.undo": "撤销",
    "verb.save": "保存",
    "verb.update": "更新",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.other": "VoiceKeep - 记录中，{count} 条消息",
    "tooltip.paused": "VoiceKeep - 已暂停",
    "tooltip.ready": "VoiceKeep - 可以开始记录",
    "tooltip.captionsOff": "VoiceKeep - 字幕已关闭",
    "tooltip.captureBroken": "VoiceKeep - 无法读取字幕",
    "tooltip.needsReload": "VoiceKeep - 请重新加载标签页",
    "tooltip.meetingEnded": "VoiceKeep - 会议已保存",

    // hints shown inside Meet
    "hint.captionsOff": "VoiceKeep：开启字幕 (CC) 以记录此会议。",
    "hint.stale": "VoiceKeep 已更新。请重新加载此标签页以继续记录。",
    "hint.dismiss": "关闭",

    // time
    "time.hm": "{h}小时{m}分",
    "time.ms": "{m}分{s}秒",
    "time.s": "{s}秒",

    // settings page
    "options.title": "VoiceKeep 设置",
    "options.intro":
      "更改会即时保存。您未修改的项目将沿用默认值，以便日后的更新能改进这些默认值。",
    "options.showAdvanced": "显示高级设置",
    "options.export": "导出设置",
    "options.import": "导入设置",
    "options.resetAll": "全部重置",
    "options.saved": "已保存。",
    "options.couldntSave": "无法保存：{reason}。",
    "options.imported": "设置已导入。",
    "options.couldntImport": "无法导入该文件：{reason}。",
    "options.notSettingsFile": "不是设置文件",
    "options.resetDone": "所有设置已恢复为默认值。",
    "options.loadFailed": "无法加载设置：{reason}。",

    "settings.group.capture": "记录",
    "settings.group.saving": "保存",
    "settings.group.export": "导出",
    "settings.group.appearance": "外观",
    "settings.group.popup": "弹出窗口",
    "settings.group.hints": "提示",
    "settings.group.features": "功能",
    "settings.group.advanced": "高级",
    "settings.resetGroup": "重置{group}",
    "settings.resetDefault": "恢复默认值",
    "settings.applies.reload": "重新加载 Meet 标签页后生效。",
    "settings.applies.nextSession": "将应用于下一场会议。",
    "settings.limit.range": "允许范围：{min} 至 {max} {unit}。",
    "settings.limit.rangeNoUnit": "允许范围：{min} 至 {max}。",
    "settings.limit.maxLength":
      "最多 {max} 个字符；仅限字母、数字以及 _ - . { }。",
    "settings.limit.invalid": "不允许使用该值。",
    "settings.unit.min": "分钟",
    "settings.unit.ms": "ms",
    "settings.unit.days": "天",
    "settings.unit.words": "字",

    // settings page: your data
    "data.title": "您的数据",
    "data.summary.other":
      "已保存 {count} 场会议，已使用 {used}，总容量约 {quota}。",
    "data.meter": "已使用 {pct}% 的存储空间",
    "data.download": "下载所有会议 (JSON)",
    "data.deleteAll": "删除所有会议",
    "data.confirm.other": "要删除 {count} 场已保存的会议吗？此操作无法撤销。",
    "data.deleteEverything": "全部删除",
    "data.keep": "保留",
    "data.downloaded.other": "已下载 {count} 场会议。",
    "data.couldntExport": "无法导出：{reason}。",
    "data.allDeleted": "所有已保存的会议均已删除。",
    "data.couldntDelete": "无法删除：{reason}。",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label": "字幕开启后自动开始记录",

    "settings.capture.rejoinMergeMinutes.label":
      "在此时间内重新加入视为同一份转录文本",
    "settings.capture.captionsOffGraceMs.label": "报告字幕关闭前的等待时间",
    "settings.capture.unreadableAfterMs.label": "报告字幕无法读取前的等待时间",
    "settings.capture.stabilityDelayMs.label": "字幕稳定时间",
    "settings.capture.stabilityDelayMs.help":
      "字幕需保持不变达到此时长后才会存储。",
    "settings.capture.pollIntervalMs.label": "字幕区域查找间隔",
    "settings.capture.scanThrottleMs.label": "字幕扫描节流",
    "settings.capture.captureAvatars.label": "保存发言人头像",
    "settings.capture.captureAvatars.help":
      "缩略副本会随转录文本存储在此设备上，并用于下载内容。在当前版本中可能无法使用（开发中）。",

    "settings.merge.mode.label": "修订后的字幕",
    "settings.merge.mode.help":
      "overwrite 会在 Meet 修订条目时更新该条目。append-delta 只追加（0.1.x 版的行为）。",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "修订相似度",
    "settings.merge.continuationWindowMs.label": "续接时间窗口",
    "settings.merge.minSlideWords.label": "最小滚动重叠",

    "settings.storage.retentionDays.label": "删除早于此时间的会议（0 = 从不）",
    "settings.storage.saveDebounceMs.label": "最后一条字幕后延迟保存的时间",
    "settings.storage.autoSaveIntervalMs.label": "安全保存间隔",
    "settings.storage.autoPruneOnFull.label": "存储空间已满时，删除最早的会议",

    "settings.export.defaultFormat.label": "默认下载格式",
    "settings.export.defaultFormat.option.html": "HTML 文档",
    "settings.export.defaultFormat.option.txt": "纯文本",
    "settings.export.showTimestamps.label": "包含时间戳",
    "settings.export.turnGapMs.label": "开启新发言段落的停顿时间",
    "settings.export.showAvatars.label": "在下载内容中显示头像",
    "settings.export.showAvatars.help":
      "需要已记录的头像（见“记录”）。没有头像的发言人将显示姓名首字母。",
    "settings.export.scrollTranscript.label": "HTML 文档中的可滚动转录文本面板",
    "settings.export.scrollTranscript.help":
      "打印和另存为 PDF 始终以普通页面输出完整文本。",
    "settings.export.includeGaps.label": "在导出内容中标记暂停和字幕关闭的时段",

    "settings.appearance.language.label": "语言",
    "settings.appearance.language.help": "“自动”将跟随浏览器的语言。",
    "settings.appearance.language.option.auto": "自动（浏览器语言）",
    "settings.appearance.theme.label": "主题",
    "settings.appearance.theme.option.system": "跟随系统",
    "settings.appearance.theme.option.light": "浅色",
    "settings.appearance.theme.option.dark": "深色",

    "settings.ui.showLastCaption.label": "在弹出窗口中显示最新字幕",
    "settings.ui.globalBadge.label": "记录期间在所有标签页上显示 REC",

    "settings.hints.inPageCaptionsHint.label": "字幕关闭时在 Meet 中显示提示",
    "settings.hints.staleBanner.label":
      "VoiceKeep 需要重新加载时在 Meet 中提醒",

    "settings.debug.label": "调试日志",

    "settings.features.word-count.enabled.label": "字数统计",
    "settings.features.word-count.enabled.help":
      "记录时显示实时字数，并在导出内容中添加“字数”一行。",

    // downloaded document (HTML)
    "doc.print": "打印 / 另存为 PDF",
    "doc.copy": "复制转录文本",
    "doc.install": "免费获取您自己的转录文本",
    "doc.actions": "文档操作",
    "doc.details": "会议详情",
    "doc.transcript": "转录文本",
    "doc.transcriptText": "转录文本内容",
    "doc.fact.platform": "平台",
    "doc.fact.date": "日期",
    "doc.fact.duration": "时长",
    "doc.fact.participants": "参与者",
    "doc.fact.messages": "消息",
    "doc.participants": "参与者",
    "doc.participantsHint": "（选择一位以筛选转录文本）",
    "doc.search": "搜索转录文本",
    "doc.timestamps": "时间戳",
    "doc.noCaptions": "未记录任何字幕。",
    "doc.noMatch": "没有匹配项。请清除搜索或发言人筛选。",
    "doc.backToTop": "返回顶部",
    "doc.status": "记录状态：{status}",
    "doc.status.interrupted": "已中断",
    "doc.status.recording": "记录中",
    "doc.credit": "由 VoiceKeep 记录",
    "doc.promo.title": "由 VoiceKeep 记录",
    "doc.promo.text":
      "保存您的 Google Meet 字幕及发言人姓名。所有内容都保存在您的设备上。",
    "doc.promo.button": "将 VoiceKeep 添加到 Chrome",
    "doc.gap": "{label}，{from} 至 {to}",
    "doc.copied": "已复制",
    "doc.selectedToCopy": "已选中。按 Ctrl/Cmd+C 复制",
    "doc.count.other": "{count} 条消息",
    "doc.countFiltered.other": "{shown} / {total} 条消息",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "VoiceKeep 转录文本 | {platform}",
    "doc.footerDefault":
      "由 VoiceKeep 生成于 {generated} | 下载 Voicekeep - 0xhemant.com/builds/voicekeep",

    "gap.paused": "记录已暂停",
    "gap.captions-off": "字幕已关闭",
    "gap.unreadable": "无法读取字幕",

    // downloaded document (plain text)
    "txt.participants": "参与者：{names}",
    "txt.noParticipants": "无记录",
    "txt.gap": "-- {label}，{from} 至 {to} --",
  },
};
