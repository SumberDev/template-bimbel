/** Website Bimbel Rawit untuk calon siswa dan orang tua. Cetak biru: Etalase Layanan. */
import { useState } from 'react';
import Header from './landing/Header.jsx';
import Hero from './landing/Hero.jsx';
import Etalase from './landing/Etalase.jsx';
import Promo from './landing/Promo.jsx';
import Gallery from './landing/Gallery.jsx';
import Reviews from './landing/Reviews.jsx';
import Visit from './landing/Visit.jsx';
import Faq from './landing/Faq.jsx';
import Footer from './landing/Footer.jsx';
import PlanDock from './landing/PlanDock.jsx';
import BookingModal from './landing/BookingModal.jsx';
import { t } from '../lib/i18n/index.js';

export default function Landing() {
	const [modal, setModal] = useState(/** @type {null | 'book' | 'chat'} */ (null));
	const book = () => setModal('book');
	return (
		<>
			<title>{t('landing.meta.title')}</title>
			<a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-[300%] rounded-full bg-primary px-4 py-2 text-primary-fg focus:translate-y-0">
				{t('a11y.skipToContent')}
			</a>
			<Header onBook={book} />
			<main id="main">
				<Hero onBook={book} />
				<Etalase />
				<Promo onBook={book} />
				<Gallery />
				<Reviews />
				<Visit onBook={book} onChat={() => setModal('chat')} />
				<Faq />
			</main>
			<Footer />
			<PlanDock onBook={book} />
			<BookingModal open={modal !== null} mode={modal === 'chat' ? 'chat' : 'book'} onClose={() => setModal(null)} />
		</>
	);
}
