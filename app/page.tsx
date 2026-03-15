import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="text-center px-4">
        <h1 className="text-5xl font-bold mb-6 tracking-tight">
          Your Portfolio, <span className="text-blue-400">Simplified</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">
          Create a stunning developer portfolio in minutes. Manage your projects and links with an easy-to-use dashboard.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link 
            href="/login" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
          >
            Get Started
          </Link>
          <Link 
            href="/u/demo" 
            className="px-6 py-3 border border-gray-600 hover:border-gray-400 rounded-lg font-medium transition-colors"
          >
            View Demo
          </Link>
        </div>
      </div>
    </main>
  );
}