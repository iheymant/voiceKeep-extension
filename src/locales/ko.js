export default {
  meta: {
    name: "한국어",
    locale: "ko",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "설정",
    "history.title": "저장된 회의",
    "format.label": "다운로드 형식",
    "exporter.html": "HTML 문서",
    "exporter.txt": "일반 텍스트",
    "exporter.clipboard-text": "텍스트로 복사",
    "exporter.pdf": "PDF 문서",

    "list.empty":
      "아직 저장된 항목이 없어요. 자막이 캡처되면 회의가 여기에 표시돼요.",
    "list.pruneNote": "오래된 회의는 {max} 후에 삭제돼요.",
    "list.pruneNotePending":
      "오래된 회의는 {max} 후에 삭제돼요. 아직 다운로드하지 않은 항목: {pending}개.",
    "list.recovered": "중단 후 복구됨",
    "list.alsoActive": "다른 활성 회의",
    "list.goToTab": "탭으로 이동",
    "list.meeting": "회의",

    "card.live": "실시간",
    "card.notDownloaded": "다운로드 안 됨",
    "card.messages.other": "발언 {count}개",
    "card.confirmGroup": "삭제 확인",
    "card.deleteQuestion": "이 스크립트를 삭제할까요?",
    "card.delete": "삭제",
    "card.keep": "유지",
    "card.download": "다운로드",
    "card.otherTab": "이 회의는 다른 탭에 있어요",

    // popup: numbers on the card
    "stat.meeting": "회의",
    "stat.messages": "발언",
    "stat.speakers": "발언자",
    "stat.elapsed": "경과 시간",
    "stat.words": "단어 수",

    // popup: buttons
    "btn.openMeet": "Google Meet 열기",
    "btn.switch": "회의 탭으로 이동",
    "btn.gotIt": "확인",
    "btn.start": "캡처 시작",
    "btn.pause": "일시중지",
    "btn.resume": "다시 시작",
    "btn.copyDiagnostics": "진단 정보 복사",
    "btn.download": "스크립트 다운로드",
    "btn.reloadTab": "탭 새로고침",
    "btn.endAndSave": "종료 후 저장",
    "btn.clear": "지우기",
    "btn.downloadSaved": "저장된 내용 다운로드",
    "btn.notNow": "나중에",
    "btn.undo": "실행 취소",

    // popup: the state card
    "state.noMeetingTab.pill": "회의 중 아님",
    "state.noMeetingTab.heading": "Google Meet을 열어 캡처 시작하기",
    "state.noMeetingTab.helper":
      "VoiceKeep은 Meet에 이미 표시된 자막을 읽어 이 기기에 스크립트를 보관해요. 오디오나 영상은 녹음되지 않아요.",

    "state.meetElsewhere.pill": "회의가 다른 탭에 있어요",
    "state.meetElsewhere.heading.home": "Meet이 다른 탭에 열려 있어요",
    "state.meetElsewhere.heading.ended": "해당 회의는 종료되어 저장되었어요",
    "state.meetElsewhere.heading.asleep": "해당 탭이 절전 상태예요",
    "state.meetElsewhere.heading.default": "회의가 다른 탭에 있어요",
    "state.meetElsewhere.helper.lobby":
      "{code} 대기실에 있어요. 해당 탭으로 전환해 참여하고 자막을 켜세요.",
    "state.meetElsewhere.helper.asleep": "전환하면 탭이 다시 활성화돼요.",
    "state.meetElsewhere.helper.ended":
      "해당 탭으로 전환하거나 아래 목록에서 스크립트를 다운로드하세요.",
    "state.meetElsewhere.helper.default":
      "해당 탭으로 전환해 통화에 참여하거나 시작하세요.",

    "state.onMeetIdle.lobby.pill": "대기실",
    "state.onMeetIdle.lobby.heading": "참여할 준비가 됐나요?",
    "state.onMeetIdle.lobby.helper":
      "회의에 참여하세요. 자막을 켜면 캡처가 시작돼요.",
    "state.onMeetIdle.home.pill": "Google Meet 사용 중",
    "state.onMeetIdle.home.heading": "회의에 참여하거나 시작하세요",
    "state.onMeetIdle.home.helper":
      "자막을 켜면 캡처가 시작돼요. 홈 화면에서는 아무것도 저장되지 않아요.",

    "state.captionsOff.pill": "자막 꺼짐",
    "state.captionsOff.heading": "캡처하려면 자막(CC)을 켜세요",
    "state.captionsOff.helperSaved.other":
      "발언 {count}개가 저장되어 있어요. 자막을 다시 켜면 같은 스크립트에서 이어져요.",
    "state.captionsOff.helperEmpty": "자막을 켜기 전에는 저장할 내용이 없어요.",
    "state.captionsOff.tip":
      "팁: 회의 중 {key} 키를 누르거나 화면 하단의 {label} 버튼을 사용하세요.",

    "state.ready.pill": "캡처 준비 완료",
    "state.ready.heading": "자막이 켜져 있어요. 캡처할 준비가 됐어요",
    "state.ready.helper": "시작을 누르기 전에는 아무것도 저장되지 않아요.",

    "state.capturing.pill": "캡처 중",
    "state.capturing.heading": "이 회의를 캡처하고 있어요",
    "state.capturing.helper": "몇 초마다 자동으로 저장돼요.",

    "state.paused.pill": "일시중지됨",
    "state.paused.heading": "캡처가 일시중지되었어요",
    "state.paused.helper": "일시중지 중에 나온 자막은 저장되지 않아요.",

    "state.captureBroken.pill": "자막을 읽을 수 없음",
    "state.captureBroken.heading":
      "자막이 켜진 것 같지만 VoiceKeep이 읽을 수 없어요",
    "state.captureBroken.helper.other":
      "Meet 페이지가 변경되었을 수 있어요. 지금까지의 발언 {count}개는 안전해요.",

    "state.meetingEnded.pill": "회의 종료",
    "state.meetingEnded.heading": "회의가 종료되었어요",
    "state.meetingEnded.helper":
      "이 기기에 저장되었어요. 나중에 저장된 회의에서 찾을 수 있어요.",

    "state.needsReload.pill": "새로고침 필요",
    "state.needsReload.heading": "캡처를 계속하려면 이 탭을 새로고침하세요",
    "state.needsReload.helper":
      "VoiceKeep이 업데이트되었지만 이 탭은 아직 이전 버전을 실행 중이에요. 몇 초 전까지 캡처된 내용은 모두 저장되어 있어요.",
    "state.needsReload.note":
      "새로고침하면 통화에서 나가게 돼요. 같은 링크로 다시 참여할 수 있어요.",

    // popup: first run, banners, toasts
    "firstRun.title": "VoiceKeep에 오신 것을 환영해요",
    "firstRun.step1": "Meet 통화 열기",
    "firstRun.step2": "자막(CC) 켜기",
    "firstRun.step3": "종료 후 스크립트 다운로드",
    "firstRun.privacy":
      "모든 내용은 이 기기에만 저장돼요. VoiceKeep은 다른 참가자의 발언도 캡처하므로 메모 중이라는 점을 알려 주세요.",
    "firstRun.reload":
      "이미 Meet이 열려 있나요? 해당 탭을 한 번 새로고침하세요.",

    "banner.dismiss": "닫기",
    "banner.save-retrying": "저장이 평소보다 오래 걸리고 있어요. 다시 시도 중…",
    "banner.save-failing":
      "이 기기에 저장할 수 없어요. 내용을 잃지 않도록 지금 다운로드하세요.",
    "banner.storage-full":
      "브라우저 저장 공간이 가득 찼어요. 오래된 회의를 삭제하거나 이 회의를 다운로드하세요.",
    "banner.wiped":
      "저장된 데이터가 삭제되었어요. 새 자막은 새 스크립트로 저장돼요.",

    "toast.unreachable":
      "회의 탭에 연결할 수 없어요. 탭을 새로고침한 후 다시 시도하세요.",
    "toast.timeout": "시간이 너무 오래 걸렸어요. 다시 시도하세요.",
    "toast.actionFailed": "캡처 {verb}에 실패했어요: {reason}.",
    "toast.cleared": "스크립트를 지웠어요.",
    "toast.exportFailed": "{format} 파일을 만들지 못했어요: {reason}.",
    "toast.copied": "클립보드에 복사했어요.",
    "toast.clipboardBlocked": "복사하지 못했어요. 대신 파일을 다운로드하세요.",
    "toast.unknownState":
      "Meet의 상태를 VoiceKeep이 확인할 수 없어요. 저장된 회의는 안전해요.",
    "toast.saved": "저장했어요. 아래에서 다운로드할 수 있어요.",
    "toast.nothingSaved": "이 회의에는 아직 저장된 내용이 없어요.",
    "toast.meetingGone": "해당 회의는 더 이상 저장되어 있지 않아요.",
    "toast.deleteFailed": "삭제하지 못했어요: {reason}.",
    "toast.startFailed": "VoiceKeep을 시작할 수 없어요: {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "시작",
    "verb.pause": "일시중지",
    "verb.resume": "재개",
    "verb.end": "종료",
    "verb.clear": "삭제",
    "verb.undo": "실행 취소",
    "verb.save": "저장",
    "verb.update": "업데이트",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.other": "VoiceKeep - 캡처 중, 발언 {count}개",
    "tooltip.paused": "VoiceKeep - 일시중지됨",
    "tooltip.ready": "VoiceKeep - 캡처 준비 완료",
    "tooltip.captionsOff": "VoiceKeep - 자막 꺼짐",
    "tooltip.captureBroken": "VoiceKeep - 자막을 읽을 수 없음",
    "tooltip.needsReload": "VoiceKeep - 탭 새로고침 필요",
    "tooltip.meetingEnded": "VoiceKeep - 회의 저장됨",

    // hints shown inside Meet
    "hint.captionsOff": "VoiceKeep: 이 회의를 캡처하려면 자막(CC)을 켜세요.",
    "hint.stale":
      "VoiceKeep이 업데이트되었어요. 캡처를 계속하려면 이 탭을 새로고침하세요.",
    "hint.dismiss": "닫기",

    // time
    "time.hm": "{h}시간 {m}분",
    "time.ms": "{m}분 {s}초",
    "time.s": "{s}초",

    // settings page
    "options.title": "VoiceKeep 설정",
    "options.intro":
      "변경 사항은 바로 저장돼요. 건드리지 않은 항목은 기본값을 따르므로 앞으로의 업데이트로 개선될 수 있어요.",
    "options.showAdvanced": "고급 설정 표시",
    "options.export": "설정 내보내기",
    "options.import": "설정 가져오기",
    "options.resetAll": "모두 초기화",
    "options.saved": "저장했어요.",
    "options.couldntSave": "저장하지 못했어요: {reason}.",
    "options.imported": "설정을 가져왔어요.",
    "options.couldntImport": "해당 파일을 가져오지 못했어요: {reason}.",
    "options.notSettingsFile": "설정 파일이 아님",
    "options.resetDone": "모든 설정이 기본값으로 돌아갔어요.",
    "options.loadFailed": "설정을 불러오지 못했어요: {reason}.",

    "settings.group.capture": "캡처",
    "settings.group.saving": "저장",
    "settings.group.export": "내보내기",
    "settings.group.appearance": "모양",
    "settings.group.popup": "팝업",
    "settings.group.hints": "힌트",
    "settings.group.features": "기능",
    "settings.group.advanced": "고급",
    "settings.resetGroup": "{group} 초기화",
    "settings.resetDefault": "기본값으로 초기화",
    "settings.applies.reload": "적용하려면 Meet 탭을 새로고침하세요.",
    "settings.applies.nextSession": "다음 회의부터 적용돼요.",
    "settings.limit.range": "허용 범위: {min}~{max} {unit}.",
    "settings.limit.rangeNoUnit": "허용 범위: {min}~{max}.",
    "settings.limit.maxLength":
      "최대 {max}자, 영문자·숫자와 _ - . { }만 사용할 수 있어요.",
    "settings.limit.invalid": "허용되지 않는 값이에요.",
    "settings.unit.min": "분",
    "settings.unit.ms": "ms",
    "settings.unit.days": "일",
    "settings.unit.words": "단어",

    // settings page: your data
    "data.title": "내 데이터",
    "data.summary.other":
      "저장된 회의 {count}개, 약 {quota} 중 {used} 사용 중이에요.",
    "data.meter": "저장 공간 {pct}% 사용 중",
    "data.download": "모든 회의 다운로드 (JSON)",
    "data.deleteAll": "모든 회의 삭제",
    "data.confirm.other":
      "저장된 회의 {count}개를 삭제할까요? 되돌릴 수 없어요.",
    "data.deleteEverything": "모두 삭제",
    "data.keep": "유지",
    "data.downloaded.other": "회의 {count}개를 다운로드했어요.",
    "data.couldntExport": "내보내지 못했어요: {reason}.",
    "data.allDeleted": "저장된 모든 회의를 삭제했어요.",
    "data.couldntDelete": "삭제하지 못했어요: {reason}.",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label": "자막이 켜지면 자동으로 캡처 시작",

    "settings.capture.rejoinMergeMinutes.label":
      "이 시간 안에 다시 참여하면 같은 스크립트로 처리",
    "settings.capture.captionsOffGraceMs.label": "자막 꺼짐 알림 전 대기 시간",
    "settings.capture.unreadableAfterMs.label":
      "자막 읽기 불가 알림 전 대기 시간",
    "settings.capture.stabilityDelayMs.label": "자막 안정화 시간",
    "settings.capture.stabilityDelayMs.help":
      "자막이 이 시간 동안 변하지 않아야 저장돼요.",
    "settings.capture.pollIntervalMs.label": "자막 영역 탐색 간격",
    "settings.capture.scanThrottleMs.label": "자막 스캔 제한",
    "settings.capture.captureAvatars.label": "발언자 프로필 사진 저장",
    "settings.capture.captureAvatars.help":
      "작은 사본이 스크립트와 함께 이 기기에 저장되고 다운로드에 사용돼요. 현재 버전에서는 작동하지 않을 수 있어요(개발 중).",

    "settings.merge.mode.label": "수정된 자막",
    "settings.merge.mode.help":
      "overwrite는 Meet이 항목을 수정하면 해당 항목을 업데이트해요. append-delta는 항상 뒤에 덧붙이기만 해요(0.1.x 방식).",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "수정 유사도",
    "settings.merge.continuationWindowMs.label": "이어 붙이기 구간",
    "settings.merge.minSlideWords.label": "최소 스크롤 겹침",

    "settings.storage.retentionDays.label":
      "이 기간이 지난 회의 삭제 (0 = 삭제 안 함)",
    "settings.storage.saveDebounceMs.label":
      "마지막 자막 후 저장까지 대기 시간",
    "settings.storage.autoSaveIntervalMs.label": "안전 저장 간격",
    "settings.storage.autoPruneOnFull.label":
      "저장 공간이 가득 차면 가장 오래된 회의 삭제",

    "settings.export.defaultFormat.label": "기본 다운로드 형식",
    "settings.export.defaultFormat.option.html": "HTML 문서",
    "settings.export.defaultFormat.option.txt": "일반 텍스트",
    "settings.export.showTimestamps.label": "타임스탬프 포함",
    "settings.export.turnGapMs.label": "새 발언 차례를 시작하는 간격",
    "settings.export.showAvatars.label": "다운로드에 프로필 사진 표시",
    "settings.export.showAvatars.help":
      "캡처된 사진이 필요해요(캡처 참고). 사진이 없는 발언자는 이니셜로 표시돼요.",
    "settings.export.scrollTranscript.label":
      "HTML 문서에서 스크롤 가능한 스크립트 패널",
    "settings.export.scrollTranscript.help":
      "인쇄와 PDF로 저장은 항상 전체 텍스트를 일반 페이지로 사용해요.",
    "settings.export.includeGaps.label":
      "내보내기에 일시중지 및 자막 꺼짐 구간 표시",

    "settings.appearance.language.label": "언어",
    "settings.appearance.language.help": "자동은 브라우저 언어를 따라요.",
    "settings.appearance.language.option.auto": "자동 (브라우저 언어)",
    "settings.appearance.theme.label": "테마",
    "settings.appearance.theme.option.system": "시스템",
    "settings.appearance.theme.option.light": "밝게",
    "settings.appearance.theme.option.dark": "어둡게",

    "settings.ui.showLastCaption.label": "팝업에 최신 자막 표시",
    "settings.ui.globalBadge.label": "캡처 중 모든 탭에 REC 표시",

    "settings.hints.inPageCaptionsHint.label":
      "자막이 꺼져 있으면 Meet에 힌트 표시",
    "settings.hints.staleBanner.label":
      "VoiceKeep 새로고침이 필요하면 Meet에 알림",

    "settings.debug.label": "디버그 로그",

    "settings.features.word-count.enabled.label": "단어 수",
    "settings.features.word-count.enabled.help":
      "캡처 중 단어 수를 실시간으로 표시하고 내보내기에 단어 수 행을 추가해요.",

    // downloaded document (HTML)
    "doc.print": "인쇄 / PDF로 저장",
    "doc.copy": "스크립트 복사",
    "doc.install": "나만의 무료 스크립트 만들기",
    "doc.actions": "문서 작업",
    "doc.details": "회의 세부정보",
    "doc.transcript": "스크립트",
    "doc.transcriptText": "스크립트 텍스트",
    "doc.fact.platform": "플랫폼",
    "doc.fact.date": "날짜",
    "doc.fact.duration": "길이",
    "doc.fact.participants": "참가자",
    "doc.fact.messages": "발언",
    "doc.participants": "참가자",
    "doc.participantsHint": "(선택하면 스크립트가 필터링돼요)",
    "doc.search": "스크립트 검색",
    "doc.timestamps": "타임스탬프",
    "doc.noCaptions": "기록된 자막이 없어요.",
    "doc.noMatch": "일치하는 항목이 없어요. 검색어나 발언자 필터를 지우세요.",
    "doc.backToTop": "맨 위로",
    "doc.status": "기록 상태: {status}",
    "doc.status.interrupted": "중단됨",
    "doc.status.recording": "기록 중",
    "doc.credit": "VoiceKeep으로 기록됨",
    "doc.promo.title": "VoiceKeep으로 캡처됨",
    "doc.promo.text":
      "Google Meet 자막을 발언자 이름과 함께 저장해요. 모든 내용은 내 기기에만 보관돼요.",
    "doc.promo.button": "Chrome에 VoiceKeep 추가",
    "doc.gap": "{label}, {from} ~ {to}",
    "doc.copied": "복사됨",
    "doc.selectedToCopy": "선택됨. Ctrl/Cmd+C를 눌러 복사하세요",
    "doc.count.other": "발언 {count}개",
    "doc.countFiltered.other": "발언 {total}개 중 {shown}개",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "VoiceKeep 스크립트 | {platform}",
    "doc.footerDefault":
      "{generated}에 VoiceKeep으로 생성됨 | Download Voicekeep - 0xhemant.com/builds/voicekeep",

    "gap.paused": "캡처 일시중지됨",
    "gap.captions-off": "자막이 꺼져 있었음",
    "gap.unreadable": "자막을 읽을 수 없었음",

    // downloaded document (plain text)
    "txt.participants": "참가자: {names}",
    "txt.noParticipants": "기록 없음",
    "txt.gap": "-- {label}, {from} ~ {to} --",
  },
};
