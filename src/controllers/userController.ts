import { Request, Response } from 'express';
import { userService } from '../services/userService';

export class UserController {
  public async register(req: Request, res: Response): Promise<void> {
    try {
      const { email, password, fullName, phone } = req.body;

      if (!email || !password || !fullName) {
        res.status(400).json({ message: 'Email, password and full name are required' });
        return;
      }

      // Check if user already exists
      const existingUser = await userService.getUserByEmail(email);
      if (existingUser) {
        res.status(400).json({ message: 'Email already registered' });
        return;
      }

      const newUser = await userService.createUser({ 
        email, 
        password, 
        fullName, 
        phone 
      });

      // Remove password before sending response (though it's already marked as select:false)
      const { password: _, ...userWithoutPassword } = newUser;
      
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: 'Error registering user', error });
    }
  }

  public async getAll(req: Request, res: Response): Promise<void> {
    const users = await userService.getAllUsers();
    res.json(users);
  }

  public async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ message: 'Email and password are required' });
        return;
      }

      const result = await userService.login(email, password);

      if (!result) {
        res.status(401).json({ message: 'Invalid credentials' });
        return;
      }

      res.json(result);
    } catch (error) {
      res.status(500).json({ message: 'Error logging in', error });
    }
  }
}

export const userController = new UserController();
