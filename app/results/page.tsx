"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Download, TrendingUp, Users, CheckCircle2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const MOCK_RESULTS = {
  totalResponses: 32,
  completionRate: 72,
  averageScore: 78,
  topicPerformance: [
    { name: "Environmental", score: 82, responses: 32 },
    { name: "Social", score: 75, responses: 32 },
    { name: "Governance", score: 78, responses: 32 },
    { name: "Strategic", score: 71, responses: 32 },
  ],
  timeline: [
    { date: "Day 1", responses: 3, target: 5 },
    { date: "Day 2", responses: 8, target: 10 },
    { date: "Day 3", responses: 15, target: 15 },
    { date: "Day 4", responses: 24, target: 25 },
    { date: "Today", responses: 32, target: 35 },
  ],
  responseStatus: [
    { name: "Completed", value: 32, color: "#ff4d00" },
    { name: "In Progress", value: 8, color: "#0066cc" },
    { name: "Not Started", value: 5, color: "#e5e7eb" },
  ],
}

export default function ResultsPage() {
  const [surveyResponses, setSurveyResponses] = useState([])
  const [surveys, setSurveys] = useState([])
  const [selectedSurvey, setSelectedSurvey] = useState<string | null>(null)

  useEffect(() => {
    const responses = JSON.parse(localStorage.getItem("surveyResponses") || "[]")
    const surveys = JSON.parse(localStorage.getItem("surveys") || "[]")
    setSurveyResponses(responses)
    setSurveys(surveys)

    if (surveys.length > 0) {
      setSelectedSurvey(surveys[surveys.length - 1].title)
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950/50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-secondary-foreground font-bold text-sm">O</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm leading-none">Oakley</span>
                <span className="text-xs text-muted-foreground">Analytics</span>
              </div>
            </div>
          </div>
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
        </div>
      </header>

      <main className="container py-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Survey Results</h1>
            <p className="text-muted-foreground">
              Real-time analytics and insights for your ESG assessments.
            </p>
          </div>
          {surveys.length > 0 && (
            <div className="w-full md:w-[250px]">
              <Select value={selectedSurvey || ""} onValueChange={setSelectedSurvey}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Survey" />
                </SelectTrigger>
                <SelectContent>
                  {surveys.map((survey: any) => (
                    <SelectItem key={survey.createdAt} value={survey.title}>
                      {survey.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Responses</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{MOCK_RESULTS.totalResponses}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500 font-medium">+15%</span> from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{MOCK_RESULTS.completionRate}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500 font-medium">On track</span> for target
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average ESG Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{MOCK_RESULTS.averageScore}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500 font-medium">+5 pts</span> vs 2023 benchmark
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="col-span-1">
            <CardHeader>
              <CardTitle>Topic Performance</CardTitle>
              <CardDescription>Average scores across ESG categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_RESULTS.topicPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                      cursor={{ fill: 'transparent' }}
                    />
                    <Bar dataKey="score" fill="#ff4d00" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-1">
            <CardHeader>
              <CardTitle>Response Status</CardTitle>
              <CardDescription>Distribution of survey completion status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={MOCK_RESULTS.responseStatus}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {MOCK_RESULTS.responseStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                {MOCK_RESULTS.responseStatus.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Response Timeline</CardTitle>
            <CardDescription>Daily submission volume vs target</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_RESULTS.timeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px" }} />
                  <Line
                    type="monotone"
                    dataKey="responses"
                    stroke="#ff4d00"
                    strokeWidth={3}
                    dot={{ fill: "#ff4d00", r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Submissions</CardTitle>
            <CardDescription>Latest survey responses from portfolio companies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Company</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Score</th>
                    <th className="px-4 py-3 rounded-tr-lg">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(5)].map((_, idx) => (
                    <tr key={idx} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium">Portfolio Company #{idx + 1}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 font-bold">{70 + Math.floor(Math.random() * 25)}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          Completed
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
