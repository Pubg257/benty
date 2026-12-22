import { and, eq } from 'drizzle-orm'
import { dormMembers } from '../../database/schema'
import { db } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // ค้นหาสมาชิกที่ข้อมูลตรงกันทั้ง 4 ช่อง
  const rows = await db.select().from(dormMembers).where(
    and(
      eq(dormMembers.userType, body.userType),
      eq(dormMembers.roomNumber, body.roomNumber),
      eq(dormMembers.phone, body.phone),
      eq(dormMembers.idCardLast4, body.idCardLast4)
    )
  )

  if (rows.length === 0) {
    return { status: false, message: 'ข้อมูลไม่ถูกต้อง หรือยังไม่ได้สมัครสมาชิก' }
  }

  return {
    status: true,
    data: rows[0],
  }
})
