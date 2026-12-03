
import React from "react";
import { Lock, Mail, User2Icon } from "lucide-react";

const Login = () => {

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">

      <form className="sm:w-[350px] w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white">

        <h1 className="text-gray-900 text-3xl mt-10 font-medium">
          Login
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Please login to continue
        </p>

        <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <User2Icon size={16} color="grey" />

          <input
            type="text"
            placeholder="Name"
            className="border-none outline-none ring-0"
          />
        </div>

        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <Mail size={14} color="grey" />

          <input
            type="email"
            placeholder="Email id"
            className="border-none outline-none ring-0"
          />
        </div>

        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <Lock size={14} color="grey" />

          <input
            type="password"
            placeholder="Password"
            className="border-none outline-none ring-0"
          />
        </div>

        <div className="mt-4 text-left text-indigo-500">
          <button className="text-sm" type="button">
            Forget password?
          </button>
        </div>

        <button
          type="button"
          className="mt-2 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
        >
          Login
        </button>

        <p className="text-gray-500 text-sm mt-3 mb-11">
          Don't have an account?{" "}
          <a href="#" className="text-indigo-500 hover:underline">
            click here
          </a>
        </p>

      </form>

    </div>
  )
}

export default Login;
