import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";

function LoginRedirect() {
  useEffect(() => {
    window.location.replace("/dashboard/acesso-admin");
  }, []);

  return null;
}

export const Route = createFileRoute("/login")({
  component: LoginRedirect,
});
