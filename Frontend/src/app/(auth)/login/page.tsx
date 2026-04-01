"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { login } from "@/services/auth.service";
import { LoginResponse } from "@/types/auth.types";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  type LoginInput = {
    email: string;
    password: string;
  };

  const mutation = useMutation<LoginResponse, Error, LoginInput>({
    mutationFn: login,

    onSuccess: (data) => {
      toast.success("Login successful");
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      router.replace("/");
    },

    onError: (error) => {
      toast.error(error.message || "Login failed");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      toast.error("All fields are required");
      return;
    }

    mutation.mutate({
      email: form.email.trim(),
      password: form.password.trim(),
    });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200 px-4">
      
    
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
            <CardTitle className="text-3xl font-semibold">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-gray-500 text-sm">
              Login to your account
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">

       
            <form onSubmit={handleSubmit} className="space-y-6">

           
              <div className="space-y-2">
                <Label>Email Address</Label>

                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <Input
                    type="email"
                    value={form.email}
                    disabled={mutation.isPending}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="Enter your email"
                    className="pl-11 h-11 rounded-xl"
                  />
                </div>
              </div>

            
              <div className="space-y-2">

                <div className="flex items-center justify-between">
                  <Label>Password</Label>

                  <Link
                    href="/forgot-password"
                    className="text-xs text-gray-500 hover:text-black"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <Input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    disabled={mutation.isPending}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    placeholder="Enter your password"
                    className="pl-11 pr-11 h-11 rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-black"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

           
              <Button
                type="submit"
                disabled={mutation.isPending}
                className="w-full h-11 rounded-xl bg-black hover:bg-gray-900"
              >
                {mutation.isPending ? "Logging in..." : "Login"}
              </Button>

            </form>

          
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <div className="h-px flex-1 bg-gray-200" />
              OR
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <div className="text-center text-sm">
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
  );
}