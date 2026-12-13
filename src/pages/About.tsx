import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Code2,
  CreditCard,
  Database,
  Gauge,
  Layers3,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Layers3,
    title: "Maintainable Architecture",
    description:
      "Organize the application into reusable components, structured modules, and clearly separated responsibilities to keep the codebase easier to maintain and extend.",
  },
  {
    icon: ShieldCheck,
    title: "Security by Design",
    description:
      "Apply JWT-based authentication, role-based access control, protected routes, and server-side authorization to protect application resources.",
  },
  {
    icon: Gauge,
    title: "Performance & Efficiency",
    description:
      "Improve application performance through efficient database queries, indexing, caching strategies, and controlled data fetching.",
  },
];

const benefits = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    description:
      "Build reusable React components, manage application state with Redux Toolkit, and handle server data with structured asynchronous workflows.",
  },
  {
    icon: Server,
    title: "Backend API Development",
    description:
      "Develop RESTful APIs with Node.js, Express, and TypeScript, following consistent response structures, centralized error handling, and validation.",
  },
  {
    icon: Database,
    title: "Database Design & Optimization",
    description:
      "Model application data with MongoDB and Mongoose, define appropriate indexes, and optimize queries for common application workflows.",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description:
      "Integrate Stripe and Razorpay payment workflows with server-side amount validation, webhook verification, and idempotent payment processing.",
  },
];

const journey = [
  {
    number: "01",
    icon: Layers3,
    title: "Architecture & Data Modeling",
    description:
      "Define application modules, API responsibilities, MongoDB schemas, relationships, and indexes before implementing core workflows.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Frontend & Backend Development",
    description:
      "Develop React interfaces and integrate them with structured Express APIs for authentication, products, cart, orders, and administration.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Integration & Workflows",
    description:
      "Connect payment providers, validate payment events through webhooks, and coordinate order and payment state transitions.",
  },
  {
    number: "04",
    icon: Gauge,
    title: "Optimization & Reliability",
    description:
      "Improve query performance, handle asynchronous operations, prevent duplicate processing, and account for failures across critical workflows.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b bg-muted/30">
        <div className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm font-medium"
            >
              <Code2 className="size-4" />
              <span>MERN Stack Engineering Project</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Engineering a
              <span className="block text-muted-foreground">
                scalable e-commerce platform.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg"
            >
              A full-stack e-commerce application built with MongoDB,
              Express.js, React, and Node.js. The project focuses on
              maintainable architecture, secure authentication, efficient data
              management, payment integrations, and reliable application
              workflows.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore the Application
                <ArrowRight className="size-4" />
              </Link>

              <Link
                to="/faq"
                className="inline-flex items-center justify-center rounded-md border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Discuss the Project
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="relative aspect-square overflow-hidden rounded-3xl border bg-background shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted" />

              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex size-32 items-center justify-center rounded-3xl border bg-background shadow-lg sm:size-40"
                >
                  <Code2 className="size-16 sm:size-20" />
                </motion.div>
              </div>

              <div className="absolute left-6 top-6 rounded-xl border bg-background/90 p-3 shadow-sm backdrop-blur">
                <Database className="size-5" />
              </div>

              <div className="absolute bottom-6 right-6 rounded-xl border bg-background/90 p-3 shadow-sm backdrop-blur">
                <ShieldCheck className="size-5" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Project Overview
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Built with a focus on full-stack engineering.
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
              className="space-y-5 text-muted-foreground"
            >
              <motion.p variants={fadeUp} className="leading-7">
                This project demonstrates the development of a full-stack
                e-commerce application, covering both the customer-facing
                interface and administrative functionality. It brings together
                frontend development, backend API engineering, database
                management, authentication, and third-party integrations.
              </motion.p>

              <motion.p variants={fadeUp} className="leading-7">
                The frontend is developed with React and TypeScript, while the
                backend uses Node.js, Express, and MongoDB. Application
                workflows include product management, cart operations, order
                processing, payment handling, and role-based administrative
                access.
              </motion.p>

              <motion.p variants={fadeUp} className="leading-7">
                The primary engineering focus is to build an application that is
                structured, maintainable, and prepared to handle common failure
                scenarios.
                <span className="font-medium text-foreground">
                  {" "}
                  Each major feature is designed around clear responsibilities,
                  data consistency, and predictable application behavior.
                </span>
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Engineering Principles
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Practical engineering. Maintainable solutions.
            </h2>

            <p className="mt-4 text-muted-foreground">
              The development approach prioritizes clear architecture,
              application security, and efficient data processing.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="mt-12 grid gap-5 md:grid-cols-3"
          >
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <motion.article
                  key={value.title}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border bg-background p-6 shadow-sm"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl border bg-muted">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {value.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Technical Areas */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Technical Implementation
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Core engineering areas of the application.
              </h2>

              <p className="mt-5 leading-7 text-muted-foreground">
                The application combines frontend and backend technologies to
                support its core business workflows, with an emphasis on
                structured APIs, consistent data handling, and secure
                integrations.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggerContainer}
              className="grid gap-4 sm:grid-cols-2"
            >
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    variants={fadeUp}
                    className="rounded-2xl border p-5 transition-colors hover:bg-muted/40"
                  >
                    <Icon className="size-5" />

                    <h3 className="mt-4 font-semibold">{benefit.title}</h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {benefit.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Development Workflow */}
      <section className="bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Development Workflow
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              From architecture to implementation.
            </h2>

            <p className="mt-4 text-muted-foreground">
              A structured approach to developing, integrating, and improving
              application features.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4"
          >
            {journey.map((step) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
                  variants={fadeUp}
                  className="relative rounded-2xl border bg-background p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex size-11 items-center justify-center rounded-xl border bg-muted">
                      <Icon className="size-5" />
                    </div>

                    <span className="text-sm font-semibold text-muted-foreground">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-semibold">{step.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Security & Reliability */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border bg-muted">
              <BadgeCheck className="size-7" />
            </div>

            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Security, consistency, and reliability.
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              Critical application workflows require more than successful API
              responses. Authentication and authorization, payment verification,
              idempotent processing, database consistency, and centralized error
              handling are important parts of the implementation. The goal is to
              make application behavior predictable while accounting for
              failures across the request and payment lifecycle.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <span className="rounded-full border bg-muted/50 px-4 py-2 text-sm">
                JWT Authentication
              </span>

              <span className="rounded-full border bg-muted/50 px-4 py-2 text-sm">
                Role-Based Access
              </span>

              <span className="rounded-full border bg-muted/50 px-4 py-2 text-sm">
                Payment Webhooks
              </span>

              <span className="rounded-full border bg-muted/50 px-4 py-2 text-sm">
                Idempotent Workflows
              </span>

              <span className="rounded-full border bg-muted/50 px-4 py-2 text-sm">
                Database Indexing
              </span>

              <span className="rounded-full border bg-muted/50 px-4 py-2 text-sm">
                Error Handling
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border bg-muted/30 px-6 py-14 text-center sm:px-10"
          >
            <Workflow className="mx-auto size-7" />

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Explore the application in action.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Explore the application workflows and see how frontend
              functionality, backend APIs, database operations, and payment
              integrations work together.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore the Application
                <ArrowRight className="size-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border bg-background px-6 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
