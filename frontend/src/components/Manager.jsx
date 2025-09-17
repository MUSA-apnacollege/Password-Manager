"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { toast } from "react-hot-toast"
import { FaEye, FaEyeSlash, FaCopy, FaEdit, FaTrash, FaPlus, FaSearch, FaDownload, FaUpload } from "react-icons/fa"
import { v4 as uuidv4 } from "uuid"
import PasswordGenerator from "./PasswordGenerator"

const Manager = () => {
  const [form, setForm] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])
  const [showPassword, setShowPassword] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [showGenerator, setShowGenerator] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const passwords = localStorage.getItem("passwords")
    if (passwords) {
      setPasswordArray(JSON.parse(passwords))
    }
  }, [])

  const savePassword = async () => {
    if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
      setIsLoading(true)

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      const newPassword = { ...form, id: editingId || uuidv4() }
      let updatedPasswords

      if (editingId) {
        updatedPasswords = passwordArray.map((item) => (item.id === editingId ? newPassword : item))
        toast.success("Password updated successfully!")
        setEditingId(null)
      } else {
        updatedPasswords = [...passwordArray, newPassword]
        toast.success("Password saved successfully!")
      }

      setPasswordArray(updatedPasswords)
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords))
      setForm({ site: "", username: "", password: "" })
      setIsLoading(false)
    } else {
      toast.error("All fields must be at least 4 characters long!")
    }
  }

  const deletePassword = (id) => {
    if (confirm("Do you really want to delete this password?")) {
      const updatedPasswords = passwordArray.filter((item) => item.id !== id)
      setPasswordArray(updatedPasswords)
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords))
      toast.success("Password deleted successfully!")
    }
  }

  const editPassword = (id) => {
    const password = passwordArray.find((item) => item.id === id)
    setForm(password)
    setEditingId(id)
    toast.info("Editing password...")
  }

  const copyText = (text) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard!")
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const filteredPasswords = passwordArray.filter(
    (item) =>
      item.site.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.username.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const exportPasswords = () => {
    const dataStr = JSON.stringify(passwordArray, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "passwords-backup.json"
    link.click()
    toast.success("Passwords exported successfully!")
  }

  const importPasswords = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importedPasswords = JSON.parse(e.target.result)
          setPasswordArray(importedPasswords)
          localStorage.setItem("passwords", JSON.stringify(importedPasswords))
          toast.success("Passwords imported successfully!")
        } catch (error) {
          toast.error("Invalid file format!")
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-6xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Pass<span className="text-green-600">OP</span>
        </h1>
        <p className="text-gray-600">Your own Password Manager</p>
      </motion.div>

      {/* Password Form */}
      <motion.div
        className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border border-green-200"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="flex-1 px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
            type="text"
            name="site"
          />
          <input
            value={form.username}
            onChange={handleChange}
            placeholder="Enter Username"
            className="flex-1 px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
            type="text"
            name="username"
          />
          <div className="flex-1 relative">
            <input
              value={form.password}
              onChange={handleChange}
              placeholder="Enter Password"
              className="w-full px-4 py-3 pr-12 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
              type={showPassword ? "text" : "password"}
              name="password"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-green-600 transition-colors"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <motion.button
            onClick={savePassword}
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 disabled:opacity-50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaPlus />
            {isLoading ? "Saving..." : editingId ? "Update Password" : "Save Password"}
          </motion.button>

          <motion.button
            onClick={() => setShowGenerator(!showGenerator)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Generate Password
          </motion.button>

          <motion.button
            onClick={exportPasswords}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaDownload />
          </motion.button>

          <label className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-3 rounded-lg transition-all cursor-pointer">
            <FaUpload />
            <input type="file" accept=".json" onChange={importPasswords} className="hidden" />
          </label>
        </div>

        <AnimatePresence>
          {showGenerator && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4"
            >
              <PasswordGenerator onGenerate={(password) => setForm({ ...form, password })} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Search Bar */}
      <motion.div className="mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search passwords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white/80 backdrop-blur-sm"
          />
        </div>
      </motion.div>

      {/* Passwords Table */}
      <motion.div
        className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-green-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="bg-green-600 text-white p-4">
          <h2 className="text-xl font-semibold">Your Passwords ({filteredPasswords.length})</h2>
        </div>

        {filteredPasswords.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p className="text-lg">No passwords saved yet!</p>
            <p className="text-sm">Add your first password above to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-green-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Site
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Username
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Password
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <AnimatePresence>
                  {filteredPasswords.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                      className="hover:bg-green-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-gray-900">{item.site}</span>
                          <button
                            onClick={() => copyText(item.site)}
                            className="ml-2 text-gray-400 hover:text-green-600 transition-colors"
                          >
                            <FaCopy />
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-sm text-gray-900">{item.username}</span>
                          <button
                            onClick={() => copyText(item.username)}
                            className="ml-2 text-gray-400 hover:text-green-600 transition-colors"
                          >
                            <FaCopy />
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-sm text-gray-900">{"*".repeat(item.password.length)}</span>
                          <button
                            onClick={() => copyText(item.password)}
                            className="ml-2 text-gray-400 hover:text-green-600 transition-colors"
                          >
                            <FaCopy />
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => editPassword(item.id)}
                            className="text-blue-600 hover:text-blue-900 transition-colors"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => deletePassword(item.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default Manager
