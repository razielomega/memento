const fs = require('fs');

// files to combine in order
const files = ['js/shared.js', 'js/color.js'];
const outputFile = 'memento.js';

let result = '';

files.forEach(file => {
  result += fs.readFileSync(file, 'utf8') + '\n';
});

fs.writeFileSync(outputFile, result);
console.log('Files concatenated successfully!');
