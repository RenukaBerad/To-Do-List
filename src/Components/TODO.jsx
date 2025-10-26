import { useState } from 'react'
import { useRef } from 'react'
import { useEffect } from 'react';
import './CSS/TODO.css'
import {TODOItems} from './TODOItems.jsx'
let count = 0;
export const TODO = () => {
  const[todos,settodos] = useState([]);
  const inputRef = useRef(null);
   const add = () => {
    settodos([...todos,{no:count++,text:inputRef.current.value,display:" "}])
    inputRef.current.value = " ";
    localStorage.setItem("todos_count",count)
   }
   useEffect( () => {
    settodos(JSON.parse(localStorage.getItem("todos")));
    count = localStorage.getItem("todos_count");
   },[])
   useEffect( () => {
     
     setTimeout( () =>{
     console.log(todos);
     localStorage.setItem("todos",JSON.stringify(todos));
     },100)
   },[todos])
  return (
    <div className='TODO'>
       <div className="TODO-header">TO-DO List</div>
       <div className="TODO-add">
        <input ref={inputRef} type="text" placeholder='Add Your Task' className='TODO-input'/>
        <div onClick = { () => {
         add();
        }} className="TODO-btn">ADD</div>
       </div>
       <div className="TODO-List">
        {todos.map((items,index) => {
           return(
            <TODOItems key={index} settodos={settodos} no={items.no} display={items.display} text={items.text}/>
           )
        })}
       </div>
    </div>
  )
}
