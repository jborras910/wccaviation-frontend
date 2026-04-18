import React from "react";

const InquiryForm = () => {
  return (
    <form className="form-container">
      <div className="form-header">
        <span>INQUIRY FORM</span>
        <h2>Got more Questions?</h2>
      </div>

      <div className="form-body">
        <div className="row">
          <div className="col-md-12">
            <div className="form-group">
              <input
                className="form-control form-control-lg"
                type="text"
                placeholder="Name.."
              />
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-group">
              <input
                className="form-control form-control-lg"
                type="email"
                placeholder="Email.."
              />
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-group">
              <input
                className="form-control form-control-lg"
                type="text"
                placeholder="Phone Number.."
              />
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-group">
              <select className="form-control form-control-lg">
                <option>Select Campus</option>
                <option>North Manila</option>
                <option>South Manila</option>
                <option>Baguio</option>
              </select>
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-group">
              <textarea
                className="form-control form-control-lg"
                placeholder="Type Here"
              ></textarea>
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-group text-center">
              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
              >
                Submit Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default InquiryForm;
