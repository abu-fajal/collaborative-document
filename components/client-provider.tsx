"use client"

import type React from "react"
import { useEffect } from "react"
import { initializeSampleDocuments } from "@/lib/storage"

export function ClientProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize sample documents on first visit
    initializeSampleDocuments()
  }, [])

  return <>{children}</>
}
