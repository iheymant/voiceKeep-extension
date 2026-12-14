export default {
  meta: {
    name: "Português (Brasil)",
    locale: "pt-BR",
    dir: "ltr",
  },

  strings: {
    // popup: header and lists
    "popup.settings": "Configurações",
    "history.title": "Reuniões salvas",
    "format.label": "Formato do download",
    "exporter.html": "Documento HTML",
    "exporter.txt": "Texto simples",
    "exporter.clipboard-text": "Copiar como texto",
    "exporter.pdf": "Documento PDF",

    "list.empty":
      "Nada salvo ainda. As reuniões aparecem aqui quando as legendas forem capturadas.",
    "list.pruneNote": "Reuniões mais antigas são removidas após {max}.",
    "list.pruneNotePending":
      "Reuniões mais antigas são removidas após {max}. Ainda não baixadas: {pending}.",
    "list.recovered": "Recuperada após uma interrupção",
    "list.alsoActive": "Também ativa",
    "list.goToTab": "Ir para a guia",
    "list.meeting": "Reunião",

    "card.live": "Ao vivo",
    "card.notDownloaded": "Não baixada",
    "card.messages.one": "{count} mensagem",
    "card.messages.many": "{count} de mensagens",
    "card.messages.other": "{count} mensagens",
    "card.confirmGroup": "Confirmar exclusão",
    "card.deleteQuestion": "Excluir esta transcrição?",
    "card.delete": "Excluir",
    "card.keep": "Manter",
    "card.download": "Baixar",
    "card.otherTab": "Esta reunião está em outra guia",

    // popup: numbers on the card
    "stat.meeting": "Reunião",
    "stat.messages": "Mensagens",
    "stat.speakers": "Falantes",
    "stat.elapsed": "Duração",
    "stat.words": "Palavras",

    // popup: buttons
    "btn.openMeet": "Abrir o Google Meet",
    "btn.switch": "Ir para a guia da reunião",
    "btn.gotIt": "Entendi",
    "btn.start": "Iniciar captura",
    "btn.pause": "Pausar",
    "btn.resume": "Retomar",
    "btn.copyDiagnostics": "Copiar diagnóstico",
    "btn.download": "Baixar transcrição",
    "btn.reloadTab": "Recarregar guia",
    "btn.endAndSave": "Encerrar e salvar",
    "btn.clear": "Limpar",
    "btn.downloadSaved": "Baixar o que foi salvo",
    "btn.notNow": "Agora não",
    "btn.undo": "Desfazer",

    // popup: the state card
    "state.noMeetingTab.pill": "Fora de uma reunião",
    "state.noMeetingTab.heading": "Abra o Google Meet para começar a capturar",
    "state.noMeetingTab.helper":
      "O VoiceKeep lê as legendas que o Meet já mostra e guarda uma transcrição neste dispositivo. Nenhum áudio ou vídeo é gravado.",

    "state.meetElsewhere.pill": "Reunião em outra guia",
    "state.meetElsewhere.heading.home": "O Meet está aberto em outra guia",
    "state.meetElsewhere.heading.ended": "Essa reunião terminou e foi salva",
    "state.meetElsewhere.heading.asleep": "Essa guia está inativa",
    "state.meetElsewhere.heading.default": "Sua reunião está em outra guia",
    "state.meetElsewhere.helper.lobby":
      "Você está na sala de espera de {code}. Vá até ela para entrar e ativar as legendas.",
    "state.meetElsewhere.helper.asleep": "Ao ir até ela, a guia é reativada.",
    "state.meetElsewhere.helper.ended":
      "Vá até ela ou baixe a transcrição na lista abaixo.",
    "state.meetElsewhere.helper.default":
      "Vá até ela para entrar ou iniciar uma chamada.",

    "state.onMeetIdle.lobby.pill": "Na sala de espera",
    "state.onMeetIdle.lobby.heading": "Pronto para entrar?",
    "state.onMeetIdle.lobby.helper":
      "Entre na reunião. A captura começa quando as legendas estiverem ativadas.",
    "state.onMeetIdle.home.pill": "No Google Meet",
    "state.onMeetIdle.home.heading": "Entre ou inicie uma reunião",
    "state.onMeetIdle.home.helper":
      "A captura começa quando as legendas estiverem ativadas. Nada é salvo na página inicial.",

    "state.captionsOff.pill": "Legendas desativadas",
    "state.captionsOff.heading":
      "Ative as legendas (CC) para começar a capturar",
    "state.captionsOff.helperSaved.one":
      "{count} mensagem salva. Ative as legendas de novo para continuar na mesma transcrição.",
    "state.captionsOff.helperSaved.many":
      "{count} de mensagens salvas. Ative as legendas de novo para continuar na mesma transcrição.",
    "state.captionsOff.helperSaved.other":
      "{count} mensagens salvas. Ative as legendas de novo para continuar na mesma transcrição.",
    "state.captionsOff.helperEmpty":
      "Não há nada para salvar até que as legendas sejam ativadas.",
    "state.captionsOff.tip":
      "Dica: pressione {key} na reunião ou use o botão {label} na parte inferior da tela.",

    "state.ready.pill": "Pronto para capturar",
    "state.ready.heading": "Legendas ativadas. Pronto para capturar",
    "state.ready.helper": "Nada é salvo até você pressionar Iniciar.",

    "state.capturing.pill": "Capturando",
    "state.capturing.heading": "Capturando esta reunião",
    "state.capturing.helper": "Salvo automaticamente a cada poucos segundos.",

    "state.paused.pill": "Pausada",
    "state.paused.heading": "A captura está pausada",
    "state.paused.helper":
      "As legendas faladas durante a pausa não são salvas.",

    "state.captureBroken.pill": "Não consegue ler as legendas",
    "state.captureBroken.heading":
      "As legendas parecem ativas, mas o VoiceKeep não consegue lê-las",
    "state.captureBroken.helper.one":
      "O Meet pode ter mudado a página. Até agora, {count} mensagem está segura.",
    "state.captureBroken.helper.many":
      "O Meet pode ter mudado a página. Até agora, {count} de mensagens estão seguras.",
    "state.captureBroken.helper.other":
      "O Meet pode ter mudado a página. Até agora, {count} mensagens estão seguras.",

    "state.meetingEnded.pill": "Reunião encerrada",
    "state.meetingEnded.heading": "Reunião encerrada",
    "state.meetingEnded.helper":
      "Salva neste dispositivo. Encontre-a depois em Reuniões salvas.",

    "state.needsReload.pill": "Recarga necessária",
    "state.needsReload.heading":
      "Recarregue esta guia para continuar capturando",
    "state.needsReload.helper":
      "O VoiceKeep foi atualizado e esta guia ainda executa a versão antiga. Tudo o que foi capturado até alguns segundos atrás está salvo.",
    "state.needsReload.note":
      "Ao recarregar, você sai da chamada, mas pode voltar com o mesmo link.",

    // popup: first run, banners, toasts
    "firstRun.title": "Boas-vindas ao VoiceKeep",
    "firstRun.step1": "Abra uma chamada do Meet",
    "firstRun.step2": "Ative as legendas (CC)",
    "firstRun.step3": "Baixe sua transcrição quando terminar",
    "firstRun.privacy":
      "Tudo fica neste dispositivo. O VoiceKeep também captura o que os outros dizem, então avise as pessoas de que você está fazendo anotações.",
    "firstRun.reload":
      "Já está com o Meet aberto? Recarregue essa guia uma vez.",

    "banner.dismiss": "Dispensar",
    "banner.save-retrying":
      "O salvamento está demorando mais que o normal. Tentando de novo…",
    "banner.save-failing":
      "Não é possível salvar neste dispositivo. Baixe agora para não perder nada.",
    "banner.storage-full":
      "O armazenamento do navegador está cheio. Exclua reuniões antigas ou baixe esta.",
    "banner.wiped":
      "Os dados salvos foram excluídos. As novas legendas serão salvas em uma nova transcrição.",

    "toast.unreachable":
      "Não foi possível acessar a guia da reunião. Recarregue-a e tente de novo.",
    "toast.timeout": "Demorou demais. Tente de novo.",
    "toast.actionFailed": "Não foi possível {verb} a captura: {reason}.",
    "toast.cleared": "Transcrição limpa.",
    "toast.exportFailed":
      "Não foi possível criar o arquivo {format}: {reason}.",
    "toast.copied": "Copiado para a área de transferência.",
    "toast.clipboardBlocked": "Não foi possível copiar. Baixe o arquivo.",
    "toast.unknownState":
      "O VoiceKeep não tem certeza do que o Meet está fazendo. Suas reuniões salvas estão seguras.",
    "toast.saved": "Salvo. Você pode baixar abaixo.",
    "toast.nothingSaved": "Nada foi salvo para esta reunião ainda.",
    "toast.meetingGone": "Essa reunião não está mais salva.",
    "toast.deleteFailed": "Não foi possível excluir: {reason}.",
    "toast.startFailed": "O VoiceKeep não conseguiu iniciar: {reason}",

    // Used inside "toast.actionFailed" ("Couldn't {verb} capture"). Keep them short.
    "verb.start": "iniciar",
    "verb.pause": "pausar",
    "verb.resume": "retomar",
    "verb.end": "encerrar",
    "verb.clear": "limpar",
    "verb.undo": "desfazer",
    "verb.save": "salvar",
    "verb.update": "atualizar",

    // toolbar icon hover text
    "tooltip.default": "VoiceKeep",
    "tooltip.capturing.one": "VoiceKeep - capturando, {count} mensagem",
    "tooltip.capturing.many": "VoiceKeep - capturando, {count} de mensagens",
    "tooltip.capturing.other": "VoiceKeep - capturando, {count} mensagens",
    "tooltip.paused": "VoiceKeep - pausado",
    "tooltip.ready": "VoiceKeep - pronto para capturar",
    "tooltip.captionsOff": "VoiceKeep - legendas desativadas",
    "tooltip.captureBroken": "VoiceKeep - não consegue ler as legendas",
    "tooltip.needsReload": "VoiceKeep - recarregue a guia",
    "tooltip.meetingEnded": "VoiceKeep - reunião salva",

    // hints shown inside Meet
    "hint.captionsOff":
      "VoiceKeep: ative as legendas (CC) para capturar esta reunião.",
    "hint.stale":
      "O VoiceKeep foi atualizado. Recarregue esta guia para continuar capturando.",
    "hint.dismiss": "Dispensar",

    // time
    "time.hm": "{h} h {m} min",
    "time.ms": "{m} min {s} s",
    "time.s": "{s} s",

    // settings page
    "options.title": "Configurações do VoiceKeep",
    "options.intro":
      "As alterações são salvas na hora. O que você não mexer segue os padrões, para que atualizações futuras possam melhorá-los.",
    "options.showAdvanced": "Mostrar configurações avançadas",
    "options.export": "Exportar configurações",
    "options.import": "Importar configurações",
    "options.resetAll": "Redefinir tudo",
    "options.saved": "Salvo.",
    "options.couldntSave": "Não foi possível salvar: {reason}.",
    "options.imported": "Configurações importadas.",
    "options.couldntImport":
      "Não foi possível importar esse arquivo: {reason}.",
    "options.notSettingsFile": "não é um arquivo de configurações",
    "options.resetDone": "Todas as configurações voltaram ao padrão.",
    "options.loadFailed":
      "Não foi possível carregar as configurações: {reason}.",

    "settings.group.capture": "Captura",
    "settings.group.saving": "Salvamento",
    "settings.group.export": "Exportação",
    "settings.group.appearance": "Aparência",
    "settings.group.popup": "Popup",
    "settings.group.hints": "Dicas",
    "settings.group.features": "Recursos",
    "settings.group.advanced": "Avançado",
    "settings.resetGroup": "Redefinir {group}",
    "settings.resetDefault": "Restaurar padrão",
    "settings.applies.reload": "Recarregue as guias do Meet para aplicar.",
    "settings.applies.nextSession": "Vale para a próxima reunião.",
    "settings.limit.range": "Permitido: de {min} a {max} {unit}.",
    "settings.limit.rangeNoUnit": "Permitido: de {min} a {max}.",
    "settings.limit.maxLength":
      "No máximo {max} caracteres; somente letras, dígitos e _ - . { }.",
    "settings.limit.invalid": "Esse valor não é permitido.",
    "settings.unit.min": "min",
    "settings.unit.ms": "ms",
    "settings.unit.days": "dias",
    "settings.unit.words": "palavras",

    // settings page: your data
    "data.title": "Seus dados",
    "data.summary.one":
      "{count} reunião salva, {used} de cerca de {quota} usados.",
    "data.summary.many":
      "{count} de reuniões salvas, {used} de cerca de {quota} usados.",
    "data.summary.other":
      "{count} reuniões salvas, {used} de cerca de {quota} usados.",
    "data.meter": "{pct}% do armazenamento usado",
    "data.download": "Baixar todas as reuniões (JSON)",
    "data.deleteAll": "Excluir todas as reuniões",
    "data.confirm.one":
      "Excluir {count} reunião salva? Esta ação não pode ser desfeita.",
    "data.confirm.many":
      "Excluir {count} de reuniões salvas? Esta ação não pode ser desfeita.",
    "data.confirm.other":
      "Excluir {count} reuniões salvas? Esta ação não pode ser desfeita.",
    "data.deleteEverything": "Excluir tudo",
    "data.keep": "Manter",
    "data.downloaded.one": "{count} reunião baixada.",
    "data.downloaded.many": "{count} de reuniões baixadas.",
    "data.downloaded.other": "{count} reuniões baixadas.",
    "data.couldntExport": "Não foi possível exportar: {reason}.",
    "data.allDeleted": "Todas as reuniões salvas foram excluídas.",
    "data.couldntDelete": "Não foi possível excluir: {reason}.",

    // settings page: one label (and help) per setting
    // Format: "settings.<setting key>.label" / ".help" / ".option.<value>"
    "settings.recording.autoStart.label":
      "Iniciar a captura automaticamente quando as legendas estiverem ativadas",

    "settings.capture.rejoinMergeMinutes.label":
      "Tratar uma nova entrada dentro deste prazo como a mesma transcrição",
    "settings.capture.captionsOffGraceMs.label":
      "Espera antes de avisar que as legendas estão desativadas",
    "settings.capture.unreadableAfterMs.label":
      "Espera antes de avisar que as legendas estão ilegíveis",
    "settings.capture.stabilityDelayMs.label":
      "Tempo de estabilização da legenda",
    "settings.capture.stabilityDelayMs.help":
      "Uma legenda precisa ficar sem alterações por este tempo antes de ser armazenada.",
    "settings.capture.pollIntervalMs.label":
      "Intervalo de busca da área de legendas",
    "settings.capture.scanThrottleMs.label": "Limite de varredura das legendas",
    "settings.capture.captureAvatars.label":
      "Salvar as fotos de perfil dos participantes",
    "settings.capture.captureAvatars.help":
      "Cópias pequenas são armazenadas neste dispositivo com a transcrição e usadas nos downloads. Pode não funcionar na versão atual (em desenvolvimento).",

    "settings.merge.mode.label": "Legendas revisadas",
    "settings.merge.mode.help":
      "overwrite atualiza uma entrada quando o Meet a revisa. append-delta apenas acrescenta (comportamento da 0.1.x).",
    "settings.merge.mode.option.overwrite": "overwrite",
    "settings.merge.mode.option.append-delta": "append-delta",
    "settings.merge.similarityThreshold.label": "Similaridade de revisão",
    "settings.merge.continuationWindowMs.label": "Janela de continuação",
    "settings.merge.minSlideWords.label": "Sobreposição mínima de rolagem",

    "settings.storage.retentionDays.label":
      "Excluir reuniões mais antigas que isto (0 = nunca)",
    "settings.storage.saveDebounceMs.label":
      "Salvar este tempo após a última legenda",
    "settings.storage.autoSaveIntervalMs.label":
      "Intervalo de salvamento de segurança",
    "settings.storage.autoPruneOnFull.label":
      "Com o armazenamento cheio, excluir a reunião mais antiga",

    "settings.export.defaultFormat.label": "Formato de download padrão",
    "settings.export.defaultFormat.option.html": "Documento HTML",
    "settings.export.defaultFormat.option.txt": "Texto simples",
    "settings.export.showTimestamps.label": "Incluir carimbos de data/hora",
    "settings.export.turnGapMs.label": "Pausa que inicia uma nova fala",
    "settings.export.showAvatars.label":
      "Mostrar fotos de perfil nos downloads",
    "settings.export.showAvatars.help":
      "Requer fotos capturadas (veja Captura). Quem não tem foto recebe as iniciais.",
    "settings.export.scrollTranscript.label":
      "Painel de transcrição com rolagem no documento HTML",
    "settings.export.scrollTranscript.help":
      "Imprimir e Salvar como PDF sempre usam o texto completo em páginas normais.",
    "settings.export.includeGaps.label":
      "Marcar nas exportações os períodos de pausa e de legendas desativadas",

    "settings.appearance.language.label": "Idioma",
    "settings.appearance.language.help":
      "Automático segue o idioma do navegador.",
    "settings.appearance.language.option.auto":
      "Automático (idioma do navegador)",
    "settings.appearance.theme.label": "Tema",
    "settings.appearance.theme.option.system": "sistema",
    "settings.appearance.theme.option.light": "claro",
    "settings.appearance.theme.option.dark": "escuro",

    "settings.ui.showLastCaption.label":
      "Mostrar a legenda mais recente no popup",
    "settings.ui.globalBadge.label":
      "Mostrar REC em todas as guias durante a captura",

    "settings.hints.inPageCaptionsHint.label":
      "Mostrar uma dica no Meet quando as legendas estiverem desativadas",
    "settings.hints.staleBanner.label":
      "Avisar no Meet quando o VoiceKeep precisar ser recarregado",

    "settings.debug.label": "Registro de depuração",

    "settings.features.word-count.enabled.label": "Contagem de palavras",
    "settings.features.word-count.enabled.help":
      "Mostra a contagem de palavras durante a captura e adiciona uma linha Palavras às exportações.",

    // downloaded document (HTML)
    "doc.print": "Imprimir / Salvar como PDF",
    "doc.copy": "Copiar transcrição",
    "doc.install": "Tenha suas próprias transcrições grátis",
    "doc.actions": "Ações do documento",
    "doc.details": "Detalhes da reunião",
    "doc.transcript": "Transcrição",
    "doc.transcriptText": "Texto da transcrição",
    "doc.fact.platform": "Plataforma",
    "doc.fact.date": "Data",
    "doc.fact.duration": "Duração",
    "doc.fact.participants": "Participantes",
    "doc.fact.messages": "Mensagens",
    "doc.participants": "Participantes",
    "doc.participantsHint": "(selecione um para filtrar a transcrição)",
    "doc.search": "Pesquisar na transcrição",
    "doc.timestamps": "Carimbos de data/hora",
    "doc.noCaptions": "Nenhuma legenda foi gravada.",
    "doc.noMatch":
      "Nada encontrado. Limpe a pesquisa ou o filtro de participante.",
    "doc.backToTop": "Voltar ao topo",
    "doc.status": "Status da gravação: {status}",
    "doc.status.interrupted": "interrompida",
    "doc.status.recording": "gravando",
    "doc.credit": "Gravado com o VoiceKeep",
    "doc.promo.title": "Capturado com o VoiceKeep",
    "doc.promo.text":
      "Salva as legendas do seu Google Meet com os nomes de quem fala. Tudo fica no seu dispositivo.",
    "doc.promo.button": "Adicionar o VoiceKeep ao Chrome",
    "doc.gap": "{label}, de {from} a {to}",
    "doc.copied": "Copiado",
    "doc.selectedToCopy": "Selecionado. Pressione Ctrl/Cmd+C para copiar",
    "doc.count.one": "{count} mensagem",
    "doc.count.many": "{count} de mensagens",
    "doc.count.other": "{count} mensagens",
    "doc.countFiltered.one": "{shown} de {total} mensagem",
    "doc.countFiltered.many": "{shown} de {total} de mensagens",
    "doc.countFiltered.other": "{shown} de {total} mensagens",

    // Default title and footer of the document. Used while the setting is still on its default.
    "doc.titleDefault": "Transcrição do VoiceKeep | {platform}",
    "doc.footerDefault":
      "Gerado pelo VoiceKeep em {generated} | Baixe o Voicekeep - 0xhemant.com/builds/voicekeep",

    "gap.paused": "Captura pausada",
    "gap.captions-off": "Legendas desativadas",
    "gap.unreadable": "Não foi possível ler as legendas",

    // downloaded document (plain text)
    "txt.participants": "Participantes: {names}",
    "txt.noParticipants": "nenhum registrado",
    "txt.gap": "-- {label}, de {from} a {to} --",
  },
};
