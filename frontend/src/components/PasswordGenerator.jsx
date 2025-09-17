"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FaCopy, FaSync } from "react-icons/fa"
import { toast } from "react-hot-toast"

const PasswordGenerator = ({ onGenerate }) => {
  const [length, setLength] = useState(12)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)
  const [generatedPassword, setGeneratedPassword] = useState("")

  const generatePassword = () => {
    let charset = ""
    if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz"
    if (includeNumbers) charset += "0123456789"
    if (includeSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?"

    if (charset === "") {
      toast.error("Please select at least one character type!")
      return
    }

    let password = ""
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length))
    }

    setGeneratedPassword(password)
    onGenerate(password)
    toast.success("Password generated!")
  }

  const copyPassword = () => {
    navigator.clipboard.writeText(generatedPassword)
    toast.success("Password copied to clipboard!")
  }

  return (
    <motion.div
      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Password Generator</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Length: {length}</label>
          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(Number.parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Uppercase (A-Z)</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Lowercase (a-z)</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Numbers (0-9)</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Symbols (!@#$)</span>
          </label>
        </div>

        <div className="flex gap-2">
          <motion.button
            onClick={generatePassword}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaSync />
            Generate
          </motion.button>

          {generatedPassword && (
            <motion.button
              onClick={copyPassword}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaCopy />
              Copy
            </motion.button>
          )}
        </div>

        {generatedPassword && (
          <motion.div
            className="bg-white p-3 rounded border border-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-sm text-gray-600 mb-1">Generated Password:</p>
            <p className="font-mono text-sm bg-gray-100 p-2 rounded break-all">{generatedPassword}</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default PasswordGenerator
