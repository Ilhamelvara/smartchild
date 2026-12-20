import { useState } from 'react';
import { Star, Quote, Pause, Play } from 'lucide-react';

const AVATAR_COLORS = [
    { bg: '#E6F6F5', text: '#008C87' },
    { bg: '#F1EAF9', text: '#60349B' },
    { bg: '#FEF1E4', text: '#B85E08' },
    { bg: '#FCE8F3', text: '#B51672' },
    { bg: '#E6F6EC', text: '#1D8448' },
];

function getInitials(name = 'SC') {
    const cleaned = String(name).replace(/\(.*?\)/g, '').trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'SC';
    return parts.slice(0, 2).map((p) => p[0]).join('').toUpperCase();
}

function TestimonialCard({ item, colorIdx }) {
    const palette = AVATAR_COLORS[colorIdx % AVATAR_COLORS.length];

    return (
        <article className="w-[calc(100vw-56px)] max-w-[290px] sm:w-[340px] lg:w-[365px] shrink-0 mr-5 rounded-3xl bg-[#FFFDF8] border border-[#ece9f2] p-5 sm:p-6 shadow-soft flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-[#60349B]/20 select-none">
            <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-0.5">
                        {Array.from({ length: item.rating || 5 }).map((_, i) => (
                            <Star
                                key={i}
                                className="h-4 w-4 fill-[#F4C51C] text-[#F4C51C]"
                            />
                        ))}
                    </div>
                    <div
                        className="h-8 w-8 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: palette.bg, color: palette.text }}
                        aria-hidden="true"
                    >
                        <Quote className="h-4 w-4" />
                    </div>
                </div>
                <p className="text-xs sm:text-[13px] text-[#555164] leading-relaxed italic">
                    "{item.quote}"
                </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#f0ecf6] flex items-center gap-3">
                <div
                    className="h-10 w-10 rounded-full flex items-center justify-center font-display font-extrabold text-xs shrink-0"
                    style={{ backgroundColor: palette.bg, color: palette.text }}
                    aria-hidden="true"
                >
                    {getInitials(item.parent_name)}
                </div>
                <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[#292638] truncate">
                        {item.parent_name}
                    </div>
                    {item.relation_label && (
                        <div className="text-[11px] text-[#777481] truncate">
                            {item.relation_label}
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

export function TestimonialMarquee({ testimonials = [], speedSeconds = 28 }) {
    const [paused, setPaused] = useState(false);
    const [touching, setTouching] = useState(false);

    if (!testimonials || testimonials.length === 0) return null;

    // Guarantee each half fills even wide desktop screens (>= 4 cards per half)
    const repeatCount = Math.max(1, Math.ceil(4 / testimonials.length));
    const baseTrack = [];
    for (let r = 0; r < repeatCount; r += 1) {
        testimonials.forEach((item, idx) => {
            baseTrack.push({ item, uniqueKey: `r${r}-${item.id ?? idx}`, colorIdx: idx + r });
        });
    }

    const duration = Math.max(20, baseTrack.length * (speedSeconds / 4));

    return (
        <div className="space-y-4">
            <div
                className="sc-marquee-wrapper sc-marquee-mask relative overflow-hidden py-3 -mx-4 px-4 sm:mx-0 sm:px-0"
                onTouchStart={() => setTouching(true)}
                onTouchEnd={() => setTouching(false)}
                onTouchCancel={() => setTouching(false)}
            >
                <div
                    className={`sc-marquee-track ${paused || touching ? 'is-paused' : ''}`}
                    style={{ '--sc-marquee-duration': `${duration}s` }}
                >
                    {/* First seamless half */}
                    <div className="flex shrink-0">
                        {baseTrack.map(({ item, uniqueKey, colorIdx }) => (
                            <TestimonialCard key={`a-${uniqueKey}`} item={item} colorIdx={colorIdx} />
                        ))}
                    </div>
                    {/* Duplicate half for continuous infinite loop */}
                    <div className="flex shrink-0" aria-hidden="true">
                        {baseTrack.map(({ item, uniqueKey, colorIdx }) => (
                            <TestimonialCard key={`b-${uniqueKey}`} item={item} colorIdx={colorIdx} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-center gap-2">
                <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#e4dfee] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#555164] hover:border-[#60349B] hover:text-[#60349B] transition-colors cursor-pointer shadow-xs"
                    aria-label={paused ? 'Putar geseran testimoni' : 'Jeda geseran testimoni'}
                >
                    {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                    <span>{paused ? 'Lanjutkan Geser' : 'Jeda Geser'}</span>
                </button>
                <span className="text-[11px] text-[#8d899a] hidden sm:inline">
                    • Arahkan kursor atau sentuh kartu untuk membaca
                </span>
            </div>
        </div>
    );
}
