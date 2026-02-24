import type { ReactNode } from "react";

interface AuthProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthProps) => {
  return (
    <div className="flex h-svh flex-col items-center justify-center bg-primary-foreground lg:max-w-none lg:px-0">
      <div className="mx-auto flex w-full flex-col justify-center space-y-2 p-8 sm:w-[480px]">{children}</div>
    </div>
  );
};

export default AuthLayout;
