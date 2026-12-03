import Image from "next/image";
import type { ReactNode } from "react";
import { brandContainer, brandDarkSurface } from "@/components/ui/designTokens";

type PageHeaderProps = {
  image?: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

/**
 * 下層ページ用の黒背景ヘッダー帯。
 * Header は absolute + 白文字のため、白背景のページでは
 * この帯を最上部に置いて可読性を確保する。
 */
export default function PageHeader({ eyebrow, title, children, image }: PageHeaderProps) {
  return (
    <section className={`${brandDarkSurface} relative isolate overflow-hidden px-6 pb-12 pt-36 text-cream sm:px-10 sm:pb-16 ${image ? "flex min-h-[55svh] items-end" : ""}`}>
      {image && (
        <>
          <Image src={image} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-tr from-brown-deep/95 via-brown-deep/65 to-brown-deep/20" />
        </>
      )}
      <div className={`${brandContainer} w-full`}>
        <p className="anim-fade-up mb-4 text-sm font-medium text-honey-soft">
          {eyebrow}
        </p>
        <h1 className="anim-fade-up anim-delay-1 max-w-4xl font-serif text-3xl font-normal leading-snug sm:text-5xl">
          {title}
        </h1>
        {children && (
          <div className="anim-fade-up anim-delay-2 mt-6 max-w-2xl text-base leading-8 text-cream-deep md:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
