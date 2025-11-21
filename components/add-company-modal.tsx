"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Plus } from "lucide-react"
import { useState } from "react"

export function AddCompanyModal() {
    const [open, setOpen] = useState(false)

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Company
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Add New Company</DialogTitle>
                    <DialogDescription>
                        Enter the details of the portfolio company to add it to the platform.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Company Name</Label>
                            <Input id="name" placeholder="Acme Corp" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="year-inc">Year of Incorporation</Label>
                            <Input id="year-inc" type="number" placeholder="2020" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="fund">Fund</Label>
                            <Select>
                                <SelectTrigger id="fund">
                                    <SelectValue placeholder="Select fund" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="fund-i">Fund I</SelectItem>
                                    <SelectItem value="fund-ii">Fund II</SelectItem>
                                    <SelectItem value="growth">Growth Fund</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="year-inv">Year of Investment</Label>
                            <Input id="year-inv" type="number" placeholder="2023" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="industry">Industry</Label>
                            <Input id="industry" placeholder="Technology" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="sub-industry">Sub-industry</Label>
                            <Input id="sub-industry" placeholder="SaaS" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Input id="country" placeholder="United States" />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => setOpen(false)}>Add Company</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
