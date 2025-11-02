import crypto from 'crypto';
import fs from 'fs';
import { resolvePath } from '../utils/helpers.js';

export async function calculateHash(currentDir, filePath) {
    const fullPath = resolvePath(currentDir, filePath);

    return new Promise((resolve, reject) => {
        const hash = crypto.createHash('sha256');
        const stream = fs.createReadStream(fullPath);

        stream.on('data', (chunk) => {
            hash.update(chunk);
        });

        stream.on('end', () => {
            const result = hash.digest('hex');
            console.log(result);
            resolve(result);
        });

        stream.on('error', (err) => {
            reject(err);
        });
    });
}
