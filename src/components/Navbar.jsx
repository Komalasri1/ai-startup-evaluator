import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-slate-900 border-b border-slate-700">

      <h1 className="text-2xl font-bold text-blue-400">
        Idea Evaluator
      </h1>

      <div className="space-x-6">

        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>

        <Link to="/ideaform" className="hover:text-blue-400">
          Evaluate
        </Link>

        <Link to="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>
        
        <Link to="/history" className="hover:text-blue-400">
           History
        </Link>

        <Link to="/login" className="hover:text-blue-400">
          Login
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;