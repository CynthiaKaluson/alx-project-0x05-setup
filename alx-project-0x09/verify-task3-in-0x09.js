const fs = require('fs');

console.log('🔍 VERIFYING TASK 3 IN alx-project-0x09\n');

// Check if we're in the right directory
const currentDir = process.cwd();
const isInAlx09 = currentDir.includes('alx-project-0x09');
console.log(`${isInAlx09 ? '✅' : '❌'} In alx-project-0x09 directory`);

// Required files for Task 3
console.log('\n📄 Task 3 Required Files:');
const constantsExists = fs.existsSync('constants/index.ts');
const interfacesUpdated = fs.existsSync('interfaces/index.ts');
const apiExists = fs.existsSync('pages/api/generate-image.ts');
const indexUpdated = fs.existsSync('pages/index.tsx');

console.log(`${constantsExists ? '✅' : '❌'} constants/index.ts`);
console.log(`${interfacesUpdated ? '✅' : '❌'} interfaces/index.ts (updated)`);
console.log(`${apiExists ? '✅' : '❌'} pages/api/generate-image.ts`);
console.log(`${indexUpdated ? '✅' : '❌'} pages/index.tsx (updated)`);

// Check Task 2 files are still there
console.log('\n📄 Task 2 Files (should still exist):');
const envExists = fs.existsSync('.env.local');
console.log(`${envExists ? '✅' : '❌'} .env.local`);

// Check file contents for Task 3
console.log('\n🔍 Task 3 Content Verification:');

if (constantsExists) {
  const content = fs.readFileSync('constants/index.ts', 'utf8');
  const hasConstants = content.includes('WIDTH') && content.includes('HEIGHT');
  console.log(`${hasConstants ? '✅' : '❌'} Constants file has WIDTH and HEIGHT`);
}

if (apiExists) {
  const content = fs.readFileSync('pages/api/generate-image.ts', 'utf8');
  const hasApiLogic = content.includes('fetch(gptUrl') && content.includes('NEXT_PUBLIC_GPT_API_KEY');
  console.log(`${hasApiLogic ? '✅' : '❌'} API route has GPT-4 integration`);
}

if (indexUpdated) {
  const content = fs.readFileSync('pages/index.tsx', 'utf8');
  const hasApiCall = content.includes("fetch('/api/generate-image'");
  const hasLoadingState = content.includes('isLoading ? "Loading..." : "Generate Image"');
  console.log(`${hasApiCall ? '✅' : '❌'} Home page calls API`);
  console.log(`${hasLoadingState ? '✅' : '❌'} Home page shows loading state`);
}

const task3Complete = constantsExists && interfacesUpdated && apiExists && indexUpdated;
console.log('\n' + (task3Complete ? 
  '🎉 TASK 3 SUCCESSFULLY MOVED TO alx-project-0x09!' : 
  '❌ Issues found with Task 3 files.'
));

if (task3Complete && envExists) {
  console.log('\n✅ BOTH Task 2 and Task 3 are now in alx-project-0x09');
  console.log('Task 2: Environment configuration (.env.local)');
  console.log('Task 3: API integration (constants, interfaces, API route)');
}
