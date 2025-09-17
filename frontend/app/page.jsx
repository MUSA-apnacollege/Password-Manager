import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Manager } from "@/components/Manager"
import FloatingElements from "@/components/FloatingElements"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 dark:from-gray-900 dark:via-green-900/20 dark:to-gray-900 flex flex-col relative overflow-hidden">
      <FloatingElements />
      <Navbar />
      <main className="flex-1 relative z-10">
        <Manager />
      </main>
      <Footer />
    </div>
  )
}
