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
import { Mail } from "lucide-react"
import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function InviteUserModal() {
    const [open, setOpen] = useState(false)
    const [assignmentType, setAssignmentType] = useState("module")

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary/10">
                    <Mail className="mr-2 h-4 w-4" />
                    Invite User
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Invite User</DialogTitle>
                    <DialogDescription>
                        Send an invitation to a new user to join the platform.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                    </div>

                    <div className="space-y-3">
                        <Label>Assignment Type</Label>
                        <RadioGroup defaultValue="module" onValueChange={setAssignmentType} className="flex space-x-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="module" id="r-module" />
                                <Label htmlFor="r-module">Module</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="metric" id="r-metric" />
                                <Label htmlFor="r-metric">Specific Metrics</Label>
                            </div>
                        </RadioGroup>
                    </div>

                    {assignmentType === "module" ? (
                        <div className="space-y-2">
                            <Label htmlFor="module">Assign Module</Label>
                            <Select>
                                <SelectTrigger id="module">
                                    <SelectValue placeholder="Select module" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="social">Social</SelectItem>
                                    <SelectItem value="governance">Governance</SelectItem>
                                    <SelectItem value="policies">Policies</SelectItem>
                                    <SelectItem value="all">All Modules</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <Label htmlFor="metrics">Assign Metrics</Label>
                            <Select>
                                <SelectTrigger id="metrics">
                                    <SelectValue placeholder="Select metrics" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ghg">GHG Emissions</SelectItem>
                                    <SelectItem value="diversity">Diversity Stats</SelectItem>
                                    <SelectItem value="board">Board Composition</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" onClick={() => setOpen(false)}>Send Invitation</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
