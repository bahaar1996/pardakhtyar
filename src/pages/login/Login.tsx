import type React from "react";
import { BmiLogo } from "../../assets/images";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router";
import type { User } from "../../types/types";

const Login = () => {
  const { handleLogin } = useAuth();
  const [userValues, setUserValues] = useState<User>({
    username: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState<string>("");
  const navigate = useNavigate();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserValues((prev: User) => ({ ...prev, [name]: value }));
  };

  const handleOnSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const iSSuccess = handleLogin({
      username: userValues.username,
      password: userValues.password,
    });
    if (iSSuccess) {
      navigate("/myLoans", { replace: true });
    } else if (!iSSuccess) {
      setErrorMsg("نام کاربری یا رمز عبور اشتباه است.");
      return;
    }
  };
  return (
    <div className="max-w-96 mt-12 px-4 mx-auto">
      <div className="flex flex-col justify-center items-center gap-2">
        <BmiLogo className="w-20 h-20" />
        <h3>صفحه ورود به پرداخت یار</h3>
        <span className="text-[12px] text-slate-600">
          سامانه ورود پرداخت یار بانک ملی ایران
        </span>
      </div>
      <form onSubmit={handleOnSubmit} className="space-y-4 my-3">
        <div>
          <label
            htmlFor="username"
            className="block text-sm/6 font-medium text-gray-900"
          >
            نام کاربری
          </label>
          <div className="mt-2">
            <input
              value={userValues.username}
              onChange={(e) => handleChange(e)}
              placeholder="لطفا نام کاربری را وارد نمایید"
              id="username"
              type="text"
              name="username"
              required
              className=" placeholder:font-light  block  w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500-custom sm:text-sm/6"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-sm/6 font-medium text-gray-900"
            >
              رمز عبور
            </label>
          </div>
          <div className="mt-2">
            <input
              value={userValues.password}
              onChange={(e) => handleChange(e)}
              placeholder="لطفا رمز عبور را وارد نمایید"
              id="password"
              type="password"
              name="password"
              required
              className="placeholder:font-light block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-500-custom sm:text-sm/6"
            />
          </div>
        </div>
        <p className="text-red-500">{errorMsg}</p>
        <div className="pt-3">
          <button
            type="submit"
            className="flex w-full justify-center rounded-md bg-blue-500-custom px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300-custom"
          >
            ورود
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
