import React, { useState } from "react";
import "./taskform.scss";

const TaskForm = () => {
  const [text, setText] = useState("");
  const [operation, setOperation] = useState("uppercase");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Task:", { text, operation });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Create Task</h2>

      <div className="field">
        <label>Input Text</label>
        <textarea
          placeholder="Enter your text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="field">
        <label>Operation</label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="reverse">Reverse</option>
          <option value="wordcount">Word Count</option>
        </select>
      </div>

      <button type="submit" className="btn primary">
        Submit Task
      </button>
    </form>
  );
};

export default TaskForm;
