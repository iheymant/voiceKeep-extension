import { entriesRow } from "./stats.js";

export default ({ snapshot }) => ({
  stats: [entriesRow(snapshot)],
  secondary: [],
});
