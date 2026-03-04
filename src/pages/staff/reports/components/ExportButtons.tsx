import { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import {
  kpiStats,
  monthlyVaccinations,
  regionalDistribution,
  missionReports,
} from '../../../../mocks/reports';

export default function ExportButtons() {
  const [loadingPDF, setLoadingPDF]   = useState(false);
  const [loadingXLSX, setLoadingXLSX] = useState(false);

  const today = new Date().toLocaleDateString('fr-FR');

  /* ─── PDF ─── */
  const handleExportPDF = async () => {
    setLoadingPDF(true);
    try {
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      // ── En-tête
      doc.setFillColor(45, 106, 46);
      doc.rect(0, 0, 210, 32, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text('Omics-Data-Solution Polio', 14, 13);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('Rapport d\'Analyse et de Performance', 14, 22);
      doc.text(`Généré le ${today}`, 150, 22);

      // ── KPIs
      doc.setTextColor(30, 30, 30);
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Indicateurs Clés de Performance', 14, 44);

      autoTable(doc, {
        startY: 48,
        head: [['Indicateur', 'Valeur']],
        body: [
          ['Missions Complétées',  kpiStats.missionsCompleted.toLocaleString('fr-FR')],
          ['Enfants Vaccinés',     kpiStats.childrenVaccinated.toLocaleString('fr-FR')],
          ['Taux de Couverture',   `${kpiStats.coverageRate}%`],
          ['Heures de Terrain',    kpiStats.fieldHours.toLocaleString('fr-FR')],
        ],
        styles: { fontSize: 10 },
        headStyles: { fillColor: [45, 106, 46] },
        alternateRowStyles: { fillColor: [240, 248, 240] },
      });

      // ── Vaccinations mensuelles
      const y1 = (doc as any).lastAutoTable.finalY + 10;
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Évolution Mensuelle des Vaccinations', 14, y1);

      autoTable(doc, {
        startY: y1 + 4,
        head: [['Mois', 'Vaccinés', 'Objectif', 'Écart']],
        body: monthlyVaccinations.map(m => [
          m.month,
          m.vaccinations.toLocaleString('fr-FR'),
          m.target.toLocaleString('fr-FR'),
          `${m.vaccinations >= m.target ? '+' : ''}${(m.vaccinations - m.target).toLocaleString('fr-FR')}`,
        ]),
        styles: { fontSize: 9 },
        headStyles: { fillColor: [45, 106, 46] },
        alternateRowStyles: { fillColor: [240, 248, 240] },
      });

      // ── Répartition régionale
      const y2 = (doc as any).lastAutoTable.finalY + 10;
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Répartition Régionale', 14, y2);

      autoTable(doc, {
        startY: y2 + 4,
        head: [['Région', 'Enfants Vaccinés', 'Pourcentage']],
        body: regionalDistribution.map(r => [
          r.region,
          r.value.toLocaleString('fr-FR'),
          `${r.percentage}%`,
        ]),
        styles: { fontSize: 9 },
        headStyles: { fillColor: [45, 106, 46] },
        alternateRowStyles: { fillColor: [240, 248, 240] },
      });

      // ── Rapports de missions
      doc.addPage();
      doc.setFillColor(45, 106, 46);
      doc.rect(0, 0, 210, 20, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Rapports de Missions', 14, 13);

      doc.setTextColor(30, 30, 30);
      autoTable(doc, {
        startY: 26,
        head: [['Référence', 'Date', 'Titre', 'Région', 'Enfants', 'Couverture', 'Statut']],
        body: missionReports.map(r => [
          r.id, r.date, r.title, r.region,
          r.children.toLocaleString('fr-FR'),
          `${r.coverage}%`, r.status,
        ]),
        styles: { fontSize: 7.5, overflow: 'linebreak' },
        headStyles: { fillColor: [45, 106, 46] },
        columnStyles: { 2: { cellWidth: 55 } },
        alternateRowStyles: { fillColor: [240, 248, 240] },
      });

      // ── Pied de page
      const pages = doc.getNumberOfPages();
      for (let i = 1; i <= pages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text(
          `Omics-Data-Solution Polio — Rapport confidentiel — Page ${i}/${pages}`,
          105, 292, { align: 'center' }
        );
      }

      doc.save(`rapport-oms-polio-${today.replace(/\//g, '-')}.pdf`);
    } finally {
      setLoadingPDF(false);
    }
  };

  /* ─── Excel ─── */
  const handleExportExcel = () => {
    setLoadingXLSX(true);
    try {
      const wb = XLSX.utils.book_new();

      // Feuille KPIs
      const wsKPI = XLSX.utils.aoa_to_sheet([
        ['Omics-Data-Solution Polio — Rapport de Performance'],
        [`Généré le ${today}`],
        [],
        ['Indicateur', 'Valeur'],
        ['Missions Complétées',  kpiStats.missionsCompleted],
        ['Enfants Vaccinés',     kpiStats.childrenVaccinated],
        ['Taux de Couverture (%)', kpiStats.coverageRate],
        ['Heures de Terrain',    kpiStats.fieldHours],
      ]);
      XLSX.utils.book_append_sheet(wb, wsKPI, 'KPIs');

      // Feuille vaccinations mensuelles
      const wsVacc = XLSX.utils.aoa_to_sheet([
        ['Mois', 'Vaccinés', 'Objectif', 'Écart'],
        ...monthlyVaccinations.map(m => [
          m.month, m.vaccinations, m.target, m.vaccinations - m.target
        ]),
      ]);
      XLSX.utils.book_append_sheet(wb, wsVacc, 'Vaccinations Mensuelles');

      // Feuille régions
      const wsReg = XLSX.utils.aoa_to_sheet([
        ['Région', 'Enfants Vaccinés', 'Pourcentage (%)'],
        ...regionalDistribution.map(r => [r.region, r.value, r.percentage]),
      ]);
      XLSX.utils.book_append_sheet(wb, wsReg, 'Répartition Régionale');

      // Feuille missions
      const wsMissions = XLSX.utils.aoa_to_sheet([
        ['Référence', 'Date', 'Titre', 'Région', 'Enfants Vaccinés', 'Couverture (%)', 'Statut'],
        ...missionReports.map(r => [
          r.id, r.date, r.title, r.region, r.children, r.coverage, r.status
        ]),
      ]);
      XLSX.utils.book_append_sheet(wb, wsMissions, 'Rapports Missions');

      XLSX.writeFile(wb, `rapport-oms-polio-${today.replace(/\//g, '-')}.xlsx`);
    } finally {
      setLoadingXLSX(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleExportPDF}
        disabled={loadingPDF}
        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium whitespace-nowrap disabled:opacity-60 cursor-pointer"
      >
        <i className={`ri-${loadingPDF ? 'loader-4-line animate-spin' : 'file-pdf-line'}`}></i>
        {loadingPDF ? 'Export...' : 'Exporter PDF'}
      </button>
      <button
        onClick={handleExportExcel}
        disabled={loadingXLSX}
        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium whitespace-nowrap disabled:opacity-60 cursor-pointer"
      >
        <i className={`ri-${loadingXLSX ? 'loader-4-line animate-spin' : 'file-excel-line'}`}></i>
        {loadingXLSX ? 'Export...' : 'Exporter Excel'}
      </button>
    </div>
  );
}
