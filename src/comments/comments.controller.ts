import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { CommentsService } from './comments.service';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  async getAll() {
    return this.commentsService.findAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.commentsService.findOne(+id);
  }

  @Post()
  async create(@Body() body: { comment: string; postId: number; userId: number }) {
    return this.commentsService.create(body.comment, body.postId, body.userId);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: { comment: string }) {
    return this.commentsService.update(+id, body.comment);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.commentsService.remove(+id);
  }
}