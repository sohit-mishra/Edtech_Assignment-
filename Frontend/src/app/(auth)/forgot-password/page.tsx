"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Mail } from "lucide-react"
import { useMutation } from "@tanstack/react-query"
import { useDispatch } from "react-redux"
import { toast } from "sonner"
import { setEmail } from "@/store/slices/authSlice"
import { forgotPassword } from "@/services/auth.service"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { ForgotPasswordResponse } from "@/types/auth.types"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

export default function ForgotPasswordPage() {
  const [email, setEmailLocal] = useState("")
  const dispatch = useDispatch()

  const mutation = useMutation<ForgotPasswordResponse, Error, string>({
    mutationFn: forgotPassword,

    onSuccess: (data) => {
      toast.success(data.message || "Reset link sent!")
      setEmailLocal("")
      dispatch(setEmail(email))
    },

    onError: (error) => {
      toast.error(error.message || "Something went wrong")
      dispatch(setEmail(email))
    },
  })

  const handleSubmit = () => {
    if (!email.trim()) {
      alert("Email required")
      return
    }

    mutation.mutate(email.trim())
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200 px-4">

      {/* Background glow */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-[450px] w-[450px] rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 opacity-20 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45 }}
      >
        <Card className="w-[420px] bg-white/80 backdrop-blur-xl shadow-xl">

          <CardHeader className="text-center space-y-2 pb-4">
            <CardTitle className="text-3xl font-semibold tracking-tight">
              Forgot Password
            </CardTitle>
            <CardDescription className="text-gray-500 text-sm">
              Enter your email and we’ll send you a reset link
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>

              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmailLocal(e.target.value)}
                  placeholder="Enter your Email Id"
                  className="pl-11 h-11 rounded-xl"
                />
              </div>
            </div>

            {/* Button */}
            <Button
              onClick={handleSubmit}
              disabled={mutation.isPending || !email}
              className="w-full h-11 rounded-xl text-base font-medium bg-black hover:bg-gray-900 transition-all"
            >
              {mutation.isPending ? "Sending..." : "Send Reset Link"}
            </Button>

            {/* Divider */}
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <div className="h-px flex-1 bg-gray-200" />
              OR
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Links */}
            <div className="flex flex-col gap-2 text-center text-sm">
              <p className="text-gray-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-black hover:underline"
                >
                  Login
                </Link>
              </p>

              <p className="text-gray-500">
                Don’t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-black hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}