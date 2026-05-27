import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
function Home() {
  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="flex flex-col items-center justify-center text-center mt-32 px-5">

        <h1 className="text-7xl font-bold leading-tight">
          Validate Your <span className="text-blue-400">Startup Idea</span>
        </h1>

        <p className="mt-8 text-xl text-gray-400 max-w-2xl">
          Analyze startup potential using smart scoring logic,
          market analysis, revenue evaluation, and business insights.
        </p>

        <Link
  to="/ideaform"
  className="mt-10 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg"
>
  Evaluate Your Idea
</Link>

      </div>

    </div>
  );
}

export default Home;