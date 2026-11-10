"use client";

import Script from "next/script";

export function InstagramFeed() {
    return (
        <section
            id="instagram"
            className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
        >
            {/* Dekorasi background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl"
            />

            <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                        Instagram Klinik Pemdi
                    </p>

                    <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-4xl">
                        Ikuti Aktivitas{" "}
                        <span className="text-primary">
                            Klinik Pemdi
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-800 sm:text-base sm:leading-6">
                        Temukan informasi layanan, edukasi digital,
                        dokumentasi kegiatan, dan kabar terbaru dari
                        Klinik Pemerintah Digital melalui Instagram kami.
                    </p>
                </div>

                {/* Instagram embed card */}
                <div className="mx-auto max-w-5xl rounded-2xl border border-blue-100 bg-white p-3 shadow-[0_20px_60px_-20px_rgba(30,64,175,0.20)] sm:rounded-3xl sm:p-6 lg:p-8">
                    <div className="mb-5 flex flex-col items-center justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white shadow-md">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    className="h-6 w-6"
                                    aria-hidden="true"
                                >
                                    <rect
                                        width="18"
                                        height="18"
                                        x="3"
                                        y="3"
                                        rx="5"
                                    />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle
                                        cx="17.5"
                                        cy="6.5"
                                        r="1"
                                        fill="currentColor"
                                        stroke="none"
                                    />
                                </svg>
                            </div>

                            <div>
                                <p className="font-bold text-slate-900">
                                    @klinik.pemdi
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Informasi dan aktivitas terbaru
                                </p>
                            </div>
                        </div>

                        <a
                            href="https://www.instagram.com/klinik.pemdi/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                        >
                            Kunjungi Instagram
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="h-4 w-4"
                                aria-hidden="true"
                            >
                                <path d="M7 17 17 7" />
                                <path d="M8 7h9v9" />
                            </svg>
                        </a>
                    </div>

                    {/* Embed profil resmi Instagram */}
                    <div className="flex w-full justify-center overflow-x-auto">
                        <blockquote
                            className="instagram-media"
                            data-instgrm-permalink="https://www.instagram.com/klinik.pemdi/"
                            data-instgrm-version="14"
                            style={{
                                background: "#ffffff",
                                border: 0,
                                borderRadius: "12px",
                                boxShadow: "none",
                                margin: "0 auto",
                                maxWidth: "720px",
                                minWidth: "280px",
                                padding: 0,
                                width: "100%",
                            }}
                        />
                    </div>

                    <p className="mt-5 text-center text-xs leading-6 text-slate-500 sm:text-sm">
                        Jangan lewatkan informasi dan pembaruan terbaru
                        dari Klinik Pemdi.

                    </p>
                </div>

                {/* Bottom CTA */}
                <div className="mt-8 text-center sm:mt-10">
                    <p className="text-sm text-slate-600 sm:text-base">
                        Buka akun kami untuk melihat postingan dan informasi
                        selengkapnya.
                    </p>

                    <a
                        href="https://www.instagram.com/klinik.pemdi/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition-all hover:border-blue-700 hover:bg-blue-50"
                    >
                        Lihat Instagram Kami
                    </a>
                </div>
            </div>

            {/* Script resmi Instagram */}
            <Script
                id="instagram-embed-script"
                src="https://www.instagram.com/embed.js"
                strategy="lazyOnload"
                onReady={() => {
                    const instagram = window as typeof window & {
                        instgrm?: {
                            Embeds?: {
                                process: () => void;
                            };
                        };
                    };

                    instagram.instgrm?.Embeds?.process();
                }}
            />
        </section>
    );
}
