import React from 'react';

const resolvedTask = ({completedTickets}) => {
    return (
        <div className='grid gap-2'>
            {completedTickets.map((ticket) => (
                <div key={ticket.id} className='grid gap-4 bg-blue-300 p-2 rounded-lg'>
                  
                    <p className='font-bold'>{ticket.title}</p>
                </div>
            ))}
        </div>
    );
};

export default resolvedTask;