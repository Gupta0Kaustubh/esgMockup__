import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, CheckCircle2, LayoutDashboard, LogIn, FileText, Settings, Users, FileCheck } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shadow-lg shadow-secondary/20">
              <span className="text-secondary-foreground font-bold text-xl">O</span>
            </div>
            <span className="text-xl font-bold text-foreground tracking-tight">Oakley</span>
          </div>
          <div className="flex gap-4 items-center">
            <Link href="/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Sign In
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md shadow-secondary/20">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary-foreground mb-6">
          <span className="flex h-2 w-2 rounded-full bg-secondary mr-2"></span>
          New: ESG Reporting Standards 2025
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-6 max-w-4xl">
          Simplify your <span className="text-secondary">ESG Journey</span> with intelligent automation
        </h1>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl">
          Oakley helps organizations collect, analyze, and report Environmental, Social, and Governance data with ease and precision.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/login">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 h-12">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/demo">
            <Button variant="outline" size="lg" className="text-lg px-8 h-12">
              View Demo
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Everything you need for ESG compliance</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools to manage your sustainability data, engage stakeholders, and generate audit-ready reports.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <Settings className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Easy Configuration</h3>
              <p className="text-muted-foreground">
                Set up surveys with custom requirements and document uploads in seconds.
              </p>
            </div >

            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">User Management</h3>
              <p className="text-muted-foreground">
                Distribute surveys to respondents and track completion status in real-time.
              </p>
            </div>

            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Document Support</h3>
              <p className="text-muted-foreground">
                Collect supporting documents and evidence for compliance verification.
              </p>
            </div>

            <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">Advanced Analytics</h3>
              <p className="text-muted-foreground">
                Get detailed insights and reports on ESG performance across all topics.
              </p>
            </div>
          </div >
        </div >
      </section >

      {/* CTA Section */}
      < section className="bg-white border-t border-border py-16" >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Ready to transform your ESG reporting?</h2>
          <Link
            href="/admin/dashboard"
            className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition font-medium"
          >
            Start for Free
          </Link>
        </div>
      </section >

      {/* Footer */}
      < footer className="bg-primary border-t border-border py-8" >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2025 Oakley ESG Platform. Professional ESG Assessment Solutions.</p>
        </div>
      </footer >
    </div >
  )
}
