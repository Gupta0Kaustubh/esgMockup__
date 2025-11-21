import { Leaf, Users, Gavel, LucideIcon } from "lucide-react"

export type QuestionType = "number" | "radio" | "range" | "file" | "text" | "select"

export interface Question {
    id: string
    title: string
    description: string
    required?: boolean
    type: QuestionType
    options?: { label: string; value: string }[]
    unit?: string
    min?: number
    max?: number
    placeholder?: string
}

export interface Category {
    id: string
    title: string
    description: string
    icon: LucideIcon
    colorClass: string
    progress: number
    questions: Question[]
}

export const SURVEY_DATA: Category[] = [
    {
        id: "environmental",
        title: "Environmental",
        description: "Energy, Waste, and Carbon Footprint",
        icon: Leaf,
        colorClass: "text-green-600 bg-green-50",
        progress: 65,
        questions: [
            {
                id: "energy-consumption",
                title: "Total Energy Consumption",
                description: "Annual consumption in kWh from all sources.",
                required: true,
                type: "number",
                unit: "kWh",
                placeholder: "0.00"
            },
            {
                id: "ghg-target",
                title: "GHG Reduction Target",
                description: "Do you have a formal target approved by the board?",
                type: "radio",
                options: [
                    { label: "Yes", value: "yes" },
                    { label: "No", value: "no" }
                ]
            },
            {
                id: "renewable-energy",
                title: "Renewable Energy %",
                description: "Percentage of total energy from renewable sources.",
                type: "range",
                min: 0,
                max: 100
            }
        ]
    },
    {
        id: "social",
        title: "Social",
        description: "Workforce, Safety, and Community",
        icon: Users,
        colorClass: "text-blue-600 bg-blue-50",
        progress: 30,
        questions: [
            {
                id: "diversity-policy",
                title: "Diversity & Inclusion Policy",
                description: "Upload your latest signed policy document.",
                required: true,
                type: "file"
            },
            {
                id: "turnover-rate",
                title: "Employee Turnover Rate",
                description: "Annual voluntary turnover rate.",
                type: "number",
                unit: "%",
                placeholder: "15"
            },
            {
                id: "safety-incidents",
                title: "Health & Safety Incidents",
                description: "Describe any major incidents in the last 12 months.",
                type: "text",
                placeholder: "No major incidents reported..."
            }
        ]
    },
    {
        id: "governance",
        title: "Governance",
        description: "Board, Ethics, and Compliance",
        icon: Gavel,
        colorClass: "text-purple-600 bg-purple-50",
        progress: 80,
        questions: [
            {
                id: "board-independence",
                title: "Board Independence",
                description: "Percentage of independent directors.",
                required: true,
                type: "select",
                options: [
                    { label: "0 - 25%", value: "0-25" },
                    { label: "26 - 50%", value: "26-50" },
                    { label: "51 - 75%", value: "51-75" },
                    { label: "76 - 100%", value: "76-100" }
                ]
            },
            {
                id: "privacy-policy",
                title: "Data Privacy Policy",
                description: "Is the policy currently active and enforced?",
                type: "radio",
                options: [
                    { label: "Yes", value: "yes" },
                    { label: "No", value: "no" }
                ]
            },
            {
                id: "whistleblower",
                title: "Whistleblower Mechanism",
                description: "Do you have an anonymous reporting channel?",
                type: "radio",
                options: [
                    { label: "Yes", value: "yes" },
                    { label: "No", value: "no" }
                ]
            }
        ]
    }
]
