import { useState } from 'react';
import { agentsPayments, financialSummary } from '../../../mocks/staffPayments';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface Payment {
  date: string;
  period: string;
  amount: number;
  reference: string;
  status: string;
}

interface Agent {
  id: string;
  name: string;
  position: string;
  region: string;
  status: string;
  totalPaid: number;
  paymentHistory: Payment[];
}

function generatePayslipPDF(agent: Agent, payment: Payment) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const today = new Date().toLocaleDateString('fr-FR');

  // En-tête vert
  doc.setFillColor(45, 106, 46);
  doc.rect(0, 0, 210, 38, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Omics-Data-Solution Polio', 14, 14);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('BULLETIN DE PAIE', 14, 24);
  doc.setFontSize(10);
  doc.text(`Réf: ${payment.reference}`, 130, 18);
  doc.text(`Émis le: ${today}`, 130, 26);

  // Infos agent
  doc.setTextColor(30, 30, 30);
  doc.setFillColor(245, 250, 245);
  doc.rect(10, 44, 190, 32, 'F');
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text(agent.name, 16, 54);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Poste: ${agent.position}`, 16, 62);
  doc.text(`Région: ${agent.region}`, 16, 69);
  doc.text(`ID Agent: ${agent.id}`, 130, 54);
  doc.text(`Période: ${payment.period}`, 130, 62);
  doc.text(`Date de paiement: ${payment.date}`, 130, 69);

  // Tableau salaire
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(45, 106, 46);
  doc.text('Détail de la Rémunération', 14, 86);

  const gross = Math.round(payment.amount * 1.22);
  const cnss  = Math.round(gross * 0.09);
  const ir    = Math.round(gross * 0.13);
  const net   = payment.amount;

  autoTable(doc, {
    startY: 90,
    head: [['Libellé', 'Base', 'Taux', 'Montant (USD)']],
    body: [
      ['Salaire de base',          `${gross.toLocaleString('fr-FR')} USD`, '100%',  `${gross.toLocaleString('fr-FR')} USD`],
      ['Cotisation CNSS',          `${gross.toLocaleString('fr-FR')} USD`, '9%',    `- ${cnss.toLocaleString('fr-FR')} USD`],
      ['Impôt sur le revenu',      `${gross.toLocaleString('fr-FR')} USD`, '13%',   `- ${ir.toLocaleString('fr-FR')} USD`],
    ],
    styles: { fontSize: 10 },
    headStyles: { fillColor: [45, 106, 46] },
    alternateRowStyles: { fillColor: [245, 250, 245] },
  });

  // Net à payer
  const yNet = (doc as any).lastAutoTable.finalY + 6;
  doc.setFillColor(45, 106, 46);
  doc.rect(10, yNet, 190, 14, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('NET À PAYER', 16, yNet + 9);
  doc.text(`${net.toLocaleString('fr-FR')} USD`, 160, yNet + 9);

  // Mention légale
  doc.setTextColor(120, 120, 120);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Ce bulletin de paie est un document officiel émis par Omics-Data-Solution Polio.', 105, yNet + 28, { align: 'center' });
  doc.text('Conservez-le soigneusement. Pour toute question, contactez le service RH.', 105, yNet + 34, { align: 'center' });

  // Statut de paiement
  doc.setFillColor(220, 252, 231);
  doc.rect(70, yNet + 42, 70, 12, 'F');
  doc.setTextColor(22, 101, 52);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('✓ PAIEMENT EFFECTUÉ', 105, yNet + 50, { align: 'center' });

  // Pied de page
  doc.setTextColor(150);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`Omics-Data-Solution Polio — Document confidentiel — ${payment.reference}`, 105, 290, { align: 'center' });

  doc.save(`fiche-paie-${agent.name.replace(/ /g, '-')}-${payment.period.replace(/ /g, '-')}.pdf`);
}

export default function StaffPaymentsPage() {
  const [selectedAgent, setSelectedAgent]   = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [downloading, setDownloading]       = useState<string | null>(null);

  const filteredAgents = (agentsPayments as Agent[]).filter(agent => {
    if (selectedAgent !== 'all' && agent.id !== selectedAgent) return false;
    if (selectedStatus !== 'all' && agent.status !== selectedStatus) return false;
    return true;
  });

  const handleDownload = (agent: Agent, payment: Payment) => {
    const key = `${agent.id}-${payment.reference}`;
    setDownloading(key);
    setTimeout(() => {
      generatePayslipPDF(agent, payment);
      setDownloading(null);
    }, 300);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':       return 'bg-emerald-100 text-emerald-700';
      case 'processing': return 'bg-amber-100 text-amber-700';
      case 'pending':    return 'bg-orange-100 text-orange-700';
      default:           return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid':       return 'Payé';
      case 'processing': return 'En cours';
      case 'pending':    return 'En attente';
      default:           return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-amber-600 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Gestion des Paiements</h1>
          <p className="text-emerald-50 text-lg">Suivi des paiements et bulletins de paie des agents</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Résumé financier */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: 'Total Versé',        value: `${(financialSummary as any).totalPaid?.toLocaleString('fr-FR') ?? '—'} USD`, icon: 'ri-money-dollar-circle-line', color: 'emerald' },
            { label: 'Ce Mois',            value: `${(financialSummary as any).currentMonth?.toLocaleString('fr-FR') ?? '—'} USD`, icon: 'ri-calendar-line', color: 'teal' },
            { label: 'Agents Actifs',      value: (financialSummary as any).activeAgents ?? '—', icon: 'ri-user-line', color: 'blue' },
            { label: 'En Attente',         value: (financialSummary as any).pendingPayments ?? '—', icon: 'ri-time-line', color: 'amber' },
            { label: 'Traités ce Mois',    value: (financialSummary as any).processedThisMonth ?? '—', icon: 'ri-checkbox-circle-line', color: 'green' },
            { label: 'Budget Restant',     value: `${(financialSummary as any).remainingBudget?.toLocaleString('fr-FR') ?? '—'} USD`, icon: 'ri-wallet-line', color: 'purple' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 text-xs">{s.label}</span>
                <i className={`${s.icon} text-${s.color}-600 text-lg`}></i>
              </div>
              <p className={`text-lg font-bold text-${s.color}-600`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
          <div className="flex flex-wrap gap-4">
            <select value={selectedAgent} onChange={e => setSelectedAgent(e.target.value)}
              className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm cursor-pointer focus:ring-2 focus:ring-emerald-500">
              <option value="all">Tous les agents</option>
              {(agentsPayments as Agent[]).map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
            <select value={selectedStatus} onChange={e => setSelectedStatus(e.target.value)}
              className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm cursor-pointer focus:ring-2 focus:ring-emerald-500">
              <option value="all">Tous les statuts</option>
              <option value="paid">Payé</option>
              <option value="processing">En cours</option>
              <option value="pending">En attente</option>
            </select>
          </div>
        </div>

        {/* Liste agents + paiements */}
        <div className="space-y-6">
          {filteredAgents.map(agent => (
            <div key={agent.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* Agent header */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {agent.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{agent.name}</p>
                    <p className="text-sm text-gray-500">{agent.position} • {agent.region}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Total versé</p>
                  <p className="text-xl font-bold text-emerald-700">
                    {agent.totalPaid.toLocaleString('fr-FR')} USD
                  </p>
                </div>
              </div>

              {/* Tableau paiements */}
              <div className="px-6 py-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Historique des paiements</h3>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['Date', 'Période', 'Montant', 'Référence', 'Statut', 'Actions'].map(h => (
                        <th key={h} className="py-2 px-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {agent.paymentHistory.map((payment, i) => {
                      const key = `${agent.id}-${payment.reference}`;
                      const isLoading = downloading === key;
                      return (
                        <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="py-3 px-3 text-sm text-gray-900">{payment.date}</td>
                          <td className="py-3 px-3 text-sm text-gray-900">{payment.period}</td>
                          <td className="py-3 px-3 text-sm font-semibold text-gray-900">
                            {payment.amount.toLocaleString('fr-FR')} USD
                          </td>
                          <td className="py-3 px-3 text-sm text-gray-500">{payment.reference}</td>
                          <td className="py-3 px-3">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                              {getStatusText(payment.status)}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => handleDownload(agent, payment)}
                              disabled={isLoading}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-sm font-medium cursor-pointer disabled:opacity-60 transition-colors ml-auto"
                            >
                              <i className={`ri-${isLoading ? 'loader-4-line animate-spin' : 'download-line'} text-sm`}></i>
                              {isLoading ? '...' : 'Télécharger'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
