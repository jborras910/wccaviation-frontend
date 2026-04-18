import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const programs = [
  {
    id: 1,
    image:
      "https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a12689aaeb0",

    name: "Aircarft Maintenance Technology",
  },
  {
    id: 2,
    image:
      "https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-679291c7317f",

    name: "Aircarft Maintenance Technology",
  },
  {
    id: 3,
    image:
      "https://design.penpot.app/assets/by-file-media-id/115ba52a-c46a-8039-8007-678fd3ad0fe5",

    name: "Aircarft Maintenance Technology",
  },
  {
    id: 4,
    image:
      "https://design.penpot.app/assets/by-file-media-id/6123a605-f677-80e2-8007-6a16a8bd6758",

    name: "Aircarft Maintenance Technology",
  },
  {
    id: 5,
    image:
      "https://www.wccaviation.com/storage/aerotech_course/20230314/resized/qEDjCD3J32hILsNxSl5S031420230220.jpg",

    name: "Aircarft Maintenance Technology",
  },
];

export default function Slider() {
  return (
    <div className="slider-wrapper">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={4}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1400: { slidesPerView: 4 },
        }}
      >
        {programs.map((program) => (
          <SwiperSlide key={program.id}>
            <div className="program-card">
              <img src={program.image} alt="" />

              <div className="program-overlay">
                <div className="overlay-content">
                  <div>
                    <small>Bachelor of Science in</small>
                    <h5>{program.name}</h5>
                  </div>

                  <div className="arrow-btn">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
