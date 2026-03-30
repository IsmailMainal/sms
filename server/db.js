/**
 * Database Configuration & Model Definitions
 * Uses Sequelize ORM for structured database interactions.
 */

const { Sequelize, DataTypes } = require('sequelize');
const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Sequelize Instance
 * Configured using environment variables for Host, Port, and Credentials.
 */
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    logging: false, // Set to console.log to see SQL queries in development
  }
);

/**
 * User Model
 * Defines the schema for application users.
 * Fields:
 * - email: Unique identifer, validated as email format.
 * - password: Bcrypt hashed string.
 * - otp: Temporary 6-digit verification code.
 * - otp_expiry: Timestamp for OTP validity.
 * - is_verified: Status flag for account activation.
 */
const User = sequelize.define('User', {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  otp: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  otp_expiry: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
  is_verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  timestamps: true, // Automatically manages createdAt and updatedAt
});

/**
 * Database Initialization
 * 1. Connects via raw MySQL to ensure the database schema exists.
 * 2. Authenticates the Sequelize session.
 * 3. Syncs models with the physical database.
 */
const initDB = async () => {
  try {
    // 1. Ensure Database Exists
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
    });
    
    // Create database if it doesn't already exist on the server
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    await connection.end();

    // 2. Initialize Sequelize
    await sequelize.authenticate();
    console.log(`Sequelize connected to ${process.env.DB_DIALECT.toUpperCase()} database: ${process.env.DB_NAME}.`);
    
    /**
     * sequelize.sync({ alter: true })
     * Automatically updates the table schema to match the model definition.
     * Note: Avoid 'force: true' in production as it drops all data!
     */
    await sequelize.sync({ alter: true });
    console.log('Database synchronized and tables ready.');
  } catch (error) {
    console.error('CRITICAL: Unable to connect to the database:', error.message);
  }
};

module.exports = { sequelize, User, initDB };

