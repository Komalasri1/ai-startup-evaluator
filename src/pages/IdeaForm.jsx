import { useState } from "react";
import { calculateScore } from "../utils/scoring";
import { generateSWOT } from "../utils/swot";
import ScoreChart from "../charts/ScoreChart";
import jsPDF from "jspdf";

function IdeaForm() {

  const [formData, setFormData] = useState({
    startupName: "",
    description: "",
    industry: "",
    revenueModel: "",
    competitors: "",
    budget: "",
  });

  const [result, setResult] = useState(null);

  const [swot, setSwot] = useState(null);

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit() {

    setLoading(true);

    setTimeout(() => {

      const evaluationResult = calculateScore({
        ...formData,
        competitors: Number(formData.competitors),
        budget: Number(formData.budget),
      });

      setResult(evaluationResult);
      const existingReports =
  JSON.parse(localStorage.getItem("startupReports")) || [];

const newReport = {
  startupName: formData.startupName,
  score: evaluationResult.score,
  category: evaluationResult.category,
  date: new Date().toLocaleDateString(),
};

existingReports.push(newReport);

localStorage.setItem(
  "startupReports",
  JSON.stringify(existingReports)
);

      const swotResult = generateSWOT(formData);

      setSwot(swotResult);

      setLoading(false);

    }, 2000);
  }
  function downloadPDF() {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("Startup Evaluation Report", 20, 20);

  doc.setFontSize(14);

  doc.text(`Startup Score: ${result.score}/100`, 20, 40);

  doc.text(`Category: ${result.category}`, 20, 50);

  doc.text("Strengths:", 20, 70);

  result.strengths.forEach((item, index) => {
    doc.text(`• ${item}`, 25, 80 + index * 10);
  });

  doc.text("Risks:", 20, 120);

  result.risks.forEach((item, index) => {
    doc.text(`• ${item}`, 25, 130 + index * 10);
  });

  doc.text("Recommendations:", 20, 170);

  result.recommendations.forEach((item, index) => {
    doc.text(`• ${item}`, 25, 180 + index * 10);
  });

  doc.save("startup-report.pdf");
}
  return (
    <div className="min-h-screen bg-slate-950 text-white flex justify-center py-10 px-5">

      <div className="w-full max-w-3xl bg-slate-900/70 backdrop-blur-lg p-10 rounded-3xl border border-slate-700 shadow-2xl space-y-5">

        <h1 className="text-5xl font-bold mb-10 text-center">
          Startup Idea Form
        </h1>

        <input
          type="text"
          name="startupName"
          placeholder="Startup Name"
          className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Describe your startup idea"
          rows="5"
          className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
          onChange={handleChange}
        ></textarea>

        <input
          type="text"
          name="industry"
          placeholder="Industry"
          className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
          onChange={handleChange}
        />

        <input
          type="text"
          name="revenueModel"
          placeholder="Revenue Model"
          className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
          onChange={handleChange}
        />

        <input
          type="number"
          name="competitors"
          placeholder="Number of Competitors"
          className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
          onChange={handleChange}
        />

        <input
          type="number"
          name="budget"
          placeholder="Estimated Budget (₹)"
          className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
          onChange={handleChange}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all py-4 rounded-xl text-lg font-semibold"
        >
          {
            loading ? "Analyzing..." : "Evaluate Idea"
          }
        </button>

        {
          result && (
            <>
              <div className="flex items-center justify-between gap-5 mb-8 bg-slate-900 border border-slate-700 p-5 rounded-2xl">

                <div className="flex items-center gap-4">

  <p className="text-gray-400 text-lg">
    Startup Score:
  </p>

  <h2 className="text-4xl font-bold">
    {result.score}/100
  </h2>

</div>

                <button
                  onClick={downloadPDF}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-600 px-5 py-2 rounded-lg text-sm transition-all"
                >
                  Download Report
                </button>

              </div>
              <div>
                <h3 className="text-2xl font-bold mb-5 text-blue-400">
                  Analytics
                </h3>

                <div className="bg-slate-900 p-5 rounded-xl">
                  <ScoreChart score={result.score} />
                </div>
              </div>

              <div className="w-full bg-slate-700 h-5 rounded-full mt-5">
                <div
                  className="bg-green-500 h-5 rounded-full"
                  style={{ width: `${result.score}%` }}
                ></div>
              </div>

              <p className="text-xl text-white font-semibold">
                Category: {result.category}
              </p>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-green-400">
                  Strengths
                </h3>

                <div className="space-y-3">
                  {
                    result.strengths.map((item, index) => (
                      <div
                        key={index}
                        className="bg-slate-900 p-5 rounded-xl"
                      >
                        {item}
                      </div>
                    ))
                  }
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-red-400">
                  Risks
                </h3>

                <div className="space-y-3">
                  {
                    result.risks.map((item, index) => (
                      <div
                        key={index}
                        className="bg-slate-900 p-5 rounded-xl"
                      >
                        {item}
                      </div>
                    ))
                  }
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-yellow-400">
                  Recommendations
                </h3>

                <div className="space-y-3">
                  {
                    result.recommendations.map((item, index) => (
                      <div
                        key={index}
                        className="bg-slate-900 p-5 rounded-xl"
                      >
                        {item}
                      </div>
                    ))
                  }
                </div>
              </div>

              {
                swot && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-slate-900 border border-white p-5 rounded-xl">
                      <h2 className="text-2xl font-bold mb-4 text-green-400">
                        SWOT Strengths
                      </h2>

                      {
                        swot.strengths.map((item, index) => (
                          <p key={index} className="mb-2 text-white">
                            • {item}
                          </p>
                        ))
                      }
                    </div>

                    <div className="bg-slate-900 border border-white p-5 rounded-xl">
                      <h2 className="text-2xl font-bold mb-4 text-red-400">
                        Weaknesses
                      </h2>

                      {
                        swot.weaknesses.map((item, index) => (
                          <p key={index} className="mb-2 text-white">
                            • {item}
                          </p>
                        ))
                      }
                    </div>

                    <div className="bg-slate-900 border border-white p-5 rounded-xl">
                      <h2 className="text-2xl font-bold mb-4 text-blue-400">
                        Opportunities
                      </h2>

                      {
                        swot.opportunities.map((item, index) => (
                          <p key={index} className="mb-2 text-white">
                            • {item}
                          </p>
                        ))
                      }
                    </div>

                    <div className="bg-slate-900 border border-white p-5 rounded-xl">
                      <h2 className="text-2xl font-bold mb-4 text-yellow-400">
                        Threats
                      </h2>

                      {
                        swot.threats.map((item, index) => (
                          <p key={index} className="mb-2 text-white">
                            • {item}
                          </p>
                        ))
                      }
                    </div>

                  </div>
                )
              }

            </>
          )
        }

      </div>
    </div>
  );
}

export default IdeaForm;