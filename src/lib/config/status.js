/** Peta status -> warna Badge. Label diambil dari i18n `status.<kode>`. */
/** @type {Record<string, 'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
export const STATUS_TONE = {
	aktif: 'success',
	trial: 'accent',
	cuti: 'neutral',
	alumni: 'info',
	lunas: 'success',
	belum: 'warning',
	terlambat: 'danger',
	sebagian: 'accent',
	dibayar: 'success',
	proses: 'warning',
	tertunda: 'danger',
	penuh: 'danger',
	buka: 'success',
	tetap: 'primary',
	paruh: 'neutral'
};
