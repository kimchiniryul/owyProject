import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  async getAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @Post()
  async create(@Body() body: { title: string; content: string; userId: number }) {
    return this.postsService.create(body.title, body.content, body.userId);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: { title?: string; content?: string }) {
    return this.postsService.update(+id, body.title, body.content);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}