import { dynamodb } from '../config/aws';

const PROJECTS_TABLE = 'todo-projects';
const TASKS_TABLE = 'todo-tasks';

export const projectService = {
  async getAll() {
    const params = { TableName: PROJECTS_TABLE };
    const result = await dynamodb.scan(params).promise();
    return result.Items;
  },

  async create(project) {
    const params = {
      TableName: PROJECTS_TABLE,
      Item: { ...project, id: Date.now().toString(), createdAt: new Date().toISOString() }
    };
    await dynamodb.put(params).promise();
    return params.Item;
  }
};

export const taskService = {
  async getByProject(projectId) {
    const params = {
      TableName: TASKS_TABLE,
      FilterExpression: 'projectId = :projectId',
      ExpressionAttributeValues: { ':projectId': projectId }
    };
    const result = await dynamodb.scan(params).promise();
    return result.Items;
  },

  async getAllTasks() {
    const params = { TableName: TASKS_TABLE };
    const result = await dynamodb.scan(params).promise();
    return result.Items;
  },

  async getTodayTasks() {
    const today = new Date().toISOString().split('T')[0];
    const params = {
      TableName: TASKS_TABLE,
      FilterExpression: 'isToday = :isToday OR scheduledDate = :today',
      ExpressionAttributeValues: { 
        ':isToday': true,
        ':today': today
      }
    };
    const result = await dynamodb.scan(params).promise();
    return result.Items;
  },

  async create(task) {
    const params = {
      TableName: TASKS_TABLE,
      Item: {
        ...task,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        timeSpent: 0,
        status: 'todo'
      }
    };
    await dynamodb.put(params).promise();
    return params.Item;
  },

  async update(taskId, updates) {
    const updateExpressions = [];
    const attributeValues = {};
    const attributeNames = {};

    if (updates.status !== undefined) {
      updateExpressions.push('#status = :status');
      attributeNames['#status'] = 'status';
      attributeValues[':status'] = updates.status;
    }
    if (updates.timeSpent !== undefined) {
      updateExpressions.push('timeSpent = :timeSpent');
      attributeValues[':timeSpent'] = updates.timeSpent;
    }
    if (updates.scheduledDate !== undefined) {
      updateExpressions.push('scheduledDate = :scheduledDate');
      attributeValues[':scheduledDate'] = updates.scheduledDate;
    }
    if (updates.isToday !== undefined) {
      updateExpressions.push('isToday = :isToday');
      attributeValues[':isToday'] = updates.isToday;
    }

    const params = {
      TableName: TASKS_TABLE,
      Key: { id: taskId },
      UpdateExpression: 'SET ' + updateExpressions.join(', '),
      ExpressionAttributeValues: attributeValues
    };

    if (Object.keys(attributeNames).length > 0) {
      params.ExpressionAttributeNames = attributeNames;
    }

    await dynamodb.update(params).promise();
  }
};
