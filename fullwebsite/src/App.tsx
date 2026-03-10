import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import WebPage from "./Pages/webdev";
import AppDevPage from "./Pages/appdev";
import AboutPage from "./Pages/About";
import PortfolioPage from "./Pages/Portfolio";
import CareersPage from "./Pages/Careers";

function App() {
  return (
    <Router>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<WebPage />} />
        <Route path="/app-development" element={<AppDevPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/career" element={<CareersPage />} />
      </Routes>
    </Router>
  );
}

export default App;