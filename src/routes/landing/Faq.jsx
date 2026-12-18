/** Tanya jawab dari orang tua dan siswa: akordeon. */
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { t, tm } from '../../lib/i18n/index.js';

export default function Faq() {
	const items = tm('landing.faq.items');
	const [open, setOpen] = useState(0);
	return (
		<section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-5xl scroll-mt-20 px-4 pb-16 sm:px-6 lg:pb-24">
			<h2 id="faq-title" className="text-3xl font-extrabold sm:text-4xl">
				{t('landing.faq.title')}
			</h2>
			<div className="mt-8 border-t-2 border-ink">
				{items.map((it, i) => {
					const on = open === i;
					return (
						<div key={it.q} className="border-b-2 border-ink">
							<h3>
								<button
									type="button"
									id={`faq-q-${i}`}
									aria-expanded={on}
									aria-controls={`faq-a-${i}`}
									onClick={() => setOpen(on ? -1 : i)}
									className="flex min-h-16 w-full items-center gap-4 py-4 text-left text-lg font-bold sm:text-xl"
								>
									<span className="min-w-0 flex-1">{it.q}</span>
									<span className={`grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink transition ${on ? 'rotate-45 bg-primary text-primary-fg' : 'bg-accent text-accent-fg'}`}>
										<Plus className="size-5" aria-hidden="true" />
									</span>
								</button>
							</h3>
							<div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!on} className="pb-5 pr-12 text-base leading-relaxed text-fg/85">
								{it.a}
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
}
