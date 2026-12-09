export function buildDiagnostics({
  version,
  uiLanguage,
  groups,
  health,
  captions,
  page,
  entryCount,
  userAgent,
}) {
  const lines = [
    `VoiceKeep ${version}`,
    `Browser: ${userAgent ?? "unknown"}`,
    `Meet UI language: ${uiLanguage ?? "unknown"}`,
    `Page: ${page}   Captions: ${captions}   Parser: ${health}`,
    `Entries saved: ${entryCount}`,
    "Selector groups (elements matched):",
    ...Object.entries(groups ?? {}).map(([name, n]) => `  ${name}: ${n}`),
  ];
  return lines.join("\n");
}
