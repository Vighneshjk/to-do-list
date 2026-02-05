
import React from 'react';
import { Search, Plus, Filter, Grid, List as ListIcon, Menu, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task, TaskStatus, TaskPriority, User } from '../types';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { api as mockApi } from '../services/api';

interface DashboardProps {
  user: User;
  activeTab: string;
}

const Dashboard: React.FC<DashboardProps> = ({ user, activeTab }) => {
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showTaskForm, setShowTaskForm] = React.useState(false);
  const [editingTask, setEditingTask] = React.useState<Task | null>(null);

  const fetchTasks = React.useCallback(async () => {
    setLoading(true);
    try {
      const data = await mockApi.tasks.getAll();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  React.useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (data: Partial<Task>) => {
    try {
      await mockApi.tasks.create(data);
      setShowTaskForm(false);
      fetchTasks();
    } catch (err) {
      alert('Failed to create task');
    }
  };

  const handleUpdateTask = async (data: Partial<Task>) => {
    if (!editingTask) return;
    try {
      await mockApi.tasks.update(editingTask.id, data);
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      alert('Failed to update task');
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await mockApi.tasks.delete(id);
        fetchTasks();
      } catch (err) {
        alert('Failed to delete task');
      }
    }
  };

  const handleToggleStatus = async (task: Task) => {
    const newStatus = task.status === TaskStatus.COMPLETED ? TaskStatus.PENDING : TaskStatus.COMPLETED;
    try {
      await mockApi.tasks.update(task.id, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === 'pending') return matchesSearch && task.status !== TaskStatus.COMPLETED;
    if (activeTab === 'completed') return matchesSearch && task.status === TaskStatus.COMPLETED;
    return matchesSearch;
  });

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status !== TaskStatus.COMPLETED).length,
    completed: tasks.filter(t => t.status === TaskStatus.COMPLETED).length,
  };

  return (
    <div className="p-4 lg:p-10 max-w-7xl mx-auto w-full">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pointer-events-auto">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">My Tasks</h2>
          <p className="text-slate-400">Welcome back, <span className="text-white font-medium">{user.name}</span>! You have <span className="text-blue-400 font-bold">{stats.pending}</span> tasks remaining.</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowTaskForm(true)}
          className="btn-primary flex items-center justify-center gap-2 px-6 py-3"
        >
          <Plus size={20} />
          <span>New Task</span>
        </motion.button>
      </header>

      {activeTab === 'dashboard' && (
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Total Tasks', value: stats.total, color: 'text-blue-400', bg: 'bg-blue-500/10' },
            { label: 'Pending', value: stats.pending, color: 'text-amber-400', bg: 'bg-amber-500/10' },
            { label: 'Completed', value: stats.completed, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-2xl flex flex-col items-center text-center relative overflow-hidden group"
            >
              <div className={`absolute inset-0 ${stat.bg} blur-2xl opacity-20 group-hover:opacity-30 transition-opacity`} />
              <span className="text-slate-400 text-sm font-medium mb-1 relative z-10">{stat.label}</span>
              <span className={`text-5xl font-bold ${stat.color} relative z-10 text-glow`}>{stat.value}</span>
            </motion.div>
          ))}
        </section>
      )}

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors z-10" size={20} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full input-glass !pl-12 relative z-0"
          />
        </div>

        <div className="flex gap-2">
          <button className="glass p-3 rounded-xl text-slate-400 hover:text-white transition-colors">
            <Filter size={20} />
          </button>
          <div className="glass p-1 rounded-xl flex items-center">
            <button className="p-2 bg-white/10 text-white rounded-lg shadow-sm"><Grid size={20} /></button>
            <button className="p-2 text-slate-500 hover:text-slate-300"><ListIcon size={20} /></button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
          <p>Loading your tasks...</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 glass rounded-3xl border-dashed border-slate-800"
        >
          <div className="bg-slate-800/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 ring-4 ring-slate-800/30">
            <Menu size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">No tasks found</h3>
          <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your filters or create a new task to get started.</p>
        </motion.div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {filteredTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
              onStatusToggle={handleToggleStatus}
            />
          ))}
        </motion.div>
      )}

      {(showTaskForm || editingTask) && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onClose={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
