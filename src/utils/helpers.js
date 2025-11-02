import fs from 'fs/promises';
import path from 'path';

export function resolvePath(currentDir, targetPath) {
    if (path.isAbsolute(targetPath)) {
        return path.normalize(targetPath);
    }
    return path.resolve(currentDir, targetPath);
}

export async function isPathAccessible(targetPath) {
    try {
        await fs.access(targetPath);
        return true;
    } catch {
        return false;
    }
}
