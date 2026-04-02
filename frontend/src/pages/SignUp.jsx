import { register } from "@/store/slices/userSlice";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [bankAccountName, setBankAccountName] = useState("");
  const [bankAccountNumber, setBankAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [easypaisaAccountNumber, setEasypaisaAccountNumber] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [profileImagePreview, setProfileImagePreview] = useState("");

  const { loading, isAuthenticated } = useSelector((state) => state.user);
  const navigateTo = useNavigate();
  const dispatch = useDispatch();

  const handleRegister = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("userName", userName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("address", address);
    formData.append("role", role);
    formData.append("profileImage", profileImage);

    role === "Auctioneer" &&
      (formData.append("bankAccountName", bankAccountName),
      formData.append("bankAccountNumber", bankAccountNumber),
      formData.append("bankName", bankName),
      formData.append("easypaisaAccountNumber", easypaisaAccountNumber),
      formData.append("paypalEmail", paypalEmail));

    dispatch(register(formData));
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigateTo("/");
    }
  }, [dispatch, loading, isAuthenticated]);

  const imageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setProfileImagePreview(reader.result);
      setProfileImage(file);
    };
  };

  return (
    <section className="w-full min-h-screen px-4 py-10 lg:pl-[320px] flex justify-center items-center bg-gray-100">
      
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-xl p-8">

        <h1 className="text-4xl md:text-5xl font-bold text-center text-[#d6482b] mb-8">
          Create Account
        </h1>

        <form onSubmit={handleRegister} className="space-y-8">

          <div>
            <h2 className="text-xl font-semibold mb-4">Personal Details</h2>

            <div className="grid md:grid-cols-2 gap-6">

              <input type="text" placeholder="Full Name" value={userName}
                onChange={(e) => setUserName(e.target.value)} className="input-style" />

              <input type="email" placeholder="Email" value={email}
                onChange={(e) => setEmail(e.target.value)} className="input-style" />

              <input type="number" placeholder="Phone" value={phone}
                onChange={(e) => setPhone(e.target.value)} className="input-style" />

              <input type="text" placeholder="Address" value={address}
                onChange={(e) => setAddress(e.target.value)} className="input-style" />

              <select value={role}
                onChange={(e) => setRole(e.target.value)}
                className="input-style">
                <option value="">Select Role</option>
                <option value="Auctioneer">Auctioneer</option>
                <option value="Bidder">Bidder</option>
              </select>

              <input type="password" placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)} className="input-style" />

            </div>

            <div className="mt-6 flex items-center gap-4">
              <img
                src={profileImagePreview || "/imageHolder.jpg"}
                alt="preview"
                className="w-16 h-16 rounded-full object-cover border"
              />
              <input type="file" onChange={imageHandler} />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Payment Details</h2>
            <p className="text-sm text-gray-500 mb-4">
              Only required for Auctioneer
            </p>

            <div className="grid md:grid-cols-3 gap-4">

              <select value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="input-style"
                disabled={role === "Bidder"}>
                <option value="">Select Bank</option>
                <option>Meezan Bank</option>
                <option>UBL</option>
                <option>HBL</option>
              </select>

              <input type="text" placeholder="IBAN / IFSC"
                value={bankAccountNumber}
                onChange={(e) => setBankAccountNumber(e.target.value)}
                className="input-style"
                disabled={role === "Bidder"} />

              <input type="text" placeholder="Account Holder Name"
                value={bankAccountName}
                onChange={(e) => setBankAccountName(e.target.value)}
                className="input-style"
                disabled={role === "Bidder"} />

              <input type="number" placeholder="Easypaisa Number"
                value={easypaisaAccountNumber}
                onChange={(e) => setEasypaisaAccountNumber(e.target.value)}
                className="input-style"
                disabled={role === "Bidder"} />

              <input type="email" placeholder="Paypal Email"
                value={paypalEmail}
                onChange={(e) => setPaypalEmail(e.target.value)}
                className="input-style"
                disabled={role === "Bidder"} />

            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#d6482b] hover:bg-[#b8381e] text-white py-3 rounded-lg text-lg font-semibold transition"
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>
      </div>

      {/* UPDATED INPUT STYLE (LOGIN STYLE 🔥) */}
      <style>{`
        .input-style {
          padding: 12px;
          border: 1px solid #ccc;
          border-radius: 8px;
          outline: none;
          transition: 0.2s;
        }

        .input-style:focus {
          border: 2px solid #d6482b;
        }
      `}</style>

    </section>
  );
};

export default SignUp;