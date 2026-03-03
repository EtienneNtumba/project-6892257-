import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';
import ReportsHeader from './components/ReportsHeader';
import KPICards from './components/KPICards';
import VaccinationChart from './components/VaccinationChart';
import RegionalChart from './components/RegionalChart';
import CoverageChart from './components/CoverageChart';
import MissionReportsTable from './components/MissionReportsTable';
import PerformanceAnalysis from './components/PerformanceAnalysis';

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ReportsHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <KPICards />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <VaccinationChart />
          <RegionalChart />
        </div>
        
        <CoverageChart />
        
        <MissionReportsTable />
        
        <PerformanceAnalysis />
      </div>
      
      <Footer />
    </div>
  );
}