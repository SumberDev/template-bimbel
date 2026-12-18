/** Data dummy Bimbel Rawit (deterministik, seeded). Dipanggil di level modul. */
import { createRng, person, code, FIRST_NAMES, LAST_NAMES, REF_DATE } from './dummy.js';

export const JENJANG = ['SD', 'SMP', 'SMA'];
export const MAPEL = {
	SD: ['Calistung', 'Matematika SD', 'IPA SD', 'Bahasa Inggris SD'],
	SMP: ['Matematika SMP', 'IPA SMP', 'Bahasa Inggris SMP', 'Bahasa Indonesia SMP'],
	SMA: ['Matematika SMA', 'Fisika', 'Kimia', 'Biologi', 'Bahasa Inggris SMA', 'Ekonomi']
};
const PROGRAMS = {
	SD: ['Reguler SD', 'Intensif Ujian SD', 'Calistung Ceria'],
	SMP: ['Reguler SMP', 'Intensif Masuk SMA', 'Privat SMP'],
	SMA: ['Reguler SMA', 'Intensif UTBK', 'Privat SMA']
};
export const SPP = { SD: 285000, SMP: 395000, SMA: 595000 };
export const ROOMS = ['Ruang Kenari', 'Ruang Mawar', 'Ruang Melati', 'Ruang Cempaka', 'Ruang Anggrek', 'Ruang Dahlia'];
export const DAYS = ['sen', 'sel', 'rab', 'kam', 'jum', 'sab'];
const SCHOOLS = ['SDN Tebet Barat 02', 'SDN Manggarai 05', 'SD Islam Al Falah', 'SMPN 115 Jakarta', 'SMPN 216 Jakarta', 'SMP Muhammadiyah 3', 'SMAN 8 Jakarta', 'SMAN 26 Jakarta', 'SMA Bakti Mulya', 'SMAN 54 Jakarta'];

/** @param {string} j */
const gradeOf = (rng, j) => (j === 'SD' ? rng.int(1, 6) : j === 'SMP' ? rng.int(7, 9) : rng.int(10, 12));

function kidName(rng) {
	return `${rng.pick(FIRST_NAMES)} ${rng.pick(LAST_NAMES)}`;
}

export function makeStudents(count = 48, seed = 101) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const jenjang = rng.weighted(JENJANG, [4, 4, 3]);
		const parent = person(rng);
		const name = kidName(rng);
		return {
			id: code(i + 1, 'SW', 4),
			name,
			jenjang,
			grade: gradeOf(rng, jenjang),
			school: rng.pick(SCHOOLS.filter((s) => (jenjang === 'SD' ? /SD/.test(s) : jenjang === 'SMP' ? /SMP/.test(s) : /SMA/.test(s)))),
			program: rng.pick(PROGRAMS[jenjang]),
			parent: `${rng.pick(['Ibu', 'Bapak'])} ${rng.pick(FIRST_NAMES)} ${name.split(' ')[1]}`,
			phone: parent.phone,
			status: rng.weighted(['aktif', 'trial', 'cuti', 'alumni'], [30, 6, 3, 4]),
			joinedAt: rng.pastDate(900).toISOString(),
			attendance: rng.int(72, 100)
		};
	});
}

const TUTOR_NAMES = ['Fajar Nugroho', 'Anisa Rahmawati', 'Bayu Prakoso', 'Intan Maharani', 'Rudi Hartono', 'Maya Safitri', 'Dimas Aditya', 'Ratna Kusumawati', 'Yusuf Habibi', 'Lestari Wulandari', 'Eko Prasetyo', 'Nurul Hidayah', 'Agus Salim', 'Putri Amelia', 'Hendra Wijaya', 'Sri Mulyani', 'Gilang Ramadhan', 'Ayu Anggraini', 'Teguh Santoso', 'Fitri Handayani', 'Arif Budiman', 'Kartika Sari', 'Andi Firmansyah', 'Wulan Septiani', 'Rizky Maulana', 'Dewi Puspita'];
const TUTOR_MAPEL = ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Bahasa Inggris', 'Bahasa Indonesia', 'IPA', 'Calistung', 'Ekonomi'];

