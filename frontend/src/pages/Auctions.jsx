import Card from "@/custom-components/Card";
import Spinner from "@/custom-components/Spinner";
import React from "react";
import { useSelector } from "react-redux";

const Auctions = () => {
  const { allAuctions, loading } = useSelector((state) => state.auction);
  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <article className="w-full ml-0 m-0 h-fit px-5 pt-10 lg:pl-[320px] flex flex-col">
          <section className="my-8">
            <h1
              className={`text-[#d6482b] font-bold mb-4 text-4xl md:text-6xl xl:text-7xl`}
            >
              Auctions
            </h1>

            {allAuctions.length > 0 ? (
              <div className="flex flex-wrap gap-6">
                {allAuctions.map((element) => (
                  <Card
                    title={element.title}
                    startTime={element.startTime}
                    endTime={element.endTime}
                    imgSrc={element.image?.url}
                    startingBid={element.startingBid}
                    id={element._id}
                    key={element._id}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-2xl font-medium mt-2">
                You have not posted any auction.
              </p>
            )}
          </section>
        </article>
      )}
    </>
  );
};

export default Auctions;