export const PLATFORMS = Object.freeze({
  meet: Object.freeze({
    id: "meet",
    label: "Google Meet",
    homeUrl: "https://meet.google.com/",
    icon: null,
    frames: "top",
    captionsToggle: { label: "CC", key: "C" },
  }),
});

export const DEFAULT_PLATFORM = "meet";

export function getPlatform(id) {
  return (
    PLATFORMS[id] ?? {
      id: id ?? "unknown",
      label: id ?? "Unknown platform",
      homeUrl: null,
      icon: null,
      frames: "top",
      captionsToggle: null,
    }
  );
}
