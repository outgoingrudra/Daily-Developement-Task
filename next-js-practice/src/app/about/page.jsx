import React from 'react';

const stats = [
  { label: 'Projects Delivered', value: '140+' },
  { label: 'Global Clients', value: '60+' },
  { label: 'Team Members', value: '24' },
  { label: 'Years in Business', value: '8' },
];

const values = [
  {
    title: 'Craft Over Clutter',
    description:
      'We strip away unnecessary complexity so every interface feels effortless, fast, and intentional.',
  },
  {
    title: 'Built With People',
    description:
      'Transparent communication and tight feedback loops turn good ideas into products users actually love.',
  },
  {
    title: 'Always Evolving',
    description:
      'Technology moves quickly. We stay curious, experiment responsibly, and future-proof our work.',
  },
];

const team = [
  {
    name: 'Aarav Mehta',
    role: 'Founder & Creative Director',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Elena Rostova',
    role: 'Head of Engineering',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Marcus Chen',
    role: 'Lead Product Designer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Priya Nair',
    role: 'Strategy & Operations',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <span className="inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700">
          About Lumina Studio
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          We design digital products that feel <span className="text-indigo-600">human</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          Founded in 2018, Lumina is an independent design and engineering collective helping
          startups and established brands turn ambitious concepts into fast, memorable web experiences.
        </p>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-indigo-600 sm:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm font-medium text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Story Section */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Our story started with a simple frustration.
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Too much software felt clunky, bloated, and disconnected from the people using it every
            day. So we brought designers, writers, and full-stack engineers under one roof to build
            things differently—starting small, testing early, and sweating the tiny details.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Today, we work remotely across six time zones with teams who care as much about craft
            and speed as we do.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
            alt="Team collaborating around a table"
            className="h-80 w-full object-cover md:h-96"
          />
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What guides our work</h2>
            <p className="mt-3 text-slate-400">
              Three principles that shape every wireframe, sprint, and deployment.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-slate-800/50 p-6"
              >
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Meet the team
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            The curious minds behind the code, pixels, and late-night coffee chats.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="group text-center">
              <div className="mx-auto overflow-hidden rounded-2xl bg-slate-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{member.name}</h3>
              <p className="text-sm text-indigo-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-indigo-600 px-8 py-14 text-center text-white shadow-xl">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to build something great?</h2>
          <p className="mx-auto mt-3 max-w-xl text-indigo-100">
            Tell us about your project, timeline, or just drop by to say hello.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-indigo-600 shadow transition hover:bg-indigo-50"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}