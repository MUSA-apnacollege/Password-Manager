"use client"

import { motion } from "framer-motion"
import { FaHeart, FaGithub } from "react-icons/fa"

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="bg-green-800/90 backdrop-blur-md text-white py-8 mt-16 border-t border-green-700/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div className="flex items-center space-x-2 mb-4 md:mb-0" whileHover={{ scale: 1.05 }}>
            <span className="text-gray-300">Created with</span>
            <FaHeart className="text-red-400 animate-pulse" />
            <span className="text-gray-300">by</span>
            <span className="font-semibold text-green-300">Your Name</span>
          </motion.div>

          <div className="flex items-center space-x-6">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub className="text-xl" />
              <span>GitHub</span>
            </motion.a>

            <div className="text-sm text-gray-400">
              <span>🔒 Your passwords are stored locally and encrypted</span>
            </div>
          </div>
        </div>

        <motion.div
          className="mt-4 pt-4 border-t border-green-700/50 text-center text-sm text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p>&copy; 2024 PassOP. All rights reserved. Keep your passwords safe!</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer
