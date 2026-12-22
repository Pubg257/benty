import { desc } from 'drizzle-orm'
import { dormRecords } from '../../database/schema'
import { db } from '../../utils/db'

export default defineEventHandler(async () => {
  const allRecords = await db.select().from(dormRecords).orderBy(desc(dormRecords.recordId))
  return {
    status: true,
    data: allRecords,
  }
})
