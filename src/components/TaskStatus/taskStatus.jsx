import React from 'react';
import { useState } from 'react';
import ResolvedTask from '../ResolvedTask/resolvedTask';
import TrackResolvedCount from '../../App';
import Tickets from '../customertickets/tickets';  
import removeTicket from '../customertickets/tickets';
import Ticket from '../ticket/ticket';
import Body from '../body/body';


const TaskStatus = ({ shownTickets, setShownTickets, trackResolvedCount }) => {
  const [completedTickets, setCompletedTickets] = useState([]);

  // Only show latest 10 tickets
  const visibleTickets = [...shownTickets].slice(-10).reverse();

  // Split tickets into 2 columns (5 per column)
  const column1 = visibleTickets.slice(0, 5);
  const column2 = visibleTickets.slice(5, 10);

  // Remove ticket and mark as completed
  const handleComplete = (ticket) => {
    setShownTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    setCompletedTickets((prev) => [ticket, ...prev]); // newest on top
  };
    return (
        <> <div className=' flex gap-4' style={{ gridAutoFlow: "column" }}>
             <div className='flex flex-col gap-4 w-1/3'>
            {column1.map((ticket) => (
                    <Ticket ticket={ticket} key={ticket.id} />
                )).reverse()}
             
            
            
              
         </div>

           <div className='flex flex-col gap-4 w-1/3'>
            {column2.map((ticket) => (
                    <Ticket ticket={ticket} key={ticket.id} />
                )).reverse()}
             
            
            
              
         </div>
         <div className='flex flex-col gap-4 w-1/3' >
            <div className=' h-[20vh]' style={{ gridAutoFlow: "column" }}>
             <p className=' text-2xl font-bold'>Task Status</p>
             <br />
             <div className='grid gap-2'>
                
                {shownTickets.map((ticket) => (
                    <div key={ticket.id} className='bg-white p-2 rounded-lg' >
                       
                        <p className='font-bold text-center'>{ticket.title}</p>
                        <br />
                        <button className='btn btn-primary w-full' onClick={() => {handleComplete(ticket); trackResolvedCount(); removeTicket(ticket.id);}}>Complete</button>
                    </div>
                ))}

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
