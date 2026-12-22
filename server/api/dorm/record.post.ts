import { dormRecords } from '../../database/schema'
import { db } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // บันทึกข้อมูลลงตาราง dorm_records
  const [result] = await db.insert(dormRecords).values({
    memberId: body.memberId,
    roomNumber: body.roomNumber,
    fullName: body.fullName,
    userType: body.userType,
    title: body.title,
    detail: body.detail,
  })

  return {
    status: result.affectedRows > 0,
    data: result.insertId,
  }
})
