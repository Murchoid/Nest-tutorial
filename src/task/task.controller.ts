import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';


// /task
@Controller('task')
export class TaskController {
  constructor(
    private readonly taskService: TaskService

  ) {}

  @Post() // /task
  create(@Body() createTaskDto: CreateTaskDto) {//DRY Do Not Repeat Yourself

    return this.taskService.create(createTaskDto);
  }

  @Get() // /task
  findAll() {
    return this.taskService.findAll();
  }

  @Get(':id') // /task/1
  findOne(@Param('id') id: string) {
    return this.taskService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.taskService.update(+id, updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.taskService.remove(+id);
  }
}
