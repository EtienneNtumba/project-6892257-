export default function ExportButtons() {
  const handleExport = (format: string) => {
    alert(`Export ${format} en cours... Cette fonctionnalité sera disponible prochainement.`);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => handleExport('PDF')}
        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium whitespace-nowrap"
      >
        <i className="ri-file-pdf-line"></i>
        Exporter PDF
      </button>
      <button
        onClick={() => handleExport('Excel')}
        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium whitespace-nowrap"
      >
        <i className="ri-file-excel-line"></i>
        Exporter Excel
      </button>
    </div>
  );
}