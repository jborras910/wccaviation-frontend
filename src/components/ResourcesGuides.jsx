import React from "react";

const ResourcesGuides = ({ items }) => {
  return (
    <div className="resources-container">
      <div className="resources-container-header">
        <h2>Resources & Guides</h2>
      </div>

      <div className="download-container">
        {items.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`download-item d-flex justify-content-between align-items-center ${
              item.active ? "active" : ""
            }`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <span>{item.title}</span>
            <i className="bi bi-download"></i>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ResourcesGuides;
