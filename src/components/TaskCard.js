import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import Timer from './Timer';
import { Calendar, Star } from 'lucide-react';

const TaskCard = ({ task, index, onTimeUpdate, onToggleToday, onSchedule }) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="task-card"
        >
          <h4>{task.title}</h4>
          <p>{task.description}</p>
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
      )}
    </Draggable>
  );
};

export default TaskCard;
