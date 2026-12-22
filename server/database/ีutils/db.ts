import {drizzle} from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as schema from '../database/schema'

const poolConnecction = mysql.createPool({
    uri : useRuntimeConfig().databaseUrl,
    connectionLimit : 10
})

export const db = drizzle(poolConnecction, {schema,mode:
    'default'
});