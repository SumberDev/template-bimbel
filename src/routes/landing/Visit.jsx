/** Lokasi, jam buka, kontak. */
import { Phone, MapPin, MessageCircle, CalendarCheck } from 'lucide-react';
import Button from '../../lib/components/Button.jsx';
import { MapArt } from '../../lib/art/index.jsx';
import { t, tm } from '../../lib/i18n/index.js';

/** @param {{ onBook: () => void, onChat: () => void }} props */
export default function Visit({ onBook, onChat }) {
	const hours = tm('landing.visit.hours');
	return (
		<section id="lokasi" aria-labelledby="visit-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 lg:py-20">
			<div className="retro-card grid grid-cols-1 overflow-hidden lg:grid-cols-5">
				<div className="border-b-2 border-ink lg:col-span-3 lg:border-r-2 lg:border-b-0">
					<MapArt className="block h-full min-h-64 w-full object-cover" />
				</div>
				<div className="p-6 sm:p-8 lg:col-span-2">
					<h2 id="visit-title" className="text-3xl font-extrabold sm:text-4xl">
						{t('landing.visit.title')}
					</h2>
					<p className="mt-4 flex items-start gap-2.5 text-base">
						<MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
						<span>{t('landing.visit.address')}</span>
					</p>
					<p className="mt-2 pl-[1.9rem] text-sm text-muted">{t('landing.visit.nearby')}</p>
					<dl className="mt-6 grid grid-cols-1 gap-0 border-y-2 border-line">
						{hours.map((h) => (
							<div key={h.d} className="flex items-baseline gap-2 border-b-2 border-dotted border-line py-2 last:border-b-0">
								<dt className="font-semibold">{h.d}</dt>
								<span className="min-w-4 flex-1" aria-hidden="true"></span>
								<dd className="num-retro text-base">{h.h}</dd>
							</div>
						))}
					</dl>
					<p className="mt-5 flex items-center gap-2.5 text-base font-semibold">
						<Phone className="size-5 text-primary" aria-hidden="true" />
						<span className="tabular-nums">0812-5500-1414</span>
					</p>
					<div className="mt-6 flex flex-wrap gap-3">
						<Button onClick={onBook}>
							<CalendarCheck className="size-4" aria-hidden="true" />
							{t('landing.visit.ctaBook')}
						</Button>
						<Button variant="outline" onClick={onChat}>
							<MessageCircle className="size-4" aria-hidden="true" />
							{t('landing.visit.ctaChat')}
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}
