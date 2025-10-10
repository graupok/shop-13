import { Controller, Get, UseGuards } from '@nestjs/common';
import { DATA_STORE, DataStore } from '../../persistence/data-store.js';
import { Inject } from '@nestjs/common';
import { JwtGuard, PermissionsGuard, Permissions } from '../auth/guards.js';

@Controller('users')
@UseGuards(JwtGuard, PermissionsGuard)
export class UsersController {
  constructor(@Inject(DATA_STORE) private readonly db: DataStore) {}

  /**
   * Return all users. Protected: only accessible by authenticated admin users
   * or users with the 'users.read' permission.
   */
  @Get()
  @Permissions('users.read')
  async list() {
    const users = await this.db.all('users');
    return users || [];
  }
}
