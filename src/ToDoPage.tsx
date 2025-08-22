import { Component, type ChangeEvent, type ReactNode } from "react";
import ToDo from './ToDo';

type ToDoType = {
    id: number;
    todo: string;
    completed: boolean;
}

type stateType = {
    Input: string;
    ToDos: ToDoType[];
}

class ToDoPage extends Component<{}, stateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            Input: "",
            ToDos: []
        }
        this.handelAddToDo = this.handelAddToDo.bind(this);
        this.handelInputChange = this.handelInputChange.bind(this);
        this.completedToDo = this.completedToDo.bind(this);
        this.deletToDo = this.deletToDo.bind(this);
    }

    private handelAddToDo() {
        const { Input } = this.state;
        if (Input.trim() === "") {
            alert("Please enter a valid ToDo");
            return;
        }
        const newToDo: ToDoType = {
            id: Date.now(),
            todo: Input,
            completed: false,
        }
        this.setState({ ToDos: [...this.state.ToDos, newToDo] });
        this.setState({ Input: "" });
    }

    private handelInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        this.setState({ Input: e.target.value });
    }

    public completedToDo = (id: number) => {

        this.setState((prevState) => ({
            ToDos: prevState.ToDos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo)
        })
        )
    }

    public deletToDo = (id: number) => {
        this.setState((prevState) => ({ ToDos:  prevState.ToDos.filter((todo) => todo.id !== id)}));
    }

    render(): ReactNode {

        const { Input, ToDos } = this.state;



        return (


            <div className='w-screen p-4 text-white rounded-lg shadow-lg bg-slate-900 max-w-80'>
                <h1 className='py-3 text-xl font-bold text-center bg-gray-800 rounded-md shadow-md'>My Tasks of Today</h1>
                <div className='flex items-center justify-center gap-2 p-2 mt-4'>
                    <input
                        type='text'
                        value={Input}
                        onChange={this.handelInputChange} className='p-2 bg-gray-700 border-none rounded-lg placeholder-slate-400' placeholder='Add Your ToDo' />
                    <button onClick={this.handelAddToDo} className='px-4 py-2 font-bold bg-purple-900 rounded-lg hover:bg-purple-600 hover:scale-110 '>Add</button>
                </div>
                <h1 className='text-xl font-extrabold text-center'>ToDo's</h1>
                <div>
                    {ToDos.length > 0 ?
                        (<div>
                            {ToDos.map((item) => {
                                return <ToDo key={item.id} todo={item} completedToDo={this.completedToDo} deletToDo={this.deletToDo} />
                            })
                            }
                        </div>) : <h1 className='my-2 text-center text-green-400 '>You have no Tasks</h1>}

                </div>
            </div>
        )

    }
}

export default ToDoPage;