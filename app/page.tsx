import { Hero } from "@/components/hotel/Hero"
import { About } from "@/components/hotel/About"
import { Rooms } from "@/components/hotel/Rooms"
import { Services } from "@/components/hotel/Services"
import { Contact } from "@/components/hotel/Contact"
import { ChatWidget } from "@/components/chat/ChatWidget"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Rooms />
      <Services />
      <Contact />

      {/* Footer */}
      <footer className="bg-brand-dark py-6 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Villa Levante · Tutti i diritti riservati
          </p>
          <p className="text-xs text-white/30 max-w-md">
            <span className="text-white/50 font-medium">Villa Levante è un esempio dimostrativo</span>{" "}
            costruito da{" "}
            <a
              href="https://fabiodelli.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-sand hover:underline"
            >
              Fabio Delli
            </a>{" "}
            per mostrare le possibilità di integrazione AI nell&apos;hospitality. Non è una struttura
            ricettiva reale.
          </p>
        </div>
      </footer>

      {/* Chat widget floating */}
      <ChatWidget />
    </main>
  )
}
