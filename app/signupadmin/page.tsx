
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function SignupPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    setFeedback(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const result: { message: string } = await response.json();

      if (!response.ok) {
        setFeedback({ type: "error", message: result.message });
        return;
      }

      form.reset();
      router.replace("/");
    } catch {
      setFeedback({
        type: "error",
        message: "Could not reach the server. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="signup-page">

      <section className="signup-image">
        <Link href="/" className="signup-logo">
          <span></span>
        </Link>

        <div className="signup-image-content">
          
          <h1>
           
          </h1>
          <p>
            Explore the beauty of African wildlife
            and become part of something meaningful.
          </p>
        </div>
      </section>

      <section className="signup-form-section">

        <Link href="/" className="back-home">
           Back to home
        </Link>

        <div className="signup-form-container">

          <p className="form-eyebrow">CREATE YOUR ACCOUNT</p>

          <h2>Welcome aboard.</h2>

          <p className="form-description">
            Enter your details to get started.
          </p>

          <form className="signup-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group" >
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>

            <button
              type="submit"
              className="signup-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Create Account"}
              
            </button>

          </form>

          {feedback && (
            <p className={`signup-feedback ${feedback.type}`} role="status">
              {feedback.message}
            </p>
          )}

          <p className="login-prompt">
            Already have an account?
            <Link href="/login"> Log in</Link>
          </p>

        </div>
      </section>

    </main>
  );
}
