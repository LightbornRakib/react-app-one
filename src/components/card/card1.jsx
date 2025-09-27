import React from "react";

const Card1 = ({ progress }) => {
  return (
    <div
      className="flex flex-col sm:flex-row justify-between items-center p-4 w-full rounded-xl shadow-md xl:h-[200px]"
      style={{
        background: "linear-gradient(to right, #a8e6a1, #4caf50, #1b5e20)",
      }}
    >
      {/* Left Image */}
      <img
        src="/vector1.png"
        alt="Left"
        className="xl:w-[25vh] xl:h-[25vh] sm:w-16 sm:h-16 rotate-180 "
      />

      {/* Center Info */}
      <div className="flex flex-col justify-center items-center gap-2 sm:gap-4 mx-4">
        <p className="text-white text-sm sm:text-base font-medium text-center">
          In-Progress
        </p>
        <p className="text-2xl sm:text-3xl font-bold text-white">{progress}</p>
      </div>

      {/* Right Image */}
      <img
        src="/vector1.png"
        alt="Right"
        className="xl:w-[25vh] xl:h-[25vh] sm:w-16 sm:h-16 rotate-90"
      />
    </div>
  );
};

export default Card1;
