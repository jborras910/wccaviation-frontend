import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import InquiryForm from "../components/InquiryForm";
import ResourcesGuides from "../components/ResourcesGuides";
import ReadyToTakeFlight from "../components/ReadyToTakeFlight";
import Slider2 from "../components/Slider2";
import VideoEmbed from "../components/VideoEmbed";
import NewsEvents from "../components/NewsEvents";
import api from "../utils/axios";

function ProgramTabsView() {
  const { slug } = useParams();
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProgram = async () => {
    try {
      setLoading(true);

      const response = await api.get("/programs/" + slug);

      console.log(response);

      setProgram(response.data.data);
    } catch (error) {
      console.error("Error fetching program:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgram();
  }, [slug]);

  const getHeaderClass = (size, underline) => {
    let base = "";

    if (size === "large") base = "h2";
    if (size === "medium") base = "h5";
    if (!size) base = "h5";

    return underline === "1" ? `${base} under-line` : base;
  };

  const items =
    program?.attachments_urls?.map((url, index) => ({
      title: `Download File ${index + 1}`,
      url,
      active: index === 0,
    })) || [];

  const handleEnroll = () => {
    window.open("https://your-enrollment-link.com", "_blank");
  };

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
      <div className="container-fluid program-page">
        <section
          className="hero-section"
          style={{
            backgroundImage: `url(${program?.banner_url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="container">
            <p>
              Home / Programs /
              <strong className="text-capitalize">{program?.title}</strong>
            </p>
            <h1 className="hero-title text-capitalize">{program?.title}</h1>
          </div>
        </section>

        <div className="container mt-4">
          <div className="row">
            <div className="col-md-8">
              {program?.content?.sections?.map((section, index) => (
                <div key={index} className="mb-4">
                  <h2
                    style={{
                      color: "#00205b",
                      marginBottom: "20px",
                    }}
                    className={getHeaderClass(
                      section.header_size,
                      section.with_underline,
                    )}
                  >
                    {section.sub_title}
                  </h2>

                  {section.content?.map((block, i) => {
                    if (block.type === "paragraph") {
                      return (
                        <p style={{ marginBottom: "40px" }} key={i}>
                          {block.text}
                        </p>
                      );
                    }
                    if (block.type === "bullet_list") {
                      return (
                        <ul key={i} className="list-unstyled m-0 p-0">
                          <div className="row">
                            {block.items.map((item, j) => (
                              <div key={j} className="col-12 col-md-6 mb-2">
                                <li
                                  style={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: "10px",
                                    fontWeight: 600,
                                    color: "#0b2a5b",
                                  }}
                                >
                                  <i
                                    className="bi bi-caret-right-fill"
                                    style={{ color: "#0b2a5b" }}
                                  ></i>
                                  <span>{item}</span>
                                </li>
                              </div>
                            ))}
                          </div>
                        </ul>
                      );
                    }

                    return null;
                  })}
                </div>
              ))}
            </div>

            <div className="col-md-4">
              <InquiryForm />
              <ResourcesGuides items={items} />
            </div>
          </div>
        </div>
        <ReadyToTakeFlight
          title="Ready to take Flight?"
          buttonText="ENROLL NOW"
          onClick={handleEnroll}
        />
      </div>

      <div className="container-fluid learn-more">
        <div className="container">
          <div className="row d-flex justify-content-center align-items-start">
            <div className="section-header col-md-12">
              <h1 className="section-title">Learn more about AMT</h1>
              <p className="title-desc">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Laudantium odit velit dolor hic quidem! Ex accusantium omnis
                praesentium sint quis iure cumque nesciunt beatae aspernatur,
                modi maiores, perspiciatis cum? Quas.
              </p>
            </div>
            <div className="col-md-6">
              <Slider2 slidesPerView={2} paginationEnabled={false} />
            </div>
            <div className="col-md-6">
              <VideoEmbed
                image="https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-6a09beac93e8"
                videoUrl="https://www.youtube.com/embed/uum2rPGNpfo?si=Ut65F0Mdnr8tBVR5"
              />
            </div>
          </div>
        </div>
        <NewsEvents news={newsData} articles={articleData} showTitle={false} />;
      </div>
    </>
  );
}

export default ProgramTabsView;
