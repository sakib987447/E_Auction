import { postCommissionProof } from "@/store/slices/commissionSlice";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

const SubmitCommission = () => {
  const [proof, setProof] = useState("");
  const [amount, setAmount] = useState("");
  const [comment, setComment] = useState("");

  const proofHandler = (e) => {
    const file = e.target.files[0];
    setProof(file);
  };

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.commission);

  const handlePaymentProof = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("proof", proof);
    formData.append("amount", amount);
    formData.append("comment", comment);
    dispatch(postCommissionProof(formData));
  };

  const handleRazorpayPayment = async () => {
    console.log("Clicked Razorpay");

    if (!window.Razorpay) {
      alert("Razorpay SDK not loaded");
      return;
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/payment/create-order",
        { amount: Number(amount) }
      );

      const options = {
        key: "rzp_test_SYGLqHFVrTSTYZ",
        amount: data.order.amount,
        currency: "INR",
        order_id: data.order.id,

        name: "E-Auction",
        description: "Commission Payment",

        handler: async function (response) {
          await axios.post(
            "http://localhost:5000/api/payment/verify-payment",
            response,
            {
              withCredentials: true, // ✅ FIX (MOST IMPORTANT)
            }
          );
          alert("Payment Successful ✅");
          window.location.reload(); // ✅ UI refresh
        },

        prefill: {
          name: "Sakib",
          email: "sakib.dev.projects@gmail.com",
          contact: "9999999999",
        },

        theme: {
          color: "#3399cc",
        },

        method: {
          upi: true,
          card: true,
          netbanking: true,
          wallet: true,
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <section className="w-full ml-0 m-0 h-fit px-5 pt-20 lg:pl-[320px] flex flex-col min-h-screen py-4 justify-start">
        <div className="bg-white mx-auto w-full h-auto px-2 flex flex-col gap-4 items-center py-4 justify-center rounded-md">
          <form
            className="flex flex-col gap-5 w-full"
            onSubmit={handlePaymentProof}
          >
            <h3 className="text-[#D6482B] text-xl font-semibold mb-2 min-[480px]:text-xl md:text-2xl lg:text-3xl">
              Upload Payment Proof
            </h3>

            <div className="flex flex-col gap-2">
              <label className="text-[16px] text-stone-500">Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-[16px] py-2 bg-transparent border-b-[1px] border-b-stone-500 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleRazorpayPayment}
              className="bg-green-600 text-white py-2 rounded-md"
            >
              Pay with Razorpay
            </button>

            <div className="flex flex-col gap-2">
              <label className="text-[16px] text-stone-500">
                Payment Proof (ScreenShot)
              </label>
              <input
                type="file"
                onChange={proofHandler}
                className="text-[16px] py-2 bg-transparent border-b-[1px] border-b-stone-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[16px] text-stone-500">Comment</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={7}
                className="text-[16px] py-2 bg-transparent border-[1px] rounded-md px-1 border-stone-500 focus:outline-none"
              />
            </div>

            <button
              className="bg-[#d6482b] mx-auto font-semibold hover:bg-[#b8381e] text-xl transition-all duration-300 py-2 px-4 rounded-md text-white my-4"
              type="submit"
            >
              {loading ? "Uploading..." : "Upload Payment Proof"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default SubmitCommission;