import * as SQLite from 'expo-sqlite';

export async function initDatabase() {
    const db = await SQLite.openDatabaseAsync('lumina.db');
    await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task TEXT,
      duration INTEGER,
      timestamp INTEGER,
      success INTEGER
    );
  `);
    return db;
}

export async function addSessionToDb(task: string, duration: number, success: boolean) {
    const db = await SQLite.openDatabaseAsync('lumina.db');
    const result = await db.runAsync(
        'INSERT INTO sessions (task, duration, timestamp, success) VALUES (?, ?, ?, ?)',
        task || 'Quick Session',
        duration,
        Date.now(),
        success ? 1 : 0
    );
    return result.lastInsertRowId;
}

export async function getHistoryFromDb() {
    const db = await SQLite.openDatabaseAsync('lumina.db');
    const allRows = await db.getAllAsync('SELECT * FROM sessions ORDER BY timestamp DESC LIMIT 50');
    return allRows as any[];
}
