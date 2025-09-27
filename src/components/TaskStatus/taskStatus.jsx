import React from 'react';
import { useState } from 'react';
import ResolvedTask from '../ResolvedTask/resolvedTask';
import TrackResolvedCount from '../../App';
import Tickets from '../customertickets/tickets';  
import removeTicket from '../customertickets/tickets';
import Ticket from '../ticket/ticket';
import Body from '../body/body';
import { toast } from 'react-toastify';



const TaskStatus = ({ shownTickets, setShownTickets, trackResolvedCount }) => {
  const [completedTickets, setCompletedTickets] = useState([]);


  const visibleTickets = [...shownTickets];


  const column1 = visibleTickets.slice(0, 5);
  const column2 = visibleTickets.slice(5, 10);


 const handleComplete = (ticket) => {
  setShownTickets((prev) => prev.filter((t) => t.id !== ticket.id));
  
  setCompletedTickets((prev) => {
    // put new ticket at the top
    const updated = [ticket, ...prev];
    // keep only latest 10
    return updated.slice(0, 10);
  });

  toast.success('Ticket Completed!');

  trackResolvedCount();
  removeTicket(ticket.id);
};
    return (
        <>   
        <div className=' grid grid-cols-1 xl:flex gap-4' >
             
             <div className=' grid gap-4 w-full xl:flex xl:flex-col xl:gap-4 xl:w-1/3'>
             <p className=' text-2xl font-bold'>Customer Tickets:</p>
           
           {column1.length===0?(

                <div className="bg-gray-100 p-4 w-full rounded-xl text-center text-gray-400">
                  No tickets in this column
                </div>
           ):(
            column1.map((ticket) => (
                    <Ticket ticket={ticket} key={ticket.id} />
                )).reverse()
             
            
           )};
              
         </div>

           <div className=' grid gap-4 w-full xl:flex xl:flex-col xl:gap-4 xl:w-1/3'>
           <br />
           
            {column2.map((ticket) => (
                    <Ticket ticket={ticket} key={ticket.id} />
                )).reverse()}
             
            
            
              
         </div> 
         <div className='grid gap-4 w-full xl:flex xl:flex-col xl:gap-4 xl:w-1/3' >
            <div className=' w-full' >
             <p className=' text-2xl font-bold'>Task Status</p>
             <br />
             <div className='grid gap-2'>
                
                {visibleTickets.length === 0 ? (
    // Placeholder when no tickets
    <div className="bg-gray-100 p-4 rounded-xl text-center text-gray-500">
     Select a ticket to add 
    </div>
  ) : (
    // Render tickets when present
    <div className="grid gap-2">
      {visibleTickets.reverse().map((ticket) => (
        <div
          key={ticket.id}
          className="bg-white p-2 rounded-xl flex flex-col items-center gap-2"
        >
          <p className="font-bold text-center">{ticket.title}</p>
          <button
            className="btn btn-primary w-full"
            onClick={() => handleComplete(ticket)}
          >
            Complete
          </button>
        </div>
      ))}
    </div>
  )}

                </div>
                
            </div>
            <div>
                <p className=' text-2xl font-bold'>Resolved Task</p>
                <br />
                <ResolvedTask completedTickets={completedTickets} />
            </div>
            </div>
           
            </div>
          
      
        </>
    );
};

export default TaskStatus;
