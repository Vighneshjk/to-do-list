
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MoreVertical, Trash2, Edit3, CheckCircle, Clock } from 'lucide-react';
import { Task, TaskStatus, TaskPriority } from '../types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusToggle: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusToggle }) => {
  const [showMenu, setShowMenu] = React.useState(false);

  const priorityColors = {
    [TaskPriority.LOW]: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    [TaskPriority.MEDIUM]: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    [TaskPriority.HIGH]: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
    [TaskPriority.URGENT]: 'bg-red-500/10 text-red-400 border border-red-500/20',
  };

  const isCompleted = task.status === TaskStatus.COMPLETED;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      whileHover={{ scale: 1.02 }}
      className={`group relative glass-card rounded-2xl p-5 ${isCompleted ? 'opacity-60 grayscale-[0.5]' : ''}`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase backdrop-blur-md ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 transition-colors"
          >
            <MoreVertical size={18} />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-36 glass bg-[#0F1115] rounded-xl shadow-2xl z-10 py-1 overflow-hidden border border-white/10">
              <button
                onClick={() => { onEdit(task); setShowMenu(false); }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-white/5 flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Edit3 size={14} /> Edit
              </button>
              <button
                onClick={() => { onDelete(task.id); setShowMenu(false); }}
                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <h3 className={`text-lg font-semibold mb-2 line-clamp-1 text-white ${isCompleted ? 'line-through text-slate-500' : ''}`}>
        {task.title}
      </h3>

      <p className="text-sm text-slate-400 line-clamp-2 mb-6 h-10 leading-relaxed">
        {task.description || 'No description provided.'}
      </p>

      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
          <Calendar size={14} className="text-blue-500/70" />
          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onStatusToggle(task)}
          className={`p-2 rounded-xl transition-all ${isCompleted
            ? 'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30'
            : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          title={isCompleted ? "Mark as pending" : "Mark as completed"}
        >
          {isCompleted ? <CheckCircle size={20} /> : <Clock size={20} />}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default TaskCard;
