import { eq } from 'drizzle-orm'
import { users } from '../database/schema'
import { db } from '../utils/db'

export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const body = await readBody(event).catch(() => null)
    const usersId = query.usersId ?? body?.usersId

    const [result] = await db.delete(users).where(eq(users.usersId, Number(usersId)))
    return {
        status: result.affectedRows > 0,
        Data: result.affectedRows,
    }
})
