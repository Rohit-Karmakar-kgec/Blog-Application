import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { useEffect } from 'react';
import { getUser } from '../api/auth_Service';

export default function Landing() {
  const navigate = useNavigate()
  useEffect(() => {
    // Imediately invoked function expression
    (async () => {
      try {
        const user = await getUser()
        if(user) {
          navigate(`/${user._id}`)
        }
      } catch (error) {
        // stay on the landinf page
      }
    })()

  }, [])

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow">
        <Logo/>
        <div className="space-x-6">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Blogs</a>
          <a href="#" className="hover:text-blue-600">About</a>
          <Link
            to={'/login'} 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Share Your Stories with the World
        </h2>
        <p className="max-w-xl mb-6 text-lg">
          Write, read, and connect with a community of passionate bloggers.
        </p>
        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100">
          Get Started
        </button>
      </section>

      {/* Features */}
      <section className="px-8 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Features</h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">✍️ Write Blogs</h4>
            <p>Create and publish your own blogs easily with a rich editor.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">📖 Read Content</h4>
            <p>Explore blogs from different categories and authors.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">💬 Engage</h4>
            <p>Like, comment, and interact with the community.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 bg-blue-600 text-white">
        <h3 className="text-3xl font-bold mb-4">Start Blogging Today</h3>
        <p className="mb-6">Join thousands of writers and readers.</p>
        <Link 
        className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100"
        to={'/signup'}
        >
          Create Account
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-white border-t">
        <p className="text-sm text-gray-500">
          © 2026 Blogify. All rights reserved.
        </p>
      </footer>

    </div>
  );
}