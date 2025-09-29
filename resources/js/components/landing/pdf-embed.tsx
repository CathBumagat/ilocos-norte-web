type PDFEmbedProps = {
  path: string;
};

export default function PDFEmbed({ path }: PDFEmbedProps) {
  return (
    <iframe
      src={`/pdfjs/web/viewer.html?file=${path}`}
      style={{ width: "100%", height: "800px", border: "none" }}
    />
  );
}
