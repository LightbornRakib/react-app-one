import React from 'react';
import BGpng from "../../assets/vector1.png";

const Card1 = ({progress}) => {
  return (
    <>
   <div
  className="flex justify-between items-center p-4"
  style={{
    background: "linear-gradient(to right,#a8e6a1, #4caf50, #1b5e20)" // blue → indigo → purple
  }}
>
  <img
    src="/vector1.png"
    alt=""
    className="rotate-180 w-[30vh] "
  />
  <div className="grid w-full justify-center items-center gap-4">
    <p className="text-white ">In-Progress</p>
    <p className="text-2xl font-bold text-white text-center ">{progress}</p>
  </div>
  <img
    src="/vector1.png"
    alt=""
    className="rotate-90 w-[30vh] "
  />
</div>

     
    
    </>
  );
};

export default Card1;
