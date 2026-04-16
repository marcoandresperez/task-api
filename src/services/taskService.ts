import { AppDataSource } from '../config/data-source';
import { Task } from '../entities/Task.entity';

export class TaskService {
  private taskRepository = AppDataSource.getRepository(Task);

  public async getAllTasks(): Promise<Task[]> {
    return await this.taskRepository.find();
  }

  public async getTaskById(id: string): Promise<Task | null> {
    return await this.taskRepository.findOneBy({ id });
  }

  public async createTask(taskData: Partial<Task>): Promise<Task> {
    const newTask = this.taskRepository.create(taskData);
    return await this.taskRepository.save(newTask);
  }

  public async deleteTask(id: string): Promise<boolean> {
    const result = await this.taskRepository.delete(id);
    return result.affected !== 0;
  }

  public async updateTask(id: string, taskData: Partial<Task>): Promise<Task | null> {
    const task = await this.getTaskById(id);
    if (!task) return null;

    // Actualizamos los campos recibidos
    this.taskRepository.merge(task, taskData);
    return await this.taskRepository.save(task);
  }
}

export const taskService = new TaskService();
