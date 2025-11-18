'use client';

import React, { useState } from 'react';
import { Eye, Mail, LockKeyhole, EyeClosed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Subtitle from '../Global/Subtitle';
import Link from 'next/link';
import Title from '../Global/Title';
import { useLoginMutation } from '@/redux/api/userApi';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import AuthContainer from './AuthContainer';
import CustomForm from '../Forms/CustomForm';
import CustomInput from '../Forms/CustomInput';
import { FieldValues } from 'react-hook-form';

const defaultValues = {
    email: '',
    password: '',
};

export default function SignIn() {
    const [login, { isLoading }] = useLoginMutation();
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (data: FieldValues) => {
        const { email, password } = data;

        if (!email || !password) return;

        const toastId = toast.loading('Logging in...');
        try {
            const result = await login({ email, password }).unwrap();

            if (result?.data) {
                router.push('/');
                toast.success('Login successful!', { id: toastId });
            } else {
                router.push(`/auth/check-email?email=${email}`);
                toast.warning('Please Verify Email first!', { id: toastId });
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            toast.error(error?.data?.message || 'Login failed', { id: toastId });
        }
    };

    return (
        <AuthContainer
            title="Sign in to Funded For You"
            subtitle="Welcome back! Please sign in to continue"
        >
            <CustomForm onSubmit={handleSubmit} defaultValues={defaultValues} className='space-y-4'>
                {/* Email Field */}
                <CustomInput
                    required
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="Enter your email"
                    Icon={<Mail size={16} />}
                    disabled={isLoading}
                />

                {/* Password Field */}
                <CustomInput
                    required
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    label="Password"
                    placeholder="Enter your password"
                    Icon={<LockKeyhole size={16} />}
                    RightIcon={showPassword ? <Eye size={16} /> : <EyeClosed size={16} />}
                    onRightIconClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                />

                {/* Forgot Password */}
                <div className="flex items-center justify-end">
                    <Link href={'/auth/forget-password'}>
                        <Button variant="link" className="px-0 text-sm" disabled={isLoading}>
                            Forgot password?
                        </Button>
                    </Link>
                </div>

                {/* Submit Button */}
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
            </CustomForm>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
                <p className="text-sm text-foreground/80">
                    Don&apos;t have an account?{' '}
                    <Link href="/auth/sign-up">
                        <Button variant="link" className="px-0 text-sm" disabled={isLoading}>
                            Sign up
                        </Button>
                    </Link>
                </p>
            </div>
        </AuthContainer>
    );
}