const fs = require('fs');
const path = require('path');

console.log('🧹 CLEAN START VERIFICATION\n');

// Check current directory
const currentDir = process.cwd();
console.log(`📁 Current directory: ${currentDir}`);

// Check if we're in the right place
const isInAlx07 = currentDir.includes('alx-project-0x07');
console.log(`${isInAlx07 ? '✅' : '❌'} In alx-project-0x07 directory`);

// Required files for Task 0
const requiredFiles = [
  'components/layouts/Header.tsx',
  'components/layouts/Footer.tsx',
  'components/layouts/Layout.tsx',
  'interfaces/index.ts',
  'pages/_app.tsx',
  'pages/index.tsx'
];

console.log('\n📄 Checking required files:');
let allExist = true;

requiredFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`${exists ? '✅' : '❌'} ${file}`);
  if (!exists) allExist = false;
});

// Check file contents
console.log('\n🔍 Checking file contents:');
if (fs.existsSync('components/layouts/Header.tsx')) {
  const content = fs.readFileSync('components/layouts/Header.tsx', 'utf8');
  const hasImageGen = content.includes('ImageGen');
  const hasNavigation = content.includes('Link href');
  console.log(`${hasImageGen && hasNavigation ? '✅' : '❌'} Header has correct content`);
}

if (fs.existsSync('pages/index.tsx')) {
  const content = fs.readFileSync('pages/index.tsx', 'utf8');
  const hasGenerateFunction = content.includes('handleGenerateImage');
  const hasGenerateButton = content.includes('Generate Image');
  console.log(`${hasGenerateFunction ? '✅' : '❌'} Home page has generate function`);
  console.log(`${hasGenerateButton ? '✅' : '❌'} Home page has generate button`);
}

console.log('\n' + (allExist && isInAlx07 ? 
  '🎉 PERFECT! Clean start successful!' : 
  '❌ Issues found. Please check the files.'
));

if (allExist && isInAlx07) {
  console.log('\n📁 Final structure:');
  console.log('alx-project-0x05-setup/');
  console.log('└── alx-project-0x07/');
  console.log('    ├── components/layouts/Header.tsx');
  console.log('    ├── components/layouts/Footer.tsx');
  console.log('    ├── components/layouts/Layout.tsx');
  console.log('    ├── interfaces/index.ts');
  console.log('    ├── pages/_app.tsx');
  console.log('    └── pages/index.tsx');
}
