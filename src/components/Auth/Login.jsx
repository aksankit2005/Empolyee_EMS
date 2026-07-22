import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-slate-50">
      <div className="w-full max-w-md bg-white border border-slate-100 rounded-3xl shadow-2xl p-10 md:p-14 mx-4 transition-all duration-300 hover:shadow-emerald-100/50 hover:shadow-3xl">
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4 text-emerald-600 shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome Back</h2>
          <p className="text-sm text-slate-400 mt-1">Please sign in to your dashboard</p>
        </div>
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col space-y-4"
        >
          <div className="relative">
            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              required
              className="w-full outline-none bg-slate-50 border border-slate-200 text-slate-800 font-medium py-3.5 px-6 rounded-2xl placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200"
              type="email"
              placeholder="Enter your Email"
            />
          </div>
          <div className="relative">
            <input
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              required
              className="w-full outline-none bg-slate-50 border border-slate-200 text-slate-800 font-medium py-3.5 px-6 rounded-2xl placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200"
              type="password"
              placeholder="Enter your Password"
            />
          </div>
          <button className="mt-2 text-white border-none outline-none hover:bg-emerald-600 bg-emerald-500 font-semibold py-3.5 px-8 w-full rounded-2xl cursor-pointer hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-200 transform active:scale-[0.98]">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
