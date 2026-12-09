export default ({ snapshot, summary }) => ({
  stats: [
    {
      label: "Messages",
      value: String(snapshot ? snapshot.counters.entries : summary.entryCount),
    },
  ],
  secondary: [{ id: "dismiss", label: "Dismiss" }],
});
