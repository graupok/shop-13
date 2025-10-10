import { Controller, Get } from '@nestjs/common';
import { DATA_STORE, DataStore } from '../../persistence/data-store.js';
import { Inject } from '@nestjs/common';

@Controller('users')
export class UsersController {
  constructor(@Inject(DATA_STORE) private readonly db: DataStore) {}

  /**
   * Return all users. Intentionally simple read-only endpoint used by admin UI to
   * display user counts and basic listings.
   */
  @Get()
  async list() {
    const users = await this.db.all('users');
    return users || [];
  }
}
