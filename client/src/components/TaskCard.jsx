export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const priorityClass = `badge priority-${task.priority.toLowerCase()}`;
  const statusClass = `badge status-${task.status.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <article className="card task-card">
      <div className="task-top">
        <div className="task-badges">
          <span className="badge category-badge">{task.category}</span>
          <span className={priorityClass}>{task.priority}</span>
          <span className={statusClass}>{task.status}</span>
        </div>
        <div className="task-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span>Assignee: <strong>{task.assignee || 'Unassigned'}</strong></span>
        {task.dueDate && (
          <span>Due: <strong>{new Date(task.dueDate).toLocaleDateString()}</strong></span>
        )}
        <label className="quick-status">
          <span>Quick status:</span>
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            aria-label={`Change status for ${task.title}`}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </label>
      </div>
    </article>
  );
}
