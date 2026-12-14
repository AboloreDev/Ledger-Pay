import { ArrowLeftIcon, LockKeyIcon, SignInIcon } from "@phosphor-icons/react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../../components/ui/button";

export function UnauthenticatedPage() {
  const location = useLocation();
  
  const redirectPath = location.state?.from?.pathname;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mx-auto flex max-w-md flex-col items-center space-y-6">
        {/* Icon Badge */}
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <LockKeyIcon className="h-8 w-8" />
        </div>

        {/* Heading & Message */}
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            401 Authentication Required
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            You are not signed in
          </h1>
          <p className="text-sm text-muted-foreground">
            Your session may have expired, or you need to sign in to access this
            page. Please log in to continue.
          </p>
        </div>

        {/* Action Buttons (Base UI `render` prop pattern) */}
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            nativeButton={false}
            render={<Link to="/login" state={{ from: redirectPath }} />}
            className="h-11 rounded-xl px-6"
          >
            <SignInIcon size={32} className="mr-2 h-4 w-4" />
            Sign In
          </Button>

          <Button
            variant="outline"
            nativeButton={false}
            render={<Link to="/" />}
            className="h-11 rounded-xl px-6"
          >
            <ArrowLeftIcon size={32} className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
