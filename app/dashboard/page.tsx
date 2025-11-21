"use client"

import { AddCompanyModal } from "@/components/add-company-modal"
import { InviteUserModal } from "@/components/invite-user-modal"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Users, BarChart3, Settings, Bell, Search, ArrowUpRight, MoreHorizontal, CheckCircle2, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50/50 dark:bg-slate-950/50">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center">
                    <div className="mr-8 hidden md:flex">
                        <Link className="mr-6 flex items-center gap-2" href="/">
                            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                                <span className="text-secondary-foreground font-bold text-sm">O</span>
                            </div>
                            <span className="hidden font-bold sm:inline-block text-lg">Oakley</span>
                        </Link>
                        <nav className="flex items-center space-x-6 text-sm font-medium">
                            <Link href="/dashboard" className="text-secondary transition-colors">
                                Dashboard
                            </Link>
                            <Link href="/portco/survey" className="text-muted-foreground transition-colors hover:text-foreground">
                                Portco View
                            </Link>
                            <Link href="/admin/metrics" className="text-muted-foreground transition-colors hover:text-foreground">
                                Metrics
                            </Link>
                        </nav>
                    </div>
                    <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                        <div className="w-full flex-1 md:w-auto md:flex-none">
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search companies..." className="pl-8 h-9 md:w-[300px] lg:w-[300px] bg-background" />
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                            <Bell className="h-4 w-4" />
                            <span className="sr-only">Notifications</span>
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                    <Avatar className="h-9 w-9 border">
                                        <AvatarImage src="/avatars/01.png" alt="@admin" />
                                        <AvatarFallback>AD</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium leading-none">Admin User</p>
                                        <p className="text-xs leading-none text-muted-foreground">
                                            admin@oakley.com
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </header>
            <main className="flex-1 space-y-8 p-8 pt-8 container mx-auto max-w-7xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                        <p className="text-muted-foreground mt-1">Overview of your portfolio's ESG performance.</p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <InviteUserModal />
                        <AddCompanyModal />
                    </div>
                </div>

                <Tabs defaultValue="overview" className="space-y-6">
                    <TabsList className="bg-background border p-1 h-10">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="companies">Companies</TabsTrigger>
                        <TabsTrigger value="activity">Activity</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-6">
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            <Card className="hover:shadow-md transition-shadow border-l-4 border-l-secondary">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Total Companies
                                    </CardTitle>
                                    <Building2 className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">24</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        <span className="text-green-600 font-medium flex items-center inline-flex">
                                            <ArrowUpRight className="h-3 w-3 mr-1" /> +2
                                        </span>{" "}
                                        from last month
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="hover:shadow-md transition-shadow border-l-4 border-l-blue-500">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Active Users
                                    </CardTitle>
                                    <Users className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">145</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        <span className="text-green-600 font-medium flex items-center inline-flex">
                                            <ArrowUpRight className="h-3 w-3 mr-1" /> +12%
                                        </span>{" "}
                                        from last month
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="hover:shadow-md transition-shadow border-l-4 border-l-green-500">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Completion Rate
                                    </CardTitle>
                                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">89%</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        <span className="text-green-600 font-medium flex items-center inline-flex">
                                            <ArrowUpRight className="h-3 w-3 mr-1" /> +4%
                                        </span>{" "}
                                        from last month
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="hover:shadow-md transition-shadow border-l-4 border-l-orange-500">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Pending Actions
                                    </CardTitle>
                                    <AlertCircle className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">7</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Requires attention
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                            <Card className="col-span-4 shadow-sm">
                                <CardHeader>
                                    <CardTitle>Recent Company Activity</CardTitle>
                                    <CardDescription>
                                        Latest updates from your portfolio companies.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-8">
                                        {[
                                            {
                                                company: "Acme Corp",
                                                action: "Completed Social Module",
                                                time: "2 hours ago",
                                                initials: "AC",
                                                color: "bg-blue-100 text-blue-700"
                                            },
                                            {
                                                company: "Globex Inc",
                                                action: "Uploaded GHG Report",
                                                time: "5 hours ago",
                                                initials: "GL",
                                                color: "bg-green-100 text-green-700"
                                            },
                                            {
                                                company: "Soylent Corp",
                                                action: "Updated Governance Policy",
                                                time: "1 day ago",
                                                initials: "SC",
                                                color: "bg-purple-100 text-purple-700"
                                            },
                                            {
                                                company: "Initech",
                                                action: "Added new user",
                                                time: "2 days ago",
                                                initials: "IN",
                                                color: "bg-orange-100 text-orange-700"
                                            }
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarFallback className={item.color}>{item.initials}</AvatarFallback>
                                                </Avatar>
                                                <div className="ml-4 space-y-1">
                                                    <p className="text-sm font-medium leading-none">{item.company}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {item.action}
                                                    </p>
                                                </div>
                                                <div className="ml-auto font-medium text-sm text-muted-foreground">{item.time}</div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="col-span-3 shadow-sm">
                                <CardHeader>
                                    <CardTitle>Portfolio Status</CardTitle>
                                    <CardDescription>
                                        Survey completion status by fund.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-6">
                                        {[
                                            { name: "Fund I", progress: 92, color: "bg-green-500" },
                                            { name: "Fund II", progress: 45, color: "bg-yellow-500" },
                                            { name: "Growth Fund", progress: 78, color: "bg-blue-500" },
                                        ].map((fund, i) => (
                                            <div key={i} className="space-y-2">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="font-medium">{fund.name}</span>
                                                    <span className="text-muted-foreground">{fund.progress}%</span>
                                                </div>
                                                <div className="h-2 w-full bg-secondary/10 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full ${fund.color} rounded-full`}
                                                        style={{ width: `${fund.progress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-8 pt-6 border-t">
                                        <h4 className="text-sm font-medium mb-4">Quick Actions</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            <Button variant="outline" className="w-full justify-start text-xs h-9">
                                                <Settings className="mr-2 h-3 w-3" />
                                                Config Metrics
                                            </Button>
                                            <Button variant="outline" className="w-full justify-start text-xs h-9">
                                                <BarChart3 className="mr-2 h-3 w-3" />
                                                View Reports
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Companies</CardTitle>
                                <CardDescription>
                                    Manage your portfolio companies and their survey status.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {[
                                        { name: "Acme Corp", industry: "Technology", fund: "Fund I", status: "Completed", date: "Oct 24, 2024" },
                                        { name: "Globex Corporation", industry: "Manufacturing", fund: "Fund II", status: "In Progress", date: "Oct 22, 2024" },
                                        { name: "Soylent Corp", industry: "Food & Beverage", fund: "Growth Fund", status: "Pending", date: "Oct 20, 2024" },
                                        { name: "Initech", industry: "Software", fund: "Fund I", status: "Completed", date: "Oct 18, 2024" },
                                        { name: "Umbrella Corp", industry: "Pharmaceuticals", fund: "Fund II", status: "In Progress", date: "Oct 15, 2024" },
                                    ].map((company, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                                                    {company.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{company.name}</p>
                                                    <p className="text-sm text-muted-foreground">{company.industry} • {company.fund}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <div className="text-right">
                                                    <Badge variant={company.status === "Completed" ? "default" : company.status === "In Progress" ? "secondary" : "outline"} className={company.status === "Completed" ? "bg-green-500 hover:bg-green-600" : ""}>
                                                        {company.status}
                                                    </Badge>
                                                    <p className="text-xs text-muted-foreground mt-1">Last active: {company.date}</p>
                                                </div>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}
