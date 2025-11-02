import readline from 'readline';
import os from 'os';
import path from 'path';
import {
    goUp,
    changeDirectory,
    listDirectory,
} from './operations/navigation.js';
import {
    readFile,
    createFile,
    createDirectory,
    renameFile,
    copyFile,
    moveFile,
    deleteFile,
} from './operations/fileOperations.js';
import { getOSInfo } from './operations/osInfo.js';
import { calculateHash } from './operations/hash.js';
import { compressFile, decompressFile } from './operations/compression.js';

export class FileManager {
    constructor(username) {
        this.username = username;
        this.currentDir = os.homedir();
        this.rl = null;
    }

    start() {
        console.log(`Welcome to the File Manager ${this.username}!`);
        this.printCurrentDirectory();

        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: '> ',
        });

        this.rl.prompt();

        this.rl.on('line', async (line) => {
            const input = line.trim();

            if (input === '.exit') {
                this.exit();
                return;
            }

            if (input) {
                await this.processCommand(input);
            }

            this.printCurrentDirectory();
            this.rl.prompt();
        });

        this.rl.on('close', () => {
            this.exit();
        });

        process.on('SIGINT', () => {
            this.exit();
        });
    }

    async processCommand(input) {
        const parts = input.split(' ');
        const command = parts[0];
        const args = parts.slice(1);

        try {
            switch (command) {
                case 'up':
                    this.currentDir = await goUp(this.currentDir);
                    break;

                case 'cd':
                    if (args.length === 0) {
                        console.log('Invalid input');
                        break;
                    }
                    this.currentDir = await changeDirectory(
                        this.currentDir,
                        args[0]
                    );
                    break;

                case 'ls':
                    await listDirectory(this.currentDir);
                    break;

                case 'cat':
                    if (args.length === 0) {
                        console.log('Invalid input');
                        break;
                    }
                    await readFile(this.currentDir, args[0]);
                    break;

                case 'add':
                    if (args.length === 0) {
                        console.log('Invalid input');
                        break;
                    }
                    await createFile(this.currentDir, args[0]);
                    break;

                case 'mkdir':
                    if (args.length === 0) {
                        console.log('Invalid input');
                        break;
                    }
                    await createDirectory(this.currentDir, args[0]);
                    break;

                case 'rn':
                    if (args.length < 2) {
                        console.log('Invalid input');
                        break;
                    }
                    await renameFile(this.currentDir, args[0], args[1]);
                    break;

                case 'cp':
                    if (args.length < 2) {
                        console.log('Invalid input');
                        break;
                    }
                    await copyFile(this.currentDir, args[0], args[1]);
                    break;

                case 'mv':
                    if (args.length < 2) {
                        console.log('Invalid input');
                        break;
                    }
                    await moveFile(this.currentDir, args[0], args[1]);
                    break;

                case 'rm':
                    if (args.length === 0) {
                        console.log('Invalid input');
                        break;
                    }
                    await deleteFile(this.currentDir, args[0]);
                    break;

                case 'os':
                    if (args.length === 0) {
                        console.log('Invalid input');
                        break;
                    }
                    await getOSInfo(args[0]);
                    break;

                case 'hash':
                    if (args.length === 0) {
                        console.log('Invalid input');
                        break;
                    }
                    await calculateHash(this.currentDir, args[0]);
                    break;

                case 'compress':
                    if (args.length < 2) {
                        console.log('Invalid input');
                        break;
                    }
                    await compressFile(this.currentDir, args[0], args[1]);
                    break;

                case 'decompress':
                    if (args.length < 2) {
                        console.log('Invalid input');
                        break;
                    }
                    await decompressFile(this.currentDir, args[0], args[1]);
                    break;

                default:
                    console.log('Invalid input');
            }
        } catch (error) {
            console.error(error.message);
        }
    }

    printCurrentDirectory() {
        console.log(`You are currently in ${this.currentDir}`);
    }

    exit() {
        console.log(
            `Thank you for using File Manager, ${this.username}, goodbye!`
        );
        if (this.rl) {
            this.rl.close();
        }
        process.exit(0);
    }
}
