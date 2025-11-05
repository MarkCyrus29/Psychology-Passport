import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen w-screen flex flex-col">
      {/* --- FIRST SECTION: HERO --- */}
      <section className="relative z-20 h-screen w-screen bg-linear-to-br from-secondary to-secondary/70 flex flex-col items-center justify-center pt-22 overflow-hidden">
        <div className="max-w-6xl px-4 mx-auto text-center items-center flex h-1/2 z-10">
          <h1>
            We are a
            <span className="text-accent text-shadow-xs font-bold">
              {" "}
              worldwide community{" "}
            </span>
            of mental health professionals who believe in the power of{" "}
            <span className="text-accent text-shadow-xs font-bold">
              travel, collaboration, and healing.
            </span>
          </h1>
        </div>

        <div className="flex items-center justify-center flex-wrap gap-2 z-10 h-1/4">
          {[
            { href: "/how-to-join", label: "Become a Member" },
            { href: "/why-we-travel", label: "Why We Travel" },
            { href: "/", label: "Learn More" },
            { href: "/annual-conference", label: "Annual Conference" },
          ].map((link, index, array) => (
            <React.Fragment key={link.href}>
              <Link
                href={link.href}
                className="font-semibold text-xl text-center px-2"
              >
                {link.label}
              </Link>
              {index < array.length - 1 && (
                <span className="text-foreground text-2xl font-bold select-none">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        <Link
          href={"#tourists"}
          className="absolute bottom-2 md:bottom-12 z-10"
        >
          <ChevronDown className="h-12 w-12 animate-bounce rounded-full border border-primary/20 bg-secondary p-1" />
        </Link>

        {/* Cloud background */}
        <div className="absolute inset-0 z-0 select-none">
          <Image
            src="/clouds2.svg"
            alt="Clouds SVG"
            fill
            className="object-cover select-none "
            priority
          />
        </div>
      </section>

      {/* --- SECOND SECTION: FEATURED IMAGE --- */}
      <section
        id="tourists"
        className="h-screen w-screen flex items-center justify-center bg-[#EEEEEE] drop-shadow-[#EEEEEE] drop-shadow-2xl"
      >
        <div className="relative h-[80vh] w-full mx-auto max-w-7xl ">
          <Image
            src={"/hero.png"}
            alt="Tourists Image"
            fill
            className="object-contain px-6"
          />
        </div>
      </section>

      {/* --- THIRD SECTION: WHY PSYCHOLOGY PASSPORT --- */}
      <section className="min-h-screen w-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold! text-center mb-4 text-primary!">
            Why Psychology Passport?
          </h2>
          <p className="text-center text-lg mb-16">
            We believe travel isn't just a break from work—it's a bridge to
            deeper understanding. By stepping into new cultures and
            environments, mental health professionals can:
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                title: "Reconnect",
                description:
                  "Reconnect with themselves and rediscover their passion for healing.",
              },
              {
                title: "Connect",
                description:
                  "Connect with others, building relationships across borders and disciplines.",
              },
              {
                title: "Understand",
                description:
                  "Understand cultural complexities and the interconnection of humanity—essential for truly empathetic care.",
              },
              {
                title: "Grow",
                description:
                  "Grow professionally, gaining insights and tools that enrich every counseling session and benefit every patient.",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="p-8 rounded-lg border-2 border-secondary bg-white"
              >
                <h3 className="text-2xl font-bold mb-4 text-primary!">
                  {benefit.title}
                </h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="bg-white rounded-lg p-12 mb-16 border-t-4 border-t-accent">
            <h4 className="text-center text-lg font-semibold mb-8! text-primary!">
              Travel transforms the way we see the world—and the way we serve
              it.
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2  gap-8">
              {[
                {
                  stat: "80%",
                  label:
                    "of therapists who travel report increased empathy and cultural competence.",
                },
                {
                  stat: "65%",
                  label:
                    "say travel experiences directly improve their clinical practice.",
                },
                {
                  stat: "90%",
                  label:
                    "of Psychology Passport members feel more connected and inspired in their work.",
                },
                {
                  stat: "50+",
                  label: "countries represented in our global network.",
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <h2 className="mb-2! text-accent!">{item.stat}</h2>
                  <h6 className="text-foreground!">{item.label}</h6>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- FOURTH SECTION: FEATURES (CONNECT, EXPLORE, GROW, GIVE BACK) --- */}
      <section className="min-h-screen w-screen py-20 px-4 ">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mt-8! mb-16! text-primary">
            What We Offer
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Connect",
                description:
                  "Join a diverse, global network of mental health professionals.",
                icon: "🌍",
              },
              {
                title: "Explore",
                description:
                  "Attend annual conferences in inspiring destinations. Participate in local meetups and online gatherings.",
                icon: "✈️",
              },
              {
                title: "Grow",
                description:
                  "Access resources, workshops, and case discussions focused on cultural competence, self-care, and professional enrichment.",
                icon: "📚",
              },
              {
                title: "Give Back",
                description:
                  "Bring new perspectives and tools to your clients and community.",
                icon: "❤️",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-8 rounded-lg text-center hover:shadow-lg transition-shadow  border-b-4 border-b-secondary duration-300 bg-white"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">
                  {feature.title}
                </h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FIFTH SECTION: TESTIMONIALS --- */}
      <section className="min-h-screen w-screen py-20 px-4 flex items-center bg-white">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-5xl font-bold text-center mb-16! text-primary">
            What Our Members Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "Traveling with Psychology Passport helped me understand my clients' cultural backgrounds and challenges in ways I never imagined.",
                author: "Maria R., LPC",
              },
              {
                quote:
                  "The friendships and insights I've gained have transformed my practice and my life.",
                author: "David L., LCSW",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-lg bg-background border border-secondary hover:shadow-xl transition-shadow duration-300"
              >
                <p className="text-lg italic mb-4 text-foreground!">
                  "{testimonial.quote}"
                </p>
                <p className="font-semibold text-primary!">
                  — {testimonial.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="text-center bg-primary/85 py-16 drop-shadow-accent">
        <h3 className="text-5xl font-bold  mb-4! text-white">
          Ready to Transform Your Practice?
        </h3>
        <p className="text-xl mb-8! text-white/90!">
          Join hundreds of mental health professionals in our global community
          today.
        </p>
        <Link
          href="/how-to-join"
          className="inline-block px-8 py-4 rounded-lg font-semibold text-xl  duration-300 transition-all transform hover:scale-105 bg-accent text-white "
        >
          Become a Member
        </Link>
      </section>
    </main>
  );
}
