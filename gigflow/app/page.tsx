"use client";

import Link from "next/link";

export default function Home() {
  const categories = [
    {
      name: "Programming & Tech",
      icon: (
        <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      name: "Video & Animation",
      icon: (
        <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: "AI services",
      icon: (
        <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      name: "Music & Audio",
      icon: (
        <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      ),
    },
    {
      name: "Business",
      icon: (
        <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4.674 12.33a3 3 0 004.652 0M0 0h24v24H0z" stroke="none" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m11 4v10a2 2 0 01-2 2H5a2 2 0 01-2-2V10m18 0a2 2 0 00-2-2H5a2 2 0 00-2 2m18 0v1.255a23.92 23.92 0 01-18 0V10" />
        </svg>
      ),
    },
    {
      name: "Graphics & Design",
      icon: (
        <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: "Digital Marketing",
      icon: (
        <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21h8m-4-4v4M3 4h18a2 2 0 012 2v10a2 2 0 01-2 2H3a2 2 0 01-2-2V6a2 2 0 012-2z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full text-gray-900 bg-white min-h-screen">
      {/* 1. Navigation Header Bar */}
      <header className="w-full border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          
          {/* Logo & Category Controls */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-[#2cb2f6] text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-2xl font-black tracking-tight text-gray-900">GigFlow</span>
            </Link>

            <nav className="hidden items-center gap-6 text-sm font-semibold text-gray-600 md:flex">
              <button className="flex items-center gap-1 hover:text-gray-900">
                Hire Freelancers 
                <svg className="h-4 w-4 pt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <button className="flex items-center gap-1 hover:text-gray-900">
                Find work 
                <svg className="h-4 w-4 pt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <button className="flex items-center gap-1 hover:text-gray-900">
                Explore 
                <svg className="h-4 w-4 pt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
            </nav>
          </div>

          {/* Action Navigation Buttons */}
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="rounded-xl border border-gray-400 px-6 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-[#2cb2f6] px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#1fa1e0]"
            >
              Signup
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Core Marketplace Content */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        
        {/* Main Hero Showcase Banner */}
        <section 
          className="relative min-h-[440px] w-full rounded-3xl bg-cover bg-center px-8 py-16 md:px-16 md:py-24 flex items-center"
          style={{ 
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.65), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop')` 
          }}
        >
          <div className="w-full">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl max-w-3xl md:leading-[1.15]">
              Find the right talent to turn your dream projects into reality.
            </h1>
            
            {/* Extended Interactive Search Field */}
            <div className="mt-8 flex w-full max-w-5xl items-center rounded-xl bg-white p-2 shadow-lg">
              <input
                type="text"
                placeholder="Search for what you are looking for"
                className="w-full bg-transparent px-5 py-2.5 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />
              <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2cb2f6] text-white transition hover:bg-[#1fa1e0]">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* 3. Service Categories Positioned Safely Below the Banner */}
        <section className="mt-10">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {categories.map((category, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer"
              >
                <div className="mb-6 rounded-xl bg-slate-50 p-2">
                  {category.icon}
                </div>
                <p className="text-xs font-bold leading-tight text-gray-800">
                  {category.name}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}