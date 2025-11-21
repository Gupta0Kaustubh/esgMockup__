"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Settings, Trash2, ArrowLeft, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function MetricsPage() {
    return (
        <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950/50">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="/dashboard">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div className="font-bold text-xl">Metric Configuration</div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
                            <Link href="/admin/metrics/create">
                                <Plus className="mr-2 h-4 w-4" />
                                Create Metric
                            </Link>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container py-8 max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Defined Metrics</h1>
                        <p className="text-muted-foreground">
                            Manage the library of ESG metrics available for surveys.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search metrics..." className="pl-8 bg-background" />
                    </div>
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                    </Button>
                </div>

                <div className="grid gap-4">
                    {[
                        { name: "GHG Emissions (Scope 1)", category: "Environmental", type: "Numeric", required: true, logic: "Range (0-100000)" },
                        { name: "GHG Emissions (Scope 2)", category: "Environmental", type: "Numeric", required: true, logic: "None" },
                        { name: "Board Diversity", category: "Governance", type: "Percentage", required: true, logic: "Range (0-100)" },
                        { name: "Employee Turnover", category: "Social", type: "Percentage", required: false, logic: "None" },
                        { name: "Data Privacy Policy", category: "Governance", type: "Boolean", required: true, logic: "Unlock: Privacy Breaches" },
                        { name: "Privacy Breaches", category: "Governance", type: "Numeric", required: false, logic: "Conditional (Locked)" },
                        { name: "Health & Safety Incidents", category: "Social", type: "Numeric", required: true, logic: "None" },
                        { name: "Renewable Energy Usage", category: "Environmental", type: "Percentage", required: false, logic: "Calculation" },
                    ].map((metric, i) => (
                        <Card key={i} className="hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 py-4">
                                <div className="flex items-center gap-4">
                                    <div className={`w-2 h-12 rounded-full ${metric.category === 'Environmental' ? 'bg-green-500' :
                                            metric.category === 'Social' ? 'bg-blue-500' : 'bg-purple-500'
                                        }`} />
                                    <div className="space-y-1">
                                        <CardTitle className="text-base font-medium flex items-center gap-2">
                                            {metric.name}
                                            {metric.required && <Badge variant="secondary" className="text-[10px] h-5">Required</Badge>}
                                        </CardTitle>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <span className="font-medium text-foreground">{metric.category}</span>
                                            <span>•</span>
                                            <span>{metric.type}</span>
                                            <span>•</span>
                                            <span className="italic">{metric.logic}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Button variant="ghost" size="icon">
                                        <Settings className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/90 hover:bg-destructive/10">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    )
}
