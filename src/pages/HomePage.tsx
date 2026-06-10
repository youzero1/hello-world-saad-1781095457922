import { Sparkles } from 'lucide-react';
import { clsx } from 'clsx';

export default function HomePage() {
  return (
    <main
      className={clsx(
        'min-h-screen flex flex-col items-center justify-center',
        'bg-gradient-to-br from-indigo-50 via-white to-purple-50'
      )}
    >
      <div className="text-center px-6">
        <div className="flex items-center justify-center mb-6">
          <Sparkles className="w-12 h-12 text-brand" />
        </div>
        <h1 className="text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
          Hello,{' '}
          <span className="text-brand">World!</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-md mx-auto">
          Welcome to your brand-new React + Vite + Tailwind v4 application.
        </p>
        <div className="mt-10">
          <a
            href="https://vitejs.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-full bg-brand text-white font-semibold text-lg shadow-md hover:bg-brand-dark transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </div>
    </main>
  );
}
