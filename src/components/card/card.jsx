import React from 'react';
import BGpng from "../../assets/vector1.png";

const Card = ({progress}) => {
  return (
    <>
<div
  className="flex justify-between items-center p-4 h-[20vh] bg-white"
  style={{
    background: "linear-gradient(to right, #9c27b0, #6a1b9a, #4a148c)" // purple → dark purple → very dark purple
  }}
>
      <img src='public/vector1.png' alt="" className='rotate-180 border w-[30vh]' />
      <div className='grid w-full justify-center items-center gap-4 border-8'>
        <p className='text-white border  '>Resolved</p>
        <p className='text-2xl font-bold text-white text-center border'>{progress}</p>
      </div>
      <img src='public/vector1.png' alt="" className='rotate-90 border w-[30vh]' />
    </div>
     
    
    </>
  );
};

export default Card;
