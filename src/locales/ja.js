export default {
  meta: {
    name: "日本語",
    locale: "ja",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "設定",
    "history.title": "保存したミーティング",
    "format.label": "ダウンロード形式",
    "exporter.html": "HTML ドキュメント",
    "exporter.txt": "プレーンテキスト",
    "exporter.clipboard-text": "テキストとしてコピー",
    "exporter.pdf": "PDF ドキュメント",

    "list.empty":
      "保存されたものはまだありません。キャプションが取得されると、ミーティングがここに表示されます。",
    "list.pruneNote": "{max}件を超えると、古いミーティングから削除されます。",
    "list.pruneNotePending":
      "{max}件を超えると、古いミーティングから削除されます。{pending}件は未ダウンロードです。",
    "list.recovered": "中断から復旧しました",
    "list.alsoActive": "他にも有効",
    "list.goToTab": "タブに移動",
    "list.meeting": "ミーティング",

    "card.live": "ライブ",
    "card.notDownloaded": "未ダウンロード",
    "card.messages.other": "{count}件のメッセージ",
    "card.confirmGroup": "削除の確認",
    "card.deleteQuestion": "この文字起こしを削除しますか？",
    "card.delete": "削除",
    "card.keep": "残す",
    "card.download": "ダウンロード",
    "card.otherTab": "このミーティングは別のタブにあります",

    // popup: numbers on the card
    "stat.meeting": "ミーティング",
    "stat.messages": "メッセージ",
    "stat.speakers": "話者",
    "stat.elapsed": "経過時間",
    "stat.words": "単語数",

    // popup: buttons
    "btn.openMeet": "Google Meet を開く",
    "btn.switch": "ミーティングのタブに移動",
    "btn.gotIt": "OK",
    "btn.start": "キャプチャを開始",
    "btn.pause": "一時停止",
    "btn.resume": "再開",
    "btn.copyDiagnostics": "診断情報をコピー",
    "btn.download": "文字起こしをダウンロード",
    "btn.reloadTab": "タブを再読み込み",
    "btn.endAndSave": "終了して保存",
    "btn.clear": "クリア",
    "btn.downloadSaved": "保存済みをダウンロード",
    "btn.notNow": "後で",
    "btn.undo": "元に戻す",

    // popup: the state card
    "state.noMeetingTab.pill": "ミーティング外",
    "state.noMeetingTab.heading": "Google Meet を開いてキャプチャを開始",
    "state.noMeetingTab.helper":
      "VoiceKeep は Meet がすでに表示しているキャプションを読み取り、文字起こしをこのデバイスに保存します。音声や映像は録音・録画されません。",

    "state.meetElsewhere.pill": "別のタブにミーティングがあります",
    "state.meetElsewhere.heading.home": "Meet は別のタブで開いています",
    "state.meetElsewhere.heading.ended":
      "そのミーティングは終了し、保存されました",
    "state.meetElsewhere.heading.asleep": "そのタブはスリープ中です",
    "state.meetElsewhere.heading.default": "ミーティングは別のタブにあります",
    "state.meetElsewhere.helper.lobby":
      "{code} のロビーにいます。そのタブに移動して参加し、キャプションをオンにしてください。",
    "state.meetElsewhere.helper.asleep": "移動すると再開します。",
    "state.meetElsewhere.helper.ended":
      "そのタブに移動するか、下のリストから文字起こしをダウンロードしてください。",
    "state.meetElsewhere.helper.default":
      "そのタブに移動して、通話に参加または開始してください。",

    "state.onMeetIdle.lobby.pill": "ロビー",
    "state.onMeetIdle.lobby.heading": "参加の準備はできましたか？",
    "state.onMeetIdle.lobby.helper":
      "ミーティングに参加してください。キャプションがオンになるとキャプチャが始まります。",
    "state.onMeetIdle.home.pill": "Google Meet",
    "state.onMeetIdle.home.heading": "ミーティングに参加または開始",
    "state.onMeetIdle.home.helper":
      "キャプションがオンになるとキャプチャが始まります。ホーム画面では何も保存されません。",

    "state.captionsOff.pill": "キャプションがオフです",
    "state.captionsOff.heading":
      "キャプション（CC）をオンにしてキャプチャを開始",
    "state.captionsOff.helperSaved.other":
      "{count}件のメッセージが保存されています。同じ文字起こしを続けるには、キャプションを再度オンにしてください。",
    "state.captionsOff.helperEmpty":
      "キャプションがオンになるまで、保存するものはありません。",
    "state.captionsOff.tip":
      "ヒント：ミーティングで {key} を押すか、画面下部の {label} ボタンを使います。",

    "state.ready.pill": "キャプチャ可能",
    "state.ready.heading":
      "キャプションがオンです。キャプチャの準備ができました",
    "state.ready.helper": "開始を押すまで何も保存されません。",

    "state.capturing.pill": "キャプチャ中",
    "state.capturing.heading": "このミーティングをキャプチャしています",
    "state.capturing.helper": "数秒ごとに自動で保存されます。",

    "state.paused.pill": "一時停止中",
    "state.paused.heading": "キャプチャは一時停止中です",
    "state.paused.helper": "一時停止中に話されたキャプションは保存されません。",

    "state.captureBroken.pill": "キャプションを読み取れません",
    "state.captureBroken.heading":
      "キャプションはオンのようですが、VoiceKeep が読み取れません",
    "state.captureBroken.helper.other":
      "Meet のページが変更された可能性があります。これまでの{count}件のメッセージは安全です。",

    "state.meetingEnded.pill": "ミーティング終了",
    "state.meetingEnded.heading": "ミーティングが終了しました",
    "state.meetingEnded.helper":
      "このデバイスに保存しました。後で「保存したミーティング」から確認できます。",

    "state.needsReload.pill": "再読み込みが必要",
    "state.needsReload.heading": "このタブを再読み込みしてキャプチャを続行",
    "state.needsReload.helper":
      "VoiceKeep が更新され、このタブはまだ古いバージョンで動作しています。数秒前までにキャプチャした内容はすべて保存されています。",
    "state.needsReload.note":
      "再読み込みすると通話から退出します。同じリンクから再参加できます。",

    // popup: first run, banners, toasts
    "firstRun.title": "VoiceKeep へようこそ",
    "firstRun.step1": "Meet の通話を開く",
    "firstRun.step2": "キャプション（CC）をオンにする",
    "firstRun.step3": "終了後に文字起こしをダウンロード",
    "firstRun.privacy":
      "すべてのデータはこのデバイスに保存されます。VoiceKeep は他の参加者の発言もキャプチャするため、メモを取っていることを伝えておきましょう。",
    "firstRun.reload":
      "Meet をすでに開いていますか？そのタブを一度再読み込みしてください。",

    "banner.dismiss": "閉じる",
    "banner.save-retrying":
      "保存に通常より時間がかかっています。再試行しています…",
    "banner.save-failing":
      "このデバイスに保存できません。失わないよう、今すぐダウンロードしてください。",
    "banner.storage-full":
      "ブラウザのストレージがいっぱいです。古いミーティングを削除するか、このミーティングをダウンロードしてください。",
    "banner.wiped":
      "保存されたデータが削除されました。新しいキャプションは新しい文字起こしとして保存されます。",

    "toast.unreachable":
      "ミーティングのタブに接続できませんでした。再読み込みしてもう一度お試しください。",
    "toast.timeout": "時間がかかりすぎました。もう一度お試しください。",
    "toast.actionFailed":
      "キャプチャを{verb}ことができませんでした：{reason}。",
    "toast.cleared": "文字起こしをクリアしました。",
    "toast.exportFailed": "{format}ファイルを作成できませんでした：{reason}。",
    "toast.copied": "クリップボードにコピーしました。",
    "toast.clipboardBlocked":
      "コピーできませんでした。代わりにファイルをダウンロードしてください。",
    "toast.unknownState":
      "Meet の状態を VoiceKeep が判断できません。保存済みのミーティングは安全です。",
    "toast.saved": "保存しました。下からダウンロードできます。",
    "toast.nothingSaved": "このミーティングはまだ何も保存されていません。",
    "toast.meetingGone": "そのミーティングは保存されていません。",
    "toast.deleteFailed": "削除できませんでした：{reason}。",
    "toast.startFailed": "VoiceKeep を開始できませんでした：{reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "開始する",
    "verb.pause": "一時停止する",
    "verb.resume": "再開する",
    "verb.end": "終了する",
    "verb.clear": "クリアする",
    "verb.undo": "元に戻す",
    "verb.save": "保存する",
    "verb.update": "更新する",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.other":
      "VoiceKeep - キャプチャ中、{count}件のメッセージ",
    "tooltip.paused": "VoiceKeep - 一時停止中",
    "tooltip.ready": "VoiceKeep - キャプチャ可能",
    "tooltip.captionsOff": "VoiceKeep - キャプションがオフです",
    "tooltip.captureBroken": "VoiceKeep - キャプションを読み取れません",
    "tooltip.needsReload": "VoiceKeep - タブを再読み込みしてください",
    "tooltip.meetingEnded": "VoiceKeep - ミーティングを保存しました",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep：キャプション（CC）をオンにすると、このミーティングをキャプチャできます。",
    "hint.stale":
      "VoiceKeep が更新されました。キャプチャを続けるには、このタブを再読み込みしてください。",
    "hint.dismiss": "閉じる",

    // time
    "time.hm": "{h}時間{m}分",
    "time.ms": "{m}分{s}秒",
    "time.s": "{s}秒",

    // settings page
    "options.title": "VoiceKeep の設定",
    "options.intro":
      "変更は自動的に保存されます。変更していない項目は既定値に従うため、今後のアップデートで改善される場合があります。",
    "options.showAdvanced": "詳細設定を表示",
    "options.export": "設定をエクスポート",
    "options.import": "設定をインポート",
    "options.resetAll": "すべてリセット",
    "options.saved": "保存しました。",
    "options.couldntSave": "保存できませんでした：{reason}。",
    "options.imported": "設定をインポートしました。",
    "options.couldntImport":
      "そのファイルをインポートできませんでした：{reason}。",
    "options.notSettingsFile": "設定ファイルではありません",
    "options.resetDone": "すべての設定を既定値に戻しました。",
    "options.loadFailed": "設定を読み込めませんでした：{reason}。",

    "settings.group.capture": "キャプチャ",
    "settings.group.saving": "保存",
    "settings.group.export": "エクスポート",
    "settings.group.appearance": "外観",
    "settings.group.popup": "ポップアップ",
    "settings.group.hints": "ヒント",
    "settings.group.features": "機能",
    "settings.group.advanced": "詳細設定",
    "settings.resetGroup": "{group}をリセット",
    "settings.resetDefault": "既定値にリセット",
    "settings.applies.reload":
      "適用するには Meet のタブを再読み込みしてください。",
    "settings.applies.nextSession": "次のミーティングから適用されます。",
    "settings.limit.range": "指定可能な範囲：{min}～{max} {unit}。",
    "settings.limit.rangeNoUnit": "指定可能な範囲：{min}～{max}。",
    "settings.limit.maxLength":
      "最大{max}文字。使用できるのは英字、数字、_ - . { } のみです。",
    "settings.limit.invalid": "この値は使用できません。",
    "settings.unit.min": "分",
    "settings.unit.ms": "ms",
    "settings.unit.days": "日",
    "settings.unit.words": "語",

    // settings page: your data
    "data.title": "データ",
    "data.summary.other":
      "保存済みミーティング{count}件、約{quota}のうち{used}を使用中。",
    "data.meter": "ストレージの{pct}%を使用中",
    "data.download": "すべてのミーティングをダウンロード（JSON）",
    "data.deleteAll": "すべてのミーティングを削除",
    "data.confirm.other":
      "保存済みのミーティング{count}件を削除しますか？この操作は元に戻せません。",
    "data.deleteEverything": "すべて削除",
    "data.keep": "残す",
    "data.downloaded.other": "{count}件のミーティングをダウンロードしました。",
    "data.couldntExport": "エクスポートできませんでした：{reason}。",
    "data.allDeleted": "保存済みのミーティングをすべて削除しました。",
    "data.couldntDelete": "削除できませんでした：{reason}。",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "キャプションがオンになったら自動でキャプチャを開始",

    "settings.capture.rejoinMergeMinutes.label":
      "この時間内の再参加を同じ文字起こしとして扱う",
    "settings.capture.captionsOffGraceMs.label":
      "キャプションのオフを通知するまでの待機時間",
    "settings.capture.unreadableAfterMs.label":
      "キャプションを読み取れないと通知するまでの待機時間",
    "settings.capture.stabilityDelayMs.label": "キャプションの確定時間",
    "settings.capture.stabilityDelayMs.help":
      "キャプションがこの時間変化しない場合に保存されます。",
    "settings.capture.pollIntervalMs.label": "キャプション領域の検索間隔",
    "settings.capture.scanThrottleMs.label": "キャプションのスキャン間隔制限",
    "settings.capture.captureAvatars.label": "話者のプロフィール写真を保存",
    "settings.capture.captureAvatars.help":
      "小さなコピーが文字起こしとともにこのデバイスに保存され、ダウンロードで使用されます。現在のバージョンでは動作しない場合があります（開発中）。",

    "settings.merge.mode.label": "修正されたキャプション",
    "settings.merge.mode.help":
      "overwrite は、Meet が修正したときにエントリを更新します。append-delta は追記のみを行います（0.1.x の動作）。",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "修正の類似度",
    "settings.merge.continuationWindowMs.label": "継続判定の時間枠",
    "settings.merge.minSlideWords.label": "スクロール重複の最小値",

    "settings.storage.retentionDays.label":
      "この期間より古いミーティングを削除（0 = 削除しない）",
    "settings.storage.saveDebounceMs.label":
      "最後のキャプションからこの時間後に保存",
    "settings.storage.autoSaveIntervalMs.label": "安全保存の間隔",
    "settings.storage.autoPruneOnFull.label":
      "ストレージがいっぱいのとき、最も古いミーティングを削除",

    "settings.export.defaultFormat.label": "既定のダウンロード形式",
    "settings.export.defaultFormat.option.html": "HTML ドキュメント",
    "settings.export.defaultFormat.option.txt": "プレーンテキスト",
    "settings.export.showTimestamps.label": "タイムスタンプを含める",
    "settings.export.turnGapMs.label": "新しい発言として区切る間隔",
    "settings.export.showAvatars.label": "ダウンロードにプロフィール写真を表示",
    "settings.export.showAvatars.help":
      "取得した写真が必要です（「キャプチャ」を参照）。写真がない話者はイニシャルで表示されます。",
    "settings.export.scrollTranscript.label":
      "HTML ドキュメントでスクロール可能な文字起こしパネル",
    "settings.export.scrollTranscript.help":
      "印刷と PDF として保存では、常に全文が通常のページで出力されます。",
    "settings.export.includeGaps.label":
      "一時停止中やキャプションがオフだった期間をエクスポートに記載",

    "settings.appearance.language.label": "言語",
    "settings.appearance.language.help":
      "「自動」ではブラウザの言語に従います。",
    "settings.appearance.language.option.auto": "自動（ブラウザの言語）",
    "settings.appearance.theme.label": "テーマ",
    "settings.appearance.theme.option.system": "システム",
    "settings.appearance.theme.option.light": "ライト",
    "settings.appearance.theme.option.dark": "ダーク",

    "settings.ui.showLastCaption.label":
      "最新のキャプションをポップアップに表示",
    "settings.ui.globalBadge.label": "キャプチャ中はすべてのタブに REC を表示",

    "settings.hints.inPageCaptionsHint.label":
      "キャプションがオフのとき Meet にヒントを表示",
    "settings.hints.staleBanner.label":
      "VoiceKeep の再読み込みが必要なとき Meet で警告",

    "settings.debug.label": "デバッグログ",

    "settings.features.word-count.enabled.label": "単語数",
    "settings.features.word-count.enabled.help":
      "キャプチャ中に単語数をリアルタイムで表示し、エクスポートに「単語数」の行を追加します。",

    // downloaded document (HTML)
    "doc.print": "印刷 / PDF として保存",
    "doc.copy": "文字起こしをコピー",
    "doc.install": "無料で文字起こしを始める",
    "doc.actions": "ドキュメントの操作",
    "doc.details": "ミーティングの詳細",
    "doc.transcript": "文字起こし",
    "doc.transcriptText": "文字起こしテキスト",
    "doc.fact.platform": "プラットフォーム",
    "doc.fact.date": "日付",
    "doc.fact.duration": "所要時間",
    "doc.fact.participants": "参加者",
    "doc.fact.messages": "メッセージ",
    "doc.participants": "参加者",
    "doc.participantsHint": "（選択すると文字起こしを絞り込めます）",
    "doc.search": "文字起こしを検索",
    "doc.timestamps": "タイムスタンプ",
    "doc.noCaptions": "キャプションは記録されていません。",
    "doc.noMatch":
      "一致するものがありません。検索または話者フィルタをクリアしてください。",
    "doc.backToTop": "トップへ戻る",
    "doc.status": "記録状況：{status}",
    "doc.status.interrupted": "中断",
    "doc.status.recording": "記録中",
    "doc.credit": "VoiceKeep で記録",
    "doc.promo.title": "VoiceKeep でキャプチャ",
    "doc.promo.text":
      "Google Meet のキャプションを話者名付きで保存します。すべてのデータはお使いのデバイスに保存されます。",
    "doc.promo.button": "VoiceKeep を Chrome に追加",
    "doc.gap": "{label}（{from}～{to}）",
    "doc.copied": "コピーしました",
    "doc.selectedToCopy": "選択しました。Ctrl/Cmd+C でコピーしてください",
    "doc.count.other": "{count}件のメッセージ",
    "doc.countFiltered.other": "{total}件中{shown}件のメッセージ",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "VoiceKeep 文字起こし | {platform}",
    "doc.footerDefault":
      "VoiceKeep により {generated} に生成 | VoiceKeep をダウンロード - 0xhemant.com/builds/voicekeep",

    "gap.paused": "キャプチャを一時停止",
    "gap.captions-off": "キャプションがオフでした",
    "gap.unreadable": "キャプションを読み取れませんでした",

    // downloaded document (plain text)
    "txt.participants": "参加者：{names}",
    "txt.noParticipants": "記録なし",
    "txt.gap": "-- {label}（{from}～{to}） --",
  },
};
