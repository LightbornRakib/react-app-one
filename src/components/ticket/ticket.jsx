import React from 'react';

const Ticket = ({ ticket, onComplete }) => {
  return (
    <div key={ticket.id} className='border shadow w-full p-2 rounded bg-white '>
      <div className='flex justify-between gap-4 mb-1'>
        <p className='text-xl font-bold'>{ticket.title}</p>
        <p>  {ticket.status === "Open" ? (
  <span className='border bg-green-200 px-2 rounded-lg text-green-800'>
    <i className="fa-solid fa-circle text-green-500 text-xs"></i>{" "}{ticket.status}
  </span>
) : ticket.status === "In Progress" ? (
  <span className='border bg-yellow-200 px-2 rounded-lg text-yellow-800'>
    <i className="fa-solid fa-circle text-yellow-500 text-xs"></i>{" "}{ticket.status}
  </span>
) : (
  <span className='border bg-red-200 px-2 rounded-lg text-red-800'>
    <i className="fa-solid fa-circle text-red-500 text-xs"></i>{" "}{ticket.status}
  </span>
)}

           </p>
      </div>
      <div className='mb-2 text-gray-500'>{ticket.description}</div>
      <div className='flex justify-between items-center'>
        <div className='flex gap-4 items-center'>
          <p>#{ticket.id}</p>
          <p>
            {ticket.priority === "Low" ? (
  <span className=' text-green-500'>
    {" "}{ticket.priority}
  </span>
) : ticket.priority === "Medium" ? (
  <span className=' text-yellow-500'>
    {" "}{ticket.priority}
  </span>
) : (
  <span className='text-red-500'>
    {" "}{ticket.priority}
  </span>
)}
          </p>
        </div>


        <div className='flex gap-4 text-gray-500'>
          <p>{ticket.customer}</p>
          <p><i className="fa-solid fa-clock"></i> {ticket.createdAt}</p>
        </div>

        {onComplete && (
          <button
            className='btn btn-primary btn-sm'
            onClick={() => onComplete(ticket)}
          >
            Complete
          </button>
        )}
      </div>
    </div>
  );
};

export default Ticket;
