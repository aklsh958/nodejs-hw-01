import fs from "fs/promises";
import { PATH_DB } from "../constants/contacts.js";

export async function readContacts() {
  try {
    const data = await fs.readFile(PATH_DB, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}