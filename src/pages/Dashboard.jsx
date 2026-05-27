import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";


function Dashboard() {
    const [reports, setReports] = useState([]);
     useEffect(() => {

    const savedReports =
      JSON.parse(localStorage.getItem("startupReports")) || [];

    setReports(savedReports);

  }, []);
  const totalEvaluations = reports.length;

const averageScore =
  reports.length > 0
    ? Math.round(
        reports.reduce(
          (acc, report) => acc + report.score,
          0
        ) / reports.length
      )
    : 0;

const highPotentialIdeas =
  reports.filter(report => report.score >= 80).length;

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-10">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition-all">

            <h2 className="text-gray-400 text-sm">
              Total Evaluations
            </h2>

            <p className="text-4xl font-bold mt-4">
              {totalEvaluations}
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-green-500 transition-all">

            <h2 className="text-gray-400 text-sm">
              Average Score
            </h2>

            <p className="text-4xl font-bold mt-4 text-green-400">
                {averageScore}
            </p>

          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-blue-400 transition-all">

            <h2 className="text-gray-400 text-sm">
              High Potential Ideas
            </h2>

            <p className="text-4xl font-bold mt-4 text-blue-400">
              {highPotentialIdeas}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;