import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Benefits from './pages/Benefits';
import Products from './pages/Products';
import FieldStaff from './pages/products/FieldStaff';
import FleetManagement from './pages/products/FleetManagement';
import MDVR from './pages/products/MDVR';
import FacilityManagement from './pages/products/FacilityManagement';
import PerfectStore from './pages/products/PerfectStore';
import AccidentPrevention from './pages/products/AccidentPrevention';
import CorpsMonitoring from './pages/products/CorpsMonitoring';
import SmartIrrigation from './pages/products/SmartIrrigation';
import WasteManagement from './pages/products/WasteManagement';
import Industries from './pages/Industries';
import IndustryDetail from './pages/IndustryDetail';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/field-staff-management" element={<FieldStaff />} />
        <Route path="/products/fleet-management" element={<FleetManagement />} />
        <Route path="/products/mdvr-command-control" element={<MDVR />} />
        <Route path="/products/facility-management" element={<FacilityManagement />} />
        <Route path="/products/perfect-store" element={<PerfectStore />} />
        <Route path="/products/accident-prevention" element={<AccidentPrevention />} />
        <Route path="/products/corps-monitoring" element={<CorpsMonitoring />} />
        <Route path="/products/smart-irrigation" element={<SmartIrrigation />} />
        <Route path="/products/waste-management" element={<WasteManagement />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
