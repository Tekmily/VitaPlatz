import fs from 'fs';
import path from 'path';

function walk(dir: string): string[] {
    let results: string[] = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.resolve(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.tsx')) results.push(file);
        }
    });
    return results;
}

const files = walk('./src');
let changedFiles = 0;

files.forEach(file => {
    let originalContent = fs.readFileSync(file, 'utf8');
    let content = originalContent;
    
    // Replace text-white with text-text-primary
    content = content.replace(/text-white(?![\/\w\-])/g, 'text-text-primary');
    // Replace text-white/XX with text-text-primary/XX
    content = content.replace(/text-white\/(\d+)/g, 'text-text-primary/$1');
    // Replace bg-white/XX with bg-text-primary/XX
    content = content.replace(/bg-white\/(\d+)/g, 'bg-text-primary/$1');
    // Replace border-white/XX with border-text-primary/XX
    content = content.replace(/border-white\/(\d+)/g, 'border-text-primary/$1');
    
    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        changedFiles++;
    }
});
console.log(`Theme classes updated in ${changedFiles} files.`);
