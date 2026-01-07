import { useState,useEffect } from "react";
import { FaCheck } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";


import "./Todo.css";

export const Todo=()=>{
    const [inputValue,setInputValue]=useState("");
    const[task,setTask]=useState([]);
    const[dateTime,setDateTime]=useState("");

    const handleInputChange=(value)=>{
        setInputValue(value);
    }
    const handleFormSubmit=(event)=>{
        event.preventDefault();

        if(!inputValue) return ;
        if(task.includes(inputValue)){
            setInputValue("");
            return;
        }

        setTask((prev)=>[...prev,inputValue]);

        setInputValue("");
    }

    // console.log("Hey");

    useEffect(()=>{
    
        const interval=setInterval(()=>{
            const now=new Date();
            const formattedDate=now.toLocaleDateString();
            const formattedTime=now.toLocaleTimeString();

            setDateTime(`${formattedDate}-${formattedTime}`);
        },1000);

        return()=>clearInterval(interval);
    },[]);

    const handleDeleetTodo=(value)=>{
        console.log(task);
        console.log(value);
        const updatedtask=task.filter((currTask)=>currTask!==value);
        setTask(updatedtask);
    }
    
    const handleClearButton=()=>{
        setTask([]);
    }

    return(
        <section className="todo-container">
            <header>
                <h1>Todo List</h1>
                {/* date */}
                <h2 className="date-time">{dateTime}</h2>
            </header>
            <section className="form">
                <form onSubmit={handleFormSubmit}>
                    <div> 
                        <input type="text" className="todo-input" autoComplete="off" value={inputValue} onChange={(event)=>handleInputChange(event.target.value)}/>

                    </div>
                    <div> 
                        <button type="Submit" className="todo-btn">
                            Add Task
                        </button>
                    </div>
                </form>
            </section>
            <section className="list">
                <ul>
                    {
                        task.map((currtask,index)=>{
                            return <li key={index} className="todo-item">
                                <span>{currtask}</span>
                                <button className="checkbtn"><FaCheck /></button>
                                <button className="delete button" onClick={()=>handleDeleetTodo(currtask)}><MdDeleteForever /></button>
                            </li>
                        })
                    }
                </ul>
            </section>
            <section>
                <button className="clr-btn" onClick={handleClearButton}>Clear All</button>
            </section>
        </section>
    );
};