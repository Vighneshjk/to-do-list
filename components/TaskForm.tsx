
import React from 'react';
import { X } from 'lucide-react';
import { Task, TaskStatus, TaskPriority } from '../types';

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (data: Partial<Task>) => void;
  onClose: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onSubmit, onClose }) => {
  const [formData, setFormData] = React.useState<Partial<Task>>({
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || TaskPriority.MEDIUM,
    status: task?.status || TaskStatus.PENDING,
    dueDate: task?.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    alarmTime: task?.alarmTime,
    alarmRepeat: task?.alarmRepeat ?? true,
    alarmInterval: task?.alarmInterval || 10,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg glass bg-[#0F1115] border border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">{task ? 'Edit Task' : 'Create New Task'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Task Title</label>
            <input
              required
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full input-glass"
              placeholder="What needs to be done?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full input-glass resize-none"
              placeholder="Add more details..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as TaskPriority })}
                className="w-full input-glass appearance-none bg-[#0F1115]"
              >
                <option value={TaskPriority.LOW} className="bg-slate-900">Low</option>
                <option value={TaskPriority.MEDIUM} className="bg-slate-900">Medium</option>
                <option value={TaskPriority.HIGH} className="bg-slate-900">High</option>
                <option value={TaskPriority.URGENT} className="bg-slate-900">Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1.5">Due Date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full input-glass"
              />
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-3 mb-3">
              <input
                type="checkbox"
                id="enableAlarm"
                checked={!!formData.alarmTime}
                onChange={(e) => {
                  if (e.target.checked) {
                    const d = new Date();
                    d.setDate(d.getDate() + 1);
                    d.setHours(9, 0, 0, 0);
                    const iso = d.toISOString().slice(0, 16);
                    setFormData({ ...formData, alarmTime: iso });
                  } else {
                    setFormData({ ...formData, alarmTime: undefined });
                  }
                }}
                className="w-5 h-5 rounded border-slate-600 bg-slate-800 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="enableAlarm" className="text-sm font-medium text-slate-300 cursor-pointer">
                Set Reminder Alarm
              </label>
            </div>

            {formData.alarmTime && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-200 mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5 ml-1">Alarm Time</label>
                  <input
                    type="datetime-local"
                    value={formData.alarmTime}
                    onChange={(e) => setFormData({ ...formData, alarmTime: e.target.value })}
                    className="w-full input-glass !pl-4 ml-0"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="repeatAlarm"
                    checked={formData.alarmRepeat}
                    onChange={(e) => setFormData({ ...formData, alarmRepeat: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="repeatAlarm" className="text-sm text-slate-400 cursor-pointer">
                    Repeat Notification
                  </label>
                </div>

                {formData.alarmRepeat && (
                  <div className="flex items-center gap-3">
                    <label className="text-sm text-slate-400 whitespace-nowrap">Every</label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      value={formData.alarmInterval}
                      onChange={(e) => setFormData({ ...formData, alarmInterval: parseInt(e.target.value) || 10 })}
                      className="w-20 input-glass !py-1 !px-2 text-center"
                    />
                    <label className="text-sm text-slate-400">minutes</label>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-white/10 rounded-xl font-semibold hover:bg-white/5 text-slate-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1 px-6 py-3"
            >
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
