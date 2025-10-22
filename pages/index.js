import Tabs from '../components/Tabs'
import Gallery from '../components/Gallery'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-10">
      <div className="grid grid-cols-2 gap-10 w-full max-w-6xl">
        <div className="hidden md:block"></div>
        <div className="space-y-6">
          <Tabs />
          <Gallery />
        </div>
      </div>
    </main>
  )
}
