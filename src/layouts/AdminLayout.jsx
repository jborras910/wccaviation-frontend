import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import NavbarMobile from "../components/NavbarMobile";
import Footer from "../components/Footer";

export default function AdminLayout() {
  return (
    <>
      <div className="main-container">
        <div className="mobile-header-container">
          <NavbarMobile />
        </div>
        <div className="desktop-header-container">
          <Header />
          <Navbar />
        </div>

        <main className="content-container">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
