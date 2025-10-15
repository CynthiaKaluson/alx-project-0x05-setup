<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
=======
HookMastery: Unleashing the Power of Hooks
A comprehensive Next.js application that demonstrates advanced React hooks usage through an AI-powered image generation platform. This project showcases modern React development patterns, custom hooks, state management, and API integration.

🚀 Features
AI Image Generation: Generate stunning images using GPT-4 Image Generation API

Custom Hooks: Reusable data fetching logic with useFetchData

State Management: Comprehensive state handling with useState and useEffect

Type Safety: Full TypeScript implementation

Responsive Design: Tailwind CSS for beautiful, mobile-first UI

API Integration: Secure server-side API routes

Image Gallery: Track and display generated images

Environment Configuration: Secure API key management

🛠 Tech Stack
Framework: Next.js 13+ with Pages Router

Language: TypeScript

Styling: Tailwind CSS

API: GPT-4 Image Generation via RapidAPI

State Management: React Hooks (useState, useEffect, custom hooks)

📁 Project Structure
text
alx-project-0x07/ → alx-project-0x13/
├── components/
│   ├── common/
│   │   └── ImageCard.tsx          # Reusable image display component
│   └── layouts/
│       ├── Header.tsx             # Navigation header
│       ├── Footer.tsx             # Application footer
│       └── Layout.tsx             # Main layout wrapper
├── hooks/
│   └── useFetchData.ts            # Custom data fetching hook
├── interfaces/
│   └── index.ts                   # TypeScript type definitions
├── constants/
│   └── index.ts                   # Application constants
├── pages/
│   ├── api/
│   │   └── generate-image.ts      # Server-side API route
│   ├── _app.tsx                   # App configuration
│   └── index.tsx                  # Home page component
└── public/                        # Static assets
🎯 Learning Objectives
This project demonstrates:

React State Management: Using useState for component state

Custom Hooks: Creating reusable useFetchData hook

API Integration: Secure server-side API calls

Environment Variables: Safe API key management

TypeScript: Full type safety implementation

Component Composition: Modular, reusable components

Responsive Design: Mobile-first Tailwind CSS

🚦 Getting Started
Prerequisites
Node.js 14+

GPT-4 API key from RapidAPI

Installation
Clone the repository

bash
git clone https://github.com/your-username/alx-project-0x07-setup.git
cd alx-project-0x07
Install dependencies

bash
npm install
Set up environment variables

bash
# Create .env.local file
echo "NEXT_PUBLIC_GPT_API_KEY=your_api_key_here" > .env.local
Run development server

bash
npm run dev
Open your browser
Navigate to http://localhost:3000

📋 Project Evolution
Version Progression
0x07: Basic setup with layout components

0x08: State management implementation

0x09: Environment configuration

0x11: Image tracking functionality

0x13: Custom hooks implementation

Key Features by Version
Version	Features
0x07	Layout components, basic structure
0x08	useState hooks, ImageCard component
0x09	Environment variables, API key setup
0x11	Image generation, gallery tracking
0x13	Custom hooks, code optimization
🔧 API Integration
The application uses the GPT-4 Image Generation API through a secure server-side route:

typescript
// pages/api/generate-image.ts
const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  // Secure API key usage
  const gptApiKey = process.env.NEXT_PUBLIC_GPT_API_KEY;
  
  // Server-side API call to protect keys
  const response = await fetch('https://chatgpt-42.p.rapidapi.com/texttoimage', {
    method: 'POST',
    headers: {
      'x-rapidapi-key': gptApiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text: prompt,
      width: 512,
      height: 512
    })
  });
};
🎨 Custom Hook: useFetchData
The project includes a reusable custom hook for data fetching:

typescript
const useFetchData = <T, R>() => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [responseData, setResponseData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<ImageProps[]>([]);

  const fetchData = async (endpoint: string, body: R) => {
    // Data fetching logic with error handling
  };

  return { isLoading, responseData, error, fetchData, generatedImages };
};
📱 UI Components
ImageCard Component
Reusable component for displaying generated images with responsive design:

typescript
const ImageCard: React.FC<GeneratedImageProps> = ({ 
  imageUrl, 
  prompt, 
  action 
}) => {
  return (
    <div onClick={() => action(imageUrl)}>
      <img src={imageUrl} alt={prompt} />
      <h2>Your Prompt:</h2>
      <p>{prompt}</p>
    </div>
  );
};
Layout Components
Header: Navigation with links

Footer: App information and links

Layout: Main wrapper component

🔒 Security Features
API keys stored in environment variables

Server-side API calls only

Input validation and error handling

Type-safe operations

🚀 Deployment
Build for Production
bash
npm run build
npm start
Environment Setup for Production
Ensure these environment variables are set:

NEXT_PUBLIC_GPT_API_KEY: Your GPT-4 API key

🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add some amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

📄 License
This project is part of the ALX Software Engineering program.

👥 Authors
Your Name - Initial work - YourUsername

🙏 Acknowledgments
ALX Software Engineering Program

React and Next.js teams for excellent documentation

RapidAPI for GPT-4 Image Generation API

Tailwind CSS for utility-first styling

<div align="center">
Built with ❤️ as part of the ALX Software Engineering Program

⬆ Back to Top

</div>
📞 Support
For support or questions:

📧 Email: your.email@example.com

🐛 Issues: GitHub Issues

💬 Discussions: GitHub Discussions

🔗 Related Projects
ALX Listing App - Property listing application

ALX React Fundamentals - Basic React concepts
>>>>>>> 63243d6d11b399a419548fcecb7ded05c778173b
