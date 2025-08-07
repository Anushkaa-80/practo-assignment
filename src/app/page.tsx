import Image from "next/image";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
<div className="min-h-screen bg-gray-50">
      <Header />
      <SearchBar />
    </div>
  );
}
