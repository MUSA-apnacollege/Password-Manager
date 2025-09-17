"use client"

import { motion } from "framer-motion"
import { Heart, Github } from "lucide-react"

export function Footer() {
  return (
    <motion.footer
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-green-800/80 dark:bg-green-900/80 backdrop-blur-md border-t border-green-700 dark:border-green-600 mt-auto"
    >
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <motion.div className="flex items-center space-x-2 text-white font-sans" whileHover={{ scale: 1.05 }}>
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-400 fill-current animate-pulse" />
            <span>by Your Name</span>
          </motion.div>

          <div className="flex items-center space-x-6">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-white hover:text-green-300 transition-colors font-sans"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="h-5 w-5" />
              <span>GitHub</span>
            </motion.a>

            <div className="text-sm text-gray-200 font-sans">
              <span>🔒 Your passwords stay local & secure</span>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
