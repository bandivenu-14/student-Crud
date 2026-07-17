import {
  FaUserGraduate,
  FaDatabase,
  FaChartLine,
} from "react-icons/fa";

function StatsCards({ students }) {
  return (
    <div className="row g-4">

      <div className="col-md-4">
        <div className="card stats-card text-white bg-primary">
          <div className="card-body">

            <FaUserGraduate size={35} />

            <h5 className="mt-3">
              Total Students
            </h5>

            <h1>{students.length}</h1>

          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card stats-card text-white bg-success">
          <div className="card-body">

            <FaChartLine size={35} />

            <h5 className="mt-3">
              Active Records
            </h5>

            <h1>{students.length}</h1>

          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card stats-card text-white bg-dark">
          <div className="card-body">

            <FaDatabase size={35} />

            <h5 className="mt-3">
              Database
            </h5>

            <h1>Online</h1>

          </div>
        </div>
      </div>

    </div>
  );
}

export default StatsCards;