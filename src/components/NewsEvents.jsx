import React from "react";

// Reusable Card Component
const NewsCard = ({ image, day, month, title, link }) => {
  return (
    <div className="news-card">
      <div className="image-wrapper">
        <img src={image} className="img-fluid" alt={title} />

        <div className="date-badge">
          <h4>{day}</h4>
          <span>{month}</span>
        </div>
      </div>

      <h5 className="mt-3">{title}</h5>
      <a href={link} className="read-more">
        Read More
      </a>
    </div>
  );
};

// Reusable List Item
const ArticleItem = ({ day, month, title }) => {
  return (
    <div className="article-item d-flex">
      <div className="date-box">
        <h4>{day}</h4>
        <span>{month}</span>
      </div>
      <p>{title}</p>
    </div>
  );
};

// Main Component
const NewsEvents = ({ news = [], articles = [], showTitle = true }) => {
  return (
    <section className="news_and_events">
      <div className="container-fluid">
        {/* شرط / condition */}
        {showTitle && (
          <div className="section-title">
            <h1>NEWS & EVENTS</h1>
          </div>
        )}
        <div className="container my-5">
          <div className="row">
            {/* LEFT SIDE - NEWS CARDS */}
            <div className="col-lg-8">
              <div className="row g-4">
                {news.map((item, index) => (
                  <div className="col-md-6" key={index}>
                    <NewsCard {...item} />
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE - ARTICLE LIST */}
            <div className="col-lg-4">
              <div className="article-list">
                {articles.map((item, index) => (
                  <React.Fragment key={index}>
                    <ArticleItem {...item} />
                    {index !== articles.length - 1 && <hr />}
                  </React.Fragment>
                ))}

                <div className="text-end mt-4">
                  <a href="#" className="view-more">
                    View More Articles
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsEvents;
