import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  // 1️⃣ Initialize todos from localStorage (lazy initialization)
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored) : [];
  });

  const [todo, setTodo] = useState("");      
  const [editingId, setEditingId] = useState(null); 

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const handleAdd = () => {
    if (!todo.trim()) return; 

    if (editingId) {
 
      const newTodos = todos.map(item =>
        item.id === editingId ? { ...item, todo } : item
      );
      setTodos(newTodos);
      setEditingId(null);
    } else {
   
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    }

    setTodo("");
  };


  const handlEdit = (id) => {
    const item = todos.find(item => item.id === id);
    setTodo(item.todo);
    setEditingId(id);
  };

 
  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id));
  };

 
  const handleChange = (e) => setTodo(e.target.value);


  const handleCheckbox = (e) => {
    const id = e.target.name;
    setTodos(todos.map(item => 
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ));
  };

  return (
    <>
      <Navbar />
      <div className="container rounded-xl mx-auto bg-violet-100 p-7 mt-[50px] min-h-[80vh]">

        <div className="addTodo">
          <h2 className="text-lg font-bold">{editingId ? "Update Todo" : "Add a Todo"}</h2>

          <input
            onChange={handleChange}
            value={todo}
            className="w-80 p-3 py-1 rounded-md ml-1"
            type="text"
            placeholder="Write something..."
          />

          <button
            onClick={handleAdd}
            className="bg-violet-800 hover:bg-violet-950 font-bold p-3 py-1 text-white rounded-md ml-1"
          >
            {editingId ? "UPDATE" : "ADD"}
          </button>
        </div>

        <div className="yourTodo mt-5">
          <h2 className="text-lg font-bold">Your Todos</h2>
          {todos.length === 0 && <p className="text-gray-500">No todos yet!</p>}

          {todos.map((item) => (
            <div key={item.id} className="todos pb-3">
              <div className="todo flex justify-between items-center">

                <div className="flex gap-1 items-center">
                  <input
                    onChange={handleCheckbox}
                    type="checkbox"
                    checked={item.isCompleted}
                    name={item.id}
                  />
                  <span className={item.isCompleted ? "line-through" : ""}>
                    {item.todo}
                  </span>
                </div>

                <div>
                  <button
                    onClick={() => handlEdit(item.id)}
                    className="bg-violet-800 hover:bg-violet-950 font-bold p-3 py-1 text-white rounded-md ml-1"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="bg-violet-800 hover:bg-violet-950 font-bold p-3 py-1 text-white rounded-md ml-1"
                  >
                    Delete
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default App;
