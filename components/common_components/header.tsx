import {
  BuildingIcon,
  CompassIcon,
  HomeIcon,
  LoaderIcon,
  SparkleIcon,
  SparklesIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import React, { Suspense } from "react";
import { Button } from "../ui/button";
import {
  OrganizationSwitcher,
  SignedIn,
  SignedOut,
  SignIn,
  SignInButton,
  SignUp,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Organization } from "@clerk/nextjs/server";
import CustomUserButton from "./custom-user-button";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div
        className="size-8 rounded-lg bg-primary flex
      items-center justify-center"
      >
        <SparkleIcon className="size-4 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold">
        I<span className="text-primary">Build</span>This
      </span>
    </Link>
  );
};

function Header() {
  const isSignedIn = false;
  return (
    <header
      className="sticky top-0 z-50 border-b bg-background/95
    backdrop-blur supports-blur supports-backdrop-filter:bg-background/60"
    >
      <div className="wrapper px-12">
        <div className="flex h-16 items-center justify-between">
          <Logo />
          <nav className="flex items-center gap-1">
            <Link
              href={"/"}
              className="flex items-center gap-2
              px-3 py-2 text-sm font-medium text-muted-foreground
              hover:text-foreground transition-colors
              hover:bg-muted/50"
            >
              <HomeIcon className="size-4" />
              <span>Home</span>
            </Link>
            <Link
              href={"/explore"}
              className="flex items-center gap-2
              px-3 py-2 text-sm font-medium text-muted-foreground
              hover:text-foreground transition-colors
              hover:bg-muted/50"
            >
              <CompassIcon className="size-4" />
              <span>Explore</span>
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant={"outline"} className="cursor-pointer">
                  Sign In
                </Button>
              </SignInButton>

              <SignUpButton mode="modal">
                <Button className="cursor-pointer">Sign Up</Button>
              </SignUpButton>
            </SignedOut>
            {/* Show the user button when the user is signed in */}
            <SignedIn>
              <Link href={"/submit"}>
                <Button className="cursor-pointer">
                  <SparklesIcon className="size-4" />
                  <span>Submit Project</span>
                </Button>
              </Link>

              <CustomUserButton />
            </SignedIn>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
