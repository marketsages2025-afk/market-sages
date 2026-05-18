const fs = require('fs');
const path = require('path');

function findFiles(dir, pattern) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.resolve(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!file.includes('node_modules') && !file.includes('.next')) {
        results = results.concat(findFiles(file, pattern));
      }
    } else {
      if (file.toLowerCase().includes(pattern.toLowerCase())) {
        results.push(file);
      }
    }
  });
  return results;
}

console.log(findFiles('/app', 'croc'));
console.log(findFiles('/', 'croc'));
console.log(findFiles('/', 'jpg'));
