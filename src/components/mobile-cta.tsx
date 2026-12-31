export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white px-4 py-2.5 md:hidden">
      <div className="mx-auto grid max-w-sm grid-cols-2 gap-3">
        <a
          href="tel:+15513201730"
          className="rounded-md border border-input px-4 py-3 text-center text-base font-semibold text-foreground"
        >
          Call
        </a>
        <a
          href="sms:+15513201730?&body=VIN:%0AYear/make/model:%0AService needed:%0AModule part number or notes:%0ALocation:"
          className="rounded-md bg-primary px-4 py-3 text-center text-base font-semibold text-white"
        >
          Text VIN
        </a>
      </div>
    </div>
  );
}
