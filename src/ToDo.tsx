import {Component, type ReactNode} from "react";
import { FaCheckCircle } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";


type ToDoProps = {
    todo: {
        id: number;
        todo: string;
        completed: boolean;
    };
    completedToDo: (id: number) => void;
    deletToDo: (id: number) => void;
};


class ToDo extends Component<ToDoProps>{

    render(): ReactNode {
      const { todo, completedToDo, deletToDo} = this.props;
      
      return(
         <div className="flex items-center justify-between gap-2 px-2 py-2 mx-auto my-3 bg-purple-900 rounded-lg shadow-lg">
                    <h1 className={"w-[80%] break-words " + ((todo.completed === true) ? "line-through" : "" )}>{todo.todo}</h1>
                    <div className="flex items-center justify-center gap-2">
                    <button className="font-bold text-white hover:scale-105" onClick={() => completedToDo(todo.id)}><FaCheckCircle /></button>
                      <button className="font-bold text-white hover:scale-105" onClick={() => deletToDo(todo.id)}><RiDeleteBinLine /></button>
                  </div>
                </div>
      )
    }
    
}

export default ToDo;