import { and, eq } from 'drizzle-orm'
import { dormMembers } from '../../database/schema'
import { db } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)


  const existing = await db.select().from(dormMembers).where(
    and(
      eq(dormMembers.userType, body.userType),
      eq(dormMembers.roomNumber, body.roomNumber),
      eq(dormMembers.phone, body.phone)
    )
  )

  if (existing.length > 0) {
    return { status: false, message: 'ห้องและเบอร์โทรนี้สมัครสมาชิกแล้ว' }
  }

  const [result] = await db.insert(dormMembers).values({
    userType: body.userType,
    fullName: body.fullName,
    roomNumber: body.roomNumber,
    phone: body.phone,
    idCardLast4: body.idCardLast4,
  })

  return {
    status: result.affectedRows > 0,
    data: result.insertId,
  }
})
