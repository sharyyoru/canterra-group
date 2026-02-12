import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FourCsIcon } from '@/components/icons/FourCsIcon';

export const metadata = {
  title: 'Our Projects | Canterra Management',
  description: 'Explore our portfolio of managed properties including residential, commercial, and mixed-use developments.',
};

const projects = [
  {
    id: 1,
    title: 'The Meridian Tower',
    type: 'Commercial',
    location: 'Manhattan, NY',
    size: '450,000 sq ft',
    desc: 'A prestigious 40-story office tower in the heart of Midtown, home to Fortune 500 companies and innovative startups alike.',
  },
  {
    id: 2,
    title: 'Parkview Residences',
    type: 'Residential',
    location: 'Brooklyn, NY',
    size: '200 Units',
    desc: 'Luxury residential complex offering panoramic park views, premium amenities, and concierge services.',
  },
  {
    id: 3,
    title: 'Harbor Point Complex',
    type: 'Mixed-Use',
    location: 'Jersey City, NJ',
    size: '320,000 sq ft',
    desc: 'Waterfront development combining retail, office, and residential spaces in a vibrant community setting.',
  },
  {
    id: 4,
    title: 'The Wellington',
    type: 'Residential',
    location: 'Upper East Side, NY',
    size: '85 Units',
    desc: 'Historic pre-war building meticulously restored and managed to the highest standards of luxury living.',
  },
  {
    id: 5,
    title: 'Commerce Plaza',
    type: 'Commercial',
    location: 'Stamford, CT',
    size: '280,000 sq ft',
    desc: 'Modern office campus featuring state-of-the-art amenities and sustainable building practices.',
  },
  {
    id: 6,
    title: 'Riverside Gardens',
    type: 'Residential',
    location: 'Hoboken, NJ',
    size: '150 Units',
    desc: 'Contemporary waterfront residences with stunning Manhattan skyline views and resort-style amenities.',
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navigation variant="management" />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-charcoal">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium tracking-wider uppercase mb-4 block">Our Portfolio</span>
              <h1 className="text-white text-4xl md:text-5xl mb-6">
                Architectural Excellence in Management
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">
                Each property in our portfolio represents our commitment to quality, care, and exceptional service. Explore our diverse range of managed properties.
              </p>
            </div>
          </div>
        </section>

        {/* Filter */}
        <section className="py-8 bg-white border-b border-light-clay">
          <div className="container-custom">
            <div className="flex flex-wrap gap-4">
              {['All', 'Residential', 'Commercial', 'Mixed-Use'].map((filter) => (
                <button
                  key={filter}
                  className={`px-6 py-2 text-sm tracking-wide transition-colors duration-300 ${
                    filter === 'All'
                      ? 'bg-charcoal text-white'
                      : 'border border-light-clay text-charcoal/60 hover:border-charcoal hover:text-charcoal'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <article key={project.id} className="group cursor-pointer">
                  <div className="aspect-[4/3] bg-light-clay mb-6 overflow-hidden relative">
                    <div className="w-full h-full bg-gradient-to-br from-charcoal/20 to-charcoal/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                      <FourCsIcon className="w-20 h-20 text-charcoal/10 group-hover:text-charcoal/20 transition-colors duration-300" />
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-orange text-white text-xs px-3 py-1 tracking-wider uppercase">
                        {project.type}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-charcoal text-xl mb-2 group-hover:text-orange transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-charcoal/50 text-sm mb-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {project.location}
                    </span>
                    <span>{project.size}</span>
                  </div>
                  
                  <p className="text-charcoal/60 text-sm leading-relaxed">
                    {project.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-charcoal">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: '2.5M+', label: 'Square Feet Managed' },
                { value: '150+', label: 'Properties' },
                { value: '5,000+', label: 'Tenants Served' },
                { value: '98%', label: 'Occupancy Rate' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl md:text-5xl text-orange font-light mb-2">{stat.value}</div>
                  <div className="text-white/50 text-sm tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer variant="management" />
    </>
  );
}
