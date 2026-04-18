import { useEffect, useState } from "react";

import ProgramCard from "../components/ProgramCard";
import api from "../utils/axios";
import ReadyToTakeFlight from "../components/ReadyToTakeFlight";

function ProgramTabs() {
  const [programs, setPrograms] = useState([]);
  const [activeTab, setActiveTab] = useState("college");
  const [loading, setLoading] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const fetchPrograms = async () => {
    try {
      setLoading(true);

      const response = await api.get("/programs");

      console.log("API RESPONSE:", response.data);

      // IMPORTANT: data structure is { success: true, data: [...] }
      setPrograms(response.data.data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrograms();
  }, []);

  useEffect(() => {
    fetchPrograms();
  }, []);

  const handleEnroll = () => {
    window.open("https://your-enrollment-link.com", "_blank");
  };

  return (
    <div className="container-fluid program-page">
      <section
        className="hero-section"
        style={{
          backgroundImage: `url(https://design.penpot.app/assets/by-file-media-id/5b54d9b8-49bd-8008-8007-730fc45408b0)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container">
          <p>Home / Programs</p>
          <h1 className="hero-title">Program Offerings</h1>
          <p className="hero-subtitle">
            Explore industry-relevant programs designed to launch your career in
            aviation and technology. Search, browse, or filter our offerings to
            find the right path for you.
          </p>
        </div>
      </section>
      <div className="container program-tabs">
        <ul className="nav nav-tabs nav-fill shadow">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "college" ? "active" : "bg-light"}`}
              onClick={() => handleTabChange("college")}
            >
              College Programs
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "shs" ? "active" : "bg-light"}`}
              onClick={() => handleTabChange("shs")}
            >
              Senior High School
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "pilot" ? "active" : "bg-light"}`}
              onClick={() => handleTabChange("pilot")}
            >
              Pilot Academy
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "fa" ? "active" : "bg-light"}`}
              onClick={() => handleTabChange("fa")}
            >
              Flight Attendant School
            </button>
          </li>
        </ul>
      </div>
      <section className="filter-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <label>Filter by Campus</label>
              <select className="form-select">
                <option>All Campus</option>
                <option>Main Campus</option>
                <option>Branch Campus</option>
              </select>
            </div>
            <div className="col-md-4">
              <label>Filter by Category</label>
              <select className="form-select">
                <option>Select one</option>
                <option>Aviation</option>
                <option>Technology</option>
              </select>
            </div>

            <div className="col-md-4">
              <label>Filter by Program Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="Type Here"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TAB CONTENT */}
      <div className="container mt-4">
        {activeTab === "college" && (
          <div>
            <div className="row">
              {programs.length > 0 ? (
                programs.map((program) => (
                  <ProgramCard key={program.id} program={program} />
                ))
              ) : (
                <div className="col-12 text-center">
                  <h5>No programs found.</h5>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "shs" && (
          <div>
            {programs.map((program) => (
              <div key={program.id}>{program.title}</div>
            ))}
          </div>
        )}

        {activeTab === "pilot" && (
          <div>
            <h3>Pilot Academy</h3>
            <p>List of pilot training programs here...</p>
          </div>
        )}

        {activeTab === "fa" && (
          <div>
            <h3>Flight Attendant School</h3>
            <p>List of FA programs here...</p>
          </div>
        )}
      </div>

      <ReadyToTakeFlight
        title="Ready to take Flight?"
        buttonText="ENROLL NOW"
        onClick={handleEnroll}
      />
    </div>
  );
}

export default ProgramTabs;
