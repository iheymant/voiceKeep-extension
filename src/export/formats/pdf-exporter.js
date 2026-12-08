export const pdfExporter = {
  id: "pdf",
  label: "PDF document",
  fileExtension: "pdf",
  mimeType: "application/pdf",
  enabled: false,
  delivery: "file",
  contract: 1,

  async export() {
    throw new Error("PDF export is not implemented yet");
  },
};
