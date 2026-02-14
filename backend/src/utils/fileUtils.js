import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../../data');

/**
 * Ensure data directory exists
 */
export async function ensureDataDirectory() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (error) {
    console.error('Error creating data directory:', error);
  }
}

/**
 * Read JSON file
 */
export async function readJSONFile(filePath) {
  try {
    const fullPath = path.join(DATA_DIR, filePath);
    const data = await fs.readFile(fullPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return null;
    }
    throw error;
  }
}

/**
 * Write JSON file
 */
export async function writeJSONFile(filePath, data) {
  try {
    const fullPath = path.join(DATA_DIR, filePath);
    await fs.writeFile(fullPath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing file ${filePath}:`, error);
    throw error;
  }
}

/**
 * Initialize JSON file with default data
 */
export async function initJSONFile(filePath, defaultData) {
  const existing = await readJSONFile(filePath);
  if (!existing) {
    await writeJSONFile(filePath, defaultData);
    return defaultData;
  }
  return existing;
}
