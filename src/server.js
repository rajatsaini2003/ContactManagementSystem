const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const correlator = require('express-correlation-id');
const cookieParser = require('cookie-parser');
const routes = require('./routes/index')
const { getSequelizeInstance } = require('./database/databaseConnection');
const GlobalErrorHandlerMiddleware = require('./middleware/globalErrorHandlerMiddleware')
const errorHandler  = new GlobalErrorHandlerMiddleware();
const logger = require('./logger');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger/index')
const requestLogger = require('./middleware/morgan');
//require('./jobs/databaseBackup')

const app = express();


// Correlation Id middleware
app.use(correlator())

// Cookie Parser
app.use(cookieParser());

// Body Parser
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// Request logger
app.use(requestLogger);

// swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// routes
app.use('/contact-management/', routes);

// Error Handler Middleware
app.use(errorHandler .handle);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await getSequelizeInstance().authenticate();
    logger.info('Connection has been established successfully.');

    app.listen(PORT, () => {
      logger.info(`Server running at : ${PORT}`);
    });
  } catch (error) {
    logger.error(`Unable to connect to the database: ${error.message}`);
    process.exit(1);
  }
};

startServer();
