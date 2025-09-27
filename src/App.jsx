import { Suspense, useEffect, useState } from 'react';
import Tickets from './components/customertickets/tickets';
import Body from './components/body/body';
import TaskStatus from './components/TaskStatus/taskStatus';
import ResolvedTask from './components/ResolvedTask/resolvedTask';
import Navbar from './components/navbar/navbar';
import Card from './components/card/card';
import Card1 from './components/card/card1';
import Footer from './components/footer/footer';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


let Answer =0;
let progressCount = 0;
const TrackProgressCount =()=>{
  progressCount +=1;
  if(progressCount>=10 || progressCount+Answer==0) {
   progressCount=10;
    toast.error('All the Tickets are In Progress');
  }
}
const TrackResolvedCount =()=>{
  progressCount -=1;
  Answer+=1;
  if(Answer>=10) {
    
    toast.error('All the Tickets are Resolved');
  }
} 



function App() {


  
  const [count, setCount] = useState(0);
  const [data, setData] = useState([]);
 const[shownTickets, setShownTickets] = useState([]);
  const handleClick = () => {
     const nextTicket = data.find((ticket) => ticket.id === count+1);
   
    setCount(count + 1);
   
     if (nextTicket) {
      // Append to shownTickets
      setShownTickets((prev) => [...prev, nextTicket]);
    }
     toast.success(`New ticket added: ${nextTicket.title}`, {
    
    
  });
if(Answer>=10) {
  toast.error('No ticket available');
}

};
  
  

 
  
  



  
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
    <div className='bg-gray-100 h-full'>
   <Navbar clickFunc={() => { 
  handleClick(); 
  TrackProgressCount();
 
}} />

<br /><br />

    <div className='flex justify-center items-center gap-4'><Card progress={Answer} />
    <Card1 progress={progressCount} /></div>
 <br /> <br />
    <TaskStatus  trackResolvedCount={TrackResolvedCount} shownTickets={shownTickets} setShownTickets={setShownTickets} data={data}  />
   
<ToastContainer
        position="top-right"
        autoClose={3000} // duration of toast in ms
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    

  
   <br /><br />
   <footer>
    <Footer />
   </footer>
   
   
    </div>
  );
}
export default App;
