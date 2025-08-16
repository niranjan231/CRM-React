import React, { useState } from "react";
import KanbanBoard from "../components/boards/KanbanBoard";
import ScrumBoard from "../components/boards/ScrumBoard";
import { useEffect } from "react";

const BoardContainer = ({selectedProject}) => {
    console.log("props recieved", selectedProject)

  const [boardType, setBoardType] = useState("kanban"); // or "scrum"
 

  const [boardValues,setBoardValues]= useState(null);
  
   useEffect(() => {
    if (selectedProject?.project?.boardId) {
      setBoardValues(selectedProject.project.boardId);
    }
  }, [selectedProject]);


  return (
    <div>
      {/* Toggle Button
      <div className="d-flex gap-3 mb-4">
        <button
          className={`btn btn-sm ${boardType === "kanban" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setBoardType("kanban")}
        >
          Kanban
        </button>
        <button
          className={`btn btn-sm ${boardType === "scrum" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setBoardType("scrum")}
        >
          Scrum
        </button>
      </div> */}

      {/* Render board based on selection */}
      {boardType === "kanban" ? (
        <KanbanBoard boardValues={boardValues} boardId={boardValues?._id}/>
      ) : (
        <ScrumBoard />
      )}
    </div>
  );
};

export default BoardContainer;
//parent board container to store boards