import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function History() {

  const [reports, setReports] = useState([]);

  useEffect(() => {

    const savedReports =
      JSON.parse(localStorage.getItem("startupReports")) || [];

    setReports(savedReports);

  }, []);

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-10">
          Evaluation History
        </h1>

        <div className="overflow-x-auto">

          <table className="w-full border border-slate-800 rounded-xl overflow-hidden">

            <thead className="bg-slate-900">

              <tr>

                <th className="text-left p-4">
                  Startup
                </th>

                <th className="text-left p-4">
                  Score
                </th>

                <th className="text-left p-4">
                  Category
                </th>

                <th className="text-left p-4">
                  Date
                </th>

              </tr>

            </thead>

            <tbody>

              {
                reports.map((report, index) => (

                  <tr
                    key={index}
                    className="border-t border-slate-800 hover:bg-slate-900"
                  >

                    <td className="p-4">
                      {report.startupName}
                    </td>

                    <td className="p-4 font-bold text-green-400">
                      {report.score}
                    </td>

                    <td className="p-4">
                      {report.category}
                    </td>

                    <td className="p-4 text-gray-400">
                      {report.date}
                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default History;