import { BASE_SCHEMA } from "./settings-schema.js";

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

export function getPath(obj, path) {
  return path.split(".").reduce((o, k) => (isObj(o) ? o[k] : undefined), obj);
}

export function setPath(obj, path, value) {
  const [head, ...rest] = path.split(".");
  const base = isObj(obj) ? obj : {};
  return {
    ...base,
    [head]: rest.length ? setPath(base[head], rest.join("."), value) : value,
  };
}

function unsetPath(obj, path) {
  const [head, ...rest] = path.split(".");
  if (!isObj(obj) || !(head in obj)) return obj;
  const copy = { ...obj };
  if (rest.length) {
    copy[head] = unsetPath(copy[head], rest.join("."));
    if (isObj(copy[head]) && !Object.keys(copy[head]).length) delete copy[head];
  } else delete copy[head];
  return copy;
}

export function buildSchema(...contributions) {
  const seen = new Set(BASE_SCHEMA.map((d) => d.key));
  const out = [...BASE_SCHEMA];
  for (const list of contributions) {
    for (const d of list) {
      if (seen.has(d.key)) throw new Error(`duplicate setting key: ${d.key}`);
      seen.add(d.key);
      out.push(d);
    }
  }
  return out;
}

export function withEnumOptions(schema, key, options) {
  return schema.map((d) =>
    d.key === key ? { ...d, validate: { ...d.validate, options } } : d,
  );
}

export function coerce(def, raw) {
  const v = def.validate ?? {};
  switch (def.type) {
    case "boolean":
      return typeof raw === "boolean"
        ? { value: raw, valid: true }
        : { value: def.default, valid: false };
    case "int":
    case "number": {
      const n =
        typeof raw === "number"
          ? raw
          : typeof raw === "string" && raw.trim() !== ""
            ? Number(raw)
            : NaN;
      if (!Number.isFinite(n)) return { value: def.default, valid: false };
      const whole = def.type === "int" ? Math.round(n) : n;
      const clamped = Math.min(
        v.max ?? Infinity,
        Math.max(v.min ?? -Infinity, whole),
      );
      return { value: clamped, valid: clamped === whole };
    }
    case "enum":
      return v.options?.includes(raw)
        ? { value: raw, valid: true }
        : { value: def.default, valid: false };
    case "string":
    case "secret": {
      if (typeof raw !== "string") return { value: def.default, valid: false };
      if (v.maxLength && raw.length > v.maxLength)
        return { value: def.default, valid: false };
      if (v.pattern && !new RegExp(v.pattern).test(raw))
        return { value: def.default, valid: false };
      return { value: raw, valid: true };
    }
    default:
      return { value: def.default, valid: false };
  }
}

export function defaultsOf(schema) {
  return schema.reduce((acc, d) => setPath(acc, d.key, d.default), {});
}

export function resolveSettings(schema, overrides, onInvalid = () => {}) {
  let out = isObj(overrides) ? structuredClone(overrides) : {};
  delete out._v;
  for (const d of schema) {
    const raw = getPath(overrides, d.key);
    if (raw === undefined) {
      out = setPath(out, d.key, d.default);
      continue;
    }
    const { value, valid } = coerce(d, raw);
    if (!valid && value === d.default) onInvalid(d.key, raw);
    out = setPath(out, d.key, value);
  }
  return out;
}

export function toSparse(schema, full) {
  let out = {};
  for (const d of schema) {
    const v = getPath(full, d.key);
    if (v !== undefined && v !== d.default) out = setPath(out, d.key, v);
  }
  return out;
}

export function applyPatch(schema, overrides, patch) {
  let out = isObj(overrides) ? overrides : {};
  for (const [key, value] of Object.entries(patch)) {
    const d = schema.find((x) => x.key === key);
    if (d) {
      const { value: coerced } = coerce(d, value);
      out =
        coerced === d.default
          ? unsetPath(out, key)
          : setPath(out, key, coerced);
    } else {
      out = setPath(out, key, value);
    }
  }
  return out;
}

export function mergeNested(base, partial) {
  const out = isObj(base) ? { ...base } : {};
  for (const [k, v] of Object.entries(partial ?? {})) {
    out[k] = isObj(v) ? mergeNested(out[k], v) : v;
  }
  return out;
}
