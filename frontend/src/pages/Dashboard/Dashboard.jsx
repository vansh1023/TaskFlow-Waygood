import React from "react";
import "./dashboard.scss";
import TaskForm from "../../components/Task/TaskForm/TaskForm.jsx";
import TaskCard from "../../components/Task/TaskCard/TaskCard.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h1>Architect Workspace</h1>

        <div className="dashboard-container">
          {/* LEFT SIDE */}
          <div className="left">
            <TaskForm />
          </div>

          {/* RIGHT SIDE */}
          <div className="right">
            <h2>Recent Tasks</h2>

            <div className="task-list">
              <TaskCard />
              <TaskCard />
              <TaskCard />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
