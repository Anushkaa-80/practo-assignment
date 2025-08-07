import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white shadow-sm px-6 py-3 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <Image src="/images/practo-logo.png" alt="practo" width={100} height={40} />
      </div>
      <nav className="hidden md:flex space-x-6 text-sm text-gray-800 font-medium">
        <span className="cursor-pointer hover:text-blue-600">Find Doctors</span>
        <span className="cursor-pointer hover:text-blue-600">Video Consult</span>
        <span className="cursor-pointer hover:text-blue-600">Surgeries</span>
        <span className="cursor-pointer hover:text-blue-600">For Corporates</span>
        <span className="cursor-pointer hover:text-blue-600">For Providers</span>
        <span className="cursor-pointer hover:text-blue-600">Security & Help</span>
        <button className="ml-4 px-4 py-1 border rounded text-blue-600 border-blue-600 hover:bg-blue-50">Login / Signup</button>
      </nav>
    </header>
  );
}
