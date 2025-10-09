'use client';
import Head from 'next/head';
import { useState } from 'react';
// import Navbar from '@/components/Navbar';
import Navbar from '../components/Navbar';

// Define Product interface for type safety
interface Product {
  name: string;
  desc: string;
  price: string;
  image: string;
  highlighted?: boolean;
}

// ProductCard Component with typed props
const ProductCard = ({ name, desc, price, image, highlighted = false }: Product) => (
  <div className={`bg-white p-4 rounded shadow relative ${highlighted ? 'border-2 border-orange-500' : ''}`}>
    {highlighted && <span className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded text-sm">Best Value</span>}
    <img src={image} alt={name} className="w-full h-32 object-cover rounded" />
    <h3 className="font-semibold mt-2">{name}</h3>
    <p className="text-gray-600">{desc}</p>
    <p className="font-bold mt-1">{price}</p>
    <button className="mt-2 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 w-full">Inquire</button>
  </div>
);

export default function Products() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const products: Product[] = [
    { name: 'Simba Cement', desc: 'Affordable and durable cement.', price: '$10/bag', image: 'https://images.unsplash.com/photo-1581091215367-9b6c00beb9f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60', highlighted: true },
    { name: 'Bricks', desc: 'High-quality clay bricks.', price: '$0.5 each', image: 'https://images.unsplash.com/photo-1581091215367-9b6c00beb9f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    { name: 'Cabro', desc: 'Paving blocks for driveways.', price: '$2/sq ft', image: 'https://images.unsplash.com/photo-1581091215367-9b6c00beb9f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60' },
    // Add more: T-beams, culverts, ballast, sand, stone dust
  ];

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) && (filter === 'all' || p.name.toLowerCase().includes(filter)));

  return (
    <div className="font-roboto">
      <Head>
        <title>Imperials Bright Limited - Products</title>
        <meta name="description" content="Our construction materials including Simba Cement." />
      </Head>
      <Navbar />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-montserrat font-bold text-center text-blue-900">Our Products</h1>
          <div className="mt-8 flex flex-col md:flex-row">
            {/* Sidebar Filter (Collapsible on Mobile) */}
            <div className={`md:w-1/4 pr-4 ${isSidebarOpen ? 'block' : 'hidden md:block'}`}>
              <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden bg-gray-200 px-4 py-2 rounded mb-4">Toggle Filters</button>
              <h3 className="font-semibold">Filters</h3>
              <ul className="mt-2 space-y-2">
                <li><button onClick={() => setFilter('all')} className="text-orange-500 hover:underline">All</button></li>
                <li><button onClick={() => setFilter('cement')} className="text-orange-500 hover:underline">Cement</button></li>
                <li><button onClick={() => setFilter('bricks')} className="text-orange-500 hover:underline">Bricks</button></li>
                {/* Add more filters */}
              </ul>
            </div>
            {/* Product Grid */}
            <div className="md:w-3/4">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 rounded border mb-4"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={index} {...product} />
                ))}
              </div>
            </div>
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