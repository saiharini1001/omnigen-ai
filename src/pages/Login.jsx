import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sparkles, Mail, Lock } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate auth by saving to localStorage
    localStorage.setItem("user", JSON.stringify({ email, name: "User" }));
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      {/* Brand Section */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-tr from-violet-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-violet-200">
          <Sparkles className="text-white" size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Welcome to OmniGen AI</h1>
        <p className="text-slate-500 mt-2">Sign in to access your professional AI workspace</p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
        {/* Google Login */}
        <button className="w-full flex items-center justify-center gap-3 py-3 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 transition mb-6">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
          Continue with Google
        </button>

        {/* Divider */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="border-t border-slate-200 w-full"></div>
          <span className="absolute bg-white px-3 text-xs text-slate-400 uppercase tracking-widest font-bold">OR</span>
        </div>
        
        <form onSubmit={handleLogin}>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input type="email" placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 outline-none transition" onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-sm font-medium text-slate-700">Password</label>
                <a href="#" className="text-xs text-violet-600 font-semibold hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                <input type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 outline-none transition" onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
          </div>
          <button type="submit" className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold transition shadow-lg shadow-violet-200">Log in</button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account? <Link to="/signup" className="text-violet-600 font-semibold hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;