

import { eq } from "drizzle-orm";
import { users } from "../database/schema";
import { db } from "../utils/db";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  let allUsers = [];

  if (query.fn == "getById") {
    allUsers = await db.select().from(users).where(eq(users.usersId, Number(query.usersId ?? query.userId)));
  } else {
    allUsers = await db.select().from(users);
  }

  return {
    status: allUsers.length > 0,
    data: allUsers,
  };
});