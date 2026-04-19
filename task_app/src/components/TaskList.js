import React, { useState } from "react";

function TaskList() {

  // Step 1: Create state
  const [tasks, setTasks] = useState([
    { name: "Task 1", status: "done" },
    { name: "Task 2", status: "not done" },
    { name: "Task 3", status: "done" }
  ]);

  // Step 2: Toggle function
  const toggleStatus = (index) => {
    const updatedTasks = [...tasks];

    // change status
    updatedTasks[index].status =
      updatedTasks[index].status === "done"
        ? "not done"
        : "done";

    setTasks(updatedTasks);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Employee Task Management</h2>

      {tasks.map((task, index) => (
        <div key={index} style={{ margin: "10px" }}>
          <p>
            <b>{task.name}</b> - {task.status}
          </p>

          <button onClick={() => toggleStatus(index)}>
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;