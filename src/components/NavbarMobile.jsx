import { useState, useRef, useEffect } from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import { FaBars, FaTimes } from "react-icons/fa";
import NavLinks from "../routes/NavLinks";
import { NavLink, useLocation } from "react-router-dom";

export default function NavbarMobile() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    setOpenDropdown(null);
    setActiveParent(null);
    setIsOpen(false); // optional: also close sidebar on navigation
  }, [location.pathname]);

  const navigationLinks = NavLinks.filter(
    (item) => item.component === "Navigation",
  );
  const [activeParent, setActiveParent] = useState(null);
  const headerLinks = NavLinks.filter((item) => item.component === "Header");

  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
    setActiveParent(index);
  };
  const [isOpen, setIsOpen] = useState(false);

  const sidebarRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow-sm">
        <div className="container">
          <a class="navbar-brand" href="#">
            <img
              src="https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-676b21ed8d9d"
              alt=""
            />
          </a>
          {/* Toggle Button with Icon */}
          <button
            ref={buttonRef}
            className={`navbar-toggler ${isOpen ? "active" : ""}`}
            onClick={toggleMenu}
          >
            {isOpen ? (
              <FaTimes className="icon" />
            ) : (
              <FaBars className="icon" />
            )}
          </button>
        </div>
      </nav>
      {isOpen && <div className="overlay"></div>}
      <div ref={sidebarRef} className={`sidebar ${isOpen ? "show" : ""}`}>
        <div className="sidebar-content d-flex flex-column h-100">
          {/* TOP NAVIGATION */}
          <ul className="list-unstyled p-3">
            <li className="mb-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `d-flex justify-content-between align-items-center nav-item no-underline ${
                    isActive ? "active-parent" : ""
                  }`
                }
              >
                <span>Home</span>
              </NavLink>
            </li>

            {navigationLinks.map((item, index) => {
              const isDropdownActive =
                item.type === "dropdown" &&
                item.links.some((sub) =>
                  location.pathname.startsWith(sub.path),
                );

              if (item.type === "dropdown") {
                return (
                  <li key={index} className="">
                    <div
                      className={`d-flex justify-content-between align-items-center nav-item ${
                        activeParent === index || isDropdownActive
                          ? "active-parent"
                          : ""
                      }`}
                      onClick={() => toggleDropdown(index)}
                    >
                      <span>{item.name}</span>

                      <span>
                        <i
                          className={`bi ${
                            openDropdown === index
                              ? "bi-chevron-up"
                              : "bi-chevron-down"
                          }`}
                        ></i>
                      </span>
                    </div>
                    <ul
                      className={`list-unstyled  mt-2 drop-down ${
                        openDropdown === index ? "open" : ""
                      }`}
                    >
                      {item.links.map((sub, subIndex) => (
                        <li key={subIndex}>
                          <NavLink
                            to={sub.path}
                            className={({ isActive }) =>
                              `nav-link ${isActive ? "active-link" : ""}`
                            }
                          >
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
                  <li key={index} className="mt-3">
                    <button
                      className={item.className}
                      data-bs-toggle="modal"
                      data-bs-target="#enrollModal"
                    >
                      {item.name}
                    </button>
                  </li>
                );
              }

              return null;
            })}
          </ul>

          {/* BOTTOM HEADER LINKS */}
          <div className="p-3 border-top">
            {headerLinks.map((item, index) => (
              <div key={index} className="mb-2">
                <a href="#" className="nav-link">
                  {item.name.toUpperCase()}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
