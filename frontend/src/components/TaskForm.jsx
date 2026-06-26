import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { Plus } from 'lucide-react';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedName, setAssignedName] = useState('');
  const [assignedEmail, setAssignedEmail] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    addTask({
      title,
      description,
      status: 'Pending',
      assignedName: assignedName.trim() || null,
      assignedEmail: assignedEmail.trim() || null,
      progress: 0
    });
    
    setTitle('');
    setDescription('');
    setAssignedName('');
    setAssignedEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-8">
      <h3 className="font-medium text-gray-900 mb-4">Create New Task</h3>
      <div className="space-y-4">
        <div>
          <input 
            type="text" 
            required
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task Title"
          />
        </div>
        <div>
          <textarea 
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task Description (Optional)"
            rows="2"
          />
        </div>
        <div className="flex gap-4">
          <input 
            type="text" 
            className="w-1/2 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            value={assignedName}
            onChange={(e) => setAssignedName(e.target.value)}
            placeholder="Assignee Name (Optional)"
          />
          <input 
            type="email" 
            className="w-1/2 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            value={assignedEmail}
            onChange={(e) => setAssignedEmail(e.target.value)}
            placeholder="Assignee Email (Optional)"
          />
        </div>
        <button 
          type="submit" 
          className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
