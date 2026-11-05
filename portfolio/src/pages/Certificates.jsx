import React, { useState } from 'react';
import CertificateCard from '../components/CertificateCard';

export default function Certificates() {
  const [searchTerm, setSearchTerm] = useState('');

  const certificates = [
    {
      id: 1,
      name: "Software Engineering",
      from: "NPTEL",
      year: 2025,
      image: "/software_engineering.jpg",
      desc: "Learnt about software development lifecycles, Agile models, design patterns, and software testing strategies."
    },
    {
      id: 2, // Fixed duplicate ID
      name: "Java Programming",
      from: "NPTEL",
      year: 2025,
      image: "/java_certificate.jpg",
      desc: "Mastered core Java concepts, object-oriented programming principles, exception handling, and multi-threading."
    }
  ];

  const filteredCertificates = certificates.filter((cert) =>
    cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.from.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header & Stats Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-emerald-100">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              My Certifications
            </h1>
            <span className="px-3 py-1 text-xs font-bold text-emerald-800 bg-emerald-100/80 rounded-full border border-emerald-200">
              {certificates.length} Total
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Verified course completions, skill badges, and academic credentials.
          </p>
        </div>

        {/* Optional Search Filter */}
        <div className="relative max-w-xs w-full">
          <input
            type="text"
            placeholder="Search certificates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Certificate Cards Grid */}
      {filteredCertificates.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
          {filteredCertificates.map((cert) => (
            <CertificateCard obj={cert} key={cert.id} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12 bg-emerald-50/30 rounded-2xl border border-dashed border-emerald-200">
          <p className="text-gray-500 text-sm font-medium">
            No certificates found matching "{searchTerm}".
          </p>
        </div>
      )}
    </section>
  );
}