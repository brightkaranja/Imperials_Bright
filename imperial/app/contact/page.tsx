'use client';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import { useState } from 'react';

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: '', phone: '', email: '', service: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Errors = {};
    if (!formData.name) newErrors.name = 'Required';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      // Add API call for form submission here
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="font-roboto">
      <Head>
        <title>Imperials Bright Limited - Contact Us</title>
        <meta name="description" content="Get in touch for quotes and inquiries." />
      </Head>
      <Navbar />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-montserrat font-bold text-center text-blue-900">Contact Us</h1>
          {submitted ? (
            <p className="text-center text-green-500 mt-4">Thank you! We'll get back to you soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 max-w-lg mx-auto space-y-4">
              <input
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded border"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
              <input
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 rounded border"
              />
              <input
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded border"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full p-3 rounded border"
              >
                <option value="">Select Service</option>
                <option value="construction">House Construction</option>
                <option value="contracts">Contracts</option>
                <option value="products">Products</option>
              </select>
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 rounded border"
                rows={4}
              />
              <button
                type="submit"
                className="bg-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition w-full"
              >
                Submit
              </button>
            </form>
          )}
          {/* Contact Info Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <h3 className="font-semibold">Address</h3>
              <p>123 Construction Ave, City, Country</p>
            </div>
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p>+123-456-7890</p>
            </div>
            <div>
              <h3 className="font-semibold">Email</h3>
              <p>info@imperialsbright.com</p>
            </div>
          </div>
          {/* Google Map */}
          <div className="mt-8">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.9147703055!2d-74.11976314309273!3d40.69740344223377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew+York%2C+NY%2C+USA!5e0!3m2!1sen!2sin!4v1547826759456"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              className="rounded"
            ></iframe>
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