const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'components', 'ui', 'animated-glassy-pricing.tsx');
let content = fs.readFileSync(filePath, 'utf-8');

// 1. WebGL Background Color (17, 24, 39 / 255 ≈ 0.066, 0.094, 0.153)
content = content.replace(
  'useState([1.0, 1.0, 1.0])',
  'useState([0.066, 0.094, 0.153])'
);
content = content.replace(
  'setBackgroundColor([1.0, 1.0, 1.0])',
  'setBackgroundColor([0.066, 0.094, 0.153])'
);

// 2. Section Wrapper
content = content.replace(
  'className="relative w-full overflow-hidden py-24 md:py-32"',
  'className="relative w-full overflow-hidden py-24 md:py-32 bg-gray-900"'
);

// 3. Card background & borders
content = content.replace(
  'from-white/80 to-white/40 border border-gray-200',
  'from-gray-800/80 to-gray-800/40 border border-gray-700'
);
content = content.replace(
  "hover:border-gray-300",
  "hover:border-gray-600"
);

// 4. Secondary button
content = content.replace(
  "'bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200'",
  "'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'"
);

// 5. Divider
content = content.replace(
  'rgba(0,0,0,0.05)_20%,rgba(0,0,0,0.1)_50%,rgba(0,0,0,0.05)_80%',
  'rgba(255,255,255,0.05)_20%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.05)_80%'
);

// 6. Text Colors
content = content.replace(/text-gray-900/g, 'text-white');
content = content.replace(/text-gray-700/g, 'text-gray-300');
content = content.replace(/text-gray-600/g, 'text-gray-300');
content = content.replace(/text-gray-500/g, 'text-gray-400');

fs.writeFileSync(filePath, content, 'utf-8');
console.log('Pricing dark theme applied!');
