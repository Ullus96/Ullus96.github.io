export function getZero(val) {
	if (!val) return '00';
	return String(val).padStart(2, '0');
}
