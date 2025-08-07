'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import DoctorCard from '@/components/DoctorCard';
import Header from '@/components/Header';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  location: string;
  experience: string;
  fee: string;
  rating: number;
  stories: number;
  availability: string;
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const params = useSearchParams();
  const query = params.get('query');

  useEffect(() => {
    fetch('http://localhost:3000/api/doctors')
      .then((res) => res.json())
      .then((data) => setDoctors(data));
  }, []);

  return (
    <div className="p-6">
      <Header />
      <h2 className="text-2xl font-bold mb-4 mt-4">
        Doctors for "{query}"
      </h2>
      <div className="space-y-4">
        {doctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
}
