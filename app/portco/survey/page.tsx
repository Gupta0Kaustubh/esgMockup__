"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Save } from "lucide-react"
import Link from "next/link"
import { CategoryCard } from "@/components/survey/category-card"
import { SURVEY_DATA } from "@/lib/survey-data"

export default function SurveyPage() {
    return (
        <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950/50 flex flex-col">
            <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <Link className="flex items-center gap-2" href="/">
                            <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shadow-lg shadow-secondary/20">
                                <span className="text-secondary-foreground font-bold text-xl">O</span>
                            </div>
                            <span className="text-xl font-bold text-foreground tracking-tight">Oakley</span>
                        </Link>
                        <Separator orientation="vertical" className="h-8 hidden sm:block" />
                        <div className="hidden sm:flex flex-col">
                            <span className="text-sm font-semibold">Acme Corp</span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Q3 2024 ESG Assessment</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="hidden md:flex flex-col items-end mr-2">
                            <div className="text-xs text-muted-foreground mb-1">Overall Progress</div>
                            <div className="w-32 h-2 bg-secondary/20 rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-[45%] rounded-full" />
                            </div>
                        </div>
                        <Button variant="outline" size="sm" className="hidden sm:flex">
                            <Save className="mr-2 h-4 w-4" />
                            Save Draft
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white shadow-sm">
                            Submit
                        </Button>
                    </div>
                </div>
            </header>

            <main className="flex-1 container mx-auto py-8">
                <div className="mb-8 max-w-3xl">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Complete Your Assessment</h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        Please provide accurate data for each section. Your responses directly impact your ESG score.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
                    {SURVEY_DATA.map((category) => (
                        <div key={category.id} className="space-y-6" style={{ '--category-color': category.colorClass.includes('green') ? '#22c55e' : category.colorClass.includes('blue') ? '#3b82f6' : '#a855f7' } as React.CSSProperties}>
                            <CategoryCard
                                id={category.id}
                                title={category.title}
                                description={category.description}
                                icon={category.icon}
                                colorClass={category.colorClass}
                                progress={category.progress}
                                questionCount={category.questions.length}
                            />
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex justify-center">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        All changes are saved automatically
                    </p>
                </div>
            </main>
        </div>
    )
}
