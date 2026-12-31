import { useState } from "react";

function encode(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      "form-name": "callback-request",
      name: String(data.get("name") || ""),
      phone: String(data.get("phone") || ""),
      vin: String(data.get("vin") || ""),
      vehicle: String(data.get("vehicle") || ""),
      service: String(data.get("service") || ""),
      location: String(data.get("location") || ""),
      notes: String(data.get("notes") || ""),
      "bot-field": String(data.get("bot-field") || ""),
    };

    setStatus("sending");

    try {
      const response = await fetch("/forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(payload),
      });

      if (!response.ok) throw new Error("Form submission failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold">
            Send the VIN and service request.
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
            Include the vehicle, job, notes, and location. Texting is the fastest option.
          </p>

          <div className="mt-6 divide-y divide-border border-y border-border">
            <a
              href="tel:+15513201730"
              className="block py-3.5 hover:text-primary"
            >
              <span>
                <span className="block text-sm text-muted-foreground">Call</span>
                <span className="text-lg font-semibold">551-320-1730</span>
              </span>
            </a>
            <a
              href="sms:+15513201730?&body=VIN:%0AYear/make/model:%0AService needed:%0AModule part number or notes:%0ALocation:"
              className="block py-3.5 hover:text-primary"
            >
              <span>
                <span className="block text-sm text-muted-foreground">Text</span>
                <span className="text-lg font-semibold">
                  VIN &amp; service request
                </span>
              </span>
            </a>
            <a
              href="mailto:info@autolabsolutions.net"
              className="block py-3.5 hover:text-primary"
            >
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">Email</span>
                <span className="block break-words text-lg font-semibold">
                  info@autolabsolutions.net
                </span>
              </span>
            </a>
            <a
              href="https://instagram.com/autolabllc"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-3.5 hover:text-primary"
            >
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">Instagram</span>
                <span className="block break-words text-lg font-semibold">
                  @autolabllc
                </span>
                <span className="block text-sm text-muted-foreground">See recent work</span>
              </span>
            </a>
            <div className="py-3.5">
              <span>
                <span className="block text-sm text-muted-foreground">Hours</span>
                <span className="text-lg font-semibold">Mon – Sat · 9:00 AM – 7:00 PM</span>
              </span>
            </div>
          </div>

        </div>


        <form
          name="callback-request"
          action="/forms.html"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="rounded-md border border-border bg-surface p-5 sm:p-8"
        >
          <input type="hidden" name="form-name" value="callback-request" />
          <p className="hidden">
            <label>
              Do not fill this out: <input name="bot-field" />
            </label>
          </p>

          <h3 className="text-xl font-semibold">Request a callback</h3>
          <p className="mt-1 text-base text-muted-foreground">
            This form is for qualified jobs. Texting is still the fastest option.
          </p>

          {status === "sent" && (
            <div className="mt-5 rounded-md border border-primary bg-surface p-4 text-base text-foreground">
              Request received. For urgent jobs, call or text the VIN directly.
            </div>
          )}

          {status === "error" && (
            <div className="mt-5 rounded-md border border-primary bg-surface p-4 text-base text-foreground">
              The form did not submit. Call or text 551-320-1730 with the VIN and service request.
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Name" placeholder="Jane Doe" />
            <Field name="phone" label="Phone" placeholder="(551) 320-1730" type="tel" />
            <Field
              name="vin"
              label="VIN"
              placeholder="17-character VIN preferred"
              className="sm:col-span-2"
              required={false}
            />
            <Field
              name="vehicle"
              label="Vehicle"
              placeholder="Year / make / model"
              className="sm:col-span-2"
            />
            <Field
              name="service"
              label="Service needed"
              placeholder="ECU cloning, module programming, tuning..."
              className="sm:col-span-2"
            />
            <Field
              name="location"
              label="Mobile service location"
              placeholder="City, state"
              className="sm:col-span-2"
            />
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-foreground">
                Module part numbers or notes
              </span>
              <textarea
                name="notes"
                rows={3}
                placeholder="Module part numbers, new or used, or shop notes"
                className="w-full rounded-md border border-input bg-white px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-6 w-full rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "sending" ? "Sending…" : "Request callback"}
          </button>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            VIN is optional on the form, but required before a final quote or dispatch.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  className = "",
  required = true,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  className?: string;
  required?: boolean;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-md border border-input bg-white px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
      />
    </label>
  );
}
