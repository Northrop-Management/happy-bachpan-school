"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/shared/Container";
import { revealTransition, viewportOnce } from "@/lib/animations";
import type { ProgramData, ProgramRelatedBlogsData } from "@/types/program";

export function RelatedBlogs({
  data,
}: {
  data: ProgramData | ProgramRelatedBlogsData;
}) {
  const blogData = "relatedBlogs" in data ? data.relatedBlogs : data;
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="bg-cream py-16 sm:py-20 lg:py-[88px]"
      aria-labelledby="related-blogs-heading"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="related-blogs-heading"
            className="font-heading text-3xl leading-tight font-semibold text-deep sm:text-4xl"
          >
            {blogData.heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-body sm:text-lg">
            {blogData.description}
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogData.items.map((blog, index) => {
            const title = (
              <h3 className="font-heading text-xl leading-snug font-semibold text-deep">
                {blog.title}
              </h3>
            );

            return (
              <motion.article
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-deep/10 bg-white transition-transform duration-300 hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                key={blog.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...revealTransition, delay: index * 0.08 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-mint">
                  {blog.image ? (
                    <Image
                      src={blog.image}
                      alt={blog.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 grid place-items-center px-6 text-center"
                      role="img"
                      aria-label={`Image placeholder: ${blog.imageAlt}`}
                    >
                      <span className="rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-sm font-semibold text-deep">
                        Photo to be added
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  {blog.href ? (
                    <Link
                      className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      href={blog.href}
                    >
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                  <p className="mt-2 flex-1 text-sm leading-6 text-body">
                    {blog.description}
                  </p>
                  {blog.href ? (
                    <Link
                      className="mt-4 inline-flex items-center gap-2 font-semibold text-primary transition-[gap] duration-300 hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                      href={blog.href}
                    >
                      Read More
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
