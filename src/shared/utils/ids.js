export const uuid = () => crypto.randomUUID();

export const shortId = (id) =>
  String(id).replace(/-/g, "").slice(0, 5).toUpperCase();
