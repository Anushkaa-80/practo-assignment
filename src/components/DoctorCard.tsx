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

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className="border p-4 rounded shadow">
      <h3 className="text-xl font-semibold">{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p>{doctor.location}</p>
      <p>{doctor.experience} | {doctor.fee}</p>
      <p>{doctor.rating}% • {doctor.stories} Patient Stories</p>
      <button className="mt-2 px-4 py-1 bg-blue-600 text-white rounded">Book Clinic Visit</button>
    </div>
  );
}
