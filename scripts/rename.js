/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../public/sequence');

fs.readdir(dir, (err, files) => {
    if (err) {
        console.error("Could not list directory", err);
        process.exit(1);
    }

    // Filter for frame files just in case
    const frames = files.filter(f => f.startsWith('frame_') && f.endsWith('.png'));

    // Sort them naturally to ensure 00 -> 00, 01 -> 01
    // The filenames are like frame_00_delay..., frame_01_delay...
    // Standard sort might work, but let's be safe with a numeric sort on the index
    frames.sort((a, b) => {
        const numA = parseInt(a.match(/frame_(\d+)/)[1]);
        const numB = parseInt(b.match(/frame_(\d+)/)[1]);
        return numA - numB;
    });

    console.log(`Found ${frames.length} frames.`);

    frames.forEach((file, index) => {
        const oldPath = path.join(dir, file);
        const newName = index.toString().padStart(3, '0') + '.png';
        const newPath = path.join(dir, newName);

        fs.renameSync(oldPath, newPath);
        console.log(`Renamed: ${file} -> ${newName}`);
    });
});
