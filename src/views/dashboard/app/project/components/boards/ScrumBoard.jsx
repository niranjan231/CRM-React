import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Board.css"

const ScrumBoard = () => {
  const [tasks] = useState({
    todo: [
      /* ... your tasks */
    ],
    inProgress: [
      /* ... your tasks */
    ],
    review: [
      /* ... your tasks */
    ],
    done: [
      /* ... your tasks */
    ],
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "#ff6b6b";
      case "medium":
        return "#ffa726";
      case "low":
        return "#4caf50";
      default:
        return "#9e9e9e";
    }
  };

  const getStatusColor = (status) => {
    if (status.includes("completed")) return "#4caf50";
    if (status.includes("Review")) return "#ff9800";
    if (status.includes("finished")) return "#2196f3";
    return "#757575";
  };

  const TaskCard = ({ task }) => (
    <div
      className="card mb-3 shadow-sm border-0 "
      style={{ borderRadius: "8px", backgroundColor: "white" }}
    >
      <div className="card-body p-3 ">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span
            className="badge text-white px-2 py-1"
            style={{
              backgroundColor: getPriorityColor(task.priority),
              fontSize: "0.7rem",
              fontWeight: "600",
            }}
          >
            {task.title}
          </span>
        </div>

        <p
          className="card-text text-muted mb-3"
          style={{ fontSize: "0.85rem", lineHeight: "1.4" }}
        >
          {task.description}
        </p>

        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <div
              className="rounded-circle me-2"
              style={{
                width: "8px",
                height: "8px",
                backgroundColor: getStatusColor(task.status),
              }}
            ></div>
            <small className="text-muted">{task.status}</small>
          </div>

          <div className="d-flex">
            {task.assignees.map((assignee, index) => (
              <div
                key={index}
                className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white"
                style={{
                  width: "24px",
                  height: "24px",
                  fontSize: "0.7rem",
                  marginLeft: index > 0 ? "-8px" : "0",
                  border: "2px solid white",
                  zIndex: task.assignees.length - index,
                }}
              >
                {assignee.charAt(0).toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const Column = ({ title, count, tasks, bgColor }) => (
    <div className="col-md-3">
      <div className="p-3 rounded shadow-sm bg-white mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center">
            <div
              className="rounded-circle me-2"
              style={{ width: "8px", height: "8px", backgroundColor: bgColor }}
            ></div>
            <h6 className="mb-0 fw-bold">
              {title} ({count})
            </h6>
          </div>
        </div>

        <button
          className="btn btn-outline-primary btn-sm w-100 mb-3"
          style={{
            borderStyle: "dashed",
            borderRadius: "6px",
            padding: "8px",
          }}
        >
          + Add Task
        </button>

        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );

  return (
    <div
      className="container-fluid py-4 form"
      style={{ backgroundColor: "white" }}
    >
      {/* Header */}
      <div className="row mb-4 ">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold">Board</h4>
            <div className="d-flex gap-2">
              <button className="btn btn-primary btn-sm">Release</button>
              <button className="btn btn-outline-secondary btn-sm">
                <i className="bi bi-three-dots"></i>
              </button>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded p-3 mb-4 shadow-sm">
            <div className="d-flex justify-content-between align-items-center position-relative">
              {[
                "28 Feb",
                "7 Mar",
                "14 Mar",
                "21 Mar",
                "28 Mar",
                "4 Apr",
                "11 Apr",
              ].map((date, index) => (
                <div key={index} className="d-flex align-items-center">
                  <div
                    className="bg-primary rounded-circle me-2"
                    style={{ width: "12px", height: "12px" }}
                  ></div>
                  <small className="text-muted">{date}</small>
                </div>
              ))}
              <div
                className="position-absolute bg-secondary"
                style={{
                  height: "2px",
                  width: "100%",
                  top: "50%",
                  left: "0",
                  transform: "translateY(-50%)",
                  zIndex: -1,
                }}
              ></div>
            </div>
          </div>

          {/* Filters */}
          <div className="d-flex gap-3 mb-4">
            <div className="input-group" style={{ maxWidth: "300px" }}>
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search"
              />
            </div>
            <button className="btn btn-outline-secondary">
              Quick Filters <i className="bi bi-chevron-down"></i>
            </button>
          </div>
        </div>
      </div>
     
        <div className="kanban-scroll-area row">
          <Column
            title="To Do"
            count={tasks.todo.length}
            tasks={tasks.todo}
            bgColor="#6c757d"
          />
          <Column
            title="In Progress"
            count={tasks.inProgress.length}
            tasks={tasks.inProgress}
            bgColor="#ffc107"
          />
          <Column
            title="Review"
            count={tasks.review.length}
            tasks={tasks.review}
            bgColor="#e91e63"
          />
          <Column
            title="Done"
            count={tasks.done.length}
            tasks={tasks.done}
            bgColor="#28a745"
          />
        </div>
      </div>
   
  );
};

export default ScrumBoard;
//scrum board now same as kanban will change in future