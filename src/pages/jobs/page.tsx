import Navbar from '../home/components/Navbar';
import Footer from '../home/components/Footer';
import JobsList from './components/JobsList';
import JobsHeader from './components/JobsHeader';

export default function Jobs() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <JobsHeader />
      <JobsList />
      <Footer />
    </div>
  );
}
