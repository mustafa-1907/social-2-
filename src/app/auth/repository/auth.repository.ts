import { User } from '../../user/model/user.model'
import type { RegisterDTO } from '../dto/auth.dto'
export class AuthRepository {

  async createUser(userData: RegisterDTO) {
    return await User.create(userData)
  }

  async findUserByEmail(email: string) {
    return User.findOne({ email: email })
  };

  async findUserByEmailWithPassword(email: string) {
    return User.findOne({ email }).select('+password')
  }
}


export const authRepository = new AuthRepository()