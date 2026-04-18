import React from "react";

const Footer = () => {
  return (
    <div className="footer container-fluid">
      <div className="row  d-flex justify-content-cente">
        <div className="col-md-3 main-box ">
          <div className="box">
            <div className="box-title">
              <h1>Terms of use & Privacy</h1>
            </div>
            <div className="box-body Terms">
              <p>
                The information contained in this website is for general
                information purposes only. While WCC Aviation Company endeavors
                to keep the information up to date and correct.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3 main-box">
          <div className="box">
            <div className="row">
              <div className="col-md-6">
                <div className="box">
                  <div className="box-title">
                    <h1>Other pages</h1>
                  </div>

                  <div className="box-body">
                    <ul class="list-unstyled footer-links">
                      <li>
                        <a href="#">About Us</a>
                      </li>
                      <li>
                        <a href="#">Admissions</a>
                      </li>
                      <li>
                        <a href="#">Sustainability</a>
                      </li>
                      <li>
                        <a href="#">Student Life</a>
                      </li>
                      <li>
                        <a href="#">Global</a>
                      </li>
                      <li>
                        <a href="#">Alumni</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className=" col-md-6">
                <div className="box">
                  <div className="box-title">
                    <h1>Our Programs</h1>
                  </div>

                  <div className="box-body">
                    <ul class="list-unstyled footer-links">
                      <li>
                        <a href="#">Senior High</a>
                      </li>
                      <li>
                        <a href="#">College</a>
                      </li>
                      <li>
                        <a href="#">Pilot Academy</a>
                      </li>
                      <li>
                        <a href="#">Flight Attendant Course</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 main-box">
          <div className="box">
            <div className="box-title">
              <h1>contact us</h1>
            </div>

            <div className="box-body row">
              <div className="col-md-6 ">
                <div className="loc">
                  <h1>Binalonan</h1>

                  <div>
                    <p>
                      <i class="bi bi-geo-alt"></i>
                      Brgy.Linmansangan,Bialonan pangansinan PH 2436
                    </p>
                    <p>
                      <i class="bi bi-envelope"></i>
                      mktg.wccatcbinalonan@wccaviation.com.ph
                    </p>

                    <p>
                      <i class="bi bi-phone"></i>
                      0927 440 8826
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="loc">
                  <h1>North Manila</h1>

                  <p>
                    <i class="bi bi-geo-alt"></i>
                    Brgy.Linmansangan,Bialonan pangansinan PH 2436
                  </p>
                  <p>
                    <i class="bi bi-envelope"></i>
                    mktg.wccatcbinalonan@wccaviation.com.ph
                  </p>

                  <p>
                    <i class="bi bi-phone"></i>
                    0927 440 8826
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
