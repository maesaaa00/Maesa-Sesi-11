const fs = require('fs');
const path = require('path');
const PNG = require('pngjs').PNG;
const pixelmatch = require('pixelmatch').default;

async function compareScreenshot(driver, name) {
    const image = await driver.takeScreenshot();

    const baseDir = 'visual_regression';
    const baselinePath = path.join(baseDir, 'baseline', `${name}.png`);
    const currentPath = path.join(baseDir, 'current', `${name}.png`);
    const diffPath = path.join(baseDir, 'diff', `${name}.png`);

    if (!fs.existsSync(baseDir + '/baseline')) fs.mkdirSync(baseDir + '/baseline', { recursive: true });
    if (!fs.existsSync(baseDir + '/current')) fs.mkdirSync(baseDir + '/current', { recursive: true });
    if (!fs.existsSync(baseDir + '/diff')) fs.mkdirSync(baseDir + '/diff', { recursive: true });

    fs.writeFileSync(currentPath, image, 'base64');

    if (!fs.existsSync(baselinePath)) {
        fs.writeFileSync(baselinePath, image, 'base64');
        console.log(`Baseline dibuat: ${name}`);
        return;
    }

    const img1 = PNG.sync.read(fs.readFileSync(baselinePath));
    const img2 = PNG.sync.read(fs.readFileSync(currentPath));
    const { width, height } = img1;
    const diff = new PNG({ width, height });

    const mismatch = pixelmatch(
        img1.data,
        img2.data,
        diff.data,
        width,
        height,
        { threshold: 0.1 }
    );

    if (mismatch > 0) {
        fs.writeFileSync(diffPath, PNG.sync.write(diff));
        throw new Error(`Visual berbeda (${mismatch} pixels): ${name}`);
    }
}


module.exports = { compareScreenshot };