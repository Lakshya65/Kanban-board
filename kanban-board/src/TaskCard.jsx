import { Draggable } from "@hello-pangea/dnd";
import { GripVertical, Trash2, Clock } from "lucide-react";
import { TAG_COLORS, PRIORITY_COLORS } from "./data";

export default function TaskCard({ task, index, onDelete }) {
  const tag = TAG_COLORS[task.tag] || { bg: "#1e293b", text: "#94a3b8" };
  const priority = PRIORITY_COLORS[task.priority];

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`task-card ${snapshot.isDragging ? "dragging" : ""}`}
        >
          <div className="card-drag-handle" {...provided.dragHandleProps}>
            <GripVertical size={14} />
          </div>

          <div className="card-header">
            <span className="card-tag" style={{ background: tag.bg, color: tag.text }}>
              {task.tag}
            </span>
            <button
              className="card-delete"
              onClick={() => onDelete(task.id)}
              aria-label="Delete task"
            >
              <Trash2 size={13} />
            </button>
          </div>

          <p className="card-title">{task.title}</p>
          <p className="card-desc">{task.desc}</p>

          <div className="card-footer">
            <span className="priority-badge">
              <span className="priority-dot" style={{ background: priority.dot }} />
              {priority.label}
            </span>
            <span className="card-id">
              <Clock size={11} />
              #{task.id.split("-")[1]}
            </span>
          </div>
        </div>
      )}
    </Draggable>
  );
}
