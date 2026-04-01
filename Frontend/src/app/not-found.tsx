"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="text-center space-y-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-7xl font-bold tracking-tight text-gray-900"
        >
          404
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg text-gray-500"
        >
          Oops! The page you&apos;re looking for doesn&apos;t exist.
        </motion.p>

      
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Link href="/">
            <Button className=" px-6 py-5 text-base shadow-md">
              Go Back Home
            </Button>
          </Link>
        </motion.div>

       
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 0.6 }}
          className="absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div className="h-72 w-72 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 blur-3xl" />
        </motion.div>

      </div>
    </div>
  )
}