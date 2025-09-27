import React from 'react';

const ResolvedTask = ({ completedTickets }) => {
  return (
    <div className="grid gap-2">
      {completedTickets.length === 0 ? (
        // Placeholder when no resolved tickets
        <div className="bg-gray-100 p-4 rounded-lg text-center text-gray-400">
          No resolved tickets yet
        </div>
      ) : (
        // Render completed tickets
        completedTickets.map((ticket) => (
          <div
            key={ticket.id}
            className="grid gap-4 bg-blue-300 p-2 rounded-lg"
          >
            <p className="font-bold">{ticket.title}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default ResolvedTask;
