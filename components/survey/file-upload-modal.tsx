"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { UploadCloud, File, X, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileUploadModalProps {
    isOpen: boolean
    onClose: () => void
    onUpload: (file: File) => void
    title?: string
    description?: string
}

export function FileUploadModal({
    isOpen,
    onClose,
    onUpload,
    title = "Upload File",
    description = "Drag and drop your file here, or click to browse."
}: FileUploadModalProps) {
    const [dragActive, setDragActive] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setSelectedFile(e.dataTransfer.files[0])
            setSuccess(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0])
            setSuccess(false)
        }
    }

    const handleUpload = () => {
        if (!selectedFile) return

        setUploading(true)
        // Simulate upload delay
        setTimeout(() => {
            setUploading(false)
            setSuccess(true)
            setTimeout(() => {
                onUpload(selectedFile)
                setSuccess(false)
                setSelectedFile(null)
                onClose()
            }, 1000)
        }, 1500)
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>
                        {description}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    {success ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in duration-300">
                            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 className="h-8 w-8" />
                            </div>
                            <h3 className="text-lg font-semibold text-green-600">Upload Complete!</h3>
                            <p className="text-sm text-muted-foreground">Your file has been successfully attached.</p>
                        </div>
                    ) : (
                        <div
                            className={cn(
                                "relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center transition-colors",
                                dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:bg-muted/50",
                                selectedFile ? "border-primary/50 bg-primary/5" : ""
                            )}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <input
                                id="file-upload"
                                type="file"
                                className="absolute inset-0 cursor-pointer opacity-0"
                                onChange={handleChange}
                                disabled={uploading}
                            />

                            {selectedFile ? (
                                <div className="flex flex-col items-center">
                                    <div className="h-12 w-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-3">
                                        <File className="h-6 w-6" />
                                    </div>
                                    <p className="text-sm font-medium text-foreground">{selectedFile.name}</p>
                                    <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="mt-2 text-destructive hover:text-destructive hover:bg-destructive/10 z-10 relative"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            setSelectedFile(null)
                                        }}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <div className="h-12 w-12 bg-muted text-muted-foreground rounded-full flex items-center justify-center mb-3">
                                        <UploadCloud className="h-6 w-6" />
                                    </div>
                                    <p className="text-sm font-medium text-foreground">
                                        Drag & drop or click to select
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        PDF, DOCX, XLSX up to 10MB
                                    </p>
                                </>
                            )}
                        </div>
                    )}
                </div>

                {!success && (
                    <DialogFooter className="sm:justify-between gap-2">
                        <Button variant="outline" onClick={onClose} disabled={uploading}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleUpload}
                            disabled={!selectedFile || uploading}
                            className="min-w-[100px]"
                        >
                            {uploading ? "Uploading..." : "Upload"}
                        </Button>
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    )
}
