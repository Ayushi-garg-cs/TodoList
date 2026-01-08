import { FaCheck } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export const TodoList=({key,data,onHandleDeleteTodo})=>{

    return(
        <li key={key} className="todo-item">
            <span>{data}</span>
            <button className="checkbtn"><FaCheck /></button>
            <button className="delete button" onClick={()=>onHandleDeleteTodo(data)}><MdDeleteForever /></button>
        </li>
    )
}