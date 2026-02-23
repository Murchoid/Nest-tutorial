import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UserService } from 'src/user/user.service';
import { Anyway } from 'src/common/anyway';

@Injectable()
export class TaskService {
  constructor(private readonly userService: UserService, private readonly anyway: Anyway) {}
  
  create(createTaskDto: CreateTaskDto) {
    return 'This action adds a new task';
    this.anyway.sayHello();
  }


  findAll() {
    return `This action returns all task`;
  }

  findOne(id: number) {
    return `This action returns a #${id} task`;
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    return `This action updates a #${id} task`;
  }

  remove(id: number) {
    return `This action removes a #${id} task`;
  }
}
