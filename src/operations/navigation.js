import fs from 'fs/promises';
import path from 'path';
import { isPathAccessible, resolvePath } from '../utils/helpers.js';

export async function goUp(currentDir) {
    const parentDir = path.dirname(currentDir);

    if (parentDir === currentDir) {
        return currentDir;
    }

    return parentDir;
}

export async function changeDirectory(currentDir, targetPath) {
    const newPath = resolvePath(currentDir, targetPath);

    if (!(await isPathAccessible(newPath))) {
        throw new Error('Path not accessible');
    }

    const stats = await fs.stat(newPath);
    if (!stats.isDirectory()) {
        throw new Error('Not a directory');
    }

    return newPath;
}

export async function listDirectory(currentDir) {
    const items = await fs.readdir(currentDir, { withFileTypes: true });

    const folders = [];
    const files = [];

    for (const item of items) {
        const entry = {
            Name: item.name,
            Type: item.isDirectory() ? 'directory' : 'file',
        };

        if (item.isDirectory()) {
            folders.push(entry);
        } else {
            files.push(entry);
        }
    }

    folders.sort((a, b) => a.Name.localeCompare(b.Name));
    files.sort((a, b) => a.Name.localeCompare(b.Name));

    const allItems = [...folders, ...files];

    if (allItems.length === 0) {
        console.log('Directory is empty');
        return;
    }

    console.table(allItems);
}
