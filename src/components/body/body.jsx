import React from 'react';

const Body = ({ data }) => {
  return (
    <div>
      {data.map((item) => (
        <div key={item.id} className="border shadow w-full p-2 rounded">
          <div className="flex justify-between gap-4 mb-1">
            <p className="text-xl font-bold">{item.title}</p>
            <p>
              {item.status === "Open" ? (
                <span className="border bg-green-200 px-2 rounded-lg text-green-800">
                  <i className="fa-solid fa-circle text-green-500 text-xs"></i>{" "}
                  {item.status}
                </span>
              ) : item.status === "In Progress" ? (
                <span className="border bg-yellow-200 px-2 rounded-lg text-yellow-800">
                  <i className="fa-solid fa-circle text-yellow-500 text-xs"></i>{" "}
                  {item.status}
                </span>
              ) : (
                <span className="border bg-red-200 px-2 rounded-lg text-red-800">
                  <i className="fa-solid fa-circle text-red-500 text-xs"></i>{" "}
                  {item.status}
                </span>
              )}
            </p>
          </div>

          <div className="mb-2 text-gray-500">{item.description}</div>

          <div className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <p>#{item.id}</p>
              <p>
                {item.priority === "Low" ? (
                  <span className="text-green-500">{item.priority}</span>
                ) : item.priority === "Medium" ? (
                  <span className="text-yellow-500">{item.priority}</span>
                ) : (
                  <span className="text-red-500">{item.priority}</span>
                )}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Body;
