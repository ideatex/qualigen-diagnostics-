import Image from 'next/image';

interface TeamCardProps {
  name: string;
  role: string;
  qualification: string;
  image: string;
}

export function TeamCard({ name, role, qualification, image }: TeamCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-shadow">
      <div className="aspect-[4/3] bg-slate-100 relative">
        <Image 
          src={image} 
          alt={name} 
          fill 
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <h3 className="font-heading font-bold text-lg text-slate-900 mb-1">{name}</h3>
        <p className="text-teal-600 font-medium text-sm mb-2">{role}</p>
        <p className="text-slate-500 text-xs">{qualification}</p>
      </div>
    </div>
  );
}
