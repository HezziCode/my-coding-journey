"use client"

import { useEffect } from "react"
import Hero from "../components/hero"
import Main from "../components/main"
import AOS from "aos"
import "aos/dist/aos.css"

export default function Home() {
  useEffect(() => {
    AOS.init({
      easing: "ease-out-back",
      duration: 1200,
      delay: 100,
      mirror: true,
      anchorPlacement: "bottom-bottom",
      offset: 160,
    })
    AOS.refresh()
  }, [])

  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <Main />
    </main>
  )
}

