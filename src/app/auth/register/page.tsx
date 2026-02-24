"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useRouter } from "next/navigation"
import { Field, FieldLabel, FieldDescription, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { signUp } from "@/lib/auth-client"
import { useState } from "react"

const registerSchema = z.object({
  name: z.string().min(1, "กรุณากรอกชื่อ"),
  username: z
    .string()
    .min(3, "ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร")
    .max(20, "ชื่อผู้ใช้ต้องไม่เกิน 20 ตัวอักษร")
    .regex(/^[a-z0-9_]+$/, "ใช้ได้เฉพาะ a-z, 0-9 และ _ เท่านั้น"),
  email: z.string().min(1, "กรุณากรอกอีเมล").email("รูปแบบอีเมลไม่ถูกต้อง"),
  password: z.string().min(8, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร"),
})

type RegisterFormValues = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", username: "", email: "", password: "" },
  })

  const onSubmit = async (data: RegisterFormValues) => {
    setServerError(null)
    const result = await signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      username: data.username,
    })

    if (result.error) {

      console.log(result)

      setServerError(result.error.message ?? "เกิดข้อผิดพลาด กรุณาลองใหม่")
      return
    }

    router.push("/feed")
    router.refresh()
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm space-y-6">
        {/* Header */}
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold tracking-tight">สมัครสมาชิก</h1>
          <p className="text-sm text-muted-foreground">
            สร้างบัญชีใหม่เพื่อเริ่มต้นใช้งาน
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {serverError && (
            <div className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {serverError}
            </div>
          )}

          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">ชื่อแสดง</FieldLabel>
            <Input
              id="name"
              type="text"
              placeholder="ชื่อของคุณ"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>

          <Field data-invalid={!!errors.username}>
            <FieldLabel htmlFor="username">ชื่อผู้ใช้</FieldLabel>
            <Input
              id="username"
              type="text"
              placeholder="your_username"
              aria-invalid={!!errors.username}
              {...register("username")}
            />
            <FieldDescription>ใช้ได้เฉพาะ a-z, 0-9 และ _</FieldDescription>
            {errors.username && <FieldError>{errors.username.message}</FieldError>}
          </Field>

          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">อีเมล</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="example@email.com"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {errors.email && <FieldError>{errors.email.message}</FieldError>}
          </Field>

          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="password">รหัสผ่าน</FieldLabel>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            <FieldDescription>ต้องมีอย่างน้อย 8 ตัวอักษร</FieldDescription>
            {errors.password && <FieldError>{errors.password.message}</FieldError>}
          </Field>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "กำลังสมัคร…" : "สมัครสมาชิก"}
          </Button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground">
          มีบัญชีอยู่แล้ว?{" "}
          <a
            href="/auth/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            เข้าสู่ระบบ
          </a>
        </p>
      </div>
    </main>
  )
}

