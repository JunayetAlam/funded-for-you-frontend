'use client'

import { useState } from "react"
import React from 'react'
import { Button } from "@/components/ui/button"
import { Info, Mail, User, MessageSquare } from "lucide-react"
import CustomForm from "../Forms/CustomForm"
import CustomInput from "../Forms/CustomInput"
import { Controller, FieldValues, useForm, useFormContext } from "react-hook-form"
import { toast } from "sonner"
import CustomSelect from "../Forms/CustomSelect"
import CustomTextarea from "../Forms/CustomTextarea"
import Link from "next/link"
import CustomTabToggler from "../Forms/CustomTabToggler"

const defaultValues = {
    inquiryType: "question",
    inquiry: "",
    fullName: "fsdfd",
    email: "",
    message: "",
}

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (data: FieldValues) => {
        // setIsSubmitting(true)

        // const toastId = toast.loading('Submitting your inquiry...')

        // Simulate form submission
        // await new Promise(resolve => setTimeout(resolve, 1000))

        console.log({
            ...data,
        })

        // setIsSubmitting(false)
        // toast.success("Form submitted successfully!", { id: toastId })
    }

    return (
        <CustomForm onSubmit={handleSubmit} defaultValues={defaultValues} className="space-y-6">
            {/* Question/Suggestion Tabs */}

            <CustomTabToggler
                name="inquiryType"
                options={[{ label: 'Question', value: "question" }, { label: 'Suggestion', value: "suggestion" }]}
            />
            {/* Inquiry Dropdown */}
            <CustomSelect
                required
                name="inquiry"
                label="Inquiry"
                placeholder="Select Inquiry"
                options={[
                    { value: "general", label: "General Inquiry" },
                    { value: "technical", label: "Technical Support" },
                    { value: "billing", label: "Billing Question" },
                    { value: "feature", label: "Feature Request" },
                    { value: "other", label: "Other" },
                ]}
                disabled={isSubmitting}
            />

            {/* Full Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CustomInput
                    required
                    name="fullName"
                    type="text"
                    label="Full Name"
                    placeholder="Enter your full name"
                    Icon={<User size={16} />}
                    disabled={isSubmitting}
                />
                <CustomInput
                    required
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="Enter your email"
                    Icon={<Mail size={16} />}
                    disabled={isSubmitting}
                />
            </div>

            {/* Message */}
            <CustomTextarea
                required
                name="message"
                label="Message"
                placeholder="Write your message"
                rows={6}
                disabled={isSubmitting}
            />

            {/* reCAPTCHA Notice */}
            <div className="flex gap-2 text-sm font-medium text-muted-foreground">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                    This site is protected by reCAPTCHA and the Google{" "}
                    <Link href="#" className="underline text-success hover:text-foreground">
                        Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="underline text-success hover:text-foreground">
                        Terms of Service
                    </Link>{" "}
                    apply.
                </p>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
        </CustomForm>
    )
}