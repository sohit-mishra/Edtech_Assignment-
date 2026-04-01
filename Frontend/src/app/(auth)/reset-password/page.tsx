"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Lock, Eye, EyeOff } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"

import { resetPassword } from "@/services/auth.service"
import { ResetPasswordResponse } from "@/types/auth.types"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

export default function ResetPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const resetToken = searchParams.get("token") || ""

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

useEffect(() => {
  if (!resetToken) {
    router.push("/login")
  }
}, [resetToken, router])

  const mutation = useMutation<
    ResetPasswordResponse,
    Error,
    { token: string; password: string }
  >({
    mutationFn: resetPassword,

    onSuccess: (data) => {
      toast.success(data.message || "Password reset successful 🎉")
      router.push("/login")
    },

    onError: (error) => {
      toast.error(error.message || "Reset failed")
    },
  })

  const handleSubmit = () => {
    if (!password || !confirmPassword) {
      toast.error("All fields are required")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    if (!resetToken) {
      toast.error("Invalid or missing token")
      return
    }

    mutation.mutate({
      token: resetToken,
      password,
    })
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200 px-4">

      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-[450px] w-[450px] rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 opacity-20 blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="w-[420px] bg-white/80 backdrop-blur-xl shadow-xl">

          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-semibold">
              Reset Password
            </CardTitle>
            <CardDescription>
              Enter your new password
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">

            <div>
              <Label>New Password</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="pl-11 pr-11 h-11"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

        
            <div>
              <Label>Confirm Password</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="pl-11 pr-11 h-11"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-3 top-3"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

      
            <Button
              onClick={handleSubmit}
              disabled={mutation.isPending}
              className="w-full h-11 bg-black hover:bg-gray-900"
            >
              {mutation.isPending ? "Resetting..." : "Reset Password"}
            </Button>

            <div className="text-center text-sm text-gray-500">
              Remember your password?{" "}
              <Link href="/login" className="font-semibold text-black">
                Login
              </Link>
            </div>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}