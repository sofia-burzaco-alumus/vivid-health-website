import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-32">
      <div className="mx-auto max-w-lg px-6 text-center">
        <p className="font-heading text-7xl font-bold text-teal-100">404</p>
        <h1 className="mt-4 font-heading text-3xl font-bold text-gray-900">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-gray-600 font-body">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
