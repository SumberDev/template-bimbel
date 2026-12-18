/**
 * Menu panel admin. `label` = KUNCI i18n. `href` tanpa base path.
 * Tiap modul punya sub-menu (query string) yang tampil di sidebar saat modul aktif.
 */
import { LayoutDashboard, Users, CalendarDays, GraduationCap, Trophy, Wallet, Settings, Baby, BookOpen, School, ListChecks, AlarmClock, CircleDollarSign, TriangleAlert, CircleCheck, Hourglass, Sigma, Languages, FlaskConical, ChartLine, Clock, LayoutGrid, Flame, Medal } from 'lucide-react';

/** @typedef {{ label: string, icon: any, q?: Record<string, string>, hash?: string }} SubItem */
/** @typedef {{ href: string, label: string, icon: any, sub: SubItem[] }} NavItem */

/** @type {NavItem[]} */
export const NAV = [
	{
		href: '/dashboard',
		label: 'nav.home',
		icon: LayoutDashboard,
		sub: [
			{ label: 'sub.board', icon: LayoutGrid, hash: 'papan' },
			{ label: 'sub.trend', icon: ChartLine, hash: 'tren' },
			{ label: 'sub.peak', icon: Flame, hash: 'jam' }
		]
	},
	{
		href: '/dashboard/siswa',
		label: 'nav.students',
		icon: Users,
		sub: [
			{ label: 'sub.all', icon: ListChecks },
			{ label: 'sub.sd', icon: Baby, q: { jenjang: 'SD' } },
			{ label: 'sub.smp', icon: BookOpen, q: { jenjang: 'SMP' } },
			{ label: 'sub.sma', icon: School, q: { jenjang: 'SMA' } },
			{ label: 'sub.trial', icon: AlarmClock, q: { status: 'trial' } }
		]
	},
	{
		href: '/dashboard/kelas',
		label: 'nav.classes',
		icon: CalendarDays,
		sub: [
			{ label: 'sub.allDays', icon: CalendarDays },
			{ label: 'sub.mathSci', icon: Sigma, q: { grup: 'mat' } },
			{ label: 'sub.lang', icon: Languages, q: { grup: 'bhs' } },
			{ label: 'sub.science', icon: FlaskConical, q: { grup: 'ipa' } },
			{ label: 'sub.full', icon: Hourglass, q: { grup: 'penuh' } }
		]
	},
	{
		href: '/dashboard/tutor',
		label: 'nav.tutors',
		icon: GraduationCap,
		sub: [
			{ label: 'sub.allTutors', icon: ListChecks },
			{ label: 'sub.fullTime', icon: Clock, q: { tipe: 'tetap' } },
			{ label: 'sub.partTime', icon: AlarmClock, q: { tipe: 'paruh' } },
			{ label: 'sub.honorPending', icon: CircleDollarSign, q: { honor: 'proses' } }
		]
	},
	{
		href: '/dashboard/tryout',
		label: 'nav.tryout',
		icon: Trophy,
		sub: [
			{ label: 'sub.allScores', icon: ListChecks },
			{ label: 'sub.sd', icon: Baby, q: { jenjang: 'SD' } },
			{ label: 'sub.smp', icon: BookOpen, q: { jenjang: 'SMP' } },
			{ label: 'sub.sma', icon: School, q: { jenjang: 'SMA' } },
			{ label: 'sub.top', icon: Medal, q: { top: '1' } }
		]
	},
	{
		href: '/dashboard/pembayaran',
		label: 'nav.payments',
		icon: Wallet,
		sub: [
			{ label: 'sub.allBills', icon: ListChecks },
			{ label: 'sub.unpaid', icon: Hourglass, q: { status: 'belum' } },
			{ label: 'sub.late', icon: TriangleAlert, q: { status: 'terlambat' } },
			{ label: 'sub.paid', icon: CircleCheck, q: { status: 'lunas' } }
		]
	},
	{
		href: '/dashboard/pengaturan',
		label: 'nav.settings',
		icon: Settings,
		sub: [{ label: 'sub.profile', icon: Settings }]
	}
];

/** Menu yang tampil sebagai tab di bar atas (pengaturan lewat avatar). */
export const TABS = NAV.filter((n) => n.href !== '/dashboard/pengaturan');

/** Peta href -> kunci label, dipakai breadcrumb. */
export const NAV_LABELS = Object.fromEntries(NAV.map((i) => [i.href, i.label]));

/** @param {NavItem} item @param {SubItem} sub */
export function subHref(item, sub) {
	const qs = sub.q ? `?${new URLSearchParams(sub.q).toString()}` : '';
	return `${item.href}${qs}${sub.hash ? `#${sub.hash}` : ''}`;
}
