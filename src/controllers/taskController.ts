import { Request, Response } from 'express';
import { taskService } from '../services/taskService';

export class TaskController {
  public async getAll(req: Request, res: Response): Promise<void> {
    const tasks = await taskService.getAllTasks();
    res.json(tasks);
  }

  public async getById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const task = await taskService.getTaskById(id as string);
    if (!task) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }
    res.json(task);
  }

  public async create(req: Request, res: Response): Promise<void> {
    const { title, description, completed } = req.body;
    
    if (!title) {
      res.status(400).json({ message: 'Title is required' });
      return;
    }

    const newTask = await taskService.createTask({ title, description, completed: !!completed });
    res.status(201).json(newTask);
  }

  public async delete(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const success = await taskService.deleteTask(id as string);
    if (!success) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }
    res.status(204).send();
  }

  public async update(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const taskData = req.body;

    const updatedTask = await taskService.updateTask(id as string, taskData);

    if (!updatedTask) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    res.json(updatedTask);
  }
}

export const taskController = new TaskController();
