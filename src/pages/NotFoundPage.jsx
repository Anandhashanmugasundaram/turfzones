import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Flag } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 bg-[#FAFAFA]">
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-neutral-200 shadow-xl text-center max-w-md space-y-4">
        <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 mx-auto font-black text-2xl font-mono">
          404
        </div>
        <h1 className="font-heading font-black text-2xl text-neutral-900">
          Ball Out of Bounds!
        </h1>
        <p className="text-xs text-neutral-500 leading-relaxed">
          The page you are looking for does not exist or has been moved back inside the arena boundary.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs px-6 py-3 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pitch Center</span>
        </Link>
      </div>
    </div>
  );
};
