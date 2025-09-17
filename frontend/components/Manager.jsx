"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff, Copy, Edit, Trash2, Plus, Search, Download, Upload, Wand2 } from "lucide-react"
import PasswordGenerator from "./PasswordGenerator"

export function Manager() {
  const [form, setForm] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setPasswordArray] = useState([])
  const [showPassword, setShowPassword] = useState(false)
  const [showPasswords, setShowPasswords] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [notification, setNotification] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showGenerator, setShowGenerator] = useState(false)

  const API_BASE_URL = "http://localhost:5000/api/passwords"

  useEffect(() => {
    loadPasswords()
  }, [])

  const loadPasswords = async () => {
    try {
      const response = await fetch(API_BASE_URL)
      const data = await response.json()

      if (data.success) {
        const transformedPasswords = data.data.map((item) => ({
          id: item._id,
          site: item.website,
          username: item.username,
          password: item.password,
        }))
        setPasswordArray(transformedPasswords)
        localStorage.setItem("passwords", JSON.stringify(transformedPasswords))
      } else {
        const passwords = localStorage.getItem("passwords")
        if (passwords) {
          setPasswordArray(JSON.parse(passwords))
        }
      }
    } catch (error) {
      console.error("Error loading passwords:", error)
      const passwords = localStorage.getItem("passwords")
      if (passwords) {
        setPasswordArray(JSON.parse(passwords))
      }
      showNotification("Backend not available, using local storage")
    }
  }

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(""), 3000)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    showNotification("Copied to clipboard!")
  }

  const savePassword = async () => {
    if (!form.site || !form.username || !form.password) {
      showNotification("Please fill all fields!")
      return
    }

    setIsLoading(true)

    try {
      const passwordData = {
        website: form.site,
        username: form.username,
        password: form.password,
      }

      let response
      if (editingId) {
        response = await fetch(`${API_BASE_URL}/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(passwordData),
        })
      } else {
        response = await fetch(API_BASE_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(passwordData),
        })
      }

      const data = await response.json()

      if (data.success) {
        await loadPasswords()
        showNotification(editingId ? "Password updated!" : "Password saved!")
        setEditingId(null)
        setForm({ site: "", username: "", password: "" })
      } else {
        showNotification("Error: " + (data.message || "Failed to save password"))
      }
    } catch (error) {
      console.error("Error saving password:", error)
      const newPassword = {
        ...form,
        id: editingId || Date.now().toString(),
      }

      let updatedPasswords
      if (editingId) {
        updatedPasswords = passwordArray.map((item) => (item.id === editingId ? newPassword : item))
        showNotification("Password updated (locally)!")
        setEditingId(null)
      } else {
        updatedPasswords = [...passwordArray, newPassword]
        showNotification("Password saved (locally)!")
      }

      setPasswordArray(updatedPasswords)
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords))
      setForm({ site: "", username: "", password: "" })
    }

    setIsLoading(false)
  }

  const deletePassword = async (id) => {
    if (confirm("Do you really want to delete this password?")) {
      try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
          method: "DELETE",
        })

        const data = await response.json()

        if (data.success) {
          await loadPasswords()
          showNotification("Password deleted!")
        } else {
          showNotification("Error: " + (data.message || "Failed to delete password"))
        }
      } catch (error) {
        console.error("Error deleting password:", error)
        const updatedPasswords = passwordArray.filter((item) => item.id !== id)
        setPasswordArray(updatedPasswords)
        localStorage.setItem("passwords", JSON.stringify(updatedPasswords))
        showNotification("Password deleted (locally)!")
      }
    }
  }

  const editPassword = (id) => {
    const password = passwordArray.find((item) => item.id === id)
    setForm(password)
    setEditingId(id)
  }

  const togglePasswordVisibility = (id) => {
    setShowPasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const getPasswordStrength = (password) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[a-z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++

    if (strength <= 2) return { level: "Weak", color: "text-red-500", bg: "bg-red-500" }
    if (strength <= 3) return { level: "Medium", color: "text-yellow-500", bg: "bg-yellow-500" }
    return { level: "Strong", color: "text-green-500", bg: "bg-green-500" }
  }

  const exportPasswords = () => {
    const dataStr = JSON.stringify(passwordArray, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = "passwords.json"
    link.click()
    showNotification("Passwords exported!")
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
          showNotification("Passwords imported!")
        } catch (error) {
          showNotification("Invalid file format!")
        }
      }
      reader.readAsText(file)
    }
  }

  const filteredPasswords = passwordArray.filter(
    (item) =>
      item.site.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.username.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const strengthInfo = getPasswordStrength(form.password)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 py-8 max-w-6xl"
    >
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: 100 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -50, x: 100 }}
            className="fixed top-20 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 font-sans"
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4 font-sans">
          <span className="text-green-600">Pass</span>
          <span className="text-gray-800 dark:text-white">OP</span>
          <span className="text-green-500">/&gt;</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 font-sans">Your own Password Manager</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 mb-8 border border-green-200 dark:border-green-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white font-sans">
            {editingId ? "Edit Password" : "Add New Password"}
          </h2>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowGenerator(!showGenerator)}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-sans"
            >
              <Wand2 className="h-4 w-4" />
              <span>Generate</span>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {showGenerator && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <PasswordGenerator onGenerate={(password) => setForm((prev) => ({ ...prev, password }))} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <motion.div whileFocus={{ scale: 1.02 }}>
            <input
              value={form.site}
              onChange={(e) => setForm({ ...form, site: e.target.value })}
              placeholder="Enter website URL"
              type="text"
              className="w-full px-4 py-3 border border-green-300 dark:border-green-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm font-sans"
            />
          </motion.div>

          <motion.div whileFocus={{ scale: 1.02 }}>
            <input
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="Enter Username"
              type="text"
              className="w-full px-4 py-3 border border-green-300 dark:border-green-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm font-sans"
            />
          </motion.div>

          <motion.div whileFocus={{ scale: 1.02 }} className="relative">
            <input
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter Password"
              type={showPassword ? "text" : "password"}
              className="w-full px-4 py-3 pr-12 border border-green-300 dark:border-green-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm font-sans"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </motion.div>
        </div>

        {form.password && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 flex items-center space-x-3"
          >
            <span className="text-sm text-gray-600 dark:text-gray-300 font-sans">Password Strength:</span>
            <div className="flex items-center space-x-2">
              <div className="w-20 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                <div
                  className={`h-full ${strengthInfo.bg} transition-all duration-300`}
                  style={{
                    width: `${getPasswordStrength(form.password).level === "Weak" ? 33 : getPasswordStrength(form.password).level === "Medium" ? 66 : 100}%`,
                  }}
                />
              </div>
              <span className={`text-sm font-medium ${strengthInfo.color} font-sans`}>{strengthInfo.level}</span>
            </div>
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={savePassword}
          disabled={isLoading}
          className="w-full md:w-auto flex items-center justify-center space-x-2 px-8 py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-lg transition-colors font-bold font-sans"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <>
              <Plus className="h-5 w-5" />
              <span>{editingId ? "Update Password" : "Save Password"}</span>
            </>
          )}
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl p-6 mb-8 border border-green-200 dark:border-green-700"
      >
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search passwords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-green-300 dark:border-green-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm font-sans"
            />
          </div>

          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={exportPasswords}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-sans"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </motion.button>

            <motion.label
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors cursor-pointer font-sans"
            >
              <Upload className="h-4 w-4" />
              <span>Import</span>
              <input type="file" accept=".json" onChange={importPasswords} className="hidden" />
            </motion.label>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border border-green-200 dark:border-green-700"
      >
        <div className="p-6 border-b border-green-200 dark:border-green-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white font-sans">
            Your Passwords ({filteredPasswords.length})
          </h2>
        </div>

        {filteredPasswords.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-12 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <p className="text-xl text-gray-500 dark:text-gray-400 font-sans">
              {searchTerm ? "No passwords match your search" : "No passwords saved yet"}
            </p>
            <p className="text-gray-400 dark:text-gray-500 mt-2 font-sans">
              {searchTerm ? "Try a different search term" : "Add your first password above"}
            </p>
          </motion.div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-green-50 dark:bg-green-900/20">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 font-sans">
                    Site
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 font-sans">
                    Username
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 font-sans">
                    Password
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300 font-sans">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredPasswords.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-green-100 dark:border-green-800 hover:bg-green-50/50 dark:hover:bg-green-900/10 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-green-600 dark:text-green-300 font-sans">
                              {item.site.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-gray-800 dark:text-gray-200 font-medium font-sans">{item.site}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-600 dark:text-gray-300 font-sans">{item.username}</span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => copyToClipboard(item.username)}
                            className="text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                          >
                            <Copy className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-600 dark:text-gray-300 font-mono">
                            {showPasswords[item.id] ? item.password : "••••••••"}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => togglePasswordVisibility(item.id)}
                            className="text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                          >
                            {showPasswords[item.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => copyToClipboard(item.password)}
                            className="text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                          >
                            <Copy className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => editPassword(item.id)}
                            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                          >
                            <Edit className="h-4 w-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => deletePassword(item.id)}
                            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </motion.button>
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
