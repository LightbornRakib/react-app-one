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
        <div className=' flex gap-4' style={{ gridAutoFlow: "column" }}>
             
             <div className='flex flex-col gap-4 w-1/3'>
             <p className=' text-2xl font-bold'>Customer Tickets:</p>
            {column1.map((ticket) => (
                    <Ticket ticket={ticket} key={ticket.id} />
                )).reverse()}
             
            
            
              
         </div>

           <div className='flex flex-col gap-4 w-1/3'>
           <br />
           
            {column2.map((ticket) => (
                    <Ticket ticket={ticket} key={ticket.id} />
                )).reverse()}
             
            
            
              
         </div>
         <div className='flex flex-col gap-4 w-1/3' >
            <div className=' ' style={{ gridAutoFlow: "column" }}>
             <p className=' text-2xl font-bold'>Task Status</p>
             <br />
             <div className='grid gap-2'>
                
                {visibleTickets.reverse().map((ticket) => (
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
