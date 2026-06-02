import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { adventurers } from '../db/schema.js';

// TODO: QUESTION 1 Model
export const create = async (data) => {
    const rows = await db
        .insert(adventurers)
        .values(data)
        .returning();

    return rows[0];
};

// TODO: QUESTION 2 Model
export const remove = async (id) => {
    const rows = await db.delete(adventurers)
        .where(eq(adventurers.adventurer_id, id)).returning();
    return rows[0];
};
// 
// TODO: QUESTION 3 Model
export const update = async (id, data) => {
    const rows = await db.update(adventurers)
        .set(data)
        .where(eq(adventurers.adventurer_id, id))
        .returning()
    return rows[0]
}
// TODO: QUESTION 5 Model
export const clear = async(id, data) => {
    
}