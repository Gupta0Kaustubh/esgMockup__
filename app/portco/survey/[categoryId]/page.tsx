"use client"

import { useParams, notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Save, ArrowLeft, Upload, FileText, AlertCircle } from "lucide-react"
import { QuestionCard } from "@/components/survey/question-card"
import { SURVEY_DATA } from "@/lib/survey-data"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { FileUploadModal } from "@/components/survey/file-upload-modal"

export default function CategoryPage() {
    const params = useParams()
    const categoryId = params.categoryId as string
    const category = SURVEY_DATA.find(c => c.id === categoryId)

    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
    const [uploadedFile, setUploadedFile] = useState<File | null>(null)

    if (!category) {
        notFound()
    }

    const handleFileUpload = (file: File) => {
        setUploadedFile(file)
        console.log("File uploaded:", file.name)
    }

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
                        <Link href="/portco/survey">
                            <Button variant="ghost" size="sm">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to Overview
                            </Button>
                        </Link>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white shadow-sm">
                            Save & Continue
                        </Button>
                    </div>
                </div>
            </header>

            <main className="flex-1 container max-w-4xl mx-auto py-8 px-4">
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-md bg-background shadow-sm ${category.colorClass}`}>
                            <category.icon className="h-6 w-6" />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">{category.title}</h1>
                    </div>
                    <p className="text-muted-foreground text-lg ml-11">
                        {category.description}
                    </p>
                </div>

                <div className="space-y-6">
                    {category.questions.map((question) => (
                        <QuestionCard
                            key={question.id}
                            title={question.title}
                            description={question.description}
                            required={question.required}
                        >
                            {question.type === 'number' && (
                                <div className="flex gap-2 max-w-xs">
                                    <Input type="number" placeholder={question.placeholder} className="font-mono" />
                                    {question.unit && (
                                        <div className="flex items-center px-3 border rounded-md bg-muted/50 text-muted-foreground text-sm whitespace-nowrap">
                                            {question.unit}
                                        </div>
                                    )}
                                </div>
                            )}

                            {question.type === 'radio' && question.options && (
                                <RadioGroup defaultValue={question.options[1].value} className="grid grid-cols-2 gap-4 max-w-md">
                                    {question.options.map((option) => (
                                        <div key={option.value}>
                                            <RadioGroupItem value={option.value} id={`${question.id}-${option.value}`} className="peer sr-only" />
                                            <Label
                                                htmlFor={`${question.id}-${option.value}`}
                                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all text-center"
                                            >
                                                {option.label}
                                            </Label>
                                        </div>
                                    ))}
                                </RadioGroup>
                            )}

                            {question.type === 'range' && (
                                <div className="relative pt-6 pb-2 max-w-md">
                                    <Input type="range" min={question.min} max={question.max} className="w-full accent-green-600 cursor-pointer" />
                                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                                        <span>{question.min}%</span>
                                        <span>{question.max}%</span>
                                    </div>
                                </div>
                            )}

                            {question.type === 'text' && (
                                <Textarea placeholder={question.placeholder} className="min-h-[100px] resize-none" />
                            )}

                            {question.type === 'select' && question.options && (
                                <Select>
                                    <SelectTrigger className="max-w-xs">
                                        <SelectValue placeholder="Select option" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {question.options.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}

                            {question.type === 'file' && (
                                <div>
                                    {uploadedFile ? (
                                        <div className="flex items-center justify-between p-3 border rounded-md bg-blue-50/50 border-blue-100 max-w-md">
                                            <div className="flex items-center gap-3 overflow-hidden">
                                                <div className="bg-blue-100 p-2 rounded text-blue-600">
                                                    <FileText className="h-4 w-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium truncate">{uploadedFile.name}</p>
                                                    <p className="text-xs text-muted-foreground">{(uploadedFile.size / 1024).toFixed(1)} KB</p>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => setUploadedFile(null)}>
                                                <span className="sr-only">Remove</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                            </Button>
                                        </div>
                                    ) : (
                                        <div
                                            onClick={() => setIsUploadModalOpen(true)}
                                            className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 hover:border-blue-400 transition-all cursor-pointer group max-w-md"
                                        >
                                            <div className="h-10 w-10 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                                <Upload className="h-5 w-5" />
                                            </div>
                                            <p className="text-sm font-medium text-foreground">Click to upload document</p>
                                            <p className="text-xs text-muted-foreground mt-1">PDF or DOCX (Max 5MB)</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </QuestionCard>
                    ))}
                </div>
            </main>

            <FileUploadModal
                isOpen={isUploadModalOpen}
                onClose={() => setIsUploadModalOpen(false)}
                onUpload={handleFileUpload}
                title="Upload Document"
                description="Please upload the required document (PDF, DOCX)."
            />
        </div>
    )
}
