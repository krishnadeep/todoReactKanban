require('dotenv').config();
const AWS = require('aws-sdk');

AWS.config.update({
  region: 'us-east-1',
  accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.REACT_APP_AWS_SECRET_ACCESS_KEY,
  sessionToken: process.env.REACT_APP_AWS_SESSION_TOKEN
});

const dynamodb = new AWS.DynamoDB();

const createTables = async () => {
  // Projects table
  const projectsParams = {
    TableName: 'todo-projects',
    KeySchema: [{ AttributeName: 'id', KeyType: 'HASH' }],
    AttributeDefinitions: [{ AttributeName: 'id', AttributeType: 'S' }],
    BillingMode: 'PAY_PER_REQUEST'
  };

  // Tasks table
  const tasksParams = {
    TableName: 'todo-tasks',
    KeySchema: [{ AttributeName: 'id', KeyType: 'HASH' }],
    AttributeDefinitions: [{ AttributeName: 'id', AttributeType: 'S' }],
    BillingMode: 'PAY_PER_REQUEST'
  };

  try {
    await dynamodb.createTable(projectsParams).promise();
    console.log('Projects table created');
    
    await dynamodb.createTable(tasksParams).promise();
    console.log('Tasks table created');
  } catch (error) {
    console.error('Error creating tables:', error);
  }
};

createTables();
