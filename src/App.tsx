// "use client"

import "./index.css";
import { useForm } from "@tanstack/react-form"
import { toast } from "sonner"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  // CardDescription,
  // CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  // FieldDescription,
  // FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown } from "lucide-react";
import { authClient } from "./lib/auth-client";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "must be atleast 8 characters long")
  .regex(/[A-Z]/, "Must include at least one uppercase letter")
  .regex(/[a-z]/, "Must include at least one lowercase letter")
  .regex(/[0-9]/, "Must include at least one number")
})

export default function Login() {

  const {data: session, isPending: loading} = authClient.useSession();

  const form = useForm({
    defaultValues:{
      email: "",
      password: ""
    },
    validators: {
      onSubmit: schema,
    },
    onSubmit: async ({value}) => {

      const {error} = await authClient.signIn.email({
        email: value.email,
        password: value.password
      })

      if(error){
        toast.error(error.message ?? "An error occurred while logging in")
      } else {
        toast.success("Login successful!")
      }
    }
  })

   if(loading){
    return 
      <div className="p-4 bg-blue-100 text-blue-800">Loading...</div>
  }
  return (
    <Card className="w-100 max-w-md mx-auto mt-10">
      <Collapsible defaultOpen>
      {session ? (
        <CardContent>
          <div className="p-4 bg-green-100 text-green-800">You are logged in as {session.user.email}</div>
        </CardContent>
      ) : (
        <CardContent>
          <div className="p-4 bg-red-100 text-red-800">You are not logged in</div>
        </CardContent>
      )}
        <CardHeader className="w-full justify-center">
          <CollapsibleTrigger className="group flex w-full items-center justify-between">
        <CardTitle className="text-2xl font-bold">Login</CardTitle>
        </CollapsibleTrigger>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) =>{
          e.preventDefault()
          form.handleSubmit(e)
        }} >
          <FieldGroup>
            <form.Field
              name="email"
              children={(field) =>{
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                    <Input 
                      id={field.name}
                      name={field.name}
                      type="email"
                      placeholder="email@gmail.com"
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
            <form.Field
              name = "password"
              children={(field) =>{
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                    <Input 
                      id={field.name}
                      name={field.name}
                      type="password"
                      placeholder="********"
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
            <Field>
              <Button type="submit">Login</Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      </Collapsible>
    </Card>
  )
    
}
