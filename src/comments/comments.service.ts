import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class CommentsService {
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const [rows] = await this.db.getPool().query('SELECT * FROM comments');
    return rows;
  }

  async findOne(id: number) {
    const [rows]: any = await this.db.getPool().query('SELECT * FROM comments WHERE id = ?', [id]);
    return rows[0] || null;
  }

  async create(comment: string, postId: number, userId: number) {
    const [result]: any = await this.db
      .getPool()
      .query('INSERT INTO comments (comment, post_id, user_id) VALUES (?, ?, ?)', [comment, postId, userId]);
    return { id: result.insertId, comment, postId, userId };
  }

  async update(id: number, comment: string) {
    await this.db.getPool().query('UPDATE comments SET comment = ? WHERE id = ?', [comment, id]);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.db.getPool().query('DELETE FROM comments WHERE id = ?', [id]);
    return { message: `Comment with ID ${id} deleted successfully` };
  }
}