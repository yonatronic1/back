const db = require('./db');

class Tutor {
  static async all() {
    const result = await db.query('SELECT * FROM tutors ORDER BY id ASC');
    return result.rows;
  }

  static async findById(id) {
    const result = await db.query('SELECT * FROM tutors WHERE id=$1', [id]);
    return result.rows[0];
  }

  static async create(name, subject, bio) {
    const result = await db.query(
      'INSERT INTO tutors(name, subject, bio) VALUES($1, $2, $3) RETURNING *',
      [name, subject, bio]
    );
    return result.rows[0];
  }
}

module.exports = Tutor;
