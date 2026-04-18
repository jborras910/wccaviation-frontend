import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonies = [
  {
    id: 1,
    name: "Emmanuel Daniel Haz",
    desc: "Aviation is not just about being academically great. It's about knowing you could be the best. It is also about courage and commitment",
    footer: "Lufthansa Technik Philippines",
    program: "Bachelor of Science Aircraft Maintenance Technology (2017)",
    image:
      "https://www.wccaviation.com/storage/testimony/20240706/resized/GgTEfE7bIE8SnbR1P6in070620241214.jpg",
  },
  {
    id: 2,
    name: "Emmanuel Daniel Haz",
    desc: "Aviation is not just about being academically great. It's about knowing you could be the best. It is also about courage and commitment",
    footer: "Lufthansa Technik Philippines",
    program: "Bachelor of Science Aircraft Maintenance Technology (2017)",
    image:
      "https://www.wccaviation.com/storage/testimony/20240706/resized/SWXAZTED42JkGcNgqwgb070620241200.jpg",
  },
  {
    id: 3,
    name: "Emmanuel Daniel Haz",
    desc: "Aviation is not just about being academically great. It's about knowing you could be the best. It is also about courage and commitment",
    footer: "Lufthansa Technik Philippines",
    program: "Bachelor of Science Aircraft Maintenance Technology (2017)",
    image:
      "https://www.wccaviation.com/storage/testimony/20210112/resized/PBMqvGFEv1dDohKwpMVw011220211039.jpg",
  },
  {
    id: 4,
    name: "Emmanuel Daniel Haz",
    desc: "Aviation is not just about being academically great. It's about knowing you could be the best. It is also about courage and commitment",
    footer: "Lufthansa Technik Philippines",
    program: "Bachelor of Science Aircraft Maintenance Technology (2017)",
    image:
      "https://www.wccaviation.com/storage/testimony/20210303/resized/W2itFeezMnyDQHVnM8cL030320210129.jpg",
  },
  {
    id: 5,
    name: "Emmanuel Daniel Haz",
    desc: "Aviation is not just about being academically great. It's about knowing you could be the best. It is also about courage and commitment",
    footer: "Lufthansa Technik Philippines",
    program: "Bachelor of Science Aircraft Maintenance Technology (2017)",
    image:
      "https://www.wccaviation.com/storage/testimony/20210112/resized/0E5ehGtb8qFuv6mriZK4011220211038.jpg",
  },
];

export default function Slider2({
  slidesPerView = 4,
  paginationEnabled = true,
}) {
  return (
    <div className="slider-wrapper">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={slidesPerView}
        pagination={paginationEnabled ? { clickable: true } : false}
        autoplay={{ delay: 3000 }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1400: { slidesPerView: slidesPerView },
        }}
      >
        {testimonies.map((testimonie) => (
          <SwiperSlide key={testimonie.id}>
            <div className="program-card-2">
              <img src={testimonie.image} alt="" />

              <div className="program-overlay">
                <div className="overlay-content">
                  <i className="bi bi-quote double-q"></i>
                  <small className="testi-desc">{testimonie.desc}</small>
                  <h5 className="testi-name">{testimonie.name}</h5>
                  <h5 className="testi-program">{testimonie.program}</h5>
                  <small className="testi-footer">{testimonie.footer}</small>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
