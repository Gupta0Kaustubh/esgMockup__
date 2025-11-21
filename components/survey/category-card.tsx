"use client"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"
import Link from "next/link"

interface CategoryCardProps {
    id: string
    title: string
    description: string
    icon: LucideIcon
    colorClass: string // e.g., "text-green-500" or "bg-green-500"
    questionCount: number
    progress?: number
}

export function CategoryCard({
    id,
    title,
    description,
    icon: Icon,
    colorClass,
    questionCount,
    progress = 0
}: CategoryCardProps) {
    return (
        <Card className="flex flex-col overflow-hidden border-t-4 shadow-md hover:shadow-lg transition-shadow duration-300" style={{ borderTopColor: 'var(--category-color)' }}>
            <CardHeader className="pb-3 bg-muted/20">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={cn("p-2 rounded-md bg-background shadow-sm", colorClass)}>
                            <Icon className="h-5 w-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">{title}</CardTitle>
                        </div>
                    </div>
                    <div className="text-xs font-medium text-muted-foreground bg-background px-2 py-1 rounded border">
                        {progress}% Done
                    </div>
                </div>
            </CardHeader>

            <CardContent className="pt-6 pb-6">
                <div className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
                        {description}
                    </p>

                    <div className="flex items-center justify-between text-sm font-medium">
                        <span className="text-muted-foreground">Total Metrics</span>
                        <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded-full text-xs">
                            {questionCount}
                        </span>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="pt-2 pb-6">
                <Link href={`/portco/survey/${id}`} className="w-full">
                    <Button className="w-full" variant="outline">
                        View Metrics
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    )
}
