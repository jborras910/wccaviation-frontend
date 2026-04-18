import { Link } from "react-router-dom";

const ProgramCard = ({ program }) => {
  return (
    <div className="col-md-3 mb-4">
      <Link to={`/program-page-view/${program.slug}`}>
        <div className="card program-card shadow">
          <img
            className="card-img-top"
            src={program.banner_url}
            alt={program.banner_path}
          />

          <div className="card-body  program-body">
            <div className="card-body-content">
              <small className="text-light">{program.title}</small>
              <h5 className="card-title text-white mb-0">{program.title}</h5>
            </div>

            <div className="arrow-btn">
              <i className="bi bi-arrow-right"></i>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProgramCard;
