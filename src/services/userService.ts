import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User.entity';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class UserService {
  private userRepository = AppDataSource.getRepository(User);

  public async getAllUsers(): Promise<User[]> {
    return await this.userRepository.find();
  }

  public async createUser(userData: Partial<User>): Promise<User> {
    if (userData.password) {
      const salt = await bcrypt.genSalt(10);
      userData.password = await bcrypt.hash(userData.password, salt);
    }
    
    const newUser = this.userRepository.create(userData);
    return await this.userRepository.save(newUser);
  }

  public async getUserByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({ 
      where: { email },
      select: ['id', 'email', 'password', 'fullName', 'phone']
    });
  }

  public async login(email: string, password: string): Promise<{ user: User; token: string } | null> {
    const user = await this.getUserByEmail(email);
    
    if (!user) return null;

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return null;

    const secret = process.env.JWT_SECRET || 'fallback_secret';
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      secret,
      { expiresIn: '24h' }
    );

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword as User, token };
  }
}

export const userService = new UserService();
