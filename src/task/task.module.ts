import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { UserModule } from 'src/user/user.module';
import { Anyway } from 'src/common/anyway';

@Module({
  imports: [UserModule],
  controllers: [TaskController], // define routes, 
  providers: [TaskService, Anyway], //capabilities
})
export class TaskModule {}

//Modules -> define accessibility