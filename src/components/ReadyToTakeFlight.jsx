import React from "react";

const ReadyToTakeFlight = ({ title, buttonText, link }) => {
  return (
    <div className="container-fluid ready-to-take-flight">
      <div className="container text-center">
        <div className="row d-flex justify-content-center align-items-center">
          <div className="col-md-7">
            <h1>{title}</h1>
          </div>

          <div className="col-md-5">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-secondary"
            >
              {buttonText}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadyToTakeFlight;
