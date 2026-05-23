import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';

export const dispatchers = pgTable('dispatchers', {
  id: uuid('id').defaultRandom().primaryKey(),
  orderId: varchar('orderId').notNull(),
  customer_name: varchar('customer_name', { length: 100 }).notNull(),
  item: varchar('item', { length: 100 }).notNull(),
  riderStatus: varchar('rider_status', { length: 50 })
    .notNull()
    .default('dispatched'),
  createdAt: timestamp('createdAt').defaultNow(),
});

export type Dispatch = typeof dispatchers.$inferSelect;
export type NewDispatch = typeof dispatchers.$inferInsert;
