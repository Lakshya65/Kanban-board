import { Droppable } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import TaskCard from "./TaskCard";

export default function Column({ column, tasks, onAddTask, onDeleteTask }) {
  return (
    <div className="column">
      <div className="column-header">
        <div className="column-title-row">
          <span className="column-dot" style={{ background: column.color }} />
          <h2 className="column-title">{column.title}</h2>
          <span className="column-count">{tasks.length}</span>
        </div>
        <button
          className="add-task-btn"
          onClick={() => onAddTask(column.id)}
          aria-label={`Add task to ${column.title}`}
        >
          <Plus size={14} />
        </button>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`task-list ${snapshot.isDraggingOver ? "drag-over" : ""}`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onDelete={onDeleteTask}
              />
            ))}
            {provided.placeholder}
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="empty-column">Drop tasks here</div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
