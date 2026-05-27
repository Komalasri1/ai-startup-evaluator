function Signup() {

  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-5">

      <div className="w-full max-w-md bg-slate-900/70 backdrop-blur-lg border border-slate-700 p-10 rounded-3xl shadow-2xl">

        <h1 className="text-5xl font-bold text-white mb-10 text-center">
          Signup
        </h1>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
          />

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all py-4 rounded-xl text-lg font-semibold text-white"
          >
            Signup
          </button>

        </div>

      </div>

    </div>
  );
}

export default Signup;