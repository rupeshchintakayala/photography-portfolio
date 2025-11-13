import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCamera, FiHeart, FiAward, FiStar } from 'react-icons/fi'

const About = () => {
  const [storyRef, storyInView] = useInView({ threshold: 0.2, triggerOnce: true })
  const [valuesRef, valuesInView] = useInView({ threshold: 0.2, triggerOnce: true })
  const [btsRef, btsInView] = useInView({ threshold: 0.2, triggerOnce: true })

  const values = [
    {
      icon: FiCamera,
      title: 'Authenticity',
      description: 'Capturing genuine moments and real emotions that tell your unique story.',
    },
    {
      icon: FiHeart,
      title: 'Passion',
      description: 'Every shoot is approached with dedication, creativity, and love for the craft.',
    },
    {
      icon: FiAward,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality images that exceed expectations.',
    },
    {
      icon: FiStar,
      title: 'Innovation',
      description: 'Constantly exploring new techniques and styles to create stunning visuals.',
    },
  ]

  const btsImages = [
    'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800',
    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800',
    'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=800',
  ]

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
            About <span className="text-gradient">Rupesh</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Visual storyteller passionate about capturing authentic moments and genuine emotions.
          </p>
        </motion.div>

        {/* My Story Section */}
        <section ref={storyRef} className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-neon-blue rounded-full blur-3xl opacity-30" />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800"
                  alt="Photographer"
                  className="relative rounded-2xl shadow-2xl w-full"
                  loading="lazy"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-neon-purple rounded-full blur-3xl opacity-30" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-display font-bold">
                My <span className="text-gradient">Story</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Hi, I'm Rupesh! Photography isn't just what I do—it's how I see the world. 
                What started as a passion has grown into a journey of capturing life's most 
                meaningful moments, one frame at a time.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                I specialize in portraits, events, lifestyle, and fashion photography. Over the years, 
                I've had the privilege of working with amazing people, telling their unique stories 
                through my lens. Whether it's a quiet portrait session or a vibrant event, I bring 
                the same dedication to every shoot.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                My style? Authentic, emotive, and timeless. I believe the best photos happen when 
                you're comfortable being yourself, and I work to create that space in every session. 
                Let's create something beautiful together.
              </p>
              <div className="pt-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-block px-6 py-3 rounded-full glass border border-blue-300 dark:border-blue-700 font-semibold"
                >
                  Years of Experience
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              My <span className="text-gradient">Values</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Principles that guide every project and interaction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-2xl text-center hover-glow group"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Behind The Scenes */}
        <section ref={btsRef}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={btsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Behind <span className="text-gradient">The Scenes</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A peek into my creative process and workspace
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {btsImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={btsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative overflow-hidden rounded-2xl aspect-square group"
              >
                <img
                  src={image}
                  alt={`Behind the scenes ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Artistic Statement */}
        <section className="mt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center glass p-12 rounded-3xl"
          >
            <blockquote className="text-2xl md:text-3xl font-display italic text-gray-700 dark:text-gray-300 leading-relaxed">
              "Every photograph tells a story. My job is to make sure it's a story worth 
              remembering—authentic, emotional, and uniquely yours."
            </blockquote>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">— Rupesh</p>
            <div className="mt-6 w-16 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          </motion.div>
        </section>
      </div>
    </div>
  )
}

export default About

