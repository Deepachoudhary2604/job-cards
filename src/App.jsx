import React from "react";
import Card from "./components/Card";
import { jobOpening } from "./data/jobOpening";

const App = () => {
  return (
    <div className="parent">
      {jobOpening.map((job) => (
        <Card job={job} />
      ))}
    </div>
  );
};

export default App;
