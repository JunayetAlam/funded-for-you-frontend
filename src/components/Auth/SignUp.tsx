'use client'

import { useState } from "react"
import { Eye, EyeClosed, LockKeyhole, Mail, Phone, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import CustomForm from "../Forms/CustomForm"
import CustomInput from "../Forms/CustomInput"
import Container from "../Global/Container"
import Title from "../Global/Title"
import Subtitle from "../Global/Subtitle"
import { FieldValues } from "react-hook-form"
import Link from "next/link"
import { toast } from "sonner"
import { useSignUpMutation } from "@/redux/api/userApi"
import { useRouter } from "next/navigation"
import AuthContainer from "./AuthContainer"

const defaultValues = {
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
}

export default function SignUp() {
    const [signUp, { isLoading }] = useSignUpMutation()
    const router = useRouter()
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [agreeToTerms, setAgreeToTerms] = useState(false)
    const [consentToMarketing, setConsentToMarketing] = useState(false)

    const handleSubmit = async (data: FieldValues) => {
        if (data.password !== data.confirmPassword) {
            toast.error('Password not matched')
            return
        }

        if (!agreeToTerms) {
            toast.error('Please agree to the Terms of Service and Privacy Policy')
            return
        }

        const formData = {
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            password: data.password,
            phoneNumber: data.phoneNumber,
            isAgreeWithTerms: agreeToTerms,
        }

        const toastId = toast.loading('Creating your account...')
        try {
            // const result = await signUp(formData).unwrap()
            // toast.success(result?.message, { id: toastId })
            toast.success('success', { id: toastId })
            router.push(`/auth/check-email?email=${data.email}`)
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            toast.error(error?.data?.message || 'Sign up failed', { id: toastId })
        }
    }

    return (
        <AuthContainer
            className="max-w-2xl"
            title="Create Account"
            subtitle="Unlock limitless trading opportunities"
        >
            <CustomForm onSubmit={handleSubmit} defaultValues={defaultValues} className="space-y-6">
                <div className="space-y-4">
                    {/* Name Fields */}
                    <CustomInput
                        required
                        name="name"
                        type="text"
                        label="Full Name"
                        placeholder="John"
                        disabled={isLoading}
                    />

                    <CustomInput
                        required
                        name="email"
                        type="email"
                        label="Email Address"
                        placeholder="your.email@example.com"
                        disabled={isLoading}
                    />

                    {/* Password and Confirm Password */}
                    <div className="grid grid-cols-2 gap-4">
                        <CustomInput
                            required
                            name="password"
                            type={showPassword ? "text" : "password"}
                            label="Password"
                            placeholder="Enter password"
                            RightIcon={showPassword ? <Eye size={16} /> : <EyeClosed size={16} />}
                            onRightIconClick={() => setShowPassword(!showPassword)}
                            disabled={isLoading}
                        />
                        <CustomInput
                            required
                            name="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            label="Confirm Password"
                            placeholder="Confirm password"
                            RightIcon={showConfirmPassword ? <Eye size={16} /> : <EyeClosed size={16} />}
                            onRightIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            disabled={isLoading}
                        />
                    </div>
                </div>

                {/* Checkboxes */}
                <div className="space-y-3">
                    <div className="flex items-start gap-2">
                        <input
                            type="checkbox"
                            id="terms"
                            checked={agreeToTerms}
                            onChange={(e) => setAgreeToTerms(e.target.checked)}
                            disabled={isLoading}
                            className="mt-1 h-4 w-4 rounded  text-primary focus:ring-primary"
                        />
                        <label htmlFor="terms" className="text-sm text-foreground/80">
                            By signing up, you agree to our{' '}
                            <Link href="/terms" className="text-primary hover:underline">
                                Terms of Use
                            </Link>{' '}
                            and{' '}
                            <Link href="/privacy" className="text-primary hover:underline">
                                Privacy Policy
                            </Link>
                            .
                        </label>
                    </div>

                    <div className="flex items-start gap-2">
                        <input
                            type="checkbox"
                            id="marketing"
                            checked={consentToMarketing}
                            onChange={(e) => setConsentToMarketing(e.target.checked)}
                            disabled={isLoading}
                            className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <label htmlFor="marketing" className="text-sm text-foreground/80">
                            I consent to receive marketing emails.
                        </label>
                    </div>
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>

                {/* Already have account */}
                <div className="text-center">
                    <p className="text-sm text-foreground/80">
                        Already have an account?{' '}
                        <Link href="/auth/sign-in">
                            <Button variant="link" className="px-0 text-sm text-primary" disabled={isLoading}>
                                Sign in
                            </Button>
                        </Link>
                    </p>
                </div>
            </CustomForm>
        </AuthContainer>
    )
}