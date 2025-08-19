"use client"

import type React from "react"

import { useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface FormInputProps {
  label?: string
  placeholder?: string
  type?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
  autoFocus?: boolean
}

export function FormInput({
  label,
  placeholder = "Masukkan teks...",
  type = "text",
  value,
  onChange,
  className,
  autoFocus = true,
}: FormInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [autoFocus])

  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor="form-input" className="text-sm font-medium">
          {label}
        </Label>
      )}
      <Input
        ref={inputRef}
        id="form-input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={cn("w-full", className)}
      />
    </div>
  )
}
