export const DAY_NAMES = {
    1: 'Senin',
    2: 'Selasa',
    3: 'Rabu',
    4: 'Kamis',
    5: 'Jumat',
    6: 'Sabtu',
    7: 'Minggu',
};

export const LEVEL_STYLES = {
    PAUD: {
        bg: 'bg-[#E6F6F5]',
        text: 'text-[#008C87]',
        border: 'border-[#00A8A2]/25',
        accent: '#00A8A2',
    },
    TK: {
        bg: 'bg-[#FCE8F3]',
        text: 'text-[#B51672]',
        border: 'border-[#D91B8B]/25',
        accent: '#D91B8B',
    },
    SD: {
        bg: 'bg-[#E6F6EC]',
        text: 'text-[#1D8448]',
        border: 'border-[#25A65A]/25',
        accent: '#25A65A',
    },
};

export function formatRupiah(amount) {
    if (amount === null || amount === undefined || amount === '') return 'Belum ditetapkan';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(Number(amount));
}

export function formatDate(value) {
    if (!value) return '-';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return String(value);
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(d);
}
