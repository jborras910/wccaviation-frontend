import React from "react";

const NavLinks = [
  // Header
  {
    component: "Header",
    type: "link",
    name: "Global",
  },

  {
    component: "Header",
    type: "link",
    name: "Alumni",
  },

  {
    component: "Header",
    type: "link",
    name: "Research",
  },

  {
    component: "Header",
    type: "link",
    name: "Sustainability",
  },

  // Navigation

  {
    component: "Navigation",
    type: "dropdown",
    name: "Admission",
    links: [
      { name: "News & Blog ", path: "/about" },
      { name: "Calendar of Events", path: "/admission/another" },
      { name: "Department of Student Affairs", path: "/admission/another" },
      { name: "Facilities", path: "/admission/another" },
      { name: "Student Organization", path: "/admission/another" },
    ],
  },
  {
    component: "Navigation",
    type: "dropdown",
    name: "Programs",
    links: [
      { name: "Action", path: "/programs/action" },
      { name: "Another action", path: "/programs/another" },
    ],
  },
  {
    component: "Navigation",
    type: "dropdown",
    name: "Student Life",
    links: [
      { name: "Action", path: "/student-life/action" },
      { name: "Another action", path: "/student-life/another" },
    ],
  },
  {
    component: "Navigation",
    type: "dropdown",
    name: "About WCC",
    links: [
      { name: "Mission", path: "/about/mission" },
      { name: "Vision", path: "/about/vision" },
    ],
  },

  {
    component: "Navigation",
    type: "button",
    name: "ENROLL NOW",
    path: "/enroll",
    className: "btn btn-enroll",
  },
];

export default NavLinks;
