import Dexie from "dexie";
import type { User } from "../types/users.types";

export const db = new Dexie('database') as Dexie & { users: Dexie.Table<User, number> }
db.version(1).stores({
   users: "++id, username, email "
})