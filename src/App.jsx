import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Benefits from './pages/Benefits';
import Products from './pages/Products';
import VMSPlatform from './pages/products/VMSPlatform';
import FleetIoT from './pages/products/FleetIoT';
import FSM from './pages/products/FSM';
import RetailAI from './pages/products/RetailAI';
import CustomAI from './pages/products/CustomAI';
import Industries from './pages/Industries';
import IndustryDetail from './pages/IndustryDetail';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/vms-platform" element={<VMSPlatform />} />
        <Route path="/products/fleet-iot-platform" element={<FleetIoT />} />
        <Route path="/products/field-service-management" element={<FSM />} />
        <Route path="/products/retail-ai-optimization" element={<RetailAI />} />
        <Route path="/products/custom-ai-solutions" element={<CustomAI />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
