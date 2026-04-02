import { createAuction } from "@/store/slices/auctionSlice";
import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-datepicker/dist/react-datepicker.css";

const CreateAuction = () => {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [startingBid, setStartingBid] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auction);

  const { isAuthenticated, user } = useSelector((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user.role !== "Auctioneer") {
      navigate("/");
    }
  }, [isAuthenticated, user, navigate]);

  const imageHandler = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ FINAL PERFECT FIX
    const unpaid = Math.round((user?.unpaidCommission || 0) * 100) / 100;

    if (unpaid > 0) {
      toast.error("Please pay your unpaid commission before creating auction");
      return;
    }

    if (!image || !title || !category || !condition || !startingBid || !startTime || !endTime) {
      toast.error("All fields required");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("condition", condition);
    formData.append("startingBid", startingBid);
    formData.append("startTime", startTime.toISOString());
    formData.append("endTime", endTime.toISOString());

    dispatch(createAuction(formData));
  };

  return (
    <div className="px-6 py-8 lg:ml-[300px]">

      <h1 className="text-[#d6482b] text-5xl font-bold mb-6">
        Create Auction
      </h1>

      <div className="bg-white rounded-lg shadow-md p-6">

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          <h2 className="text-xl font-semibold">Auction Detail</h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="text-gray-600">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border-b outline-none py-1"
              />
            </div>

            <div>
              <label className="text-gray-600">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border-b outline-none py-1"
              >
                <option value="">Select Category</option>
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Automobiles</option>
                <option>Vehicles</option>
                <option>Art & Antiques</option>
                <option>Jewelry & Watches</option>
                <option>Real Estate</option>
                <option>Collectibles</option>
                <option>Fashion & Accessories</option>
                <option>Sports Memorabilia</option>
                <option>Books & Manuscripts</option>
              </select>
            </div>

            <div>
              <label className="text-gray-600">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full border-b outline-none py-1"
              >
                <option value="">Select</option>
                <option>New</option>
                <option>Used</option>
              </select>
            </div>

            <div>
              <label className="text-gray-600">Starting Bid</label>
              <input
                type="number"
                value={startingBid}
                onChange={(e) => setStartingBid(e.target.value)}
                className="w-full border-b outline-none py-1"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-600">Description</label>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-md p-2 outline-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-gray-600">Auction Starting Time</label>
              <DatePicker
                selected={startTime}
                onChange={(date) => setStartTime(date)}
                showTimeSelect
                dateFormat="MMMM d, yyyy h:mm aa"
                className="w-full border-b outline-none py-1"
              />
            </div>

            <div>
              <label className="text-gray-600">Auction End Time</label>
              <DatePicker
                selected={endTime}
                onChange={(date) => setEndTime(date)}
                showTimeSelect
                dateFormat="MMMM d, yyyy h:mm aa"
                className="w-full border-b outline-none py-1"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-700 font-medium">
              Auction Image
            </label>

            <div className="border-2 border-dashed rounded-lg p-6 text-center mt-2">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="preview"
                  className="w-40 mx-auto"
                />
              ) : (
                <p className="text-gray-400">Click to upload</p>
              )}

              <input
                type="file"
                id="file"
                hidden
                onChange={imageHandler}
              />

              <label
                htmlFor="file"
                className="text-blue-500 cursor-pointer"
              >
                Upload Image
              </label>
            </div>
          </div>

          <button className="bg-[#d6482b] hover:bg-[#b8381e] text-white py-3 rounded-md font-semibold">
            {loading ? "Creating..." : "Create Auction"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateAuction;