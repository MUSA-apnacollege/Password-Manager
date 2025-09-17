import { Toaster } from "react-hot-toast"
import Navbar from "./components/Navbar"
import Manager from "./components/Manager"
import Footer from "./components/Footer"
import FloatingElements from "./components/FloatingElements"

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 relative overflow-hidden">
      <FloatingElements />
      <Navbar />
      <main className="relative z-10">
        <Manager />
      </main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#10b981",
            color: "#fff",
          },
        }}
      />
    </div>
  )
}

export default App
