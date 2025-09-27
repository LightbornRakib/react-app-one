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
    className="rotate-180 w-[30vh] border"
  />
  <div className="grid w-full justify-center items-center gap-4 border-8">
    <p className="text-white border">In-Progress</p>
    <p className="text-2xl font-bold text-white text-center border">{progress}</p>
  </div>
  <img
    src="/vector1.png"
    alt=""
    className="rotate-90 w-[30vh] border"
  />
</div>

     
    
    </>
  );
};

export default Card1;
