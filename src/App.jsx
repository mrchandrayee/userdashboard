import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // if / else
  const getStatus = () => {
    if (isLoggedIn) {
      return "You are currently logged in";
    } else {
      return "Please log in to continue";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600 mb-4 shadow-lg shadow-blue-600/30">
            <span className="text-2xl">⚡</span>
          </div>

          <h1 className="text-3xl font-bold text-white">
            User Dashboard
          </h1>

          <p className="text-slate-400 mt-2">
            Manage your account and access
          </p>
        </div>

        {/* Dashboard Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          {/* Profile Section */}
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center gap-4">
              
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                U
              </div>

              <div className="flex-1">
                <h2 className="font-semibold text-slate-900">
                  User Account
                </h2>

                <p className="text-sm text-slate-500">
                  {isAdmin ? "Administrator" : "Regular User"}
                </p>
              </div>

              {/* Ternary operator */}
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  isLoggedIn
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {isLoggedIn ? "ONLINE" : "OFFLINE"}
              </span>
            </div>
          </div>

          {/* Status Section */}
          <div className="p-6">

            {/* Ternary operator */}
            <div
              className={`rounded-2xl p-4 mb-4 border ${
                isLoggedIn
                  ? "bg-emerald-50 border-emerald-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div className="flex items-center gap-3">

                <div
                  className={`w-3 h-3 rounded-full ${
                    isLoggedIn
                      ? "bg-emerald-500"
                      : "bg-red-500"
                  }`}
                />

                <div>
                  <p className="font-semibold text-slate-800">
                    {isLoggedIn ? "You're online" : "You're offline"}
                  </p>

                  {/* if / else result */}
                  <p className="text-sm text-slate-500">
                    {getStatus()}
                  </p>
                </div>

              </div>
            </div>

            {/* && operator */}
            {isLoggedIn && (
              <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  👋
                </div>

                <div>
                  <p className="font-semibold text-blue-900">
                    Welcome back!
                  </p>

                  <p className="text-sm text-blue-600">
                    Your account is ready to use.
                  </p>
                </div>
              </div>
            )}

            {/* && operator */}
            {isLoggedIn && isAdmin && (
              <div className="flex items-center gap-3 bg-purple-50 border border-purple-200 rounded-2xl p-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  👑
                </div>

                <div>
                  <p className="font-semibold text-purple-900">
                    Admin Access
                  </p>

                  <p className="text-sm text-purple-600">
                    You have administrator privileges.
                  </p>
                </div>
              </div>
            )}

            {/* Login / Logout Button */}
            <button
              onClick={() => setIsLoggedIn(!isLoggedIn)}
              className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20"
            >
              {isLoggedIn ? "Logout Account" : "Login to Account"}
            </button>

            {/* Admin Button */}
            {isLoggedIn && (
              <button
                onClick={() => setIsAdmin(!isAdmin)}
                className="w-full mt-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-4 rounded-xl transition-all duration-200"
              >
                {isAdmin ? "Remove Admin Access" : "Make Admin"}
              </button>
            )}

          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
            <p className="text-center text-xs text-slate-400">
              React • Tailwind CSS • Conditional Rendering
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;