export function TeacherAvatar({ teacher, size = 'lg' }) {
    const dims = size === 'sm' ? 'h-10 w-10 text-sm' : size === 'md' ? 'h-16 w-16 text-lg' : 'h-24 w-24 text-2xl';
    const ring = teacher?.accent_color || '#00A8A2';

    const initials = (teacher?.full_name || 'SC')
        .replace(/^(Kak|Bu|Pak)\s+/i, '')
        .split(' ')
        .slice(0, 2)
        .map((n) => n[0])
        .join('')
        .toUpperCase();

    return (
        <div
            className={`${dims} rounded-full p-[3px] shrink-0 mx-auto`}
            style={{ background: ring }}
        >
            {teacher?.photo ? (
                <img
                    src={teacher.photo}
                    alt={teacher.full_name}
                    className="h-full w-full rounded-full object-cover bg-white"
                />
            ) : (
                <div
                    className="h-full w-full rounded-full flex items-center justify-center font-display font-extrabold bg-white"
                    style={{ color: ring }}
                >
                    <svg viewBox="0 0 80 80" className="h-full w-full rounded-full" aria-hidden="true">
                        <rect width="80" height="80" fill={ring} fillOpacity="0.12" />
                        <circle cx="40" cy="31" r="15" fill={ring} fillOpacity="0.88" />
                        <path
                            d="M15 74c3-16 14-24 25-24s22 8 25 24"
                            fill={ring}
                            fillOpacity="0.88"
                        />
                        <text
                            x="40"
                            y="36"
                            textAnchor="middle"
                            fill="#ffffff"
                            fontFamily="Nunito, sans-serif"
                            fontWeight="800"
                            fontSize="13"
                        >
                            {initials}
                        </text>
                    </svg>
                </div>
            )}
        </div>
    );
}
