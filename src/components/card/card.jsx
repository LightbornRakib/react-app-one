import React from "react";
import BGpng from "../../assets/vector1.png";

const Card = ({ progress }) => {
  return (
    <div
      className="flex flex-col sm:flex-row justify-between items-center p-4 w-full rounded-xl shadow-lg"
      style={{
        background: "linear-gradient(to right, #9c27b0, #6a1b9a, #4a148c)",
      }}
    >
      {/* Left Image */}
      <img
        src={BGpng}
        alt="Left"
        className="w-12 h-12 sm:w-16 sm:h-16 rotate-180"
      />

      {/* Center Info */}
      <div className="flex flex-col justify-center items-center gap-2 sm:gap-4 mx-4">
        <p className="text-white text-sm sm:text-base font-medium">Resolved</p>
        <p className="text-2xl sm:text-3xl font-bold text-white">{progress}</p>
      </div>

      {/* Right Image */}
      <img
        src={BGpng}
        alt="Right"
        className="w-12 h-12 sm:w-16 sm:h-16 rotate-90"
      />
    </div>
  );
};

export default Card;
