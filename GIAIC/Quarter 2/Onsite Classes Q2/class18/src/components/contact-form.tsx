"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, SubmitHandler } from "react-hook-form"
import { z } from "zod"
import { useState } from "react"
import { FaEye, FaEyeSlash } from "react-icons/fa"

import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Invalid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }).regex(/[@\-]/, {
    message: "Password must include at least one special character (@ or -).",
  }),
})

type FormData = z.infer<typeof formSchema>

export function ProfileForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const [showPassword, setShowPassword] = useState(false)

  const onSubmit: SubmitHandler<FormData> = (data) => {
    console.log(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-8 bg-white shadow-lg rounded-xl max-w-md mx-auto border border-gray-100">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Create Your Profile</h1>
        
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Username</FormLabel>
              <FormControl>
                <Input 
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-200" 
                  placeholder="Enter your username" 
                  {...field} 
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-1">
                This is your public display name.
              </FormDescription>
              <FormMessage className="text-red-500 text-sm mt-1" />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Email</FormLabel>
              <FormControl>
                <Input 
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-200" 
                  placeholder="Enter your email" 
                  {...field} 
                />
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-1">
                Please enter your email address.
              </FormDescription>
              <FormMessage className="text-red-500 text-sm mt-1" />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="block text-sm font-medium text-gray-700 mb-1">Password</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input 
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-200" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Enter your password" 
                    {...field} 
                  />
                  <Button
                    type="button"
                    className="absolute inset-y-0 right-0 px-3 text-gray-500 hover:text-gray-700 transition duration-200"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </Button>
                </div>
              </FormControl>
              <FormDescription className="text-sm text-gray-500 mt-1">
                Password must be at least 6 characters and include a special character (@ or -).
              </FormDescription>
              <FormMessage className="text-red-500 text-sm mt-1" />
            </FormItem>
          )}
        />
        
        <Button 
          type="submit" 
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 transition duration-200"
        >
          Submit
        </Button>
      </form>
    </Form>
  )
}