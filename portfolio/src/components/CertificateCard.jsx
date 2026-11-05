import React from 'react';

export default function CertificateCard({ obj }) {
  return (
    <div className="w-full max-w-sm bg-white rounded-2xl border border-emerald-100/80 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
      {/* Image / Certificate Preview Container */}
      <div className="relative w-full h-48 bg-emerald-50/40 flex items-center justify-center p-4 overflow-hidden border-b border-emerald-100/60">
        <img
          src={obj.image}
          alt={obj.name || 'Certificate'}
          className="max-h-full max-w-full object-contain rounded transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-emerald-700 transition-colors">
            {obj.name}
          </h2>
          {obj.year && (
            <span className="shrink-0 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 bg-emerald-100/70 border border-emerald-200 rounded-full">
              {obj.year}
            </span>
          )}
        </div>

        {obj.from && (
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Issued by <span className="text-emerald-700 font-semibold">{obj.from}</span>
          </p>
        )}

        {obj.desc && (
          <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed mt-1">
            {obj.desc}
          </p>
        )}
      </div>
    </div>
  );
}