import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[70vh] flex-col items-start justify-center pt-[var(--header-height)]">
      <p className="eyebrow">404</p>
      <h1 className="display-title mt-4 text-4xl text-primary-text sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-secondary-text">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Button href="/" className="mt-8">
        Back to home
      </Button>
    </div>
  );
}
