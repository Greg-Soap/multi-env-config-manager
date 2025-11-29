import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { login } from "@/services/auth.service";
import { setToken, getToken } from "@/lib/cookies";
import { updateConfigClientToken } from "@/services/config.service";
import { SEO } from "@/components/seo";
import { getRoutePath } from "@/config/get-route-path";
import { FormBase, FormField, FormFooter } from "@/components/reusable/base-form";
import { toast } from "sonner";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  useEffect(() => {
    // Redirect if already logged in
    if (getToken()) {
      navigate(getRoutePath("home"));
    }
  }, [navigate]);

  async function handleSubmit(data: LoginFormData) {
    try {
      const response = await login(data);
      setToken(response.token);
      updateConfigClientToken(response.token);
      toast.success("Login successful");
      navigate(getRoutePath("home"));
    } catch (error) {
      const message =
        error instanceof Error && "response" in error
          ? (error as any).response?.data?.error || "Login failed"
          : "Login failed";
      toast.error(message);
      form.setError("root", { message });
    }
  }

  return (
    <>
      <SEO title="Login - Admin" description="Admin login page" />
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Card className="w-full max-w-md p-8 shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Config Manager</h1>
            <p className="text-gray-600">Sign in to manage configurations</p>
          </div>
          <FormBase form={form} onSubmit={handleSubmit}>
            <FormField
              form={form}
              name="username"
              label="Username"
              description="Enter your username"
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
              description="Enter your password"
              showMessage
            >
              <Input
                type="password"
                placeholder="Enter your password"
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
                {form.formState.isSubmitting ? "Signing in..." : "Sign in"}
              </Button>
            </FormFooter>
          </FormBase>
          <div className="mt-6 text-center space-y-2">
            <p className="text-xs text-gray-500">
              Default credentials: <span className="font-mono">admin</span> /{" "}
              <span className="font-mono">admin123</span>
            </p>
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to={getRoutePath("register")}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Register
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}
