import { useState, useEffect } from "react";
import "./ToDo.css";

function ToDo() {
  // Texto que escribe el usuario
  const [task, setTask] = useState("");
  // Prioridad seleccionada
  const [priority, setPriority] = useState("medium");
  // Lista total de tareas
  const [tasks, setTasks] = useState([]);
  // Filtro actual
  const [filter, setFilter] = useState("All");
  // Lista filtrada
  const [filteredTasks, setFilteredTasks] = useState([]);

  // Agregar tarea
  const addTask = () => {
    if (task.trim() === "") {
      alert("Escribe algo antes de agregar");
      return;
    }
    const newTask = {
      id: Math.random(),
      title: task,
      priority: priority
    };
    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Eliminar tarea
  const deleteTask = (id) => {
    const newList = tasks.filter((t) => t.id !== id);
    setTasks(newList);
  };

  // Filtrar tareas
  useEffect(() => {
    if (filter === "All") {
      setFilteredTasks(tasks);
    } else {
      const newList = tasks.filter((t) => t.priority === filter.toLowerCase());
      setFilteredTasks(newList);
    }
  }, [filter, tasks]);

  return (
    <div className="todo-container">
      <h2>Basic Todo</h2>

      {/* Filtro */}
      <div>
        <label>Filter: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <span> {filteredTasks.length} tasks</span>
      </div>

      {/* Formulario */}
      <div>
        <input
          type="text"
          placeholder="Escribe tu tarea..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <button onClick={addTask}>Add</button>
      </div>

      {/* Lista */}
      <ul>
        {filteredTasks.map((t) => (
          <li key={t.id} className={`task ${t.priority}`}>
            <span className="tag">{t.priority}</span> {t.title}
            <button onClick={() => deleteTask(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDo;
