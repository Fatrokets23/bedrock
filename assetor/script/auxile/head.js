try {
	document.documentElement.dataset.theme = localStorage.getItem('theme-mode') || 'light'
} catch (_) {
	document.documentElement.dataset.theme = 'light'
}