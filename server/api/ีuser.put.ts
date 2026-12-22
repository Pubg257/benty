import { eq } from 'drizzle-orm'
import { users } from '../database/schema'
import { db } from '../utils/db'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const { usersId, createAt, ...updateData } = body
    const [result] = await db.update(users).set(updateData).where(eq(users.usersId, Number(usersId)))

    return {
        status: result.affectedRows > 0,
        data: result.affectedRows,
    }
})
