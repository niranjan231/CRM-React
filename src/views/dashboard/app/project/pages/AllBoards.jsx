import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getAllBoards, getBoardById } from "../../Hook/boardHooks";
import TaskModal from "../components/CreateTaskForm";
import { getAllTasksByColumn } from "../../Hook/taskHooks";
const ProjectBoardsUI = () => {
  const { projectId } = useParams();
  const [boards, setBoards] = useState([]);
  const [activeBoard, setActiveBoard] = useState(null);
  const [activeBoardData, setActiveBoardData] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmationInput, setDeleteConfirmationInput] = useState("");

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const response = await getAllBoards(projectId);
        const fetchedBoards = response?.data?.boards || [];

        const mappedBoards = fetchedBoards.map((board, idx) => ({
          id: board._id,
          name: board.name || `Board ${idx + 1}`,
          type: board.type || "team",
          active: idx === 0,
          tasks: board.taskCount || 0,
          columns: board.columns || [],
          isProjectDefault: board.isProjectDefault || false,
          deletable: board.deletable !== false,
          teamId: board.teamId,
          originalData: board,
        }));

        setBoards(mappedBoards);
        if (mappedBoards.length > 0) {
          const firstBoardId = mappedBoards[0].id;
          setActiveBoard(firstBoardId);
          switchBoard(firstBoardId);
        }
      } catch (error) {
        console.error("Error fetching boards:", error);
      }
    };

    fetchBoards();
  }, [projectId]);

  const switchBoard = async (boardId) => {
    console.log("🔄 Switching to board:", boardId);
    setActiveBoard(boardId);

    try {
      // Fetch board metadata
      const boardRes = await getBoardById(boardId);
      const boardData = boardRes?.data?.board;

      // Fetch columns with tasks
      const taskRes = await getAllTasksByColumn(boardId);
      const columnsWithTasks = taskRes?.data?.columns || [];

      if (boardData) {
        const updatedBoard = {
          id: boardData._id,
          name: boardData.name || "Untitled Board",
          type: boardData.type || "team",
          active: true,
          tasks: taskRes?.data?.totalTasks || 0,
          isProjectDefault: boardData.isProjectDefault || false,
          deletable: boardData.deletable !== false,
          teamId: boardData.teamId,
          columns: columnsWithTasks, // ✅ directly assign columns with tasks
          originalData: boardData,
        };

        setActiveBoardData(updatedBoard);
      }
    } catch (error) {
      console.error("Failed to switch board:", error);
    }

    // Mark active tab
    setBoards((prev) => prev.map((b) => ({ ...b, active: b.id === boardId })));
  };

  const openTaskModal = () => {
    console.log("🟦 Task modal opening...");
    setIsTaskModalOpen(true);
  };

  const closeTaskModal = () => {
    console.log("🟥 Task modal closing...");
    setIsTaskModalOpen(false);
  };

  const openDeleteModal = () => setShowDeleteModal(true);
  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setDeleteConfirmationInput("");
  };

  const handleBoardDelete = () => {
    if (deleteConfirmationInput === activeBoardData.name) {
      setBoards((prev) => prev.filter((b) => b.id !== activeBoard));
      setActiveBoard(null);
      setActiveBoardData(null);
      closeDeleteModal();
    }
  };

  const renderKanbanColumns = (columns) => {
    if (!columns || columns.length === 0) {
      return (
        <div className="col-12 text-center text-muted py-5">
          <i className="bi bi-kanban display-1 mb-3"></i>
          <h5>No columns available</h5>
          <p>This board doesn't have any columns configured yet.</p>
        </div>
      );
    }

    const sortedColumns = [...columns].sort((a, b) => a.order - b.order);

    return sortedColumns.map((column) => (
      <div key={column.id} className="col-lg-4 col-md-6 mb-4">
        <div className="card h-100 border-0 shadow-sm">
          <div className="card-header bg-light border-0">
            <h6 className="mb-0 text-uppercase fw-bold text-muted d-flex justify-content-between align-items-center">
              <span>{column.name}</span>
              <span className="badge bg-secondary">{column.tasks.length}</span>
            </h6>
          </div>
          <div className="card-body bg-light" style={{ minHeight: "400px" }}>
            {column.tasks.length > 0 ? (
              column.tasks.map((task) => (
                <div key={task._id} className="card p-2 mb-2 shadow-sm">
                  <div className="fw-semibold">{task.name}</div>
                  <small className="text-muted">Status: {task.status}</small>
                  <br />
                  <small className="text-muted">
                    Priority: {task.priority}
                  </small>
                </div>
              ))
            ) : (
              <div className="text-center text-muted py-4">
                <i className="bi bi-plus-circle display-4 mb-2"></i>
                <p className="mb-0">No tasks yet</p>
                <small>Tasks will appear here</small>
              </div>
            )}
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="min-vh-100 bg-light">
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.11.3/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />

      {showDeleteModal && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeDeleteModal}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  Type <strong>{activeBoardData?.name}</strong> to confirm
                  deletion.
                </p>
                <input
                  className="form-control"
                  value={deleteConfirmationInput}
                  onChange={(e) => setDeleteConfirmationInput(e.target.value)}
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={closeDeleteModal}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-danger"
                  onClick={handleBoardDelete}
                  disabled={deleteConfirmationInput !== activeBoardData?.name}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isTaskModalOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-start"
          style={{
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 1050,
            paddingTop: "80px",
          }}
        >
          <TaskModal isOpen={true} onClose={closeTaskModal} />
        </div>
      )}

      <div className="bg-white border-bottom">
        <div className="container-fluid">
          <div className="d-flex align-items-end">
            <div className="d-flex overflow-auto flex-nowrap w-100">
              {boards.map((board) => (
                <div
                  key={board.id}
                  className={`tab-item d-flex align-items-center position-relative px-3 py-2 border-end ${
                    board.active
                      ? "bg-primary text-white"
                      : "bg-light text-dark"
                  }`}
                  onClick={() => switchBoard(board.id)}
                  style={{
                    minWidth: "220px",
                    maxWidth: "300px",
                    cursor: "pointer",
                    borderTopLeftRadius: "8px",
                    borderTopRightRadius: "8px",
                    transform: board.active ? "translateY(-2px)" : "none",
                    boxShadow: board.active
                      ? "0 2px 4px rgba(0,0,0,0.1)"
                      : "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div className="d-flex align-items-center flex-grow-1 min-w-0">
                    <span className="me-2">
                      <i className="bi bi-kanban"></i>
                    </span>
                    <div className="flex-grow-1 min-w-0">
                      <div className="text-truncate fw-medium">
                        {board.name}
                      </div>
                      <small
                        className={board.active ? "text-light" : "text-muted"}
                      >
                        {board.type}
                      </small>
                    </div>
                    <span
                      className={`badge ms-2 ${
                        board.active ? "bg-light text-primary" : "bg-secondary"
                      }`}
                    >
                      {board.tasks}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid py-4">
        {activeBoardData ? (
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white border-bottom">
              <div className="row align-items-center">
                <div className="col">
                  <div className="d-flex align-items-center">
                    <span className="me-2">
                      <i className="bi bi-kanban"></i>
                    </span>
                    <div>
                      <h5 className="mb-0">{activeBoardData.name}</h5>
                      <small className="text-muted">
                        {activeBoardData.type} •{" "}
                        {activeBoardData.columns.length} columns
                      </small>
                    </div>
                  </div>
                </div>
                <div className="col-auto">
                  {/* <button className="btn btn-primary btn-sm me-2" onClick={openTaskModal}>
                    <i className="bi bi-plus-lg me-1"></i>Add Task
                  </button> */}
                  <button className="btn btn-outline-secondary btn-sm me-2">
                    <i className="bi bi-plus-square me-1"></i>Add Column
                  </button>
                  {activeBoardData.deletable && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={openDeleteModal}
                    >
                      <i className="bi bi-trash"></i> Delete
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="card-body p-4">
              <div className="row">
                {renderKanbanColumns(activeBoardData.columns)}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted mt-5">
            <i className="bi bi-kanban display-1 mb-3"></i>
            <h5>No board selected</h5>
            <p>Please select a board to view its contents.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectBoardsUI;
