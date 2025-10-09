"use client";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

// Timeline Component
const Timeline = () => {
  const milestones = [
    { year: "2019", desc: "Founded Imperials Bright Limited" },
    { year: "2020", desc: "Completed First Major Contract" },
    { year: "2020", desc: "Became Official Simba Cement Distributor" },
    { year: "2024", desc: "Expanded to 100+ Projects" },
  ];

  return (
    <div className="relative mt-16 bg-gradient-to-br from-blue-100 to-gray-200 py-12">
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-4 border-orange-500 opacity-80"></div>
      {milestones.map((milestone, index) => (
        <motion.div
          key={index}
          className={`flex items-center justify-between mb-16 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
          initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, scale: 0.8, rotate: index % 2 === 0 ? -5 : 5 }}
          animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
          transition={{ delay: index * 0.3, duration: 0.6, type: "spring", stiffness: 100 }}
        >
          {/* Milestone Circle */}
          <div className="relative z-10">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg transform hover:scale-110 transition-transform">
              {milestone.year}
            </div>
            <div className="absolute -top-2 -left-2 w-6 h-6 bg-white rounded-full border-4 border-orange-500"></div>
          </div>

          {/* Content */}
          <div className={`w-5/12 p-6 bg-white rounded-lg shadow-xl ${index % 2 === 0 ? "mr-8" : "ml-8"}`}>
            <h4 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{milestone.year}</h4>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">{milestone.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default function About() {
  return (
    <div className="font-roboto">
      <Head>
        <title>Imperials Bright Limited - About Us</title>
        <meta name="description" content="Learn about our reliable construction company." />
      </Head>
      <Navbar />
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-blue-900 to-gray-500 h-64 flex items-center justify-center text-white">
        <h1 className="text-4xl font-montserrat font-bold">About Imperials Bright Limited</h1>
      </section>
      {/* Two-Column Layout */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Company Story */}
          <div>
            <h2 className="text-2xl font-montserrat font-bold text-blue-900">Our Story</h2>
            <p className="mt-4 text-gray-600">
              Imperials Bright Limited is a trusted construction company specializing in house building, contracts, and supplying quality materials like bricks, cabro, T-beams, culverts, ballast, sand, stone dust, and affordable Simba Cement. Founded with a commitment to reliability and affordability.
            </p>
          </div>
          {/* Team */}
     <div>
  <h2 className="text-2xl font-montserrat font-bold text-blue-900">Our Team</h2>
  <div className="mt-4 grid grid-cols-2 gap-4">
    {[
      { role: "CEO", image: "https://i.pinimg.com/1200x/5d/4b/00/5d4b002ba3f7c418ee58921889404924.jpg" },
      { role: "Engineer", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { role: "Manager", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { role: "Supplier", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
    ].map((member, index) => (
      <motion.div
        key={index}
        className="bg-white p-4 rounded shadow text-center"
        whileHover={{ scale: 1.05 }}
      >
        <img
          src={member.image}
          alt={member.role}
          className="w-full h-32 object-cover rounded"
        />
        <p className="mt-2 font-semibold">{member.role}</p>
      </motion.div>
    ))}
  </div>
</div>
        </div>
      </section>
      {/* Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-montserrat font-bold text-center text-blue-900">Our Milestones</h2>
          <Timeline />
        </div>
      </section>
      <footer className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Imperials Bright Limited. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}