import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalendarView = ({ tasks, projects, calendarMode, onTimeUpdate, onToggleToday, onSchedule, onStatusChange }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown';
  };

  const getTasksForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return tasks.filter(task => task.scheduledDate === dateStr);
  };

  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (calendarMode === 'day') {
      newDate.setDate(newDate.getDate() + direction);
    } else if (calendarMode === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else {
      newDate.setMonth(newDate.getMonth() + direction);
    }
    setCurrentDate(newDate);
  };

  const renderDayView = () => {
    const dayTasks = getTasksForDate(currentDate);
    
    return (
      <div className="calendar-day-view">
        <div className="calendar-header">
          <button onClick={() => navigateDate(-1)}><ChevronLeft size={20} /></button>
          <h3>{currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
          <button onClick={() => navigateDate(1)}><ChevronRight size={20} /></button>
        </div>
        <div className="day-tasks">
          {dayTasks.length === 0 ? (
            <p>No tasks scheduled for this day</p>
          ) : (
            dayTasks.map(task => (
              <div key={task.id} className="calendar-task-item">
                <h4>{task.title}</h4>
                <p>{task.description}</p>
                <span className="project-badge">{getProjectName(task.projectId)}</span>
                <select value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)}>
                  <option value="todo">To Do</option>
                  <option value="inProgress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      weekDays.push(day);
    }

    return (
      <div className="calendar-week-view">
        <div className="calendar-header">
          <button onClick={() => navigateDate(-1)}><ChevronLeft size={20} /></button>
          <h3>Week of {startOfWeek.toLocaleDateString()}</h3>
          <button onClick={() => navigateDate(1)}><ChevronRight size={20} /></button>
        </div>
        <div className="week-grid">
          {weekDays.map(day => (
            <div key={day.toISOString()} className="week-day">
              <div className="day-header">
                <span className="day-name">{day.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <span className="day-number">{day.getDate()}</span>
              </div>
              <div className="day-tasks">
                {getTasksForDate(day).map(task => (
                  <div key={task.id} className="week-task-item">
                    <span className="task-title">{task.title}</span>
                    <span className="task-project">{getProjectName(task.projectId)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderMonthView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const current = new Date(startDate);
    
    while (current <= lastDay || current.getDay() !== 0) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return (
      <div className="calendar-month-view">
        <div className="calendar-header">
          <button onClick={() => navigateDate(-1)}><ChevronLeft size={20} /></button>
          <h3>{currentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</h3>
          <button onClick={() => navigateDate(1)}><ChevronRight size={20} /></button>
        </div>
        <div className="month-grid">
          <div className="weekday-headers">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="weekday-header">{day}</div>
            ))}
          </div>
          <div className="month-days">
            {days.map(day => {
              const dayTasks = getTasksForDate(day);
              const isCurrentMonth = day.getMonth() === month;
              
              return (
                <div key={day.toISOString()} className={`month-day ${!isCurrentMonth ? 'other-month' : ''}`}>
                  <span className="day-number">{day.getDate()}</span>
                  <div className="day-tasks">
                    {dayTasks.slice(0, 3).map(task => (
                      <div key={task.id} className="month-task-item">
                        <span className="task-dot" style={{backgroundColor: task.status === 'done' ? '#28a745' : task.status === 'inProgress' ? '#ffc107' : '#6c757d'}}></span>
                        <span className="task-title">{task.title}</span>
                      </div>
                    ))}
                    {dayTasks.length > 3 && (
                      <div className="more-tasks">+{dayTasks.length - 3} more</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="calendar-view">
      {calendarMode === 'day' && renderDayView()}
      {calendarMode === 'week' && renderWeekView()}
      {calendarMode === 'month' && renderMonthView()}
    </div>
  );
};

export default CalendarView;
