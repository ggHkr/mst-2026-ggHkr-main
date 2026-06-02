import { db } from '../db/connection.js';
import { dungeons } from '../db/schema.js';
import { eq, desc, sql } from 'drizzle-orm'

// TODO: QUESTION 4 Model
export const hardest = async () => {
    const sum = sql`${dungeons.chest_dexterity} + ${dungeons.orc_strength} + ${dungeons.portal_intelligence}`
    return await db.select().from(dungeons)
        .orderBy(desc(sum), dungeons.level_id)
        .limit(3)

}