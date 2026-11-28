import { relations } from "drizzle-orm";
import { pgTable, bigint, text, varchar, date, numeric, primaryKey } from "drizzle-orm/pg-core";

/* Define Table */
export const Works = pgTable('Works', {
  id: bigint('id', {mode: 'number'})
    .primaryKey()
    .generatedAlwaysAsIdentity(),
  title: varchar('title', {length: 255}).notNull(),
  coverUrl: text('cover_url').notNull(),
  thumbnailUrl: text('thumbnail_url').notNull(),
  serializationStart: date('serialization_start'),
  serializationEnd: date('serialization_end'),
  score: numeric('score', {
    precision: 3,
    scale: 2,
    mode: 'number'
  })
});

export const Authors = pgTable('Authors', {
  id: bigint('id', {mode: 'number'})
    .primaryKey()
    .generatedAlwaysAsIdentity(),
  name: varchar('name', {length: 255}).notNull(),
})

export const WorkAuthors = pgTable('WorkAuthors', {
    workId: bigint('work_id', {mode: 'number'})
      .notNull()
      .references(() => Works.id, {onDelete: 'cascade'}),
    authorId: bigint('author_id', {mode: 'number'})
      .notNull()
      .references(() => Authors.id, {onDelete: 'cascade'}),
    role: varchar('role', {length: 50})
  },
  (t) => [primaryKey({ columns: [t.workId, t.authorId] })]
);

/* Define Relations */
