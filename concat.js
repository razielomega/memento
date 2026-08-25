const fs = require('fs');

// List the files you want to combine in order
const files = ['file1.js', 'file2.js'];
const outputFile = 'bundle.js';

let result = '';

files.forEach(file => {
  result += fs.readFileSync(file, 'utf8') + '\n';
});

fs.writeFileSync(outputFile, result);
console.log('Files concatenated successfully!');
