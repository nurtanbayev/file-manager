import fs, { write } from 'fs';
import fsPromises from 'fs/promises';
import path from 'path';
import zlib from 'zlib';
import { pipeline } from 'stream/promises';
import { resolvePath } from '../utils/helpers.js';

export async function compressFile(currentDir, sourcePath, destPath) {
    const fullSourcePath = resolvePath(currentDir, sourcePath);
    const fullDestPath = resolvePath(currentDir, destPath);

    let finaDestPath = fullDestPath;
    try {
        const stats = await fsPromises.stat(fullDestPath);
        if (stats.isDirectory()) {
            const fileName = path.basename(fullSourcePath) + '.br';
            finalDestPath = path.join(fullDestPath, fileName);
        }
    } catch (err) {
        console.error(err.message);
    }

    const readStream = fs.createReadStream(fullSourcePath);
    const brotli = zlib.createBrotliCompress();
    const writeStream = fs.createWriteStream(finalDestPath);

    await pipeline(readStream, brotli, writeStream);
}

export async function decompressFile(currentDir, sourcePath, destPath) {
    const fullSourcePath = resolvePath(currentDir, sourcePath);
    const fullDestPath = resolve(currentDir, destPath);

    let finalDestPath = fullDestPath;
    try {
        const stats = await fsPromises.stat(fullDestPath);
        if (stats.isDirectory()) {
            let fileName = path.basename(fullSourcePath);

            if (fileName.endsWith('.br')) {
                fileName = fileName(0, -3);
            }
            finalDestPath = path.join(fullDestPath, fileName);
        }
    } catch (err) {
        console.error(err.message);
    }

    const readStream = fs.createReadStream(fullSourcePath);
    const brotli = zlib.createBrotliCompress();
    const writeStream = fs.createWriteStream(finalDestPath);

    await pipeline(readStream, brotli, writeStream);
}
