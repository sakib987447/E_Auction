import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { resetPassword } from "@/store/slices/userSlice";
import { useDispatch } from "react-redux";

const ResetPassword = () => {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(resetPassword(token, password));
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#f6f4f0]">
      <div className="bg-white p-8 rounded-lg shadow-md w-[400px]">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 rounded"
          />

          <button className="bg-[#d6482b] text-white py-2 rounded">
            Update Password
          </button>
        </form>
      </div>
    </section>
  );
};

export default ResetPassword;