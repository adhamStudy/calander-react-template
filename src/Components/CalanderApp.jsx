import React, { useState } from 'react'
import './CalanderApp.css'
const CalanderApp = () => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const currentDate= new Date();
  const [currentMonth,setCurrentMonth]= useState(currentDate.getMonth())
  const [currentYear,setCurrentYear]= useState(currentDate.getFullYear())
  // console.log(currentMonth , currentYear  , currentDate);
  
  const daysInMonth = new Date(currentYear,currentMonth+1,0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()
console.log(firstDayOfMonth);

const prevMonth = ()=>
{
  setCurrentMonth((prev)=> (prev===0 ? 11 : prev-1))
  setCurrentYear((prevYear)=> (currentMonth===0 ?prevYear-1 : prevYear))

}

const nextMonth = ()=>
{
  setCurrentMonth((prevMonth)=> (prevMonth===11 ? 0 : prevMonth+1))
  setCurrentYear((prevYear)=> (currentMonth===11 ?prevYear+1 : prevYear))

}

  return (
    <div className='calender-app'>
      <div className="calander">
        <h1 className="heading">Calander</h1>
        <div className="navigate-date">
          <h2 className='month'> {months[currentMonth]}</h2>
          <h2 className='year'>{currentYear} </h2>
          <div className="buttons">
            <i className='bx bx-chevrons-left' onClick={prevMonth}></i> 
            <i className='bx bx-chevrons-right' onClick={nextMonth}></i> 
          </div>
        </div>
        <div className="weakdays">
          {daysOfWeek.map((day,index)=>
          {
            return <span key={index}>{day}</span>
          })}
        </div>
        <div className='days'>
          {[...Array(firstDayOfMonth).keys()].map((_,index)=>(
            <span key={`empty-${index}`}/>
          ))}
         {[...Array(daysInMonth).keys()].map((day) => (
  <span 
  className={`${day + 1 === currentDate.getDate() && 
               currentMonth === currentDate.getMonth() && 
               currentYear === currentDate.getFullYear() ? 'current-date' : ''}`} 
  key={day + 1}
>
  {day + 1}
</span>
))}

        </div>
      </div>
      <div className="events">
        <div className="events-popup">
          <div className="time-input">
            <div className="event-popup-time">Time</div>
            <input className='hours' type="number" name="hours" max={24} min={0} id=""  />
            <input className='minutes' type="number" name="minutes" max={60} min={0} id=""  />
          </div>
          <textarea name="" placeholder='Enter Event Text (Max 60 character)' id=""></textarea>
          <button className='event-popup-btn'>Add Event</button>
          <button className='close-event-popup'>
            <i className='bx bx-x'></i>
             </button>
        </div>
        <div className="event">
          <div className="event-date-wrapper">
            <div className="event-date">May 15,2024</div>
            <div className="event-time">10:00</div>
          </div>
          <div className="event-text">Meeting With Ghon</div>
          <div className="event-buttons">
            <i className='bx bxs-edit-alt'></i>
            <i className='bx bxs-edit-alt'></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CalanderApp
