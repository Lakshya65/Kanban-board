import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import { LayoutDashboard, Zap } from "lucide-react";
import Column from "./Column";
import AddTaskModal from "./AddTaskModal";
import { INITIAL_DATA } from "./data";
import "./index.css";

export default function App() {
  const [data, setData] = useState(INITIAL_DATA);
  const [modal, setModal] = useState(null); // { columnId, columnTitle }

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const sourceCol = data.columns[source.droppableId];
    const destCol = data.columns[destination.droppableId];

    if (sourceCol === destCol) {
      const newTaskIds = Array.from(sourceCol.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);
      setData((prev) => ({
        ...prev,
        columns: { ...prev.columns, [sourceCol.id]: { ...sourceCol, taskIds: newTaskIds } },
      }));
      return;
    }

    const sourceTasks = Array.from(sourceCol.taskIds);
    sourceTasks.splice(source.index, 1);
    const destTasks = Array.from(destCol.taskIds);
    destTasks.splice(destination.index, 0, draggableId);

    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [sourceCol.id]: { ...sourceCol, taskIds: sourceTasks },
        [destCol.id]: { ...destCol, taskIds: destTasks },
      },
    }));
  };

  const handleAddTask = (columnId) => {
    setModal({ columnId, columnTitle: data.columns[columnId].title });
  };

  const handleModalAdd = ({ title, desc, tag, priority }) => {
    const id = `task-${Date.now()}`;
    const newTask = { id, title, desc, tag, priority };
    setData((prev) => ({
      ...prev,
      tasks: { ...prev.tasks, [id]: newTask },
      columns: {
        ...prev.columns,
        [modal.columnId]: {
          ...prev.columns[modal.columnId],
          taskIds: [id, ...prev.columns[modal.columnId].taskIds],
        },
      },
    }));
    setModal(null);
  };

  const handleDeleteTask = (taskId) => {
    setData((prev) => {
      const tasks = { ...prev.tasks };
      delete tasks[taskId];
      const columns = Object.fromEntries(
        Object.entries(prev.columns).map(([id, col]) => [
          id,
          { ...col, taskIds: col.taskIds.filter((t) => t !== taskId) },
        ])
      );
      return { ...prev, tasks, columns };
    });
  };

  const totalTasks = Object.keys(data.tasks).length;
  const doneTasks = data.columns["col-4"]?.taskIds.length || 0;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <LayoutDashboard size={18} />
          </div>
          <div>
            <h1 className="app-title">FlowBoard</h1>
            <p className="app-subtitle">Product sprint · Q3 2025</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat">
            <span className="stat-num">{totalTasks}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num" style={{ color: "#10b981" }}>{doneTasks}</span>
            <span className="stat-label">Done</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num" style={{ color: "#f59e0b" }}>
              {totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0}%
            </span>
            <span className="stat-label">Complete</span>
          </div>
          <div className="header-badge">
            <Zap size={11} />
            Active sprint
          </div>
        </div>
      </header>

      <main className="board-wrapper">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="board">
            {data.columnOrder.map((colId) => {
              const column = data.columns[colId];
              const tasks = column.taskIds.map((tid) => data.tasks[tid]).filter(Boolean);
              return (
                <Column
                  key={column.id}
                  column={column}
                  tasks={tasks}
                  onAddTask={handleAddTask}
                  onDeleteTask={handleDeleteTask}
                />
              );
            })}
          </div>
        </DragDropContext>
      </main>

      {modal && (
        <AddTaskModal
          columnTitle={modal.columnTitle}
          onAdd={handleModalAdd}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
