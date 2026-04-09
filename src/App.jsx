import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TeenPage from './pages/TeenPage';
import CompanyPage from './pages/CompanyPage';

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#020617_0%,#071427_36%,#08111d_66%,#020617_100%)] text-slate-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(59,130,246,0.18),transparent_22%),radial-gradient(circle_at_82%_12%,rgba(16,185,129,0.14),transparent_20%),radial-gradient(circle_at_55%_52%,rgba(14,165,233,0.08),transparent_26%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.65),transparent_78%)]"
        />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<TeenPage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
