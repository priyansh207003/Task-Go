import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuid4 } from "uuid";

function App() {
  // Load todos from localStorage immediately on first render
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos");
    return stored ? JSON.parse(stored) : [];
  });

  const [todo, setTodo] = useState("");
  const [editId, setEditId] = useState(null);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTask = () => {
    if (!todo.trim()) return;

    if (editId) {
      // Update existing task
      setTodos((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, todo } : item
        )
      );
      setEditId(null);
    } else {
      // Add new task
      setTodos((prev) => [
        ...prev,
        { id: uuid4(), todo, iscompleted: false }
      ]);
    }
    setTodo("");
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
    if (editId === id) {
      setEditId(null);
      setTodo("");
    }
  };

  const handleEdit = (id) => {
    const task = todos.find((item) => item.id === id);
    if (task) {
      setTodo(task.todo);
      setEditId(id);
    }
  };

  const handleCheckbox = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, iscompleted: !item.iscompleted }
          : item
      )
    );
  };

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-400 min-h-[83vh] md:w-4/10">
        {/* Add Task */}
        <div className="addTodo my-5 flex flex-wrap gap-3 items-center">
          <h2 className="text-lg font-bold">Add Task</h2>
          <input
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="bg-gray-50 border-2 border-black rounded-md p-2 flex-1 min-w-[250px]"
            type="text"
            placeholder="Add a new Task"
          />
          <button
            onClick={handleAddTask}
            className="bg-purple-800 text-white p-2 rounded-md hover:scale-105 hover:font-bold transition"
          >
            {editId ? "Update Task" : "Save Task"}
          </button>
        </div>

        {/* Task List */}
        <h2 className="text-lg font-semibold">Your Tasks</h2>
        {todos.length === 0 && (
          <div className="my-3 font-bold">No Task Declared Yet!</div>
        )}
        {todos.map((item) => (
          <div
            key={item.id}
            className="todo flex flex-wrap justify-between items-start gap-3 my-3 p-3 bg-white rounded-lg shadow-sm"
          >
            {/* Checkbox + Task Text */}
            <div className="flex gap-3 flex-1 min-w-[200px]">
              <input
                type="checkbox"
                checked={item.iscompleted}
                onChange={() => handleCheckbox(item.id)}
              />
              <div
                className={`${item.iscompleted ? "line-through text-gray-500" : ""
                  } break-words`}
                style={{ maxWidth: "600px", wordBreak: "break-word" }}
              >
                {item.todo}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-purple-800 text-white p-2 rounded-md hover:scale-105 hover:font-bold transition"
              >
                <MdDelete />
              </button>
              <button
                onClick={() => handleEdit(item.id)}
                className="bg-purple-800 text-white p-2 rounded-md hover:scale-105 hover:font-bold transition"
              >
                <FaEdit />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;