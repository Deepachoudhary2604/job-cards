import React from "react";
import { Bookmark } from "lucide-react";

const Card = ({ job }) => {
  const Icon = job.icon;

  return (
    <div className="card">
      {/* TOP */}
      <div className="top">
        <img src={job.logo} alt={job.company} />
        <button>
          Save <Bookmark size={16} />
        </button>
      </div>

      {/* CENTER */}
      <div className="center">
        <h3>
          {job.company} <span>{job.posted}</span>
        </h3>

        <h2>{job.role}</h2>

        <div className="tag">
          <h4>{job.type}</h4>
          <h4>{job.level}</h4>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="bottom">
        <div>
          <h3>{job.salary}</h3>
          <p>{job.location}</p>
        </div>

        <button>
          <Icon size={16} /> Apply
        </button>
      </div>
    </div>
  );
};

export default Card;
