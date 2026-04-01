"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

import { register } from "@/services/auth.service"
import { RegisterResponse, RegisterPayload } from "@/types/auth.types"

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

export default function RegisterPage() {
  const router = useRouter()

  const [form, setForm] = useState<RegisterPayload>({
    name: "",
    email: "",
    password: "",
  })

  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const mutation = useMutation<RegisterResponse, Error, RegisterPayload>({
    mutationFn: register,

    onSuccess: (data) => {
      toast.success(data.message || "Account created successfully 🎉")
      router.push("/login")
    },

    onError: (error) => {
      toast.error(error.message || "Registration failed")
    },
  })

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password) {
      toast.error("All fields are required")
      return
    }

    if (form.password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    mutation.mutate(form)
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
              Create Account
            </CardTitle>
            <CardDescription>
              Sign up to get started
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">

            <div>
              <Label>Full Name</Label>
              <div className="relative mt-2">
                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="pl-11 h-11"
                />
              </div>
            </div>

            <div>
              <Label>Email</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="Enter your email"
                  className="pl-11 h-11"
                />
              </div>
            </div>

            <div>
              <Label>Password</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Create password"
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
              {mutation.isPending ? "Creating..." : "Create Account"}
            </Button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-black">
                Login
              </Link>
            </p>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}