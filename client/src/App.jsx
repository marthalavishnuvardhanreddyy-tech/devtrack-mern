import { useState, useEffect, useCallback } from 'react';
import {
  fetchTasks,
  fetchStats,
  createTask,
  updateTask,
  deleteTask,
} from './api/taskApi';
import StatsBar from './components/StatsBar';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [filters, setFilters] = useState({
    status: 'All',
    priority: 'All',
    category: 'All',
    search: '',
  });
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [tasksRes, statsRes] = await Promise.all([
        fetchTasks(filters),
        fetchStats(),
      ]);
      setTasks(tasksRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.message || 'Failed to load tasks. Ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleFormSubmit(payload) {
    setSubmitting(true);
    setError('');
    try {
      if (editingTask) {
        await updateTask(editingTask._id, payload);
        setEditingTask(null);
      } else {
        await createTask(payload);
      }
      await loadData();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      await deleteTask(id);
      if (editingTask?._id === id) setEditingTask(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(id, status) {
    setError('');
    try {
      await updateTask(id, { status });
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>DevTrack</h1>
          <p className="subtitle">Cloud & Engineering Incident / Task Tracker (MERN)</p>
        </div>
      </header>

      <main className="container">
        <StatsBar stats={stats} />

        {error && <div className="alert alert-error">{error}</div>}

        <div className="layout-grid">
          <aside>
            <TaskForm
              onSubmit={handleFormSubmit}
              editingTask={editingTask}
              onCancelEdit={() => setEditingTask(null)}
              submitting={submitting}
            />
          </aside>

          <section className="tasks-panel">
            <div className="card filters-bar">
              <input
                type="search"
                placeholder="Search title, description, assignee..."
                value={filters.search}
                onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              />
              <select
                value={filters.status}
                onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
                aria-label="Filter by status"
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
              <select
                value={filters.priority}
                onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value }))}
                aria-label="Filter by priority"
              >
                <option value="All">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
              <select
                value={filters.category}
                onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
                aria-label="Filter by category"
              >
                <option value="All">All Categories</option>
                <option value="Incident">Incident</option>
                <option value="DevOps">DevOps</option>
                <option value="Bug">Bug</option>
                <option value="Feature">Feature</option>
                <option value="Security">Security</option>
              </select>
            </div>

            {loading ? (
              <div className="card empty-state">Loading tasks...</div>
            ) : tasks.length === 0 ? (
              <div className="card empty-state">
                No tasks match your filters. Create one on the left to get started.
              </div>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={setEditingTask}
                    onDelete={handleDelete}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
