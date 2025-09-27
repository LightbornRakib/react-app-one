import React, { useState, useEffect } from 'react';

const Tickets = ({data}) => {
  const [shownTickets, setShownTickets] = useState([]);


  // Update shownTickets whenever data or 5 changes
  // useEffect(() => {
  //   if (data && data.length > 0) {
  //     // Slice first `5` tickets and reverse so latest is on top
  //     let newTickets = data.slice(0, 5).reverse();

  //     // Limit to max 10 tickets
  //     if (newTickets.length > 10) {
  //       newTickets = newTickets.slice(0, 10);
  //     }

  //     setShownTickets(newTickets);
  //   }
  // }, [data, 5]);


 

  return (
    <div className="flex flex-col gap-4">
      {shownTickets.map((item) => (
        <div key={item.id} className="card w-96 bg-base-100 card-xs shadow-sm">
       
        </div>
      ))}
    </div>
  );
};

export default Tickets;
