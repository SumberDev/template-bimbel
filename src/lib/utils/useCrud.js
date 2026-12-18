import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router';

/**
 * State daftar data untuk halaman manajemen (demo, tanpa backend).
 * @template {{ id: string }} T
 * @param {T[]} initial @param {string} prefix awalan ID baru @param {number} [width]
 */
export function useCrud(initial, prefix, width = 4) {
	const [rows, setRows] = useState(initial);
	const [seq, setSeq] = useState(initial.length + 1);
	const add = useCallback(
		/** @param {Omit<T, 'id'>} data */
		(data) => {
			const id = `${prefix}-${String(seq).padStart(width, '0')}`;
			setSeq((n) => n + 1);
			setRows((list) => [/** @type {any} */ ({ ...data, id }), ...list]);
		},
		[prefix, seq, width]
	);
	const update = useCallback(
		/** @param {string} id @param {Partial<T>} data */
		(id, data) => setRows((list) => list.map((r) => (r.id === id ? { ...r, ...data } : r))),
		[]
	);
	const remove = useCallback(
		/** @param {string} id */
		(id) => setRows((list) => list.filter((r) => r.id !== id)),
		[]
	);
	return { rows, add, update, remove };
}

/** Baca & tulis satu parameter filter di URL (dipakai sub-menu sidebar). @param {string} name */
export function useFilterParam(name) {
	const [params, setParams] = useSearchParams();
	const value = params.get(name) ?? '';
	/** @param {string} next */
	const set = (next) => {
		const copy = new URLSearchParams(params);
		if (next) copy.set(name, next);
		else copy.delete(name);
		setParams(copy, { replace: true });
	};
	return [value, set];
}
