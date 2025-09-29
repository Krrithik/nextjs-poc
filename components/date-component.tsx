'use client'
import { useState } from "react";

export default function DateComponent(){

   const [date, setNewDate] = useState(new Date().toLocaleTimeString())

  setInterval(() => {
    const newDate = new Date().toLocaleTimeString();
     setNewDate(newDate)
  }, 3000);

    return (
        <div>
            {date}
        </div>
    )
}