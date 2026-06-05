exports.up = (pgm) => {
  pgm.createTable('users', {
    id: { type: 'VARCHAR(50)', primaryKey: true },
    name: { type: 'VARCHAR(100)', notNull: true },
    email: { type: 'VARCHAR(100)', notNull: true, unique: true },
    password: { type: 'TEXT', notNull: true },
    role: { type: 'VARCHAR(20)', notNull: true, default: "'user'" },
    bio: { type: 'TEXT' },
    skills: { type: 'TEXT' },
    experience: { type: 'TEXT' },
    created_at: { type: 'TIMESTAMP', default: pgm.func('CURRENT_TIMESTAMP') },
    updated_at: { type: 'TIMESTAMP', default: pgm.func('CURRENT_TIMESTAMP') },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('users');
};