import os from 'os';

export async function getOSInfo(flag) {
    switch (flag) {
        case '--EOL':
            console.log(JSON.stringify(os.EOL));
            break;

        case '--cpus':
            const cpus = os.cpus();
            console.log(`Overall amount of CPUs: ${cpus.length}`);
            cpus.forEach((cpu, index) => {
                console.log(
                    `CPU ${index + 1}: ${cpu.model}, ${(
                        cpu.speed / 1000
                    ).toFixed(2)} GHz`
                );
            });
            break;

        case '--homedir':
            console.log(os.homedir());
            break;

        case '--username':
            console.log(os.userInfo().username);
            break;

        case '--architecture':
            console.log(os.arch());
            break;

        default:
            throw new Error('Invalid OS flag');
    }
}
