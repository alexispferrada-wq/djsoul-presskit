const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// The new footer starts at <footer style="position:relative; z-index:100;... and ends at </footer>
// The old footer starts at <footer style="position:relative; z-index:2; margin-top: 40px; padding: 0 20px 40px 20px;...
// We extract the new footer
const startIdx = content.indexOf('<footer style="position:relative; z-index:100; margin-top: 40px; width: 100%; padding: 0;">');
const endIdx = content.lastIndexOf('</footer>');

if (startIdx !== -1 && endIdx !== -1) {
    const newFooter = content.substring(startIdx, endIdx + 9);
    // Remove the new footer from the end
    content = content.substring(0, startIdx) + content.substring(endIdx + 9);
    
    // Now replace the old footer with the new footer
    const oldFooterRegex = /<footer style="position:relative; z-index:2; margin-top: 40px; padding: 0 20px 40px 20px; max-width: 900px; margin-left: auto; margin-right: auto;">[\s\S]*?<\/footer>/;
    
    content = content.replace(oldFooterRegex, newFooter);
    
    fs.writeFileSync('index.html', content);
    console.log('Fixed djsoul footer position');
} else {
    console.log('Could not find the new footer properly');
}
