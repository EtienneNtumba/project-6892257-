
import { useState, useEffect } from 'react';
import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';
import PaymentsHeader from './components/PaymentsHeader';
import FinancialSummary from './components/FinancialSummary';
import PaymentHistory from './components/PaymentHistory';
import PayslipsList from './components/PayslipsList';
import AccessGate from './components/AccessGate';

export default function PaymentsPage() {
  // Initialise access state safely – sessionStorage may be unavailable (e.g. during SSR)
  const [hasAccess, setHasAccess] = useState<boolean>(false);

  // Sync state with sessionStorage once the component is mounted (client‑side only)
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('payments_access');
      setHasAccess(stored === 'granted');
    } catch (err) {
      // If sessionStorage throws (e.g., privacy mode), assume no access
      console.warn('Unable to read sessionStorage:', err);
      setHasAccess(false);
    }
  }, []);

  // If the user hasn't been granted access yet, show the gate component
  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-20">
          <AccessGate onAccessGranted={() => setHasAccess(true)} />
        </div>
      </div>
    );
  }

  // Main payments page – rendered only after access is confirmed
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <PaymentsHeader />
      <FinancialSummary />
      <PaymentHistory />
      <PayslipsList />
      <Footer />
    </div>
  );
}
