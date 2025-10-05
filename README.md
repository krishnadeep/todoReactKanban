# Todo App with Timer

A comprehensive React-based todo application with project management, time tracking, scheduling, and analytics powered by DynamoDB.

## Features

### **Project & Task Management**
- **Projects**: Organize tasks under projects with sidebar navigation
- **Task Creation**: Add tasks with title, description, and project assignment
- **Task Status**: Track progress with To Do, In Progress, and Done statuses
- **Drag & Drop**: Move tasks between status columns in Kanban view

### **Time Tracking**
- **Built-in Timer**: Start/pause/stop timer for each task
- **Time Accumulation**: Automatically tracks total time spent per task
- **Real-time Updates**: Timer updates every second with live display
- **Persistent Storage**: Time data saved to DynamoDB on timer stop

### **Multiple Views**
- **Kanban Board**: Visual drag-and-drop interface with status columns
- **List View**: Table format with status dropdowns and task details
- **Today's Tasks**: Dedicated view for tasks marked for today or scheduled for current date
- **Calendar View**: Day/week/month calendar showing scheduled tasks
- **Reports**: Analytics dashboard with time tracking insights

### **Task Scheduling & Organization**
- **Today Tasks**: Star button to mark tasks for today's focus
- **Date Scheduling**: Schedule tasks for specific dates with calendar picker
- **Cross-Project Today View**: See today's tasks from all projects in one place
- **Calendar Integration**: Visual calendar showing all scheduled tasks

### **Calendar Views**
- **Day View**: Detailed view of tasks for a specific day
- **Week View**: 7-day grid showing tasks across the week
- **Month View**: Full month calendar with task indicators and status colors
- **Navigation**: Arrow buttons to navigate between time periods

### **Reports & Analytics**
- **Time Reports**: View time spent by day, week, month, or year
- **Project Breakdown**: See time distribution across different projects
- **Summary Metrics**: Total time, task counts, completion rates
- **Visual Charts**: Progress bars showing relative time allocation
- **Period Navigation**: Navigate through different reporting periods

### **Data Storage**
- **DynamoDB Integration**: All data persisted in AWS DynamoDB
- **Real-time Sync**: Changes immediately saved and reflected across views
- **Scalable Storage**: Cloud-based storage with AWS infrastructure

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Configure AWS credentials:**
```bash
cp .env.example .env
# Edit .env with your AWS credentials:
# REACT_APP_AWS_ACCESS_KEY_ID=your_access_key
# REACT_APP_AWS_SECRET_ACCESS_KEY=your_secret_key
# REACT_APP_AWS_SESSION_TOKEN=your_session_token (if using temporary credentials)
```

3. **Create DynamoDB tables:**
```bash
node dynamodb-setup.js
```

4. **Start the application:**
```bash
npm start
```

## Usage Guide

### **Getting Started**
1. **Create Projects**: Click + button in sidebar to add new projects
2. **Add Tasks**: Select a project and click "Add Task" to create tasks
3. **Track Time**: Use play/pause/stop buttons on each task timer
4. **Organize Tasks**: Drag tasks between columns or use status dropdowns

### **View Navigation**
- **📅 Today**: View tasks marked for today or scheduled for current date
- **📆 Calendar**: Switch between day/week/month calendar views
- **📊 Reports**: Access time tracking analytics and insights
- **⊞ Kanban**: Visual board with drag-and-drop functionality
- **☰ List**: Table view with detailed task information

### **Task Management**
- **⭐ Star Tasks**: Mark important tasks for today's focus
- **📅 Schedule**: Set specific dates for task completion
- **⏱️ Timer**: Track time spent on each task accurately
- **🏷️ Status**: Update progress through To Do → In Progress → Done

### **Reports Features**
- **Time Analysis**: See total time spent across different periods
- **Project Insights**: Understand time allocation per project
- **Productivity Metrics**: Track task creation and completion rates
- **Visual Analytics**: Progress bars and summary cards for quick insights

## Technical Stack

- **Frontend**: React 18 with functional components and hooks
- **Styling**: Custom CSS with responsive grid layouts
- **Drag & Drop**: React Beautiful DnD for Kanban functionality
- **Icons**: Lucide React for consistent iconography
- **Backend**: AWS DynamoDB for data persistence
- **State Management**: React useState and useEffect hooks

## AWS Requirements

- **DynamoDB Tables**: `todo-projects` and `todo-tasks`
- **IAM Permissions**: DynamoDB read/write access
- **AWS Credentials**: Access key, secret key, and optional session token
- **Region**: Configured for us-east-1 (customizable in aws.js)

## Project Structure

```
src/
├── components/
│   ├── CalendarView.js    # Calendar with day/week/month views
│   ├── KanbanView.js      # Drag-and-drop board interface
│   ├── ListView.js        # Table view with status controls
│   ├── ReportsView.js     # Analytics and time tracking reports
│   ├── TaskCard.js        # Individual task component
│   ├── Timer.js           # Time tracking component
│   └── TodayTasks.js      # Today's tasks view
├── services/
│   └── dynamodb.js        # DynamoDB service layer
├── config/
│   └── aws.js             # AWS configuration
├── App.js                 # Main application component
└── App.css                # Application styles
```
