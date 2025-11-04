import React, { useState, useEffect } from "react";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingIdx, setEditingIdx] = useState(null);
  const [editedText, setEditedText] = useState("");

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks')
    if(savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  const handleInputChange = (event) => {
    setNewTask(event.target.value);
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (newTask.trim() === "") return;
    const duplicate = tasks.some(item => item.text === newTask.trim())
    if(duplicate) {
      alert('duplicate task')
      return
    }
    setTasks([...tasks, { text: newTask, completed: false }]);
    setNewTask("");
  };

  const deleteTask = (index) => {
    const updatedTask = tasks.filter((_, i) => i !== index);
    setTasks(updatedTask);
    localStorage.setItem("tasks", JSON.stringify(updatedTask));
  };

  const togleComplete = (index) => {
    const updatedTask = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTask);
    localStorage.setItem("tasks", JSON.stringify(updatedTask));
  };

  const startEditing = (index) => {
    setEditingIdx(index);
    setEditedText(tasks[index].text);
  };

  const saveEdit = (index) => {

    if(editedText.trim() === tasks[index].text) {
      setEditingIdx(null)
      setEditedText("")
      return
    }

    const duplicate = tasks.some(item => item.text === editedText.trim())
    if(duplicate) {
      alert('duplicate task')
      return
    }
    const updated = tasks.map((task, i) =>
      i === index ? { ...task, text: editedText } : task
    );

    setTasks(updated);
    setEditingIdx(null);
    setEditedText("");
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  const cancelEdit = () => {
    setEditingIdx(null);
    setEditedText("");
  };

  return (
    <div>
      <h1>Todo App</h1>
      <div className="wrapper">
        <form action="">
          <input
            type="text"
            id="todo-input"
            placeholder="Enter your task..."
            value={newTask}
            onChange={handleInputChange}
          />
          <button onClick={addTodo} id="add-button">
            Add
          </button>
        </form>
        <ul id="todo-list">
          {tasks.map((task, index) => (
            <li key={index} className="todo">
              {editingIdx === index ? (
                <>
                  <input
                    className="todo-input"
                    type="text"
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                  />
                  <button onClick={() => saveEdit(index)} className="save">
                    Save
                  </button>
                  <button onClick={cancelEdit} className="cancel">
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <div className="todo-left">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => togleComplete(index)}
                    />
                    <span className={task.completed ? "completed" : ""}>
                      {task.text}
                    </span>
                  </div>
                  <div className="edit-delete">
                    <button
                      className="edit-button"
                      onClick={() => startEditing(index)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                        fill="var(--secondary-color)"
                      >
                        <path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                      </svg>
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => deleteTask(index)}
                    >
                      <svg
                        fill="var(--secondary-color)"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                      >
                        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                      </svg>
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoList;
