import { PropertyProjectDto } from '@/types/property-project.dto';
import { getAllProjects } from '@/service/project.service';

export default async function SearchProjectPage() {
  const projects = await getAllProjects();

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Projets immobiliers</h1>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.length === 0 && (
          <div className="col-span-full text-center text-gray-500 text-lg">Aucun projet immobilier trouvé.</div>
        )}
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-xl shadow p-5 flex flex-col">
            {project.images && project.images.length > 0 && (
              <img src={project.images[0]} alt={project.name} className="w-full h-48 object-cover rounded-lg mb-4" />
            )}
            <h2 className="text-xl font-semibold mb-1">{project.name}</h2>
            <p className="text-gray-600 mb-2 line-clamp-2">{project.description}</p>
            <div className="text-sm text-gray-500 mb-3">{project.address?.city || project.address?.label || ''}</div>
            <div className="flex flex-col gap-2 mt-auto">
              <div className="font-semibold text-gray-700 mb-1">Types de propriétés :</div>
              {project.propertyTypes.map((pt, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="font-medium">{pt.type}</span>
                  <span>· {pt.bedrooms} ch.</span>
                  <span>· {pt.bathrooms} sdb</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
} 