try {
	document.documentElement.dataset.theme = localStorage.getItem('radova-theme') || 'light'
} catch (_) {
	document.documentElement.dataset.theme = 'light'
}