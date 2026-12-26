import Image from "next/image";
import CtaButton from "@/components/ui/CtaButton";

export default function NotFound() {
  return (
    <section className="nf relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-night px-6 py-28 text-center">
      <div className="relative mb-8 h-60 w-60 sm:h-72 sm:w-72">
        <Image
          src="/media/404/lost.webp"
          alt="404"
          fill
          className="object-contain"
          priority
        />
      </div>
      <span className="nv-grad font-[family-name:var(--font-latin)] text-7xl font-light leading-none">
        404
      </span>
      <h1 className="font-display mt-4 text-3xl font-black text-white sm:text-4xl">
        الصفحة غير موجودة
      </h1>
      <p className="mt-3 max-w-md text-white/70">
        يبدو أن الرابط الذي تبحث عنه غير متوفر. يمكنك العودة إلى الصفحة الرئيسية.
      </p>
      <div className="mt-8">
        <CtaButton href="/" tone="cyan">
          العودة للرئيسية
        </CtaButton>
      </div>
    </section>
  );
}
