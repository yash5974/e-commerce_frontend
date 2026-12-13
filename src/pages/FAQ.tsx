import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import * as Tabs from "@radix-ui/react-tabs";
import {
  Search,
  ChevronDown,
  HelpCircle,
  Code2,
  ArrowRight,
  X,
  Layers3,
} from "lucide-react";

import faqData, { categories } from "@/data/faqData";
import { cn } from "@/lib/utils";

const ITEMS_PER_PAGE = 8;

export default function FAQ() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [openItem, setOpenItem] = useState("");

  const shouldReduceMotion = useReducedMotion();

  // Filter questions by category and search query.
  const filteredFAQs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return faqData.filter((faq) => {
      const matchesCategory =
        activeCategory === "All" || faq.category === activeCategory;

      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  // Calculate pagination.
  const totalPages = Math.ceil(filteredFAQs.length / ITEMS_PER_PAGE);

  const paginatedFAQs = filteredFAQs.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setPage(1);
    setOpenItem("");
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
    setOpenItem("");
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setPage(1);
    setOpenItem("");
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-background px-3 py-8 text-foreground sm:px-6 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-4xl min-w-0">
        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10 md:mb-12">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary sm:mb-5 sm:size-14">
            <Code2 className="size-6 sm:size-7" />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:mb-3 sm:text-sm sm:tracking-[0.2em]">
            Project Documentation
          </p>

          <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:mt-4 sm:text-base sm:leading-7">
            Explore the architecture, technologies, engineering decisions, and
            challenges behind this MERN Stack e-commerce application.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6 sm:mb-7">
          <Search
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground sm:left-4 sm:size-5"
          />

          <input
            type="search"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search technologies, architecture, authentication..."
            aria-label="Search technical FAQs"
            className="h-11 w-full min-w-0 rounded-xl border border-input bg-card pl-10 pr-11 text-sm shadow-sm outline-none transition placeholder:text-xs placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 sm:h-14 sm:pl-12 sm:pr-12 sm:text-base sm:placeholder:text-sm"
          />

          {search && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:right-3"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Technical categories */}
        <Tabs.Root
          value={activeCategory}
          onValueChange={handleCategoryChange}
          className="mb-6 min-w-0 sm:mb-8"
        >
          <Tabs.List
            aria-label="Technical FAQ categories"
            className="flex max-w-full gap-2 overflow-x-auto overscroll-x-contain border-b border-border pb-3 [-ms-overflow-style:none] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border"
          >
            {categories.map((category) => (
              <Tabs.Trigger
                key={category}
                value={category}
                className={cn(
                  "min-h-10 shrink-0 whitespace-nowrap rounded-lg px-3 text-xs font-medium transition-colors sm:min-h-11 sm:px-4 sm:text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
                  "data-[state=inactive]:bg-muted data-[state=inactive]:text-muted-foreground",
                  "data-[state=inactive]:hover:bg-muted/70",
                )}
              >
                {category}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        {/* Results information */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <p className="text-xs text-muted-foreground sm:text-sm">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredFAQs.length}
            </span>{" "}
            {filteredFAQs.length === 1 ? "question" : "questions"}
          </p>

          {(search || activeCategory !== "All") && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* FAQ Accordion */}
        {filteredFAQs.length > 0 ? (
          <Accordion.Root
            type="single"
            collapsible
            value={openItem}
            onValueChange={setOpenItem}
            className="space-y-2.5 sm:space-y-3"
          >
            {paginatedFAQs.map((faq, index) => {
              const isOpen = openItem === faq.id;

              return (
                <Accordion.Item
                  key={faq.id}
                  value={faq.id}
                  className="min-w-0 overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-colors data-[state=open]:border-primary/40"
                >
                  <Accordion.Header>
                    <Accordion.Trigger
                      className={cn(
                        "group flex min-h-[60px] w-full min-w-0 items-center justify-between gap-2.5 px-3 py-3.5 text-left sm:min-h-[64px] sm:gap-4 sm:px-6 sm:py-4",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
                      )}
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3">
                        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-semibold text-primary sm:size-8 sm:text-sm">
                          {String(
                            (page - 1) * ITEMS_PER_PAGE + index + 1,
                          ).padStart(2, "0")}
                        </span>

                        <div className="min-w-0 flex-1">
                          <span className="block break-words pt-0.5 text-sm font-semibold leading-5 sm:pt-1 sm:text-base sm:leading-6">
                            {faq.question}
                          </span>

                          <span className="mt-1 block break-words text-[11px] font-medium leading-4 text-muted-foreground sm:text-xs">
                            {faq.category}
                          </span>
                        </div>
                      </div>

                      <ChevronDown
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180 sm:size-5"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>

                  <Accordion.Content forceMount asChild>
                    <motion.div
                      initial={false}
                      animate={
                        shouldReduceMotion
                          ? {
                              height: isOpen ? "auto" : 0,
                              opacity: isOpen ? 1 : 0,
                            }
                          : {
                              height: isOpen ? "auto" : 0,
                              opacity: isOpen ? 1 : 0,
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              height: {
                                duration: 0.25,
                                ease: "easeInOut",
                              },
                              opacity: {
                                duration: 0.2,
                              },
                            }
                      }
                      aria-hidden={!isOpen}
                      className={cn(
                        "overflow-hidden",
                        !isOpen && "pointer-events-none",
                      )}
                    >
                      <div className="border-t border-border px-3 py-4 sm:px-6 sm:py-5 sm:pl-[4.75rem]">
                        <p className="break-words text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  </Accordion.Content>
                </Accordion.Item>
              );
            })}
          </Accordion.Root>
        ) : (
          /* No results */
          <div className="rounded-2xl border border-dashed border-border bg-card px-4 py-10 text-center sm:px-5 sm:py-16">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-muted sm:mb-5 sm:size-14">
              <HelpCircle className="size-6 text-muted-foreground sm:size-7" />
            </div>

            <h2 className="text-base font-semibold sm:text-lg">
              No results found
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              No technical questions match your search. Try another keyword or
              explore a different category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:mt-6"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-3">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => {
                setPage((current) => current - 1);
                setOpenItem("");
              }}
              className="min-h-10 rounded-lg border border-border px-3 text-xs font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-11 sm:px-4 sm:text-sm"
            >
              Previous
            </button>

            <div
              className="flex flex-wrap items-center justify-center gap-1"
              aria-label="Pagination"
            >
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (number) => (
                  <button
                    key={number}
                    type="button"
                    aria-label={`Go to page ${number}`}
                    aria-current={page === number ? "page" : undefined}
                    onClick={() => {
                      setPage(number);
                      setOpenItem("");
                    }}
                    className={cn(
                      "size-10 rounded-lg text-xs font-semibold transition sm:size-11 sm:text-sm",
                      page === number
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    )}
                  >
                    {number}
                  </button>
                ),
              )}
            </div>

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => {
                setPage((current) => current + 1);
                setOpenItem("");
              }}
              className="min-h-10 rounded-lg border border-border px-3 text-xs font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-11 sm:px-4 sm:text-sm"
            >
              Next
            </button>
          </div>
        )}

        {/* Footer card */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-sm sm:mt-12 sm:p-6 md:p-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex w-full min-w-0 items-start gap-3 sm:gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-12">
                <Layers3 className="size-5 sm:size-6" />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="break-words text-base font-semibold sm:text-lg">
                  Want to explore the project?
                </h2>

                <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
                  Explore the e-commerce application and its implemented
                  features.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:shrink-0 sm:flex-row sm:gap-3">
              <Link
                to="/products"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-4 py-2 text-sm font-semibold transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-auto sm:px-5"
              >
                Explore Project
                <ArrowRight className="size-4 shrink-0" />
              </Link>

              <Link
                to="/login"
                className="inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
