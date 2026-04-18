import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import ProgramTabs from "../pages/ProgramTabs";
import AdminLayout from "../layouts/AdminLayout";
import ProgramTabsView from "../pages/ProgramTabsView";
import AircraftViewer from "../pages/AircraftViewer";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/airplanes" element={<AircraftViewer />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/program-page" element={<ProgramTabs />} />
          <Route
            path="/program-page-view/:slug"
            element={<ProgramTabsView />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
