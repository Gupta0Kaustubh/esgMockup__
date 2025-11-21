"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

interface QuestionCardProps {
    title: string
    description?: string
    required?: boolean
    children: React.ReactNode
    className?: string
}

export function QuestionCard({
    title,
    description,
    required = false,
    children,
    className
}: QuestionCardProps) {
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <div className={cn("space-y-3 p-4 rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md", className)}>
            <div className="flex items-start justify-between gap-4">
                <div className="space-y-1 flex-1">
                    <h4 className="text-sm font-semibold leading-none tracking-tight flex items-center gap-2">
                        {title}
                        {required && (
                            <span className="text-[10px] font-bold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded uppercase tracking-wider">
                                Required
                            </span>
                        )}
                    </h4>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => setIsExpanded(!isExpanded)}
                >
                    {isExpanded ? (
                        <>
                            Hide Details <ChevronUp className="ml-1 h-3 w-3" />
                        </>
                    ) : (
                        <>
                            Show Details <ChevronDown className="ml-1 h-3 w-3" />
                        </>
                    )}
                </Button>
            </div>

            <div className="pt-2">
                {children}
            </div>

            {isExpanded && (
                <div className="pt-4 mt-4 border-t text-sm text-muted-foreground bg-muted/30 -mx-4 -mb-4 p-4 rounded-b-lg animate-in slide-in-from-top-2 duration-200">
                    <div className="space-y-2">
                        <p className="font-medium text-foreground">Description</p>
                        <p>{description}</p>

                        {/* Placeholder for future tags/guidance */}
                        <div className="flex gap-2 mt-3">
                            <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary/10 text-secondary hover:bg-secondary/20">
                                Guidance Available
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
