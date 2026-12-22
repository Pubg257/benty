import { users } from "../database/schema"
import { db } from "../utils/db"

export default defineEventHandler(async (event) => {
    try {
        const body = await readBody(event)
        const [result] = await db.insert(users).values({
            usersName: body.usersName,
            usersPassword: body.usersPassword ?? "",
            usersFullName: body.usersFullName ?? "",
            usersEmail: body.usersEmail ?? "",
        })
        return {
            status: result.affectedRows > 0,
            data: result.insertId,
        }
    } catch (error: any) {
        return {
            status: false,
            message: error?.message || "ไม่สามารถเพิ่มข้อมูลได้",
        }
    }
})
