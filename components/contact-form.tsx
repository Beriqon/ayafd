"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, Loader2, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Status = "idle" | "loading" | "success" | "error"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setStatus("loading")
    const form = e.currentTarget
    const fd = new FormData(form)
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok) {
        setError(data.error ?? "Versturen mislukt.")
        setStatus("error")
        return
      }
      setStatus("success")
      form.reset()
    } catch {
      setError("Geen verbinding. Controleer uw internet en probeer opnieuw.")
      setStatus("error")
    }
  }

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-md sm:p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-8" strokeWidth={1.75} />
            </div>
            <h3 className="mt-4 text-xl font-semibold">Bericht verzonden</h3>
            <p className="mt-2 max-w-sm text-muted-foreground">
              Bedankt. We nemen zo snel mogelijk contact met u op — meestal binnen één
              werkdag.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-8 rounded-xl"
              onClick={() => setStatus("idle")}
            >
              Nog een bericht sturen
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Naam *</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Voor- en achternaam"
                  className="h-11 rounded-xl border-border bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefoon</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+31 6 …"
                  className="h-11 rounded-xl border-border bg-background"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="naam@voorbeeld.nl"
                className="h-11 rounded-xl border-border bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Bericht *</Label>
              <Textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Waar kunnen we u mee helpen?"
                className="min-h-32 rounded-xl border-border bg-background text-base"
              />
            </div>
            {error && (
              <p className="text-sm font-medium text-destructive" role="alert">
                {error}
              </p>
            )}
            <Button
              type="submit"
              disabled={status === "loading"}
              className="h-12 w-full rounded-xl text-base font-semibold shadow-md sm:w-auto sm:px-10"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Verzenden…
                </>
              ) : (
                <>
                  <Send className="mr-2 size-4" />
                  Verstuur bericht
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
