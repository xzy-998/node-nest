import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { user, userSchema } from './user_copy.outside'

@Module({
  imports: [],
})
export class UserCopyModule {}
