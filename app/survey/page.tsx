"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, FileText, Shield, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SurveyLandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shadow-lg shadow-secondary/20">
              <span className="text-secondary-foreground font-bold text-xl">O</span>
            </div>
            <span className="text-xl font-bold text-foreground tracking-tight">Oakley</span>
          </Link>
          <Link href="/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 container max-w-5xl mx-auto py-16 px-4">
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary/10 text-secondary">
            Q3 2024 Assessment
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            ESG Portfolio Assessment
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Please complete the following assessment to help us track and improve Environmental, Social, and Governance performance across our portfolio.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Link href="/portco/survey">
              <Button size="lg" className="h-12 px-8 text-base bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg shadow-secondary/20">
                Start Assessment <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-card/50 border-border/60">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-green-500" />
              </div>
              <CardTitle>Environmental</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Track energy consumption, GHG emissions, and sustainability initiatives.
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border/60">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-500" />
              </div>
              <CardTitle>Social</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Report on workforce diversity, employee engagement, and community impact.
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border/60">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-purple-500" />
              </div>
              <CardTitle>Governance</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Detail board composition, policies, and compliance frameworks.
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 bg-muted/30 rounded-2xl p-8 border border-border/50">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            Assessment Instructions
          </h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="font-medium text-foreground">1.</span>
              <span>All sections marked as "Required" must be completed before submission.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-medium text-foreground">2.</span>
              <span>You can save your progress as a draft and return later.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-medium text-foreground">3.</span>
              <span>Supporting documents can be uploaded directly in the relevant sections.</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}
