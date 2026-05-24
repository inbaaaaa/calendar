import { useState } from 'react'
import larrow from './assets/left arrow.svg'
import rarrow from './assets/rightarrow.svg'
import './App.css'

function App() {
  const [currentdate, setCurrentDate] = useState(new Date())
  const weekdays =["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const months=["January","Febraury","March","April","May","June","July","August","September","October","November","December"];
 
  const daysinmonth=()=>{
    const daysArray=[];
    const firstday = new Date(currentdate.getFullYear(),currentdate.getMonth(),1); 
    const lastday = new Date(currentdate.getFullYear(),currentdate.getMonth()+1,0); 

    for(let i=0;i<firstday.getDay();i++){
      daysArray.push(null);
    }
    for(let i=1;i<=lastday.getDate();i++){
     daysArray.push(new Date(currentdate.getFullYear(),currentdate.getMonth(),i));
    }

return daysArray;


  };
daysinmonth();
const handlemonth=(e)=>{
  const newmonth=parseInt(e.target.value,10);
  setCurrentDate(new Date(currentdate.getFullYear(),newmonth,1));

}
const handleyear=(e)=>{
  const newyear=parseInt(e.target.value,10);
  setCurrentDate(new Date(newyear,currentdate.getMonth(),1));

}
  return (
    <>
    <div className="container">
      <div className="header">
      <button onClick={()=>{setCurrentDate(new Date(currentdate.getFullYear(),currentdate.getMonth()-1,1))}}>
        <img src={larrow} />
      </button>
     <select value={currentdate.getMonth()} onChange={handlemonth}>
      {months.map((month,index)=>(<option key={index} value={index}>{month}</option>))}
     </select>
     <select value={currentdate.getFullYear()} onChange={handleyear} >
      {Array.from({length:15},(_,i)=>currentdate.getFullYear()-7+i).map((year)=>(<option key={year} value={year}>{year}</option>))}
     </select>
      <button  onClick={()=>{setCurrentDate(new Date(currentdate.getFullYear(),currentdate.getMonth()+1,1))}}>
        <img src={rarrow} />
      </button>
     </div>
     <div className="daysinweek">
     {weekdays.map((day)=>(<div key={day}>{day}</div>))}
     </div>
    <div className="days">{
      daysinmonth().map((date,index)=>(<div key={index} className={date?"day":"empty"}>{date?date.getDate() :""}</div>))
      }</div>

    </div>
    

    </>
  )
}

export default App
