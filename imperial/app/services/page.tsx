"use client";

import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function Services() {
  const [activeTab, setActiveTab] = useState('construction');

  return (
    <div className="font-roboto">
      <Head>
        <title>Imperials Bright Limited - Services</title>
        <meta name="description" content="Our construction services and contracts." />
      </Head>
      <Navbar />
      {/* Tabs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-montserrat font-bold text-center text-blue-900">Our Services</h1>
          <div className="mt-8 flex justify-center space-x-4">
            <button
              onClick={() => setActiveTab('construction')}
              className={`px-6 py-2 rounded ${activeTab === 'construction' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
            >
              House Construction
            </button>
            <button
              onClick={() => setActiveTab('contracts')}
              className={`px-6 py-2 rounded ${activeTab === 'contracts' ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
            >
              Contracts
            </button>
          </div>
          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === 'construction' && (
              <div>
                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80" alt="House Construction" className="w-full h-64 object-cover rounded" />
                <h2 className="text-2xl font-bold mt-4">House Construction</h2>
                <p className="mt-2 text-gray-600">We build reliable homes using quality materials.</p>
                <h3 className="text-xl font-semibold mt-6">Process</h3>
                <ol className="list-decimal ml-6 mt-2">
                  <li>Planning and Design</li>
                  <li>Foundation and Structure</li>
                  <li>Finishing and Handover</li>
                </ol>
                <h3 className="text-xl font-semibold mt-6">FAQs</h3>
                <details className="mt-2">
                  <summary className="cursor-pointer text-orange-500">What materials do you use?</summary>
                  <p>High-quality bricks, cement, etc.</p>
                </details>
                <details className="mt-2">
                  <summary className="cursor-pointer text-orange-500">How long does it take?</summary>
                  <p>3-6 months depending on size.</p>
                </details>
              </div>
            )}
            {activeTab === 'contracts' && (
              <div>
                <img src="https://images.unsplash.com/photo-1581091215367-9b6c00beb9f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80" alt="Contracts" className="w-full h-64 object-cover rounded" />
                <h2 className="text-2xl font-bold mt-4">Construction Contracts</h2>
                <p className="mt-2 text-gray-600">We handle residential and commercial projects.</p>
                <h3 className="text-xl font-semibold mt-6">Process</h3>
                <ol className="list-decimal ml-6 mt-2">
                  <li>Bidding and Agreement</li>
                  <li>Execution</li>
                  <li>Completion and Review</li>
                </ol>
                <h3 className="text-xl font-semibold mt-6">FAQs</h3>
                <details className="mt-2">
                  <summary className="cursor-pointer text-orange-500">What types of contracts?</summary>
                  <p>Fixed-price, time-and-materials.</p>
                </details>
              </div>
            )}
          </div>
          <div className="mt-8 text-center">
            <Link href="/contact" className="bg-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
              Request Quote
            </Link>
          </div>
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