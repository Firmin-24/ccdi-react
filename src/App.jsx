import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Members from './pages/Members';
import Certificates from './pages/Certificates';
import Gallery from './pages/Gallery';
import Admin from './pages/Admin';

// HashRouter = URLs like /#/membres, so the built site works on any static host with no server config.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="a-propos" element={<About />} />
          <Route path="membres" element={<Members />} />
          <Route path="certificats" element={<Certificates />} />
          <Route path="galerie" element={<Gallery />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
