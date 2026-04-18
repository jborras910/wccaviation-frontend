import { NavLink } from "react-router-dom";
import React, { useState, useEffect } from "react";
import NavLinks from "../routes/NavLinks";

export default function Navbar() {
  const [showModal, setShowModal] = useState(false);
  const [campus, setCampus] = useState("");
  const [program, setProgram] = useState("");

  const handleRedirect = () => {
    if (campus === "north_manila") {
      window.open(
        "https://wccnorthmanilacollege.orangeapps.com.ph/online-admission",
        "_blank",
      );
    } else if (campus === "binalonan") {
      window.open(
        "https://wccbinalonancollege.orangeapps.com.ph/online-admission",
        "_blank",
      );
    } else {
      alert("Please select a campus.");
    }
  };
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Adjust this value based on your header height
      if (window.scrollY > 120) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={`nav-desktop navbar navbar-expand-lg  main-nav ${
          isSticky ? "fixed-top navbar-sticky shadow-sm" : ""
        }`}
        style={{ top: isSticky ? "80px" : "auto" }} // offset below header
      >
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/">
            <img
              src="https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-676b21ed8d9d"
              alt="WCC Aviation"
            />
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {NavLinks.map((item, index) => {
                if (item.component == "Navigation") {
                  if (item.type === "dropdown") {
                    return (
                      <li key={index} className="nav-item dropdown">
                        <a
                          className="nav-link dropdown-toggle"
                          href="#!"
                          role="button"
                          data-bs-toggle="dropdown"
                        >
                          {item.name}
                        </a>

                        <ul className="dropdown-menu">
                          {item.links.map((sub, subIndex) => (
                            <li key={subIndex}>
                              <NavLink to={sub.path} className="dropdown-item">
                                {sub.name}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  }
                  if (item.type === "button") {
                    return (
                      <li key={index} className="nav-item">
                        <button
                          className="btn-enroll"
                          data-bs-toggle="modal"
                          data-bs-target="#enrollModal"
                        >
                          {item.name}
                        </button>
                      </li>
                    );
                  }
                  return null;
                }
              })}
            </ul>
          </div>
        </div>
      </nav>
      <div
        className="modal fade"
        id="enrollModal"
        tabIndex="-1"
        aria-labelledby="enrollModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <h2 className="text-center" style={{ color: "#FE3215" }}>
                Be a World Citizen!
              </h2>

              <p className="text-center">
                Take the next step that will shape your future.
              </p>

              <br />

              <div className="form-wrapper">
                {/* Campus */}
                <div className="input-group mb-3">
                  <span className="input-group-text">
                    <i className="bi bi-building"></i>
                  </span>

                  <select
                    className="form-control"
                    value={campus}
                    onChange={(e) => setCampus(e.target.value)}
                  >
                    <option value="">*Select Campus</option>
                    <option value="north_manila">North Manila Campus</option>
                    <option value="binalonan">Binalonan Campus</option>
                  </select>
                </div>

                {/* Program */}
                <div className="input-group mb-3">
                  <span className="input-group-text">
                    <i className="bi bi-award"></i>
                  </span>

                  <select
                    className="form-control"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                  >
                    <option value="">*Select Academic Program</option>
                    <option value="shs">Senior High School</option>
                    <option value="degree">Bachelor Degree</option>
                    <option value="master">Master Degree</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-danger px-4"
                onClick={handleRedirect}
                disabled={!campus}
              >
                ENROLL NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
