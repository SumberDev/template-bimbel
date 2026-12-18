/**
 * Judul halaman dashboard + breadcrumb + aksi. Tanpa deskripsi (dashboard bersih).
 * @param {{ title: string, actions?: import('react').ReactNode }} props
 */
import Breadcrumb from '../layout/Breadcrumb.jsx';

export default function PageHeader({ title, actions }) {
	return (
		<div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
			<div className="min-w-0">
				<Breadcrumb />
				<h1 className="mt-1 text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">{title}</h1>
			</div>
			{actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
		</div>
	);
}
