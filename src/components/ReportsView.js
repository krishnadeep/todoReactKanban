import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ReportsView = ({ tasks, projects, reportMode }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown';
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (reportMode === 'day') {
      newDate.setDate(newDate.getDate() + direction);
    } else if (reportMode === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else if (reportMode === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    } else {
      newDate.setFullYear(newDate.getFullYear() + direction);
    }
    setCurrentDate(newDate);
  };

  const getTasksInPeriod = () => {
    const now = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const date = currentDate.getDate();

    return tasks.filter(task => {
      if (!task.createdAt) return false;
      const taskDate = new Date(task.createdAt);
      
      if (reportMode === 'day') {
        return taskDate.toDateString() === currentDate.toDateString();
      } else if (reportMode === 'week') {
        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        return taskDate >= startOfWeek && taskDate <= endOfWeek;
      } else if (reportMode === 'month') {
        return taskDate.getFullYear() === year && taskDate.getMonth() === month;
      } else {
        return taskDate.getFullYear() === year;
      }
    });
  };

  const getTimeByProject = () => {
    const tasksInPeriod = getTasksInPeriod();
    const projectTime = {};
    
    tasksInPeriod.forEach(task => {
      const projectId = task.projectId;
      const projectName = getProjectName(projectId);
      if (!projectTime[projectName]) {
        projectTime[projectName] = 0;
      }
      projectTime[projectName] += task.timeSpent || 0;
    });

    return Object.entries(projectTime).sort((a, b) => b[1] - a[1]);
  };

  const getTotalTime = () => {
    const tasksInPeriod = getTasksInPeriod();
    return tasksInPeriod.reduce((total, task) => total + (task.timeSpent || 0), 0);
  };

  const getTaskCount = () => {
    return getTasksInPeriod().length;
  };

  const getCompletedTasks = () => {
    return getTasksInPeriod().filter(task => task.status === 'done').length;
  };

  const getPeriodLabel = () => {
    if (reportMode === 'day') {
      return currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    } else if (reportMode === 'week') {
      const startOfWeek = new Date(currentDate);
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
      return `Week of ${startOfWeek.toLocaleDateString()}`;
    } else if (reportMode === 'month') {
      return currentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    } else {
      return currentDate.getFullYear().toString();
    }
  };

  const projectTimeData = getTimeByProject();
  const totalTime = getTotalTime();
  const taskCount = getTaskCount();
  const completedTasks = getCompletedTasks();

  return (
    <div className="reports-view">
      <div className="reports-header">
        <button onClick={() => navigateDate(-1)}><ChevronLeft size={20} /></button>
        <h3>{getPeriodLabel()}</h3>
        <button onClick={() => navigateDate(1)}><ChevronRight size={20} /></button>
      </div>

      <div className="reports-summary">
        <div className="summary-card">
          <h4>Total Time</h4>
          <p className="summary-value">{formatTime(totalTime)}</p>
        </div>
        <div className="summary-card">
          <h4>Tasks Created</h4>
          <p className="summary-value">{taskCount}</p>
        </div>
        <div className="summary-card">
          <h4>Tasks Completed</h4>
          <p className="summary-value">{completedTasks}</p>
        </div>
        <div className="summary-card">
          <h4>Completion Rate</h4>
          <p className="summary-value">{taskCount > 0 ? Math.round((completedTasks / taskCount) * 100) : 0}%</p>
        </div>
      </div>

      <div className="time-by-project">
        <h4>Time by Project</h4>
        {projectTimeData.length === 0 ? (
          <p className="no-data">No time tracked in this period</p>
        ) : (
          <div className="project-time-list">
            {projectTimeData.map(([projectName, timeSpent]) => (
              <div key={projectName} className="project-time-item">
                <div className="project-info">
                  <span className="project-name">{projectName}</span>
                  <span className="time-spent">{formatTime(timeSpent)}</span>
                </div>
                <div className="time-bar">
                  <div 
                    className="time-fill" 
                    style={{ width: `${(timeSpent / totalTime) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsView;
