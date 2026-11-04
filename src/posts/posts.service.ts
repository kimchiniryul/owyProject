import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class PostsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const [rows] = await this.db.getPool().query('SELECT * FROM posts');
    return rows;
  }

  async findOne(id: number) {
    const [rows]: any = await this.db.getPool().query('SELECT * FROM posts WHERE id = ?', [id]);
    return rows[0] || null;
  }

  async create(title: string, content: string, userId: number) {
    const [result]: any = await this.db
      .getPool()
      .query('INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)', [title, content, userId]);
    return { id: result.insertId, title, content, userId };
  }

  async update(id: number, title?: string, content?: string) {
    await this.db
      .getPool()
      .query('UPDATE posts SET title = COALESCE(?, title), content = COALESCE(?, content) WHERE id = ?', [
        title,
        content,
        id,
      ]);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.db.getPool().query('DELETE FROM posts WHERE id = ?', [id]);
    return { message: `Post with ID ${id} deleted successfully` };
  }
}