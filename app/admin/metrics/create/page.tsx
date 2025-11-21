"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Calculator, Lock, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function CreateMetricPage() {
    const [logicType, setLogicType] = useState("none")

    return (
        <div className="container mx-auto py-10 max-w-3xl">
            <div className="mb-8">
                <Button variant="ghost" asChild className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
                    <Link href="/admin/metrics">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Metrics
                    </Link>
                </Button>
                <h1 className="text-3xl font-bold tracking-tight">Create New Metric</h1>
                <p className="text-muted-foreground">
                    Configure validation rules, logic, and calculations.
                </p>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Information</CardTitle>
                        <CardDescription>
                            Define the core properties of the metric.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Metric Name</Label>
                            <Input id="name" placeholder="e.g., Total Energy Consumption" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" placeholder="Describe what this metric measures..." />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select>
                                    <SelectTrigger id="category">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="environmental">Environmental</SelectItem>
                                        <SelectItem value="social">Social</SelectItem>
                                        <SelectItem value="governance">Governance</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="type">Data Type</Label>
                                <Select>
                                    <SelectTrigger id="type">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="numeric">Numeric</SelectItem>
                                        <SelectItem value="boolean">Yes/No</SelectItem>
                                        <SelectItem value="text">Text</SelectItem>
                                        <SelectItem value="percentage">Percentage</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Validation Rules</CardTitle>
                        <CardDescription>
                            Set constraints and requirements for the response.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between space-x-2">
                            <div className="space-y-0.5">
                                <Label className="text-base">Mandatory Response</Label>
                                <p className="text-sm text-muted-foreground">
                                    User must provide a value for this metric.
                                </p>
                            </div>
                            <Switch />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between space-x-2">
                            <div className="space-y-0.5">
                                <Label className="text-base">Require Document Upload</Label>
                                <p className="text-sm text-muted-foreground">
                                    User must upload supporting evidence.
                                </p>
                            </div>
                            <Switch />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between space-x-2">
                            <div className="space-y-0.5">
                                <Label className="text-base">Allow Additional Context</Label>
                                <p className="text-sm text-muted-foreground">
                                    User can add a text comment to explain their answer.
                                </p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Advanced Logic</CardTitle>
                        <CardDescription>
                            Configure conditional behavior and calculations.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <RadioGroup defaultValue="none" onValueChange={setLogicType} className="grid grid-cols-3 gap-4">
                            <div>
                                <RadioGroupItem value="none" id="logic-none" className="peer sr-only" />
                                <Label
                                    htmlFor="logic-none"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                >
                                    <span className="text-lg font-bold">None</span>
                                    <span className="text-sm text-muted-foreground text-center mt-1">Standard input</span>
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="conditional" id="logic-conditional" className="peer sr-only" />
                                <Label
                                    htmlFor="logic-conditional"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                >
                                    <Lock className="mb-2 h-6 w-6" />
                                    <span className="text-sm font-medium">Conditional</span>
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="calculation" id="logic-calculation" className="peer sr-only" />
                                <Label
                                    htmlFor="logic-calculation"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                >
                                    <Calculator className="mb-2 h-6 w-6" />
                                    <span className="text-sm font-medium">Calculation</span>
                                </Label>
                            </div>
                        </RadioGroup>

                        {logicType === "conditional" && (
                            <div className="rounded-md border p-4 space-y-4 bg-muted/50">
                                <div className="space-y-2">
                                    <Label>Unlock Condition</Label>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm">If answer is</span>
                                        <Select defaultValue="yes">
                                            <SelectTrigger className="w-[100px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="yes">Yes</SelectItem>
                                                <SelectItem value="no">No</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <span className="text-sm">then unlock</span>
                                        <Input placeholder="Metric IDs (comma separated)" className="flex-1" />
                                    </div>
                                </div>
                                <Separator />
                                <div className="space-y-2">
                                    <Label>Range Validation</Label>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm">Value must be between</span>
                                        <Input type="number" placeholder="Min" className="w-20" />
                                        <span className="text-sm">and</span>
                                        <Input type="number" placeholder="Max" className="w-20" />
                                    </div>
                                </div>
                                <Separator />
                                <div className="flex items-center space-x-2">
                                    <Switch id="numeric-only" />
                                    <Label htmlFor="numeric-only">Enforce numeric only (no alphabets)</Label>
                                </div>
                            </div>
                        )}

                        {logicType === "calculation" && (
                            <div className="rounded-md border p-4 space-y-4 bg-muted/50">
                                <div className="space-y-2">
                                    <Label>Formula</Label>
                                    <div className="flex gap-2">
                                        <Input placeholder="e.g. (MetricA + MetricB) / 2" />
                                        <Button variant="secondary">Validate</Button>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Use Metric Names as variables. Supported operators: +, -, *, /, ().
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <Button variant="outline">Cancel</Button>
                        <Button>Save Metric</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}
