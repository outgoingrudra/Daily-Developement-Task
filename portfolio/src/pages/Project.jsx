import React, { useState } from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Project() {
  const [searchTerm, setSearchTerm] = useState('')

  const projects = [
    {
      id: 1,
      name: "Car Rental",
      link: "https://car-rental-zeta-hazel.vercel.app/",
      image: "/car_rental.png",
      desc: "A modern car rental platform that allows users to browse and rent vehicles based on their location and desired duration",
      techs: ["React", "Node", "Express", "MongoDB"],
      github: "github.com/outgoingrudra/car"
    } 
  ]

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.techs.some((tech) => tech.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header & Stats Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-emerald-100">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Featured Projects
            </h1>
            <span className="px-3 py-1 text-xs font-bold text-emerald-800 bg-emerald-100/80 rounded-full border border-emerald-200">
              {projects.length} Total
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Explore web applications, full-stack builds, and side projects I've developed.
          </p>
        </div>

        {/* Optional Search Filter */}
        <div className="relative max-w-xs w-full">
          <input
            type="text"
            placeholder="Search by name or tech..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
          {filteredProjects.map((project) => (
            <ProjectCard obj={project} key={project.id} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12 bg-emerald-50/30 rounded-2xl border border-dashed border-emerald-200">
          <p className="text-gray-500 text-sm font-medium">
            No projects found matching "{searchTerm}".
          </p>
        </div>
      )}
    </section>
  )
}