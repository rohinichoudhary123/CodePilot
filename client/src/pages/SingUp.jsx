import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa6";
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import { ClipLoader } from "react-spinners";
import axios from "axios";
import { toast } from "react-toastify";
import { registerHandler } from "../services/auth";
import { useDispatch } from "react-redux";
const SingUp = ({ setToggle }) => {
  const [show, setShow] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch(); 
  // const handelSingUp = async (data) => {
  //   setLoading(true);
  //   try {
  //     let res = await axios.post(
  //       "http://localhost:3000/api/auth/register",
  //       data,
  //       {
  //         withCredentials: true,
  //       },
  //     );
  //     console.log(res.data);

  //     setToggle(false);
  //     setLoading(false);
  //   } catch (error) {
  //     console.log(error?.response?.data?.message);
  //     toast.error(error?.response?.data?.message)
  //     setLoading(false);
  //   }
  // };

  const handlerSubmit = () => {
    const data = { firstName, lastName, email, password };

    registerHandler(data)
    // setToggle(false)
    toast.success("User SignUp successfully");
  };
  return (
    <div className="h-[90vh] w-[70vw] flex bg-black">
      <div className="w-1/2 relative overflow-hidden flex  p-10   m-3 inset-0 bg-gradient-to-br from-[#021f1c] via-[#063a34] to-[#0b3d36] flex-col  items-start justify-end shadow-2x">
        <div className="flex flex-col items-center  ">
          <div className=" flex gap-[14vh] items-center justify-center mb-8">
            <h1 className="text-4xl font-semibold leading-tight text-white">
              Get Started <br /> with Us
            </h1>
            <p className="text-gray-300 mt-4 text-sm  ">
              {" "}
              Complete these easy steps <br /> to register your account....
            </p>
          </div>
          <div className="flex gap-4 mt-10">
            <div className="bg-[#366A5E] text-black p-4 rounded-xl w-35  hover:bg-white hover:text-black ">
              <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs mb-2    ">
                1
              </div>
              <p className="text-xs font-medium hover:text-black text-gray-400 ">
                Sign up your account
              </p>
            </div>

            <div className="bg-[#366A5E] text-black p-4 rounded-xl w-35 hover:bg-white hover:text-black">
              <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs mb-2">
                2
              </div>
              <p className="text-xs font-medium hover:text-black text-gray-400 ">
                set Up Your workspace
              </p>
            </div>

            <div className="bg-[#366A5E] text-black p-4 rounded-xl w-35 hover:bg-white hover:text-black">
              <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs mb-2">
                3
              </div>
              <p className="text-xs font-medium hover:text-black text-gray-400 ">
                set up your <br /> profile
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-1/2 flex items-center justify-center bg-black text-white">
        <div className="w-[350px]">
          <h2 className="text-2xl font-semibold text-center">
            Sign Up Account
          </h2>

          <p className="text-gray-400 text-sm text-center mt-2">
            Enter your personal data to create your account.
          </p>

          <div className="flex gap-4 mt-6 ">
            <div className="flex-1 flex cursor-pointer  items-center justify-center gap-2 border border-gray-700 py-2 rounded-lg">
              <FcGoogle size={25} />
              <span className="text-xl font-semibold">Google</span>
            </div>
            <div className="flex-1 flex  cursor-pointer items-center justify-center gap-2 border border-gray-700 py-2 rounded-lg">
              <FaGithub size={25} />
              <span className="text-xl font-semibold">GitHub</span>
            </div>
          </div>

          <div className="text-center text-gray-500 text-sm my-4">Or</div>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="flex gap-2">
              <div className="flex flex-col gap-3 ">
                <label htmlFor="Name">First Name</label>
                <input
                  onChange={(e) => setFirstName(e.target.value)}
                  value={firstName}
                  type="text"
                  placeholder="eg John"
                  className=" bg-[#a3a3a34e] p-2 rounded-md text-sm outline-none cursor-pointer"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label htmlFor="last">Last Name</label>
                <input
                  onChange={(e) => setLastName(e.target.value)}
                  value={lastName}
                  type="text"
                  placeholder="eg. Francisco"
                  className=" bg-[#a3a3a34e]  p-2 rounded-md text-sm outline-none cursor-pointer"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label htmlFor="email">Email</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="text"
                placeholder="eg. johnfranco@gmail.com"
                className="  bg-[#a3a3a34e] p-2 rounded-md text-sm outline-none cursor-pointer"
                autoComplete="email"
              />
            </div>
            <div className="flex flex-col gap-2 mt-4 relative">
              <label htmlFor="email">Password</label>
              <input
                type={show ? "text" : "password"}
                placeholder="Enter Your Password"
                className="  bg-[#a3a3a34e] p-2  rounded-md text-sm outline-none cursor-pointer"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <p className="className= text-xs text-gray-500 ">
                {" "}
                Must be at least 8 characters.
              </p>
              {!show ? (
                <IoEyeOutline
                  onClick={() => setShow((prev) => !prev)}
                  className="absolute w-[20px] h-[20px] cursor-pointer right-[6%] bottom-[30%]"
                />
              ) : (
                <IoEyeOffOutline
                  onClick={() => setShow((prev) => !prev)}
                  className="absolute w-[20px] h-[20px] cursor-pointer right-[6%] bottom-[30%]"
                />
              )}
            </div>

            <button
              onClick={handlerSubmit}
              className="w-full bg-white text-black py-2 rounded-lg mt-4 font-medium cursor-pointer"
              disabled={loading}
            >
              {loading ? <ClipLoader size={30} color="#111" /> : "Sing Up"}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{" "}
            <span
              onClick={() => setToggle((prev) => !prev)}
              className="text-white cursor-pointer"
            >
              Log in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SingUp;
