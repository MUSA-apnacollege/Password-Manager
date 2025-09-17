"use client"

import { motion } from "framer-motion"
import { Shield, Lock } from "lucide-react"

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-green-800/90 dark:bg-green-900/90 backdrop-blur-md border-b border-green-700 dark:border-green-600 sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="relative">
              <Shield className="h-8 w-8 text-green-300" />
              <Lock className="h-4 w-4 text-green-200 absolute -bottom-1 -right-1" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-sans">
                <span className="text-white">Pass</span>
                <span className="text-green-300">OP</span>
                <span className="text-green-200">/&gt;</span>
              </h1>
              <p className="text-sm text-white font-sans">Your own Password Manager</p>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="hidden md:flex items-center space-x-2 text-sm text-white font-sans">
              <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
              <span>Secure & Local</span>
            </div>
            <div className="hidden lg:flex flex-col items-end text-xs text-gray-200">
              <span className="font-sans">Font: Geist Sans</span>
              <span className="font-mono">Mono: Geist Mono</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  )
}
