import { FileManager } from './fileManager.js';

const args = process.argv.slice(2);
let username;

for (const arg of args) {
    if (arg.startsWith('--username')) {
        username = arg.split('=')[1];
        break;
    }
}

const fileManager = new FileManager(username);
fileManager.start();
