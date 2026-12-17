import { useState, useEffect } from 'react';

const INITIAL_FORM = {
  title: '',
  description: '',
  category: 'Incident',
  priority: 'Medium',
  status: 'Open',
  assignee: '',
  dueDate: '',
};

export default function TaskForm({ onSubmit, editingTask, onCancelEdit, submitting }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        category: editingTask.category || 'Incident',
        priority: editingTask.priority || 'Medium',
        status: editingTask.status || 'Open',
        assignee: editingTask.assignee || '',
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : '',
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setValidationError('');
  }, [editingTask]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setValidationError('Title must be at least 3 characters.');
      return;
    }
    setValidationError('');
    const payload = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      assignee: form.assignee.trim() || 'Unassigned',
      dueDate: form.dueDate || null,
    };
    const ok = await onSubmit(payload);
    if (ok && !editingTask) {
      setForm(INITIAL_FORM);
    }
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{editingTask ? 'Edit Task' : 'Create New Task'}</h2>
        {editingTask && (
          <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

      {validationError && <p className="alert alert-error">{validationError}</p>}

      <div className="form-grid">
        <label className="field field-full">
          <span>Title *</span>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g., Fix Kubernetes pod OOMKilled in prod"
            required
          />
        </label>

        <label className="field field-full">
          <span>Description</span>
          <textarea
            name="description"
            rows={3}
            value={form.description}
            onChange={handleChange}
            placeholder="Add context, root cause, or acceptance criteria..."
          />
        </label>

        <label className="field">
          <span>Category</span>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="Incident">Incident</option>
            <option value="DevOps">DevOps</option>
            <option value="Bug">Bug</option>
            <option value="Feature">Feature</option>
            <option value="Security">Security</option>
          </select>
        </label>

        <label className="field">
          <span>Priority</span>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </label>

        <label className="field">
          <span>Status</span>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </label>

        <label className="field">
          <span>Assignee</span>
          <input
            type="text"
            name="assignee"
            value={form.assignee}
            onChange={handleChange}
            placeholder="e.g., Vishnu"
          />
        </label>

        <label className="field">
          <span>Due Date</span>
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : editingTask ? 'Update Task' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
