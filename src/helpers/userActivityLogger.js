const { QueryTypes } = require('sequelize');
const { getSequelizeInstance } = require('../database/databaseConnection');
const userQueries = require('../utilities/sqlQueries/userQueries');
const logger = require('../logger');

const sequelize = getSequelizeInstance();

const ACTION_TYPE_CONSTANTS = {
  LOGIN: 'login',
  LOGOUT: 'logout',
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  EXPORT: 'export',
  IMPORT: 'import',
  SETTINGS_CHANGE: 'settings_change'
};

async function userActivityLogger(
  userId, actionType,
  entityType = null, entityId = null,
  description = null, ipAddress = null
) {
  try {
    await sequelize.query(
      userQueries.INSERT_USER_ACTIVITY_LOG,
      {
        replacements: {
          userId,
          actionType,
          entityType,
          entityId,
          description,
          ipAddress
        },
        type: QueryTypes.INSERT
      }
    );
  } catch (error) {
    logger.error(
  `[UserActivityLogger] ${error.message}`,
  {
    stack: error.stack
  }
);


  }
}

module.exports = {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
};
