import Link from 'next/link';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 text-white py-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-white">ImageGen</h1>
        </div>
        <nav className="space-x-4">
          <Link href="/" className="text-white hover:text-gray-300 font-medium">Home</Link>
          <Link href="/gallery" className="text-white hover:text-gray-300 font-medium">Gallery</Link>
          <Link href="/about" className="text-white hover:text-gray-300 font-medium">About</Link>
          <Link href="/contact" className="text-white hover:text-gray-300 font-medium">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
