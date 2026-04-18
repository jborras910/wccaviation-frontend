import React from "react";

const About = () => {
  return (
    <div className="container-fluid flow-4">
      <section className="hero-section text-center">
        <div className="container">
          <div className="header">
            <ol className="breadcrumb ">
              <li className="breadcrumb-item">
                <a href="#">Home</a>
              </li>
              <li className="breadcrumb-item">
                <a href="#">Programs</a>
              </li>
              <li className="breadcrumb-item">
                <a href="#">News & Events</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Article
              </li>
            </ol>

            <h1 className="hero-title">
              WCC-ATC Hosts Career Talk with DNATA Philippines
            </h1>
            <p className="hero-subtitle">November 1, 2025</p>
          </div>
          <img
            className="img-banner"
            src={`https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a098704abdc`}
            alt=""
          />
        </div>
      </section>
      <div className="container content text-left">
        <div className="content-paragraph">
          <p>
            Providing its students with key aviation insights, WCC Aeronautical
            & Technological College (WCC-ATC) held today an exclusive career
            talk with DNATA Philippines, a leading ground handling services
            provider for customer airlines at major airports across the
            Philippines.
            <br /> <br />
            During the event, WCC-ATC students were introduced to various career
            opportunities in aviation. They learned valuable insights into
            industry trends and essential skills for roles in ground handling,
            cargo, travel services, and logistics.
            <br /> <br />
            DNATA exclusives also shared practical advice on career progression,
            interview preparation, and navigating the global aviation landscape,
            giving students direct access to mentorship and real-world
            opportunities.
            <br /> <br />
            By partnering with industry leaders like DNATA, WCC-ATC continues to
            position itself as a key hub for aviation talent, reinforcing its
            commitment to producing career-ready graduates who are prepared to
            make meaningful contributions to the aviation industry and beyond.
            <br /> <br />
            This initiative supports SDG 8 (Decent Work and Economic Growth) by
            creating career opportunities, SDG 9 (Industry, Innovation, and
            Infrastructure) by fostering industry partnerships and innovation,
            and SDG 17 (Partnerships for the Goals) by collaborating with DNATA
            to enhance educational outcomes and professional pathways for
            students.
          </p>
        </div>
        <div className="row">
          <div className="col-md-12 text-center">
            <h1 className="section-title">RELATED STORIES</h1>
          </div>
          <div className="col-md-4">
            <div className="card">
              <img
                src={`https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a098704abdc`}
                alt=""
              />
              <div className="card-body">
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card's content.
                </p>
                <a href="#" className="btn btn-primary">
                  Event
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            {" "}
            <div className="card">
              <img
                src={`https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a098704abdc`}
                alt=""
              />
              <div className="card-body">
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card's content.
                </p>
                <a href="#" className="btn btn-primary">
                  Event
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            {" "}
            <div className="card">
              <img
                src={`https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a098704abdc`}
                alt=""
              />
              <div className="card-body">
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card's content.
                </p>
                <a href="#" className="btn btn-primary">
                  Event
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
