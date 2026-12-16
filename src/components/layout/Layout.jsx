import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CertificateFooter from './CertificateFooter';

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]); // scroll to top on page change

  return (
    <>
      <Header />
      <main><Outlet /></main>
      {pathname === '/certificats' ? <CertificateFooter /> : <Footer />}
    </>
  );
}
