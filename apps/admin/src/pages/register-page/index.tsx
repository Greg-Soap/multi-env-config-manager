import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { register } from "@/services/auth.service";
import { setToken, getToken } from "@/lib/cookies";
import { updateConfigClientToken } from "@/services/config.service";
import { SEO } from "@/components/seo";
import { getRoutePath } from "@/config/get-route-path";
import { FormBase, FormField, FormFooter } from "@/components/reusable/base-form";
import { toast } from "sonner";

const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  role: z.enum(["user", "admin"]).optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const navigate = useNavigate();
  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
      role: "user",
    },
  });

  useEffect(() => {
    // Redirect if already logged in
    if (getToken()) {
      navigate(getRoutePath("home"));
    }
  }, [navigate]);

  async function handleSubmit(data: RegisterFormData) {
    try {
      const { confirmPassword, ...registerData } = data;
      const response = await register(registerData);
      setToken(response.token);
      updateConfigClientToken(response.token);
      toast.success("Registration successful");
      navigate(getRoutePath("home"));
    } catch (error) {
      const message =
        error instanceof Error && "response" in error
          ? (error as any).response?.data?.error || "Registration failed"
          : "Registration failed";
      toast.error(message);
      form.setError("root", { message });
    }
  }

  return (
    <>
      <SEO title="Register - Admin" description="Admin registration page" />
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Card className="w-full max-w-md p-8 shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600">Register a new admin account</p>
          </div>
          <FormBase form={form} onSubmit={handleSubmit}>
            <FormField
              form={form}
              name="username"
              label="Username"
              description="Choose a unique username (min 3 characters)"
              showMessage
            >
              <Input
                type="text"
                placeholder="Enter your username"
                disabled={form.formState.isSubmitting}
                className="h-11"
              />
            </FormField>

            <FormField
              form={form}
              name="password"
              label="Password"
              description="Choose a secure password (min 6 characters)"
              showMessage
            >
              <Input
                type="password"
                placeholder="Enter your password"
                disabled={form.formState.isSubmitting}
                className="h-11"
              />
            </FormField>

            <FormField
              form={form}
              name="confirmPassword"
              label="Confirm Password"
              description="Re-enter your password to confirm"
              showMessage
            >
              <Input
                type="password"
                placeholder="Confirm your password"
                disabled={form.formState.isSubmitting}
                className="h-11"
              />
            </FormField>

            {form.formState.errors.root && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                {form.formState.errors.root.message}
              </div>
            )}

            <FormFooter className="flex-col">
              <Button
                type="submit"
                className="w-full h-11"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Creating account..." : "Create Account"}
              </Button>
            </FormFooter>
          </FormBase>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to={getRoutePath("login")}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}

