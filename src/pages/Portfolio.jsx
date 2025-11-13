import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [filter, setFilter] = useState('all')

  const categories = ['all', 'portraits', 'events', 'lifestyle', 'fashion']

  const galleryImages = [
    { id: 1, category: 'portraits', src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800', title: 'Portrait Session 1' },
    { id: 2, category: 'events', src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800', title: 'Wedding Event' },
    { id: 3, category: 'portraits', src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800', title: 'Portrait Session 2' },
    { id: 4, category: 'fashion', src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800', title: 'Fashion Shoot' },
    { id: 5, category: 'lifestyle', src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800', title: 'Lifestyle Photography' },
    { id: 6, category: 'portraits', src: 'https://images.unsplash.com/photo-1492681290082-e932832941e6?w=800', title: 'Portrait Session 3' },
    { id: 7, category: 'events', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800', title: 'Corporate Event' },
    { id: 8, category: 'fashion', src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800', title: 'Editorial Fashion' },
    { id: 9, category: 'lifestyle', src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', title: 'Lifestyle Moments' },
    { id: 10, category: 'portraits', src: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=800', title: 'Portrait Session 4' },
    { id: 11, category: 'fashion', src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800', title: 'Fashion Campaign' },
    { id: 12, category: 'events', src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800', title: 'Special Event' },
  ]

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter)

  const handlePrevious = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1
    setSelectedImage(filteredImages[prevIndex])
  }

  const handleNext = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
    const nextIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0
    setSelectedImage(filteredImages[nextIndex])
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            My <span className="text-gradient">Portfolio</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore my collection of captured moments, emotions, and stories through the lens.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium capitalize transition-all ${
                filter === category
                  ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white'
                  : 'glass hover-glow'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedImage(image)}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{
                  height: index % 3 === 0 ? '400px' : index % 2 === 0 ? '500px' : '450px',
                }}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white font-semibold text-xl mb-1">{image.title}</h3>
                  <p className="text-gray-300 text-sm capitalize">{image.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Image Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            >
              <motion.button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-12 h-12 rounded-full glass flex items-center justify-center hover-glow z-10"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiX className="w-6 h-6 text-white" />
              </motion.button>

              <motion.button
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrevious()
                }}
                className="absolute left-4 w-12 h-12 rounded-full glass flex items-center justify-center hover-glow z-10"
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiChevronLeft className="w-6 h-6 text-white" />
              </motion.button>

              <motion.button
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
                className="absolute right-4 w-12 h-12 rounded-full glass flex items-center justify-center hover-glow z-10"
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiChevronRight className="w-6 h-6 text-white" />
              </motion.button>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-6xl w-full"
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                  <h3 className="text-white font-semibold text-2xl mb-2">
                    {selectedImage.title}
                  </h3>
                  <p className="text-gray-300 capitalize">{selectedImage.category}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Portfolio

