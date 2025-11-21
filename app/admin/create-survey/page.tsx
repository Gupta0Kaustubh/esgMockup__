"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, X, Save, Trash2, Users } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  selected: boolean
}

interface Question {
  id: number
  text: string
  required: boolean
  type: string
  assignedUsers: string[]
  metric?: string
  options?: string[]
}

interface Section {
  id: number
  name: string
  questions: Question[]
}

const MOCK_USERS: User[] = [
  { id: "1", name: "Sarah Johnson", email: "sarah@company.com", selected: false },
  { id: "2", name: "Michael Chen", email: "michael@company.com", selected: false },
  { id: "3", name: "Emma Wilson", email: "emma@company.com", selected: false },
  { id: "4", name: "James Rodriguez", email: "james@company.com", selected: false },
  { id: "5", name: "Lisa Anderson", email: "lisa@company.com", selected: false },
]

const MOCK_METRICS = [
  "GHG Emissions (Scope 1)",
  "GHG Emissions (Scope 2)",
  "Board Diversity",
  "Employee Turnover",
  "Data Privacy Policy",
  "Privacy Breaches",
  "Health & Safety Incidents",
  "Renewable Energy Usage",
]

export default function CreateSurvey() {
  const [sections, setSections] = useState<Section[]>([
    {
      id: 1,
      name: "General Information",
      questions: [
        {
          id: 1,
          text: "What is your primary environmental focus?",
          required: true,
          type: "text",
          assignedUsers: [],
          metric: "",
        },
        { id: 2, text: "Document climate initiatives", required: true, type: "file", assignedUsers: [], metric: "" },
      ],
    },
  ])

  const [formData, setFormData] = useState({
    title: "2025 ESG Compliance Assessment",
    description: "Comprehensive ESG and sustainability evaluation",
    topic: "Environmental",
    requireDocuments: true,
    requireSignature: true,
    dueDate: "2025-02-28",
  })

  const [newSectionName, setNewSectionName] = useState("")
  const [showNewSectionForm, setShowNewSectionForm] = useState(false)
  const [editingSectionId, setEditingSectionId] = useState<number | null>(null)
  const [editingQuestionId, setEditingQuestionId] = useState<number | null>(null)
  const [showUserAssignment, setShowUserAssignment] = useState(false)
  const [selectedUsers, setSelectedUsers] = useState<User[]>(MOCK_USERS)
  const [newQuestionData, setNewQuestionData] = useState({
    text: "",
    type: "text",
    required: true,
    options: [] as string[],
    metric: "",
  })
  const [newOption, setNewOption] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleAssignUsersToQuestion = (sectionId: number, questionId: number) => {
    const assignedUserIds = selectedUsers.filter((u) => u.selected).map((u) => u.id)
    setSections(
      sections.map((section) => {
        if (section.id === sectionId) {
          return {
            ...section,
            questions: section.questions.map((q) => {
              if (q.id === questionId) {
                return { ...q, assignedUsers: assignedUserIds }
              }
              return q
            }),
          }
        }
        return section
      }),
    )
    setShowUserAssignment(false)
    setEditingQuestionId(null)
  }

  const handleAddSection = () => {
    if (newSectionName.trim()) {
      const newSection = {
        id: Math.max(...sections.map((t) => t.id), 0) + 1,
        name: newSectionName,
        questions: [],
      }
      setSections([...sections, newSection])
      setNewSectionName("")
      setShowNewSectionForm(false)
    }
  }

  const handleAddQuestion = (sectionId: number) => {
    if (newQuestionData.text.trim()) {
      if (newQuestionData.type === "multiple_choice" && newQuestionData.options.length < 2) {
        alert("Multiple choice questions must have at least 2 options")
        return
      }

      setSections(
        sections.map((section) => {
          if (section.id === sectionId) {
            return {
              ...section,
              questions: [
                ...section.questions,
                {
                  id: Math.max(...section.questions.map((q) => q.id), 0) + 1,
                  ...newQuestionData,
                  assignedUsers: [],
                },
              ],
            }
          }
          return section
        }),
      )
      setNewQuestionData({ text: "", type: "text", required: true, options: [], metric: "" })
      setNewOption("")
      setEditingSectionId(null)
    }
  }

  const handleAddOption = () => {
    if (newOption.trim() && !newQuestionData.options.includes(newOption)) {
      setNewQuestionData({
        ...newQuestionData,
        options: [...newQuestionData.options, newOption],
      })
      setNewOption("")
    }
  }

  const handleRemoveOption = (index: number) => {
    setNewQuestionData({
      ...newQuestionData,
      options: newQuestionData.options.filter((_, i) => i !== index),
    })
  }

  const handleRemoveQuestion = (sectionId: number, questionId: number) => {
    setSections(
      sections.map((section) => {
        if (section.id === sectionId) {
          return {
            ...section,
            questions: section.questions.filter((q) => q.id !== questionId),
          }
        }
        return section
      }),
    )
  }

  const handleRemoveSection = (sectionId: number) => {
    setSections(sections.filter((t) => t.id !== sectionId))
  }

  const handleSaveSurvey = () => {
    if (!formData.title.trim()) {
      alert("Please enter a survey title")
      return
    }
    if (sections.length === 0) {
      alert("Please add at least one section")
      return
    }
    if (sections.some((t) => t.questions.length === 0)) {
      alert("Each section must have at least one question")
      return
    }

    const surveyData = {
      ...formData,
      sections,
      createdAt: new Date().toISOString(),
    }
    const surveys = JSON.parse(localStorage.getItem("surveys") || "[]")
    surveys.push(surveyData)
    localStorage.setItem("surveys", JSON.stringify(surveys))

    setSubmitted(true)
    setTimeout(() => {
      window.location.href = "/admin/dashboard"
    }, 2000)
  }

  const totalQuestions = sections.reduce((sum, section) => sum + section.questions.length, 0)

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="bg-white border border-border rounded-lg p-12 text-center max-w-md shadow-lg">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="text-2xl text-white">✓</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Survey Created!</h2>
          <p className="text-muted-foreground">
            Your survey with {totalQuestions} questions has been created successfully. Redirecting...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <span className="text-xl font-semibold">Create Survey</span>
          </Link>
          <Link
            href="/admin/dashboard"
            className="text-accent hover:text-orange-600 transition font-medium flex items-center gap-2"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <div className="bg-white border border-border rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Survey Details</h2>
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Survey Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Survey Topic</label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
                >
                  <option value="Environmental">Environmental</option>
                  <option value="Social">Social</option>
                  <option value="Governance">Governance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {sections.map((section) => (
            <div key={section.id} className="bg-white border border-border rounded-lg overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary to-primary/80 border-b border-border px-6 py-4 flex justify-between items-center">
                <h3 className="font-semibold text-foreground text-lg">{section.name}</h3>
                <button
                  onClick={() => handleRemoveSection(section.id)}
                  className="p-1 hover:bg-red-100 rounded-lg transition"
                >
                  <X className="w-5 h-5 text-red-600" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {section.questions.map((question) => (
                  <div
                    key={question.id}
                    className="border border-border rounded-lg p-4 bg-background hover:border-accent/50 transition"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{question.text}</p>
                        <div className="mt-2 flex gap-2 flex-wrap text-xs">
                          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">Type: {question.type}</span>
                          {question.required && (
                            <span className="bg-red-100 text-red-700 px-2 py-1 rounded font-medium">Required</span>
                          )}
                          {question.metric && (
                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded font-medium">
                              Metric: {question.metric}
                            </span>
                          )}
                          {question.assignedUsers.length > 0 && (
                            <span className="bg-accent/10 text-accent px-2 py-1 rounded font-medium flex items-center gap-1">
                              <Users className="w-3 h-3" /> {question.assignedUsers.length} users
                            </span>
                          )}
                        </div>
                        {question.type === "multiple_choice" && question.options && (
                          <div className="mt-3 space-y-1">
                            <p className="text-xs font-semibold text-muted-foreground">Options:</p>
                            <div className="flex flex-wrap gap-2">
                              {question.options.map((option, idx) => (
                                <span key={idx} className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs">
                                  {option}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingQuestionId(question.id)
                            setShowUserAssignment(true)
                            setSelectedUsers(
                              MOCK_USERS.map((u) => ({
                                ...u,
                                selected: question.assignedUsers.includes(u.id),
                              })),
                            )
                          }}
                          className="p-1 hover:bg-accent/10 rounded-lg transition"
                          title="Assign Users"
                        >
                          <Users className="w-4 h-4 text-accent" />
                        </button>
                        <button
                          onClick={() => handleRemoveQuestion(section.id, question.id)}
                          className="p-1 hover:bg-red-100 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {editingSectionId === section.id ? (
                  <div className="border-2 border-accent border-dashed rounded-lg p-4 bg-accent/5">
                    <input
                      type="text"
                      placeholder="Question text"
                      value={newQuestionData.text}
                      onChange={(e) => setNewQuestionData({ ...newQuestionData, text: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground mb-3 focus:ring-2 focus:ring-accent"
                    />
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <select
                        value={newQuestionData.type}
                        onChange={(e) => {
                          setNewQuestionData({ ...newQuestionData, type: e.target.value, options: [] })
                          setNewOption("")
                        }}
                        className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-accent"
                      >
                        <option value="text">Short Text</option>
                        <option value="textarea">Long Text</option>
                        <option value="file">File Upload</option>
                        <option value="number">Number</option>
                        <option value="multiple_choice">Multiple Choice</option>
                      </select>
                      <select
                        value={newQuestionData.metric}
                        onChange={(e) => setNewQuestionData({ ...newQuestionData, metric: e.target.value })}
                        className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-accent"
                      >
                        <option value="">Select Metric (Optional)</option>
                        {MOCK_METRICS.map((metric) => (
                          <option key={metric} value={metric}>
                            {metric}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newQuestionData.required}
                          onChange={(e) => setNewQuestionData({ ...newQuestionData, required: e.target.checked })}
                          className="w-4 h-4 rounded"
                        />
                        <span className="text-sm text-foreground">Required</span>
                      </label>
                    </div>

                    {newQuestionData.type === "multiple_choice" && (
                      <div className="mb-4 p-3 bg-white rounded-lg border border-border">
                        <p className="text-sm font-semibold text-foreground mb-2">Add Options</p>
                        <div className="flex gap-2 mb-2">
                          <input
                            type="text"
                            placeholder="Enter option"
                            value={newOption}
                            onChange={(e) => setNewOption(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && handleAddOption()}
                            className="flex-1 px-2 py-1 border border-border rounded text-sm"
                          />
                          <button
                            onClick={handleAddOption}
                            className="px-3 py-1 bg-accent text-white rounded text-sm hover:bg-orange-600 transition"
                          >
                            Add
                          </button>
                        </div>
                        <div className="space-y-1">
                          {newQuestionData.options.map((option, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-purple-50 p-2 rounded">
                              <span className="text-sm text-foreground">{option}</span>
                              <button
                                onClick={() => handleRemoveOption(idx)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAddQuestion(section.id)}
                        className="flex-1 bg-accent text-white py-2 rounded-lg hover:bg-orange-600 transition font-medium text-sm"
                      >
                        Add Question
                      </button>
                      <button
                        onClick={() => {
                          setEditingSectionId(null)
                          setNewQuestionData({ text: "", type: "text", required: true, options: [], metric: "" })
                          setNewOption("")
                        }}
                        className="flex-1 border border-border rounded-lg hover:bg-primary transition font-medium text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setEditingSectionId(section.id)}
                    className="w-full border-2 border-dashed border-accent rounded-lg py-3 text-accent hover:bg-accent/5 transition font-medium flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add Question
                  </button>
                )}
              </div>
            </div>
          ))}

          {showNewSectionForm ? (
            <div className="bg-white border border-border rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-foreground mb-4">Add New Section</h3>
              <input
                type="text"
                placeholder="Section name (e.g., General Questions)"
                value={newSectionName}
                onChange={(e) => setNewSectionName(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground mb-4 focus:ring-2 focus:ring-accent"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAddSection}
                  className="flex-1 bg-accent text-white py-2 rounded-lg hover:bg-orange-600 transition font-medium"
                >
                  Create Section
                </button>
                <button
                  onClick={() => setShowNewSectionForm(false)}
                  className="flex-1 border border-border rounded-lg hover:bg-primary transition font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowNewSectionForm(true)}
              className="w-full border-2 border-dashed border-accent rounded-lg py-4 text-accent hover:bg-accent/5 transition font-medium flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" /> Add Section
            </button>
          )}

          <div className="flex gap-4 sticky bottom-0 pt-4 bg-gradient-to-t from-muted to-transparent">
            <div className="flex-1">
              <div className="bg-white rounded-lg border border-border p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Survey Summary</span>
                  <button
                    onClick={handleSaveSurvey}
                    className="bg-gradient-to-r from-accent to-orange-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition font-medium flex items-center justify-center gap-2 shadow-md"
                  >
                    <Save className="w-4 h-4" /> Save Survey
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Sections: </span>
                    <span className="font-bold text-foreground">{sections.length}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Questions: </span>
                    <span className="font-bold text-foreground">{totalQuestions}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* User Assignment Modal */}
      {showUserAssignment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
            <h3 className="text-lg font-bold text-foreground mb-4">Assign Users to Question</h3>
            <p className="text-sm text-muted-foreground mb-4">Select which users should see this specific question</p>

            <div className="space-y-2 max-h-64 overflow-y-auto mb-6">
              {selectedUsers.map((user) => (
                <label key={user.id} className="flex items-center gap-3 p-2 hover:bg-primary rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={user.selected}
                    onChange={(e) => {
                      setSelectedUsers(
                        selectedUsers.map((u) => (u.id === user.id ? { ...u, selected: e.target.checked } : u)),
                      )
                    }}
                    className="w-4 h-4 rounded"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  const question = sections
                    .find((t) => t.questions.some((q) => q.id === editingQuestionId))
                    ?.questions.find((q) => q.id === editingQuestionId)

                  if (question) {
                    const sectionId = sections.find((t) => t.questions.some((q) => q.id === editingQuestionId))?.id

                    if (sectionId && editingQuestionId !== null) {
                      handleAssignUsersToQuestion(sectionId, editingQuestionId)
                    }
                  }
                }}
                className="flex-1 bg-accent text-white py-2 rounded-lg hover:bg-orange-600 transition font-medium text-sm"
              >
                Save Assignment
              </button>
              <button
                onClick={() => setShowUserAssignment(false)}
                className="flex-1 border border-border rounded-lg hover:bg-primary transition font-medium text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
