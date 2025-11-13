import { motion } from 'framer-motion'
import { FiUser, FiCalendar, FiTrendingUp, FiStar, FiCheck } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      icon: FiUser,
      title: 'Portrait Photography',
      description: 'Professional portraits that capture your unique personality and style.',
      features: [
        'Individual & Group Portraits',
        'Professional Headshots',
        'Family Portraits',
        'Senior & Graduation Photos',
        'Creative & Artistic Portraits',
      ],
      price: 'Starting at $299',
      color: 'from-neon-blue to-cyan-400',
    },
    {
      icon: FiCalendar,
      title: 'Event Photography',
      description: 'Comprehensive coverage of your special moments and celebrations.',
      features: [
        'Weddings & Engagements',
        'Corporate Events',
        'Birthday Celebrations',
        'Conferences & Seminars',
        'Full-Day Coverage Available',
      ],
      price: 'Starting at $799',
      color: 'from-neon-purple to-pink-500',
    },
    {
      icon: FiTrendingUp,
      title: 'Lifestyle Photography',
      description: 'Authentic, candid moments that tell your everyday story.',
      features: [
        'Lifestyle Sessions',
        'Day-in-the-Life Documentation',
        'Personal Branding',
        'Social Media Content',
        'Natural Light Photography',
      ],
      price: 'Starting at $399',
      color: 'from-neon-pink to-orange-400',
    },
    {
      icon: FiStar,
      title: 'Fashion & Editorial',
      description: 'High-end fashion shoots and editorial campaigns.',
      features: [
        'Fashion Campaigns',
        'Lookbook Photography',
        'Editorial Shoots',
        'Model Portfolio Development',
        'Creative Direction',
      ],
      price: 'Starting at $999',
      color: 'from-purple-500 to-neon-blue',
    },
  ]

  const customPackage = {
    title: 'Custom Shoots',
    description: 'Have a unique vision? Let\'s create a custom package tailored to your specific needs.',
    features: [
      'Personalized Planning',
      'Flexible Scheduling',
      'Location Scouting',
      'Creative Collaboration',
      'Unlimited Revisions',
    ],
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            What I <span className="text-gradient">Offer</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Personalized photography services crafted to tell your unique story. 
            Let's create something memorable together.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl hover-glow group relative overflow-hidden"
            >
              {/* Gradient accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity`} />

              <div className="relative z-10">
                <div className={`w-16 h-16 mb-6 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{service.description}</p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <FiCheck className="w-5 h-5 text-neon-blue mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-800">
                  <span className={`text-2xl font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                    {service.price}
                  </span>
                  <Link to="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-3 rounded-full bg-gradient-to-r ${service.color} text-white font-semibold hover-glow`}
                    >
                      Book Now
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Package Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-12 mb-20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 via-neon-purple/20 to-neon-pink/20" />
          <div className="absolute inset-0 glass" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-display font-bold mb-4">{customPackage.title}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              {customPackage.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {customPackage.features.map((feature) => (
                <div key={feature} className="flex items-center justify-center">
                  <FiCheck className="w-5 h-5 text-neon-blue mr-2" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold text-lg hover-glow"
              >
                Discuss Your Project
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* What's Included */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-display font-bold mb-12">
            What's <span className="text-gradient">Included</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-6 rounded-2xl">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="text-xl font-bold mb-2">Professional Editing</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                All images are professionally edited and color-corrected to perfection.
              </p>
            </div>

            <div className="glass p-6 rounded-2xl">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Fast Turnaround</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Receive your edited photos within 7-14 business days.
              </p>
            </div>

            <div className="glass p-6 rounded-2xl">
              <div className="text-4xl mb-4">☁️</div>
              <h3 className="text-xl font-bold mb-2">Online Gallery</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Access your photos through a private online gallery for easy download and sharing.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Services

