import { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import useLogin from "../hooks/useLogin";

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const { isPending, error, loginMutation } = useLogin();

  const handleLogin = (e) => {
    e.preventDefault();
    loginMutation(loginData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-sky-900 to-black">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
      >
        
        {/* LOGIN FORM SECTION */}
        <div className="w-full lg:w-1/2 p-8 flex flex-col justify-center">

          {/* LOGO */}
          <div className="mb-6 flex items-center gap-3">
            <ShipWheelIcon className="size-9 text-sky-400" />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-400 tracking-wider">
              ChatNova
            </span>
          </div>

          {/* ERROR MESSAGE DISPLAY */}
          {error && (
            <div className="alert alert-error mb-4">
              <span>{error.response.data.message}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="space-y-6">

              <div>
                <h2 className="text-2xl font-semibold text-white">
                  Welcome Back 👋
                </h2>
                <p className="text-sm text-gray-400">
                  Sign in to continue your language journey
                </p>
              </div>

              {/* EMAIL */}
              <div className="form-control w-full space-y-2">
                <label className="label">
                  <span className="label-text text-gray-300">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="hello@example.com"
                  className="input input-bordered w-full bg-white/5 border-white/10 text-white placeholder-gray-400 focus:border-sky-400 focus:outline-none transition"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({ ...loginData, email: e.target.value })
                  }
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="form-control w-full space-y-2">
                <label className="label">
                  <span className="label-text text-gray-300">Password</span>
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input input-bordered w-full bg-white/5 border-white/10 text-white placeholder-gray-400 focus:border-sky-400 focus:outline-none transition"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  required
                />
              </div>

              {/* BUTTON */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.03 }}
                type="submit"
                className="btn w-full bg-gradient-to-r from-sky-500 to-cyan-500 border-none text-white text-lg shadow-lg"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <span className="loading loading-spinner loading-xs"></span>
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </motion.button>

              {/* SIGNUP */}
              <div className="text-center mt-2">
                <p className="text-sm text-gray-400">
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="text-sky-400 hover:text-sky-300 font-medium"
                  >
                    Create one
                  </Link>
                </p>
              </div>

            </div>
          </form>
        </div>

        {/* IMAGE SECTION */}
        <div className="hidden lg:flex w-full lg:w-1/2 items-center justify-center bg-gradient-to-br from-sky-900/40 to-black/40">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-md p-8"
          >
            <div className="relative aspect-square max-w-sm mx-auto">
              <img
                src="/i.png"
                alt="Language connection illustration"
                className="w-full h-full drop-shadow-2xl"
              />
            </div>

            <div className="text-center space-y-3 mt-6">
              <h2 className="text-xl font-semibold text-white">
                Connect with Global Language Learners
              </h2>
              <p className="text-gray-400">
                Practice speaking with real people, build meaningful connections,
                and enhance your language skills through engaging conversations.
              </p>
            </div>
          </motion.div>

        </div>

      </motion.div>
    </div>
  );
};

export default LoginPage;