import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";

import { useLoginMutation } from "../api/sessionApi";
import type { LoginFormSchemaType } from "../models/loginSchema";
import { loginFormSchema } from "../models/loginSchema";

import { zodResolver } from "@hookform/resolvers/zod";
import { ROUTES } from "@shared/constants/routes";
import { isApiError } from "@shared/lib/errorHandler";
import { Button } from "@shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@shared/ui/card";
import AuthLayout from "@shared/ui/components/authLayout/authLayout";
import { PasswordInput } from "@shared/ui/components/passwordInput/passwordInput";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@shared/ui/form";
import { Input } from "@shared/ui/input";

const LoginPage = () => {
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();

  const form = useForm<LoginFormSchemaType>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async ({ password, email }: LoginFormSchemaType) => {
    try {
      await login({ password, email }).unwrap();
      navigate(ROUTES.staff);
    } catch (error) {
      if (isApiError(error)) {
        form.setError("password", {
          message: error.data.error || "Authentication failed",
        });
      }
    }
  };

  return (
    <AuthLayout>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Sign In</CardTitle>
          <CardDescription>Enter your credentials to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="Enter your email" disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <PasswordInput placeholder="Enter your password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" isLoading={isLoading} disabled={isLoading}>
                Sign In
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};

export default LoginPage;
