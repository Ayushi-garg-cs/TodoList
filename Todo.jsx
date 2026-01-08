import { useState } from "react";
import "./Todo.css";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./TodoDate";

export const Todo=()=>{
    
    const[task,setTask]=useState([]);
    
    const handleFormSubmit=(inputValue)=>{

        if(!inputValue) return ;
        if(task.includes(inputValue)){
            setInputValue("");
            return;
        }
        setTask((prev)=>[...prev,inputValue]);
    }

    // console.log("Hey");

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
                <TodoDate/>
                
            </header>
            <TodoForm onAddTodo={handleFormSubmit}/>
            <section className="list">
                <ul>
                    {
                        task.map((currtask,index)=>{
                            return <TodoList key={index} data={currtask} onHandleDeleteTodo={handleDeleetTodo}/>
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