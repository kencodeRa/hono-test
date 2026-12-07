import "./index.css";
import { useForm } from "@tanstack/react-form"
import { toast } from "sonner"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "./lib/auth-client";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().email(),
  password: z.string().min(8, "must be atleast 8 characters long")
  .regex(/[A-Z]/, "Must include at least one uppercase letter")
  .regex(/[a-z]/, "Must include at least one lowercase letter")
  .regex(/[0-9]/, "Must include at least one number"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

type SignupProps = {
  onSwitchToLogin?: () => void
}

export default function Signup({ onSwitchToLogin }: SignupProps) {

  const form = useForm({
    defaultValues:{
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: schema,
    },
    onSubmit: async ({value}) => {

      const {error} = await authClient.signUp.email({
        name: value.name,
        email: value.email,
        password: value.password
      })

      if(error){
        toast.error(error.message ?? "An error occurred while signing up")
      } else {
        toast.success("Account created!")
        form.reset()
      }
    }
  })

  const fields = [
    { name: "name", label: "Name", type: "text", placeholder: "Juan Dela Cruz" },
    { name: "email", label: "Email", type: "email", placeholder: "email@gmail.com" },
    { name: "password", label: "Password", type: "password", placeholder: "********" },
    { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "********" },
  ] as const

  return (
    <Card className="w-100 max-w-md mx-auto mt-10">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Sign Up</CardTitle>
        <CardDescription>Create an account to get started</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) =>{
          e.preventDefault()
          form.handleSubmit(e)
        }} >
          <FieldGroup>
            {fields.map(({ name, label, type, placeholder }) => (
              <form.Field
                key={name}
                name={name}
                children={(field) =>{
                  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type={type}
                        placeholder={placeholder}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) =>field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                      />
                      {isInvalid && <FieldError errors={field.state.meta.errors} />}
                    </Field>
                  )
                }}
              />
            ))}
            <Field>
              <form.Subscribe
                selector={(state) => state.isSubmitting}
                children={(isSubmitting) => (
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Creating account..." : "Sign Up"}
                  </Button>
                )}
              />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      {onSwitchToLogin && (
        <CardFooter className="justify-center text-sm">
          Already have an account?
          <Button variant="link" className="px-1" onClick={onSwitchToLogin}>
            Login
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
