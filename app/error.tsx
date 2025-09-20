'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center space-y-4">
        <h2 className="text-heading text-text-primary">
          Something went wrong!
        </h2>
        <p className="text-body text-text-secondary">
          Unable to load football predictions. Please try again.
        </p>
        <button
          onClick={reset}
          className="cta-button cta-button-primary"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
