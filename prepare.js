const fs = require('fs');
const path = require('path');

const fontsDir = path.join(__dirname, '../fonts.googleapis.com');

console.log(`Scanning directory: ${fontsDir}`);

if (!fs.existsSync(fontsDir)) {
    console.error(`Error: fonts directory does not exist at ${fontsDir}`);
    process.exit(1);
}

const files = fs.readdirSync(fontsDir);
files.forEach(file => {
    if (file.endsWith('.css')) {
        const filePath = path.join(fontsDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Replace https://fonts.gstatic.com with /fonts.gstatic.com
        const oldUrl = 'https://fonts.gstatic.com';
        const newUrl = '/fonts.gstatic.com';
        
        if (content.includes(oldUrl)) {
            // Replace all occurrences
            content = content.split(oldUrl).join(newUrl);
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Successfully updated: ${file}`);
        } else {
            console.log(`Already patched or no matches: ${file}`);
        }
    }
});

console.log('Preparation completed.');
