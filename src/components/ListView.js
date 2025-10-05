import React from 'react';
import Timer from './Timer';
import { Star, Calendar } from 'lucide-react';

const ListView = ({ tasks, onTimeUpdate, onToggleToday, onSchedule, onStatusChange }) => {
  return (
    <div className="list-view">
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>
                <div>
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>
                </div>
              </td>
              <td>
                <select 
                  value={task.status} 
                  onChange={(e) => onStatusChange(task.id, e.target.value)}
                >
                  <option value="todo">To Do</option>
                  <option value="inProgress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </td>
              <td>
                <Timer task={task} onTimeUpdate={onTimeUpdate} />
              </td>
              <td>
                <button 
                  onClick={() => onToggleToday(task.id, !task.isToday)}
                  className={task.isToday ? 'active' : ''}
                >
                  <Star size={16} />
                </button>
                <button onClick={() => onSchedule(task.id)}>
                  <Calendar size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListView;
