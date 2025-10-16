const fs = require('fs');

console.log('🔍 TASK 1 VERIFICATION\n');

// Check if we're in the right directory
const currentDir = process.cwd();
const isInAlx08 = currentDir.includes('alx-project-0x08');
console.log(`${isInAlx08 ? '✅' : '❌'} In alx-project-0x08 directory`);

// Required files for Task 1
const requiredFiles = [
  'interfaces/index.ts',
  'components/common/ImageCard.tsx',
  'pages/index.tsx'
];

console.log('\n📄 Required Files:');
let allExist = true;

requiredFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`${exists ? '✅' : '❌'} ${file}`);
  if (!exists) allExist = false;
});

// Check file contents
console.log('\n🔍 Content Verification:');

// Check interfaces
if (fs.existsSync('interfaces/index.ts')) {
  const content = fs.readFileSync('interfaces/index.ts', 'utf8');
  const hasGeneratedImageProps = content.includes('GeneratedImageProps');
  const hasImageProps = content.includes('ImageProps');
  const hasReactNode = content.includes('ReactNode');
  console.log(`${hasGeneratedImageProps ? '✅' : '❌'} Interfaces has GeneratedImageProps`);
  console.log(`${hasImageProps ? '✅' : '❌'} Interfaces has ImageProps`);
  console.log(`${hasReactNode ? '✅' : '❌'} Interfaces uses ReactNode`);
}

// Check ImageCard
if (fs.existsSync('components/common/ImageCard.tsx')) {
  const content = fs.readFileSync('components/common/ImageCard.tsx', 'utf8');
  const hasGeneratedImageProps = content.includes('GeneratedImageProps');
  const hasActionProp = content.includes('action:');
  const hasOnClick = content.includes('onClick');
  console.log(`${hasGeneratedImageProps ? '✅' : '❌'} ImageCard uses GeneratedImageProps`);
  console.log(`${hasActionProp ? '✅' : '❌'} ImageCard has action prop`);
  console.log(`${hasOnClick ? '✅' : '❌'} ImageCard has onClick handler`);
}

// Check Home page
if (fs.existsSync('pages/index.tsx')) {
  const content = fs.readFileSync('pages/index.tsx', 'utf8');
  const hasUseState = content.includes('useState');
  const hasPromptState = content.includes('prompt, setPrompt');
  const hasImageUrlState = content.includes('imageUrl, setImageUrl');
  const hasGeneratedImagesState = content.includes('generatedImages, setGeneratedImages');
  const hasIsLoadingState = content.includes('isLoading, setIsLoading');
  const hasImageCard = content.includes('ImageCard');
  
  console.log(`${hasUseState ? '✅' : '❌'} Home page uses useState`);
  console.log(`${hasPromptState ? '✅' : '❌'} Home page has prompt state`);
  console.log(`${hasImageUrlState ? '✅' : '❌'} Home page has imageUrl state`);
  console.log(`${hasGeneratedImagesState ? '✅' : '❌'} Home page has generatedImages state`);
  console.log(`${hasIsLoadingState ? '✅' : '❌'} Home page has isLoading state`);
  console.log(`${hasImageCard ? '✅' : '❌'} Home page uses ImageCard component`);
}

console.log('\n' + (allExist && isInAlx08 ? 
  '🎉 TASK 1 COMPLETED SUCCESSFULLY!' : 
  '❌ Issues found. Please check above.'
));

if (allExist && isInAlx08) {
  console.log('\n🚀 Next Steps:');
  console.log('1. Run: npm run dev -- -p 3000');
  console.log('2. Visit: http://localhost:3000');
  console.log('3. Test the state management by typing in the input field');
  console.log('4. The input should now update the prompt state');
}
