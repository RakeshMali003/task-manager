import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useAuth } from '../context/AuthContext';
import { Filter } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks } = useTasks();
  const [filter, setFilter] = useState('All');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  // Calculate stats
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.filter(t => t.status === 'Pending').length;
  const inProgress = tasks.filter(t => t.status === 'In Progress').length;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Hello, {user?.email?.split('@')[0] || 'User'}! 👋</h1>
        <p className="text-gray-600">Here's a summary of your tasks for today.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <span className="text-sm font-medium text-gray-500 mb-1">Total Tasks</span>
          <span className="text-2xl font-bold text-gray-900">{total}</span>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <span className="text-sm font-medium text-amber-600 mb-1">In Progress</span>
          <span className="text-2xl font-bold text-amber-700">{inProgress}</span>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <span className="text-sm font-medium text-gray-500 mb-1">Pending</span>
          <span className="text-2xl font-bold text-gray-700">{pending}</span>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <span className="text-sm font-medium text-green-600 mb-1">Completed</span>
          <span className="text-2xl font-bold text-green-700">{completed}</span>
        </div>
      </div>

      <TaskForm />

      <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-4">
        <h2 className="text-lg font-semibold text-gray-900">Your Tasks</h2>
        
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select 
            className="text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 border p-1.5 outline-none bg-white text-gray-700"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <TaskList tasks={filteredTasks} />
    </div>
  );
};

export default Dashboard;
