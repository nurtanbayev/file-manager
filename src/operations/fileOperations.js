import fs from 'fs';
import fsPromises from 'fs/promises';
import path from 'path';
import { pipeline } from 'stream/promises';
import { resolvePath } from '../utils/helpers.js';

export async function readFile(currentDir, filePath) {
    const fullPath = resolvePath(currentDir, filePath);

    const readStream = fs.createReadStream(fullPath, 'utf-8');

    return new Promise((resolve, reject) => {
        readStream.on('data', (chunk) => {
            process.stdout.write(chunk);
        });

        readStream.on('end', () => {
            console.log();
            resolve();
        });

        readStream.on('error', (err) => {
            reject(err);
        });
    });
}

export async function createFile(currentDir, fileName) {
    const fullPath = path.join(currentDir, fileName);

    await fsPromises.writeFile(fullPath, '', { flag: 'wx' });
    console.log('File successfully created!');
}

export async function createDirectory(currentDir, dirname) {
    const fullPath = path.join(currentDir, dirname);

    await fsPromises.mkdir(fullPath);
}

export async function renameFile(currentDir, oldPath, newNname) {
    const fullOldPath = resolvePath(currentDir, oldPath);
    const dirName = path.dirname(fullOldPath);
    const fullNewPath = path.join(dirName, newName);

    await fsPromises.rename(fullOldPath, fullNewPath);
}

export async function copyFile(currentDir, sourcePath, destPath) {
    const fullSourcePath = resolvePath(currentDir, sourcePath);
    const fullDestPath = resolvePath(currentDir, destPath);

    let finalDestPath = fullDestPath;

    try {
        const stats = await fsPromises.stat(fullDestPath);
        if (stats.isDirectory()) {
            const fileName = path.basename(fullSourcePath);
            finaleDestPath = path.joib(fullDestPath, fileName);
        }
    } catch (err) {
        console.error(err.message);
    }

    const readStream = fs.createReadStream(fullSourcePath);
    const writeStream = fs.createWriteStream(finalDestPath);

    await pipeline(readStream, writeStream);
}

export async function moveFile(currentDir, sourcePath, destPath) {
    await copyFile(currentDir, sourcePath, destPath);

    const fullSOurcePath = resolvePath(currentDir, sourcePath);
    await fsPromises.unlink(fullSOurcePath);
}

export async function deleteFile(currentDir, filePath) {
    const fullPath = resolvePath(currentDir, filePath);

    await fsPromises.unlink(fullPath);
}
