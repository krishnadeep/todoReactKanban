import React, { useState, useEffect } from 'react';
import { projectService, taskService } from './services/dynamodb';
import KanbanView from './components/KanbanView';
import ListView from './components/ListView';
import TodayTasks from './components/TodayTasks';
import CalendarView from './components/CalendarView';
import ReportsView from './components/ReportsView';
import { Grid, List, Plus, Calendar, CalendarDays, BarChart3 } from 'lucide-react';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [todayTasks, setTodayTasks] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [viewMode, setViewMode] = useState('kanban');
  const [calendarMode, setCalendarMode] = useState('month');
  const [reportMode, setReportMode] = useState('month');
  const [showTodayView, setShowTodayView] = useState(false);
  const [showCalendarView, setShowCalendarView] = useState(false);
  const [showReportsView, setShowReportsView] = useState(false);
  const [showNewProject, setShowNewProject] = useState(false);
  const [showNewTask, setShowNewTask] = useState(false);

  useEffect(() => {
    loadProjects();
    loadTodayTasks();
    loadAllTasks();
  }, []);

  useEffect(() => {
    if (selectedProject) {
      loadTasks(selectedProject.id);
    }
  }, [selectedProject]);

  const loadAllTasks = async () => {
    try {
      const data = await taskService.getAllTasks();
      setAllTasks(data);
    } catch (error) {
      console.error('Error loading all tasks:', error);
    }
  };

  const loadTodayTasks = async () => {
    try {
      const data = await taskService.getTodayTasks();
      setTodayTasks(data);
    } catch (error) {
      console.error('Error loading today tasks:', error);
    }
  };

  const loadProjects = async () => {
    try {
      const data = await projectService.getAll();
      setProjects(data);
      if (data.length > 0 && !selectedProject) {
        setSelectedProject(data[0]);
      }
    } catch (error) {
      console.error('Error loading projects:', error);
    }
  };

  const loadTasks = async (projectId) => {
    try {
      const data = await taskService.getByProject(projectId);
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const createProject = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const project = await projectService.create({
      name: formData.get('name'),
      description: formData.get('description')
    });
    setProjects([...projects, project]);
    setShowNewProject(false);
  };

  const createTask = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const task = await taskService.create({
      title: formData.get('title'),
      description: formData.get('description'),
      projectId: selectedProject.id
    });
    setTasks([...tasks, task]);
    setShowNewTask(false);
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    
    const taskId = result.draggableId;
    const newStatus = result.destination.droppableId;
    
    await taskService.update(taskId, { status: newStatus });
    loadTasks(selectedProject.id);
  };

  const handleTimeUpdate = async (taskId, newTime) => {
    await taskService.update(taskId, { timeSpent: newTime });
    loadTasks(selectedProject?.id);
    loadTodayTasks();
    loadAllTasks();
  };

  const handleToggleToday = async (taskId, isToday) => {
    await taskService.update(taskId, { isToday });
    loadTasks(selectedProject?.id);
    loadTodayTasks();
    loadAllTasks();
  };

  const handleSchedule = async (taskId) => {
    const date = prompt('Enter date (YYYY-MM-DD):');
    if (date) {
      await taskService.update(taskId, { scheduledDate: date });
      loadTasks(selectedProject?.id);
      loadTodayTasks();
      loadAllTasks();
    }
  };

  const handleStatusChange = async (taskId, status) => {
    await taskService.update(taskId, { status });
    loadTasks(selectedProject?.id);
    loadTodayTasks();
    loadAllTasks();
  };

  return (
    <div className="app">
      <header>
        <h1>Todo App</h1>
        <div className="view-toggle">
          <button 
            onClick={() => {setShowTodayView(true); setShowCalendarView(false); setShowReportsView(false); setSelectedProject(null);}}
            className={showTodayView ? 'active' : ''}
          >
            <Calendar size={20} />
          </button>
          <button 
            onClick={() => {setShowCalendarView(true); setShowTodayView(false); setShowReportsView(false); setSelectedProject(null);}}
            className={showCalendarView ? 'active' : ''}
          >
            <CalendarDays size={20} />
          </button>
          <button 
            onClick={() => {setShowReportsView(true); setShowTodayView(false); setShowCalendarView(false); setSelectedProject(null);}}
            className={showReportsView ? 'active' : ''}
          >
            <BarChart3 size={20} />
          </button>
          <button 
            onClick={() => setViewMode('kanban')}
            className={viewMode === 'kanban' && !showTodayView && !showCalendarView && !showReportsView ? 'active' : ''}
          >
            <Grid size={20} />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={viewMode === 'list' && !showTodayView && !showCalendarView && !showReportsView ? 'active' : ''}
          >
            <List size={20} />
          </button>
        </div>
        
        {showCalendarView && (
          <div className="calendar-mode-toggle">
            <button 
              onClick={() => setCalendarMode('day')}
              className={calendarMode === 'day' ? 'active' : ''}
            >
              Day
            </button>
            <button 
              onClick={() => setCalendarMode('week')}
              className={calendarMode === 'week' ? 'active' : ''}
            >
              Week
            </button>
            <button 
              onClick={() => setCalendarMode('month')}
              className={calendarMode === 'month' ? 'active' : ''}
            >
              Month
            </button>
          </div>
        )}

        {showReportsView && (
          <div className="calendar-mode-toggle">
            <button 
              onClick={() => setReportMode('day')}
              className={reportMode === 'day' ? 'active' : ''}
            >
              Day
            </button>
            <button 
              onClick={() => setReportMode('week')}
              className={reportMode === 'week' ? 'active' : ''}
            >
              Week
            </button>
            <button 
              onClick={() => setReportMode('month')}
              className={reportMode === 'month' ? 'active' : ''}
            >
              Month
            </button>
            <button 
              onClick={() => setReportMode('year')}
              className={reportMode === 'year' ? 'active' : ''}
            >
              Year
            </button>
          </div>
        )}
      </header>

      <div className="sidebar">        
        <div className="projects">
          <div className="section-header">
            <h3>Projects</h3>
            <button onClick={() => setShowNewProject(true)}>
              <Plus size={16} />
            </button>
          </div>
          {projects.map(project => (
            <div 
              key={project.id}
              className={`project-item ${selectedProject?.id === project.id ? 'active' : ''}`}
              onClick={() => {setSelectedProject(project); setShowTodayView(false); setShowCalendarView(false); setShowReportsView(false);}}
            >
              {project.name}
            </div>
          ))}
        </div>
      </div>

      <main>
        {showReportsView ? (
          <>
            <div className="project-header">
              <h2>Reports</h2>
            </div>
            <ReportsView 
              tasks={allTasks}
              projects={projects}
              reportMode={reportMode}
            />
          </>
        ) : showCalendarView ? (
          <>
            <div className="project-header">
              <h2>Calendar View</h2>
            </div>
            <CalendarView 
              tasks={allTasks}
              projects={projects}
              calendarMode={calendarMode}
              onTimeUpdate={handleTimeUpdate}
              onToggleToday={handleToggleToday}
              onSchedule={handleSchedule}
              onStatusChange={handleStatusChange}
            />
          </>
        ) : showTodayView ? (
          <>
            <div className="project-header">
              <h2>Today's Tasks</h2>
            </div>
            <TodayTasks 
              tasks={todayTasks}
              projects={projects}
              viewMode={viewMode}
              onTimeUpdate={handleTimeUpdate}
              onToggleToday={handleToggleToday}
              onSchedule={handleSchedule}
              onStatusChange={handleStatusChange}
              onDragEnd={handleDragEnd}
            />
          </>
        ) : selectedProject ? (
          <>
            <div className="project-header">
              <h2>{selectedProject.name}</h2>
              <button onClick={() => setShowNewTask(true)}>
                <Plus size={16} /> Add Task
              </button>
            </div>

            {viewMode === 'kanban' ? (
              <KanbanView
                tasks={tasks}
                onDragEnd={handleDragEnd}
                onTimeUpdate={handleTimeUpdate}
                onToggleToday={handleToggleToday}
                onSchedule={handleSchedule}
              />
            ) : (
              <ListView
                tasks={tasks}
                onTimeUpdate={handleTimeUpdate}
                onToggleToday={handleToggleToday}
                onSchedule={handleSchedule}
                onStatusChange={handleStatusChange}
              />
            )}
          </>
        ) : (
          <div className="welcome">
            <h2>Select a project or view today's tasks</h2>
          </div>
        )}
      </main>

      {showNewProject && (
        <div className="modal">
          <form onSubmit={createProject}>
            <h3>New Project</h3>
            <input name="name" placeholder="Project name" required />
            <textarea name="description" placeholder="Description" />
            <div>
              <button type="submit">Create</button>
              <button type="button" onClick={() => setShowNewProject(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {showNewTask && (
        <div className="modal">
          <form onSubmit={createTask}>
            <h3>New Task</h3>
            <input name="title" placeholder="Task title" required />
            <textarea name="description" placeholder="Description" />
            <div>
              <button type="submit">Create</button>
              <button type="button" onClick={() => setShowNewTask(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
