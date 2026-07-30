const path = require('path');
const fs = require('fs');
const { oneNoteConverter } = require('./renderer/pkg/renderer.js');

const testDataDir = path.join(__dirname, 'test-data', 'School Notes Sample');
const outputDir = path.join(__dirname, 'test-output');

if (fs.existsSync(outputDir)) fs.rmSync(outputDir, { recursive: true });
fs.mkdirSync(outputDir, { recursive: true });

const oneFiles = fs.readdirSync(testDataDir).filter(f => f.endsWith('.one'));
console.log('Found sections:', oneFiles);

for (const file of oneFiles) {
    const inputFile = path.join(testDataDir, file);
    console.log(`\n=== Converting ${file} ===`);
    try {
        oneNoteConverter(inputFile, outputDir, testDataDir);
        console.log('  Succeeded.');
    } catch (err) {
        console.error('  Threw (may still have partial output):', err.message);
    }
}

function walk(dir) {
    let results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) results = results.concat(walk(full));
        else results.push(full);
    }
    return results;
}

const files = walk(outputDir);
console.log('\nAll files produced:', files);

for (const f of files.filter(f => f.endsWith('.html'))) {
    console.log(`\n--- ${f} ---`);
    console.log(fs.readFileSync(f, 'utf8').slice(0, 500));
}
