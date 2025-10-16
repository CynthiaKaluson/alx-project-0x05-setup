import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto text-center">
        <h1 className="text-lg font-semibold text-white">Image Generation App</h1>
        <p className="mt-2 text-sm text-gray-300">© {new Date().getFullYear()}. All rights reserved.</p>
        <div className="mt-4">
          <Link href="#" className="text-gray-300 hover:text-white mx-2 font-medium">Privacy Policy</Link>
          <Link href="#" className="text-gray-300 hover:text-white mx-2 font-medium">Terms of Service</Link>
          <Link href="#" className="text-gray-300 hover:text-white mx-2 font-medium">Contact Us</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
