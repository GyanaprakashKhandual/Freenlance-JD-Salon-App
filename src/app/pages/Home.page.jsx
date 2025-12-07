'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Menu, X, Phone, MapPin, Clock, Star, Facebook, 
  Instagram, Youtube, ChevronRight, Sparkles, Award,
  Users, Calendar, ArrowRight
} from 'lucide-react';

export default function Homepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { 
      title: "Haircuts", 
      description: "Professional styling for all hair types",
      color: "from-rose-500 to-pink-600"
    },
    { 
      title: "Hairstyle", 
      description: "Creative designs for any occasion",
      color: "from-purple-500 to-indigo-600"
    },
    { 
      title: "Coloring", 
      description: "Vibrant colors with international brands",
      color: "from-amber-500 to-orange-600"
    },
    { 
      title: "Makeup", 
      description: "HD & Airbrush professional makeup",
      color: "from-pink-500 to-rose-600"
    },
    { 
      title: "Spa & Skin Care", 
      description: "Rejuvenating treatments for glowing skin",
      color: "from-teal-500 to-cyan-600"
    },
    { 
      title: "Nail Extension", 
      description: "Beautiful nail art and extensions",
      color: "from-violet-500 to-purple-600"
    }
  ];

  const stats = [
    { icon: Star, value: "4.6", label: "Rating" },
    { icon: Users, value: "280+", label: "Happy Clients" },
    { icon: Award, value: "Certified", label: "Professionals" },
    { icon: Sparkles, value: "100+", label: "Services" }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-amber-50 to-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`w-full transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <Sparkles className="w-8 h-8 text-amber-700" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-amber-900">JD SALON</h1>
                <p className="text-xs text-amber-700 hidden sm:block">& Makeup Studio</p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'Services', 'About', 'Gallery', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-amber-700 transition-colors font-medium"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <motion.a
                href="tel:09668637683"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">Book Now</span>
              </motion.a>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-700"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {['Home', 'Services', 'About', 'Gallery', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 text-gray-700 hover:text-amber-700 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a
                href="tel:09668637683"
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-6 py-3 rounded-full w-full"
              >
                <Phone className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-12 sm:pt-32 sm:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-amber-100 px-4 py-2 rounded-full mb-6"
              >
                <Star className="w-4 h-4 text-amber-700 fill-amber-700" />
                <span className="text-sm font-medium text-amber-900">Rated 4.6 by 280+ clients</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Get Hair Style{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-600">
                  You Deserve
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Discover a world of sophistication and personalized beauty at JD Salon. 
                Where your unique style takes center stage.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <motion.a
                  href="tel:09668637683"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all group"
                >
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold">Book Appointment</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.a>

                <motion.a
                  href="#services"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-2 border-2 border-amber-700 text-amber-700 px-8 py-4 rounded-full hover:bg-amber-50 transition-all"
                >
                  <span className="font-semibold">View Services</span>
                  <ChevronRight className="w-5 h-5" />
                </motion.a>
              </div>

              <div className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <stat.icon className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="">
                <img
                  src="https://res.cloudinary.com/dvytvjplt/image/upload/v1765087191/Adobe_Express_-_file_ctzlht.png"
                  alt="JD Salon"
                  className="w-full h-auto"
                />
                <motion.div
                  animate={{ 
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className=""
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-amber-700 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 bg-amber-700 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Premium Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our complete range of services, from coloring to extensions
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                
                <div className={`inline-block p-3 bg-gradient-to-br ${service.color} rounded-xl mb-4`}>
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <div className="flex items-center text-amber-700 font-medium group-hover:translate-x-2 transition-transform">
                  <span>Learn More</span>
                  <ChevronRight className="w-5 h-5 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Location Section */}
      <section id="contact" className="py-16 sm:py-24 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Visit Us Today
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Experience world-class beauty services at our professional salon in Jajpur
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white rounded-xl shadow-md">
                    <MapPin className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-600">
                      At- Gariapur near Shyama Kali Pitha, in front of Patra Sweets,<br />
                      Jajpur, Odisha 755001
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white rounded-xl shadow-md">
                    <Clock className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Opening Hours</h3>
                    <p className="text-gray-600">Open Daily · Closes 9:15 PM</p>
                    <p className="text-sm text-gray-500 mt-1">Average visit: 10-45 minutes</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white rounded-xl shadow-md">
                    <Phone className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Contact</h3>
                    <a href="tel:09668637683" className="text-amber-700 hover:text-amber-800 font-medium">
                      096686 37683
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  <Facebook className="w-6 h-6 text-blue-600" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  <Instagram className="w-6 h-6 text-pink-600" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  <Youtube className="w-6 h-6 text-red-600" />
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Book Your Appointment</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all">
                    <option>Select a service</option>
                    {services.map((s, i) => (
                      <option key={i}>{s.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.location.href = 'tel:09668637683'}
                  className="w-full bg-gradient-to-r from-amber-700 to-amber-800 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-8 h-8 text-amber-500" />
                <div>
                  <h3 className="text-xl font-bold">JD SALON</h3>
                  <p className="text-sm text-gray-400">& Makeup Studio</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Professional unisex salon & makeup studio in Jajpur, Odisha
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#home" className="hover:text-amber-500 transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-amber-500 transition-colors">Services</a></li>
                <li><a href="#about" className="hover:text-amber-500 transition-colors">About</a></li>
                <li><a href="#contact" className="hover:text-amber-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Hair Styling</li>
                <li>Makeup</li>
                <li>Spa & Skin Care</li>
                <li>Nail Art</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Gariapur, Jajpur</li>
                <li>Odisha 755001</li>
                <li>096686 37683</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 JD Salon & Makeup Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}