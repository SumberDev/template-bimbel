import { createStore, useStore } from './store.js';

const store = createStore(/** @type {string[]} */ ([]));

/** Rencana belajar calon siswa di landing: daftar id kelas yang dipilih. */
export const plan = {
	store,
	has: (/** @type {string} */ id) => store.get().includes(id),
	toggle(/** @type {string} */ id) {
		store.set((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
	},
	remove(/** @type {string} */ id) {
		store.set((list) => list.filter((x) => x !== id));
	},
	clear() {
		store.set([]);
	}
};

export function usePlan() {
	return useStore(store);
}
