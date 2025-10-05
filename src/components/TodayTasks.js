import React from 'react';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import Timer from './Timer';
import TaskCard from './TaskCard';
import { Star, Calendar } from 'lucide-react';

const TodayTasks = ({ tasks, projects, viewMode, onTimeUpdate, onToggleToday, onSchedule, onStatusChange, onDragEnd }) => {
  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown';
  };

  if (viewMode === 'kanban') {
    const columns = {
      todo: tasks.filter(t => t.status === 'todo'),
      inProgress: tasks.filter(t => t.status === 'inProgress'),
      done: tasks.filter(t => t.status === 'done')
    };

    return (
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="kanban-board">
          {Object.entries(columns).map(([columnId, columnTasks]) => (
            <div key={columnId} className="kanban-column">
              <h3>{columnId.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</h3>
              <Droppable droppableId={columnId}>
                {(provided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="task-list"
                  >
                    {columnTasks.map((task, index) => (
                      <div key={task.id} className="task-card">
                        <h4>{task.title}</h4>
                        <p>{task.description}</p>
                        <span className="project-badge">{getProjectName(task.projectId)}</span>
                        <Timer task={task} onTimeUpdate={onTimeUpdate} />
                        <div className="task-actions">
                          <button 
                            onClick={() => onToggleToday(task.id, !task.isToday)}
                            className={task.isToday ? 'active' : ''}
                          >
                            <Star size={16} />
                          </button>
                          <button onClick={() => onSchedule(task.id)}>
                            <Calendar size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    );
  }

  return (
    <div className="list-view">
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Project</th>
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
              <td>{getProjectName(task.projectId)}</td>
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

export default TodayTasks;
