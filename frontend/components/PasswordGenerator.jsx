"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Copy, RefreshCw } from "lucide-react"
import { Slider } from "./ui/slider"
import { Checkbox } from "./ui/checkbox"

export default function PasswordGenerator({ onPasswordGenerated }) {
  const [length, setLength] = useState([12])
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(false)
  const [generatedPassword, setGeneratedPassword] = useState("")

  const generatePassword = () => {
    let charset = ""
    if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz"
    if (includeNumbers) charset += "0123456789"
    if (includeSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?"

    if (!charset) return

    let password = ""
    for (let i = 0; i < length[0]; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length))
    }

    setGeneratedPassword(password)
  }

  const copyToClipboard = async () => {
    if (generatedPassword) {
      await navigator.clipboard.writeText(generatedPassword)
    }
  }

  const usePassword = () => {
    if (generatedPassword && onPasswordGenerated) {
      onPasswordGenerated(generatedPassword)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-green-200 shadow-lg"
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Password Generator</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Length: {length[0]}</label>
          <Slider value={length} onValueChange={setLength} max={50} min={4} step={1} className="w-full" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="uppercase" checked={includeUppercase} onCheckedChange={setIncludeUppercase} />
            <label htmlFor="uppercase" className="text-sm text-gray-700">
              Uppercase
            </label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="lowercase" checked={includeLowercase} onCheckedChange={setIncludeLowercase} />
            <label htmlFor="lowercase" className="text-sm text-gray-700">
              Lowercase
            </label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="numbers" checked={includeNumbers} onCheckedChange={setIncludeNumbers} />
            <label htmlFor="numbers" className="text-sm text-gray-700">
              Numbers
            </label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="symbols" checked={includeSymbols} onCheckedChange={setIncludeSymbols} />
            <label htmlFor="symbols" className="text-sm text-gray-700">
              Symbols
            </label>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={generatePassword}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Generate Password
        </motion.button>

        {generatedPassword && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-50 rounded-lg p-3 border"
          >
            <div className="flex items-center justify-between">
              <code className="text-sm font-mono text-gray-800 break-all">{generatedPassword}</code>
              <div className="flex gap-2 ml-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={copyToClipboard}
                  className="p-1 text-gray-600 hover:text-green-600 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={usePassword}
                  className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
                >
                  Use
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
