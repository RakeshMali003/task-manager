import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { Trash2, Edit2, CheckCircle, Circle, Clock, User, Mail, Activity } from 'lucide-react';

const TaskItem = ({ task }) => {
  const { updateTask, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');
  const [editAssignedName, setEditAssignedName] = useState(task.assignedName || '');
  const [editAssignedEmail, setEditAssignedEmail] = useState(task.assignedEmail || '');
  const [editProgress, setEditProgress] = useState(task.progress || 0);

  const handleUpdate = () => {
    updateTask(task.id, { 
      title: editTitle, 
      description: editDesc,
      assignedName: editAssignedName.trim() || null,
      assignedEmail: editAssignedEmail.trim() || null,
      progress: parseInt(editProgress, 10) || 0
    });
    setIsEditing(false);
  };

  const toggleStatus = () => {
    const statuses = ['Pending', 'In Progress', 'Completed'];
    const currentIndex = statuses.indexOf(task.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    updateTask(task.id, { status: nextStatus });
  };

  const StatusIcon = () => {
    switch (task.status) {
      case 'Completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'In Progress': return <Clock className="w-5 h-5 text-amber-500" />;
      default: return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const statusColors = {
    'Pending': 'bg-gray-100 text-gray-700',
    'In Progress': 'bg-amber-100 text-amber-700',
    'Completed': 'bg-green-100 text-green-700',
  };

  if (isEditing) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-200 mb-3">
        <input 
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="w-full font-medium text-gray-900 border-b border-gray-200 focus:border-indigo-500 outline-none pb-1 mb-2"
        />
        <textarea 
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          className="w-full text-sm text-gray-600 border border-gray-200 rounded p-2 focus:border-indigo-500 outline-none resize-none mb-3"
          rows="2"
        />
        <div className="flex gap-2 mb-3">
          <input 
            value={editAssignedName}
            onChange={(e) => setEditAssignedName(e.target.value)}
            className="w-1/3 text-sm text-gray-600 border border-gray-200 rounded p-2 focus:border-indigo-500 outline-none"
            placeholder="Assignee Name"
          />
          <input 
            type="email"
            value={editAssignedEmail}
            onChange={(e) => setEditAssignedEmail(e.target.value)}
            className="w-1/3 text-sm text-gray-600 border border-gray-200 rounded p-2 focus:border-indigo-500 outline-none"
            placeholder="Assignee Email"
          />
          <input 
            type="number"
            min="0"
            max="100"
            value={editProgress}
            onChange={(e) => setEditProgress(e.target.value)}
            className="w-1/3 text-sm text-gray-600 border border-gray-200 rounded p-2 focus:border-indigo-500 outline-none"
            placeholder="Progress %"
          />
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={() => setIsEditing(false)} className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
          <button onClick={handleUpdate} className="px-3 py-1 text-sm text-white bg-indigo-600 hover:bg-indigo-700 rounded shadow-sm">Save</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white p-4 rounded-lg shadow-sm border mb-3 flex items-start gap-3 transition-all ${task.status === 'Completed' ? 'border-green-200 bg-green-50/30' : 'border-gray-200 hover:border-indigo-300'}`}>
      <button onClick={toggleStatus} className="mt-1 flex-shrink-0 focus:outline-none" title="Click to change status">
        <StatusIcon />
      </button>
      
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h3 className={`font-medium ${task.status === 'Completed' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
            {task.title}
          </h3>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[task.status]}`}>
            {task.status}
          </span>
        </div>
        <p className={`text-sm mb-2 ${task.status === 'Completed' ? 'text-gray-400' : 'text-gray-600'}`}>
          {task.description}
        </p>

        <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
          {(task.assignedName || task.assignedEmail) && (
            <div className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              <span>{task.assignedName || 'Assignee'} {task.assignedEmail ? `(${task.assignedEmail})` : ''}</span>
            </div>
          )}
          <div className="flex items-center gap-1 flex-grow">
            <Activity className="w-3.5 h-3.5" />
            <div className="w-24 bg-gray-200 rounded-full h-1.5 ml-1">
              <div 
                className="bg-indigo-600 h-1.5 rounded-full" 
                style={{ width: `${task.progress || 0}%` }}
              ></div>
            </div>
            <span className="ml-1">{task.progress || 0}%</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col gap-2 ml-2">
        <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-indigo-600 transition-colors">
          <Edit2 className="w-4 h-4" />
        </button>
        <button onClick={() => deleteTask(task.id)} className="text-gray-400 hover:text-red-600 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