export function makeTutors(count = 26, seed = 202) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const tipe = rng.weighted(['tetap', 'paruh'], [4, 6]);
		const hours = tipe === 'tetap' ? rng.int(62, 96) : rng.int(14, 44);
		const rate = rng.pick([55000, 60000, 65000, 70000, 80000, 90000]);
		return {
			id: code(i + 1, 'TT', 3),
			name: TUTOR_NAMES[i % TUTOR_NAMES.length],
			mapel: TUTOR_MAPEL[i % TUTOR_MAPEL.length],
			tipe,
			hours,
			rate,
			honor: hours * rate,
			honorStatus: rng.weighted(['dibayar', 'proses', 'tertunda'], [6, 3, 1]),
			phone: `08${rng.pick(['12', '13', '21', '52', '57', '77'])}-${rng.digits(4)}-${rng.digits(4)}`,
			students: rng.int(8, 46)
		};
	});
}

const GRUP_OF = (mapel) => (/Matematika|Fisika|Calistung/.test(mapel) ? 'mat' : /Inggris|Indonesia/.test(mapel) ? 'bhs' : 'ipa');

export function makeClasses(count = 30, seed = 303) {
	const rng = createRng(seed);
	const tutors = makeTutors();
	return Array.from({ length: count }, (_, i) => {
		const jenjang = rng.weighted(JENJANG, [4, 4, 4]);
		const mapel = rng.pick(MAPEL[jenjang]);
		const enrolled = rng.weighted([rng.int(3, 6), rng.int(7, 7), 8], [4, 2, 3]);
		const start = rng.pick([13, 14, 15, 16, 17, 18, 19]);
		return {
			id: code(i + 1, 'KL', 3),
			name: `${mapel} ${String.fromCharCode(65 + (i % 4))}`,
			mapel,
			jenjang,
			grup: GRUP_OF(mapel),
			day: rng.pick(DAYS),
			start,
			end: start + (jenjang === 'SD' ? 1 : 2) - (start >= 19 ? 1 : 0),
			room: rng.pick(ROOMS),
			tutor: rng.pick(tutors).name,
			enrolled,
			capacity: 8,
			full: enrolled >= 8 ? 'penuh' : 'buka'
		};
	});
}

export const TRYOUT_NAMES = ['TO Perdana Juli', 'TO Agustus', 'TO September', 'TO Oktober', 'TO November', 'TO Desember'];

export function makeTryouts(count = 60, seed = 404) {
	const rng = createRng(seed);
	const students = makeStudents().filter((s) => s.status === 'aktif');
	const rows = Array.from({ length: count }, (_, i) => {
		const s = students[i % students.length];
		const round = 3 + Math.floor(i / students.length) * 1;
		const base = s.jenjang === 'SD' ? 74 : s.jenjang === 'SMP' ? 68 : 62;
		const prev = Math.min(98, Math.max(35, base + rng.int(-12, 14)));
		const score = Math.min(100, Math.max(30, prev + rng.int(-6, 11)));
		return {
			id: code(i + 1, 'TO', 4),
			student: s.name,
			jenjang: s.jenjang,
			tryout: TRYOUT_NAMES[Math.min(5, round + (i % 3))],
			date: new Date(REF_DATE.getTime() - rng.int(2, 120) * 86400000).toISOString(),
			score,
			prev,
			delta: score - prev,
			rank: 0
		};
	});
	// Peringkat per jenjang berdasarkan skor.
	for (const j of JENJANG) {
		rows
			.filter((r) => r.jenjang === j)
			.sort((a, b) => b.score - a.score)
			.forEach((r, i) => {
				r.rank = i + 1;
			});
	}
	return rows;
}

