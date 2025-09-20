// src/app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 bg-gray-800 shadow-md">
        <h1 className="text-2xl font-bold">My Website</h1>
        <nav className="space-x-6">
          <a href="/" className="hover:text-yellow-400">Home</a>
          <a href="/about" className="hover:text-yellow-400">About</a>
          <a href="/contact" className="hover:text-yellow-400">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl font-extrabold mb-4">Welcome 🚀</h2>
        <p className="text-lg text-gray-300 max-w-xl">
          Ye Next.js + Tailwind CSS ka aur ek different example page hai.  
          Isme navbar aur dark theme layout use hua hai.
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-center py-4 text-gray-400 text-sm">
        © 2025 My Website. All rights reserved.
      </footer>
    </main>
  );
}
