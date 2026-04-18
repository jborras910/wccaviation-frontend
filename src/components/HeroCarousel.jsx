const carouselData = [
  {
    id: 1,
    image:
      "https://design.penpot.app/assets/by-file-media-id/5b54d9b8-49bd-8008-8007-730fc45408b0",
    subtitle: "Welcome to Our Website",
    title: "A.Y. 2026-2027 ENROLLMENT ON-GOING!",
    buttonText: "Get Started",
    buttonClass: "btn btn-primary",
  },
  {
    id: 2,
    image: "https://www.wccaviation.com/frontend/images/bg/countdown.jpg",
    subtitle: "Creative & Reliable",
    title: "A.Y. 2026-2027 ENROLLMENT ON-GOING!",
    buttonText: "Learn More",
    buttonClass: "btn btn-outline-light",
  },
];

const HeroCarousel = () => {
  return (
    <div
      id="carouselExampleCaptions"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        {carouselData.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "true" : ""}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        {carouselData.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <img
              src={slide.image}
              className="d-block w-100"
              alt={slide.title}
            />

            <div className="carousel-caption">
              <h2 className="animate-text delay-1">{slide.subtitle}</h2>
              <h1 className="animate-text delay-2">{slide.title}</h1>

              <button className={`${slide.buttonClass} animate-text delay-2`}>
                {slide.buttonText}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default HeroCarousel;
