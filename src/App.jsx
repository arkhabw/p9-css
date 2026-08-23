import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MainMenu from './pages/MainMenu';
import Home from './pages/Home';
import Hobby from './pages/Hobby';
import Dream from './pages/Dream';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800 font-sans selection:bg-pink-500 selection:text-white">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<MainMenu />} />
            <Route path="/home" element={<Home />} />
            <Route path="/hobby" element={<Hobby />} />
            <Route path="/dream" element={<Dream />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
