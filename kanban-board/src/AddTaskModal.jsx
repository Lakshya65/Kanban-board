import { useState } from "react";
import { X } from "lucide-react";

const TAGS = ["Design", "Dev", "Content"];
const PRIORITIES = ["high", "medium", "low"];

export default function AddTaskModal({ columnTitle, onAdd, onClose }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tag, setTag] = useState("Dev");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), desc: desc.trim(), tag, priority });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add task to <span style={{ color: "#818cf8" }}>{columnTitle}</span></h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Title
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              maxLength={80}
            />
          </label>

          <label>
            Description
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Add more context (optional)"
              rows={3}
              maxLength={200}
            />
          </label>

          <div className="modal-row">
            <label>
              Tag
              <div className="option-group">
                {TAGS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`option-btn ${tag === t ? "selected" : ""}`}
                    onClick={() => setTag(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </label>

            <label>
              Priority
              <div className="option-group">
                {PRIORITIES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`option-btn ${priority === p ? "selected" : ""}`}
                    onClick={() => setPriority(p)}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={!title.trim()}>
              Add task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
