import { APP_NAME } from "../constants.js";
import { sanitizeFilename } from "./text.js";
import { filenameStamp } from "./time.js";
import { shortId } from "./ids.js";

export const DEFAULT_FILENAME_TEMPLATE = "VoiceKeep_{code}_{date}_{time}_{id}";

export function buildFilename(
  transcript,
  extension,
  template = DEFAULT_FILENAME_TEMPLATE,
) {
  const [date, time] = filenameStamp(transcript.startedAt).split("_");
  const values = {
    code: transcript.meetingId,
    date,
    time,
    id: shortId(transcript.id),
    platform: transcript.platform,
  };
  const base = (template || DEFAULT_FILENAME_TEMPLATE).replace(
    /\{(\w+)\}/g,
    (_, key) => values[key] ?? "",
  );
  return `${sanitizeFilename(base || APP_NAME)}.${extension}`;
}
