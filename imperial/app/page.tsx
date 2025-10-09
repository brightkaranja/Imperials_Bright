'use client';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
// import Navbar from '@/components/Navbar';
import Navbar from './components/Navbar';

export default function Home() {
  return (
    <div className="font-roboto">
      <Head>
        <title>Imperials Bright Limited - Home</title>
        <meta name="description" content="Reliable construction services and affordable Simba Cement." />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Roboto&display=swap" rel="stylesheet" />
      </Head>
      <Navbar />
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-screen" style={{ backgroundImage: "url('https://i.pinimg.com/736x/89/93/fe/8993feda5a4b09cbe4f5075505458784.jpg')" }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative flex flex-col items-center justify-center h-full text-center text-white">
          <motion.h1
            className="text-4xl md:text-5xl font-montserrat font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Imperials Bright Limited
          </motion.h1>
          <p className="text-lg md:text-xl mt-4 max-w-2xl">
            Building Your Future with Reliable Construction, Quality Materials, and Affordable Simba Cement
          </p>
          <div className="mt-6 space-x-4">
            <Link href="/services" className="bg-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition transform hover:scale-105">
              Explore Services
            </Link>
            <Link href="/products" className="bg-transparent border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition transform hover:scale-105">
              Buy Cement
            </Link>
          </div>
        </div>
      </section>
      {/* Services Grid */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-montserrat font-bold text-center text-blue-900">Our Services</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "House Construction", desc: "Custom-built homes with quality materials.", icon: "🏠" },
              { title: "Construction Contracts", desc: "Reliable solutions for residential and commercial projects.", icon: "📝" },
              { title: "Materials Supply", desc: "Bricks, cabro, cement, and more at competitive prices.", icon: "🧱" },
            ].map((service, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <span className="text-4xl">{service.icon}</span>
                <h3 className="text-xl font-semibold mt-4">{service.title}</h3>
                <p className="mt-2 text-gray-600">{service.desc}</p>
                <Link href="/services" className="mt-4 inline-block text-orange-500 hover:underline">Learn More</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 bg-orange-500 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-montserrat font-bold">Get a Free Quote Today</h2>
          <form className="mt-8 max-w-lg mx-auto space-y-4">
            <input type="text" placeholder="Name" className="w-full p-3 rounded text-black" required />
            <input type="email" placeholder="Phone Number" className="w-full p-3 rounded text-black" required />
            <textarea placeholder="Your Message" className="w-full p-3 rounded text-black" rows={4} required></textarea>
            <button type="submit" className="bg-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition transform hover:scale-105">
              Submit
            </button>
          </form>
        </div>
      </section>
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Imperials Bright Limited. All rights reserved.</p>
          <div className="mt-4 space-x-4">
            <Link href="/privacy" className="hover:text-orange-500">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-orange-500">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}