import React from 'react'
import './taskcard.scss'

const TaskCard = () => {

    const task = {
    text: "hello world",
    operation: "uppercase",
    status: "success", // pending | running | success
    result: "HELLO WORLD",
  };

  return (
    <div className="task-card">
      <div className="top">
        <span className="operation">{task.operation}</span>
        <span className={`status ${task.status}`}>
          {task.status}
        </span>
      </div>

      <div className="content">
        <p><strong>Input:</strong> {task.text}</p>
        {task.result && (
          <p><strong>Result:</strong> {task.result}</p>
        )}
      </div>
    </div>
  )
}

export default TaskCard