import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading The Bake & Beans"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ivory px-6"
    >
      <div className="relative w-24 h-24 mb-5 animate-pulse">
        <Image
          src="/images/logo-by-ranjana.png"
          alt="The Bake & Beans By Ranjana Tudu"
          fill
          priority
          className="object-contain"
        />
      </div>
      <p className="font-display font-semibold text-2xl text-ink">
        The Bake &amp; Beans
      </p>
      <p className="font-display italic font-medium text-base text-cocoa mt-1">
        Warming the oven…
      </p>
    </div>
  );
}
