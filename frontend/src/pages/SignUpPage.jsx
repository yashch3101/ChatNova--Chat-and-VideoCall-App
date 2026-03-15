import { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { Link } from "react-router";
import { motion } from "framer-motion";

import useSignUp from "../hooks/useSignUp";

const SignUpPage = () => {
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { isPending, error, signupMutation } = useSignUp();

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation(signupData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-sky-900 to-black">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
      >
        
        {/* SIGNUP FORM - LEFT SIDE */}
        <div className="w-full lg:w-1/2 p-8 flex flex-col">

          {/* LOGO */}
          <div className="mb-6 flex items-center gap-3">
            <ShipWheelIcon className="size-9 text-sky-400" />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-400 tracking-wider">
              ChatNova
            </span>
          </div>

          {/* ERROR */}
          {error && (
            <div className="alert alert-error mb-4">
              <span>{error.response.data.message}</span>
            </div>
          )}

          <form onSubmit={handleSignup}>
            <div className="space-y-6">

              <div>
                <h2 className="text-2xl font-semibold text-white">
                  Create an Account 🚀
                </h2>
                <p className="text-sm text-gray-400">
                  Join ChatNova and start your language learning adventure!
                </p>
              </div>

              {/* FULL NAME */}
              <div className="form-control w-full space-y-2">
                <label className="label">
                  <span className="label-text text-gray-300">Full Name</span>
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="input input-bordered w-full bg-white/5 border-white/10 text-white placeholder-gray-400 focus:border-sky-400 transition"
                  value={signupData.fullName}
                  onChange={(e) =>
                    setSignupData({ ...signupData, fullName: e.target.value })
                  }
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="form-control w-full space-y-2">
                <label className="label">
                  <span className="label-text text-gray-300">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="john@gmail.com"
                  className="input input-bordered w-full bg-white/5 border-white/10 text-white placeholder-gray-400 focus:border-sky-400 transition"
                  value={signupData.email}
                  onChange={(e) =>
                    setSignupData({ ...signupData, email: e.target.value })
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
                  placeholder="********"
                  className="input input-bordered w-full bg-white/5 border-white/10 text-white placeholder-gray-400 focus:border-sky-400 transition"
                  value={signupData.password}
                  onChange={(e) =>
                    setSignupData({ ...signupData, password: e.target.value })
                  }
                  required
                />
                <p className="text-xs text-gray-400">
                  Password must be at least 6 characters long
                </p>
              </div>

              {/* TERMS */}
              <div className="form-control">
                <label className="label cursor-pointer justify-start gap-2">
                  <input type="checkbox" className="checkbox checkbox-sm" required />
                  <span className="text-xs text-gray-400">
                    I agree to the{" "}
                    <span className="text-sky-400 hover:underline">
                      terms of service
                    </span>{" "}
                    and{" "}
                    <span className="text-sky-400 hover:underline">
                      privacy policy
                    </span>
                  </span>
                </label>
              </div>

              {/* BUTTON */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.03 }}
                className="btn w-full bg-gradient-to-r from-sky-500 to-cyan-500 border-none text-white text-lg shadow-lg"
                type="submit"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <span className="loading loading-spinner loading-xs"></span>
                    Loading...
                  </>
                ) : (
                  "Create Account"
                )}
              </motion.button>

              {/* LOGIN */}
              <div className="text-center mt-2">
                <p className="text-sm text-gray-400">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-sky-400 hover:text-sky-300 font-medium"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

            </div>
          </form>
        </div>

        {/* RIGHT SIDE */}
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
                Connect with language partners worldwide
              </h2>
              <p className="text-gray-400">
                Practice conversations, make friends, and improve your language
                skills together.
              </p>
            </div>
          </motion.div>

        </div>

      </motion.div>
    </div>
  );
};

export default SignUpPage;