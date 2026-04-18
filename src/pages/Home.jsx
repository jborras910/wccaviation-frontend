import React from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Slider from "../components/Slider";
import Slider2 from "../components/Slider2";
import Container from "../components/Container";
import HeroCarousel from "../components/HeroCarousel";
import NewsEvents from "../components/NewsEvents";

const Home = () => {
  const newsData = [
    {
      image:
        "https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a098704abdc",
      day: "10",
      month: "NOV",
      title: "WCC-ATC Hosts Career Talk with DNATA Philippines",
      link: "#",
    },
    {
      image:
        "https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-6a09beac93e8",
      day: "10",
      month: "NOV",
      title: "WCC ATC Binalonan Team Advances to Innovation Hangar 2026",
      link: "#",
    },
  ];

  const articleData = [
    {
      day: "10",
      month: "NOV",
      title: "WCC-ATC Hosts Career Talk with DNATA Philippines",
    },
    {
      day: "10",
      month: "NOV",
      title: "WCC-ATC Hosts Career Talk with DNATA Philippines",
    },
    {
      day: "10",
      month: "NOV",
      title: "WCC-ATC Hosts Career Talk with DNATA Philippines",
    },
  ];
  return (
    <>
      <HeroCarousel />
      {/*our-programs-section */}
      <Container cl="our-programs-container">
        <div className="section-header">
          <h1 className="section-title">Our Programs</h1>
        </div>

        <div className="section-body">
          <form action="">
            <div class="filter-wrapper">
              <select class="filter-select">
                <option>Select a Campus</option>
                <option>Main Campus</option>
                <option>Branch Campus</option>
              </select>

              <select class="filter-select">
                <option>Select a Program Category</option>
                <option>Aviation</option>
                <option>Engineering</option>
              </select>

              <button class="btn-view">View More</button>
            </div>
          </form>

          <Slider />
        </div>
      </Container>
      <section className="why-section">
        <div className="why-left">
          <h2>WHY CHOOSE WCC ATC</h2>

          <div className="why-item">
            <div className="number">1</div>
            <div>
              <h4>Complete Aviation Ecosystem</h4>
              <p>
                The only school with end-to-end aviation training and services.
              </p>
            </div>
          </div>

          <div className="why-item">
            <div className="number">2</div>
            <div>
              <h4>State-of-the-Art Facilities</h4>
              <p>
                Real-world training through simulators, hangars, and aircraft
                labs.
              </p>
            </div>
          </div>

          <div className="why-item">
            <div className="number">3</div>
            <div>
              <h4>Global Opportunities</h4>
              <p>
                International exposure and career mobility across partner
                institutions.
              </p>
            </div>
          </div>

          <div className="why-item">
            <div className="number">4</div>
            <div>
              <h4>Student-Centered Learning</h4>
              <p>
                A supportive and disciplined community that fosters growth and
                excellence.
              </p>
            </div>
          </div>

          <div className="why-item">
            <div className="number">5</div>
            <div>
              <h4>Strong Industry Linkages</h4>
              <p>
                Direct pathways to internships, certifications, and employment.
              </p>
            </div>
          </div>
        </div>

        <div className="why-right"></div>
      </section>
      <section className="validated-by-experts ">
        <div className="container-fluid">
          <div className="container">
            <div className="section-title">
              <h1>
                Validated by Experts <br />
                Built for Your Success
              </h1>
            </div>
            <div className="section-body">
              <div className="desc">
                <p className="text-muted small mx-auto">
                  From CAAP and CHED to international QA networks, our
                  accreditations are a guarantee of quality. This means better
                  facilities, industry-aligned curricula, and a competitive
                  edge.
                </p>
              </div>

              <div className="row d-flex justify-content-center">
                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a1c1106c1f6"
                    alt=""
                  />
                </div>
                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a1c0fa9d8c2"
                    alt=""
                  />
                </div>
                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-6a1c132a48b2"
                    alt=""
                  />
                </div>
                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a1e3744c209"
                    alt=""
                  />
                </div>

                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-6a1c1517a8c5"
                    alt=""
                  />
                </div>
              </div>

              <div className="row d-flex justify-content-center">
                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a1f41b62a56"
                    alt=""
                  />
                </div>
                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-6a1f26ade731"
                    alt=""
                  />
                </div>
                <div className="col-md-2">
                  <img
                    src="https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-6a1f77657876"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="inquiry-section">
        <div className="container-fluid">
          <div className="container">
            <div className="row">
              <div className="col-md-6"></div>
              <div className="col-md-6">
                <div className="card">
                  <div className="card-head">
                    <span>inquiry form</span>

                    <div className="card-title">
                      <h1>form Ready to take flight?</h1>
                    </div>
                  </div>
                  <form>
                    <div className="row">
                      <div className="col-md-6">
                        <div class="form-group">
                          <input
                            class="form-control form-control-lg"
                            type="text"
                            placeholder="Name.."
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div class="form-group">
                          <input
                            class="form-control form-control-lg"
                            type="text"
                            placeholder="Address"
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div class="form-group">
                          <input
                            class="form-control form-control-lg"
                            type="text"
                            placeholder="Email"
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div class="form-group">
                          <input
                            class="form-control form-control-lg"
                            type="text"
                            placeholder="Phone Number"
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div class="form-group">
                          <input
                            class="form-control form-control-lg"
                            type="text"
                            placeholder="School Origin"
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div class="form-group">
                          <input
                            class="form-control form-control-lg"
                            type="text"
                            placeholder="Facebook Account link"
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="form-group">
                          <select className="form-control form-control-lg">
                            <option>Select Campus</option>
                          </select>
                        </div>
                      </div>

                      <div className="col-md-12">
                        <div className="form-group text-center">
                          <button
                            type="button"
                            class="btn btn-primary btn-lg btn-block"
                          >
                            Submit Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="alumni-section">
        <div className="container-fluid">
          <div className="video">
            <div class="embed-responsive embed-responsive-16by9">
              <iframe
                class="embed-responsive-item"
                src="https://www.youtube.com/embed/8hHLY2vfxH8?si=eme3QS7hUTM5SL3W"
                allowfullscreen
              ></iframe>
            </div>
          </div>
          <div className="section-title">
            <h1>Hear from our alumni</h1>
          </div>

          <Slider2 />
        </div>
      </section>
      <NewsEvents news={newsData} articles={articleData} />;
    </>
  );
};

export default Home;
