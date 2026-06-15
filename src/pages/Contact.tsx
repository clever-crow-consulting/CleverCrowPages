import { useEffect, useState, type FormEvent } from "react";
import Button from "../components/Button";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Contact — Clever Crow Consulting LLC";
  }, []);

  // No backend and no third-party form service. We acknowledge the submission
  // locally; wiring to a real endpoint is a deployment-time decision.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      aria-labelledby="contact-heading"
      className="mx-auto max-w-content px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <h1
          id="contact-heading"
          className="text-4xl font-extrabold tracking-tight text-ink-900 dark:text-white"
        >
          Contact
        </h1>
        <p className="mt-4 text-lg text-ink-700 dark:text-ink-200">
          Tell us a little about your project and we will get back to you. You
          can also email us directly at{" "}
          <a
            href="mailto:hello@clevercrowconsulting.com"
            className="text-crow-700 underline-offset-2 hover:underline dark:text-crow-300"
          >
            hello@clevercrowconsulting.com
          </a>
          .
        </p>

        {submitted ? (
          <div
            role="status"
            className="mt-8 rounded-2xl border border-crow-300 bg-crow-50 p-6 text-crow-900 dark:border-crow-700 dark:bg-ink-900 dark:text-crow-100"
          >
            <h2 className="text-xl font-bold">Thank you</h2>
            <p className="mt-2">
              Your message has been received. We will be in touch soon.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
            noValidate
            aria-label="Contact form"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-ink-900 dark:text-white"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                className="mt-1 block w-full rounded-lg border border-ink-300 bg-white px-3 py-2.5 text-ink-900 transition-theme duration-200 placeholder:text-ink-400 focus:border-crow-500 dark:border-ink-700 dark:bg-ink-900 dark:text-white dark:placeholder:text-ink-500"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-ink-900 dark:text-white"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="mt-1 block w-full rounded-lg border border-ink-300 bg-white px-3 py-2.5 text-ink-900 transition-theme duration-200 placeholder:text-ink-400 focus:border-crow-500 dark:border-ink-700 dark:bg-ink-900 dark:text-white dark:placeholder:text-ink-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-ink-900 dark:text-white"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="mt-1 block w-full rounded-lg border border-ink-300 bg-white px-3 py-2.5 text-ink-900 transition-theme duration-200 placeholder:text-ink-400 focus:border-crow-500 dark:border-ink-700 dark:bg-ink-900 dark:text-white dark:placeholder:text-ink-500"
                placeholder="How can we help?"
              />
            </div>

            <Button type="submit" size="lg">
              Send message
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
