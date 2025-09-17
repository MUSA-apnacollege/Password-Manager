"use client"

import { motion } from "framer-motion"
import { FaShieldAlt, FaLock } from "react-icons/fa"

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-green-800/90 backdrop-blur-md shadow-lg border-b border-green-700/50 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="flex items-center space-x-2">
              <FaShieldAlt className="text-white text-2xl" />
              <FaLock className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Pass<span className="text-green-300">OP</span>
              </h1>
              <p className="text-xs text-gray-300">Your own Password Manager</p>
            </div>
          </motion.div>

          <motion.div
            className="hidden md:flex items-center space-x-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-sm text-gray-300">
              <span className="font-medium text-white">Fonts:</span> Inter, Roboto Mono
            </div>
            <div className="flex items-center space-x-2 text-gray-300">
              <FaShieldAlt className="text-green-300" />
              <span className="text-sm">Secure & Encrypted</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
