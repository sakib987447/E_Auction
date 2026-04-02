import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Leaderboard = () => {
  const { leaderboard } = useSelector((state) => state.user);

  return (
    <>
      {/* ✅ FIX: sidebar ke liye margin add */}
      <section className="my-8 lg:px-5 lg:ml-[300px]">

        {/* ✅ BIG HEADING (same as your screenshot) */}
        <h1 className="text-[#D6482B] text-5xl font-bold mb-6">
          Bidders Leaderboard
        </h1>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300">
            
            <thead>
              <tr>
                <th className="py-3 px-4 text-left">Profile Pic</th>
                <th className="py-3 px-4 text-left">Username</th>
                <th className="py-3 px-4 text-left">Bid Expenditure</th>
                <th className="py-3 px-4 text-left">Auctions Won</th>
              </tr>
            </thead>

            <tbody className="text-gray-700">
              {leaderboard &&
                leaderboard.slice(0, 10).map((element, index) => (
                  <tr key={element._id} className="border-b border-gray-300">

                    {/* PROFILE + RANK */}
                    <td className="flex items-center gap-3 py-3 px-4">
                      <span className="text-gray-400 font-semibold text-lg w-6">
                        {index + 1}
                      </span>
                      <img
                        src={element.profileImage?.url}
                        alt={element.userName}
                        className="h-10 w-10 object-cover rounded-full"
                      />
                    </td>

                    {/* USERNAME */}
                    <td className="py-3 px-4">{element.userName}</td>

                    {/* MONEY */}
                    <td className="py-3 px-4">{element.moneySpent}</td>

                    {/* WINS */}
                    <td className="py-3 px-4">{element.auctionsWon}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

       
      </section>
    </>
  );
};

export default Leaderboard;