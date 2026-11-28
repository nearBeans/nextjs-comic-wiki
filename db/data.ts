import { db } from './index';
import { Works, Authors } from './schema';

export const getAllWorks = async () => {
  return await db.select().from(Works);
}

export const getAllAuthors = async () => {
  return await db.select().from(Authors);
}