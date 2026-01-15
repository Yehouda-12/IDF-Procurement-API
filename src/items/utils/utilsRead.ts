import path from "path";
import fs from "fs/promises";

export const __dirname = path.resolve();
export const ITEMS_PATH =
  process.env.STUDENTS_PATH || path.join(__dirname, "data", "itemsData.json");




const readFromFile = async (path) => {
  try {
    const students = JSON.parse(await fs.readFile(path, "utf-8"));
    return students;
  } catch (error) {
    return [];
  }
};

export async function readItems() {
  return await readFromFile(ITEMS_PATH);
}

export async function writeItems(users,itemsPath) {
  await fs.writeFile(itemsPath, JSON.stringify(users, null, 2), "utf-8");
}


