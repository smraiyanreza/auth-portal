import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Shield, Zap, CheckCircle2, Globe, Lock } from "lucide-react";
// import { Button } from "../components/Shared";
import { MsalProvider, useMsal, useIsAuthenticated } from "@azure/msal-react";
import { loginRequest } from "../auth/authConfig";
import { useNavigate } from "react-router-dom";

export const LoginPage = () => {
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await instance.loginRedirect(loginRequest);
      // console.warn(res, "FOX");
    } catch (e) {
      console.error("Login Error:", e);
    }
  };
  if (isAuthenticated) {
    navigate("/sent");
  }
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Left Content - Marketing/Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-600 relative overflow-hidden flex-col p-16 justify-between">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-400 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400 rounded-full blur-[100px]"
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">
              Templexa
            </span>
          </div>

          <div className="max-w-md">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl font-bold text-white leading-[1.1] mb-6 tracking-tight"
            >
              The Intelligent Way to Reach Your People.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-blue-100 text-lg mb-10 leading-relaxed font-light"
            >
              Enterprise-grade bulk emailing with powerful analytics, seamless
              group management, and high deliverability.
            </motion.p>

            <div className="space-y-4">
              {[
                { icon: Shield, text: "Enterprise-grade security" },
                { icon: Zap, text: "High-speed delivery" },
                { icon: CheckCircle2, text: "Live tracking & analytics" },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 text-blue-50"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center">
                    <feature.icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-blue-200 text-sm">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>Global Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Secure OAuth2</span>
          </div>
        </div>
      </div>

      {/* Right Content - Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-white lg:bg-slate-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white lg:shadow-xl lg:border lg:border-slate-100 lg:rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-10">
            {/* Mobile Logo */}
            <div className="lg:hidden flex justify-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Mail className="w-7 h-7 text-white" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">
              Welcome Back
            </h2>
            <p className="text-slate-500 text-sm">
              Please sign in to your organization account to continue.
            </p>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-400 font-bold tracking-widest">
                  Enterprise Access
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-center gap-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-4 px-6 rounded-2xl shadow-sm transition-all group"
              onClick={handleLogin}
            >
              <div className="grid grid-cols-2 gap-0.5 w-5 h-5 shrink-0">
                <div className="bg-[#f25022]"></div>
                <div className="bg-[#7fba00]"></div>
                <div className="bg-[#00a4ef]"></div>
                <div className="bg-[#ffb900]"></div>
              </div>
              <span className="text-[15px]">Sign in with Microsoft</span>
            </motion.button>

            <div className="text-center">
              <p className="text-xs text-slate-400 leading-relaxed">
                By signing in, you agree to our{" "}
                <br className="hidden sm:block" />
                <a href="#" className="text-blue-600 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-50 text-center">
            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-widest">
              <Shield className="w-3 h-3" />
              Secure Organization Sign-on
            </div>
          </div>
        </motion.div>

        {/* Footer Links (Mobile) */}
        <div className="mt-8 lg:mt-12 flex items-center gap-6 text-slate-400 text-xs font-medium">
          <a href="#" className="hover:text-slate-600 transition-colors">
            Support
          </a>
          <a href="#" className="hover:text-slate-600 transition-colors">
            Documentation
          </a>
          <a href="#" className="hover:text-slate-600 transition-colors">
            System Status
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage; 