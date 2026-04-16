import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Task } from '../entities/Task.entity';
import { User } from '../entities/User.entity';
import * as dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'task_db',
  synchronize: true, // Auto-create table (disable in production)
  logging: true,
  entities: [Task,User],
  subscribers: [],
  migrations: [],
});
