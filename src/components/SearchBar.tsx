'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SearchSection() {
  const [location, setLocation] = useState('');
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (location && query) {
      router.push(`/doctors?location=${location}&query=${query}`);
    }
  };

  return (
<section
  className="bg-cover bg-center text-white py-28 px-6 relative search-section-bg"
>
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Your home for health</h1>
        <div className="bg-white rounded-md p-3 flex flex-col md:flex-row items-center justify-center space-y-3 md:space-y-0 md:space-x-4">
          <input
            type="text"
            placeholder="📍 Bangalore"
            className="p-3 rounded w-full md:w-1/4 text-black border"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <input
            type="text"
            placeholder="Search doctors, clinics, hospitals, etc."
            className="p-3 rounded w-full md:w-2/4 text-black border"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded"
          >
            Search
          </button>
        </div>

        <div className="text-sm text-white mt-6 space-x-4">
          <span className="underline hover:text-blue-300">Dermatologist</span>
          <span className="underline hover:text-blue-300">Pediatrician</span>
          <span className="underline hover:text-blue-300">Gynecologist/Obstetrician</span>
          <span className="underline hover:text-blue-300">Others</span>
        </div>
      </div>
    </section>
  );
}