/** Rata-rata skor per bulan per jenjang untuk grafik perkembangan. */
export const SCORE_TREND = {
	SD: [71, 73, 75, 74, 78, 80],
	SMP: [64, 66, 65, 69, 72, 74],
	SMA: [58, 60, 63, 62, 66, 69]
};
export const TREND_MONTHS = ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const PAY_METHODS = ['transfer', 'qris', 'tunai', 'ewallet'];

export function makePayments(count = 64, seed = 505) {
	const rng = createRng(seed);
	const students = makeStudents().filter((s) => s.status !== 'alumni');
	return Array.from({ length: count }, (_, i) => {
		const s = students[i % students.length];
		const status = rng.weighted(['lunas', 'belum', 'terlambat', 'sebagian'], [9, 3, 3, 1]);
		const amount = SPP[s.jenjang] + (s.program.startsWith('Intensif') ? 100000 : 0);
		const due = new Date(REF_DATE.getTime() + rng.int(-24, 12) * 86400000);
		return {
			id: `INV-2612-${String(i + 1).padStart(3, '0')}`,
			student: s.name,
			jenjang: s.jenjang,
			parent: s.parent,
			month: 'des',
			amount,
			paid: status === 'lunas' ? amount : status === 'sebagian' ? Math.round(amount / 2 / 5000) * 5000 : 0,
			due: due.toISOString(),
			status: status === 'belum' && due < REF_DATE ? 'terlambat' : status,
			method: status === 'lunas' || status === 'sebagian' ? rng.pick(PAY_METHODS) : 'belum'
		};
	});
}

/** Papan antrean pendaftaran. */
export const STAGES = ['daftar', 'trial', 'tunggu', 'aktif'];
export function makePipeline(seed = 606) {
	const rng = createRng(seed);
	return Array.from({ length: 18 }, (_, i) => {
		const jenjang = rng.weighted(JENJANG, [4, 4, 3]);
		const name = kidName(rng);
		return {
			id: code(i + 1, 'PD', 3),
			name,
			jenjang,
			grade: gradeOf(rng, jenjang),
			program: rng.pick(PROGRAMS[jenjang]),
			parent: `${rng.pick(['Ibu', 'Bapak'])} ${rng.pick(FIRST_NAMES)}`,
			phone: `08${rng.pick(['12', '13', '21', '52', '57', '77'])}-${rng.digits(4)}-${rng.digits(4)}`,
			stage: rng.weighted(STAGES, [5, 4, 4, 5]),
			when: new Date(REF_DATE.getTime() - rng.int(0, 9) * 86400000).toISOString(),
			fee: SPP[jenjang]
		};
	});
}

/** Deret untuk grafik beranda. */
const series = (seed, n, lo, hi) => {
	const rng = createRng(seed);
	return Array.from({ length: n }, () => rng.int(lo, hi));
};
export const HOME = {
	signups: series(11, 14, 1, 9),
	wait: [2.6, 2.4, 2.9, 2.2, 2.0, 1.8, 2.1, 1.7, 1.6, 1.9, 1.5, 1.4, 1.6, 1.3],
	spp: series(12, 14, 0, 1).map((_, i) => [1.2, 0.8, 2.4, 1.9, 3.1, 0.6, 0, 2.2, 2.8, 1.5, 3.6, 2.1, 0.4, 0][i] * 1000000),
	activeNow: 214,
	activeTarget: 240,
	attendance: {
		SD: [38, 41, 36, 44, 40, 52],
		SMP: [44, 46, 49, 47, 45, 38],
		SMA: [31, 36, 40, 42, 39, 47]
	}
};
/** Heatmap okupansi ruang: 6 hari x 8 jam (13.00 sampai 20.00), nilai 0-100. */
export function makeHeat(seed = 707) {
	const rng = createRng(seed);
	return DAYS.map((d, di) =>
		Array.from({ length: 8 }, (_, h) => {
			const peak = h >= 2 && h <= 5 ? 1 : 0.45;
			const sat = di === 5 ? (h < 4 ? 1.1 : 0.2) : 1;
			return Math.round(Math.min(100, (rng.int(35, 85) * peak + rng.int(0, 18)) * sat));
		})
	);
}
