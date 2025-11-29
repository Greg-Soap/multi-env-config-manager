import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getToken } from "@/lib/cookies";
import { getRoutePath } from "@/config/get-route-path";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const navigate = useNavigate();
  const token = getToken();

  useEffect(() => {
    if (!token) {
      navigate(getRoutePath("login"));
    }
  }, [token, navigate]);

  if (!token) {
    return null;
  }

  return <>{children}</>;
}

