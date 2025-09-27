import { Suspense, useEffect, useState } from 'react';
import Tickets from './components/customertickets/tickets';
import Body from './components/body/body';
import TaskStatus from './components/TaskStatus/taskStatus';
import ResolvedTask from './components/ResolvedTask/resolvedTask';
import Navbar from './components/navbar/navbar';
import Card from './components/card/card';
import Card1 from './components/card/card1';


let Answer =0;
let progressCount = 0;
const TrackProgressCount =()=>{
  progressCount +=1;
}
const TrackResolvedCount =()=>{
  progressCount -=1;
  Answer+=1;
} 



function App() {


  
  const [count, setCount] = useState(0);
  const [data, setData] = useState([]);
 const[shownTickets, setShownTickets] = useState([]);
  const handleClick = () => {
     const nextTicket = data.find((ticket) => ticket.id === count+1);
   
    setCount(count + 1);
    if(count===10) {
      setCount(count-10);
    }
     if (nextTicket) {
      // Append to shownTickets
      setShownTickets((prev) => [...prev, nextTicket]);
    }
  }
  

 
  
  



  
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('/players.json');
      const jsonData = await response.json();
      setData(jsonData);
      console.log(jsonData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  fetchData();
}, []);



  return (
    <div className='bg-gray-100 h-[100vh]'>
   <Navbar clickFunc={() => { 
  handleClick(); 
  TrackProgressCount(); 
}} />

    <div className='flex justify-center items-center gap-4'><Card progress={Answer} />
    <Card1 progress={progressCount} /></div>
   <br />
   <p className=' text-2xl font-bold'>Customer Tickets:</p>
   <br /><br />
    <TaskStatus  trackResolvedCount={TrackResolvedCount} shownTickets={shownTickets} setShownTickets={setShownTickets} data={data}  />
   

    

  
   
   
   
   
    </div>
  );
}
export default App;
