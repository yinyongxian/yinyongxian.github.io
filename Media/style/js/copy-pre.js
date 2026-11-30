(function () {
	var copyIcon =
		'<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"/><path fill="currentColor" d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"/></svg>';
	var checkIcon =
		'<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 1 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>';

	function getPreText(pre) {
		var clone = pre.cloneNode(true);
		var button = clone.querySelector('.pre-copy');
		if (button) {
			button.parentNode.removeChild(button);
		}
		return (clone.textContent || '').replace(/^\n+|\n+$/g, '');
	}

	function fallbackCopy(text) {
		return new Promise(function (resolve, reject) {
			var textarea = document.createElement('textarea');
			textarea.value = text;
			textarea.setAttribute('readonly', '');
			textarea.style.position = 'fixed';
			textarea.style.left = '-9999px';
			document.body.appendChild(textarea);
			textarea.select();
			try {
				if (document.execCommand('copy')) {
					resolve();
				} else {
					reject(new Error('Copy failed'));
				}
			} catch (error) {
				reject(error);
			} finally {
				document.body.removeChild(textarea);
			}
		});
	}

	function copyText(text) {
		if (navigator.clipboard && window.isSecureContext) {
			return navigator.clipboard.writeText(text).catch(function () {
				return fallbackCopy(text);
			});
		}
		return fallbackCopy(text);
	}

	function setButtonState(button, copied) {
		button.classList.toggle('copied', copied);
		button.setAttribute('title', copied ? 'Copied' : 'Copy');
		button.setAttribute('aria-label', copied ? 'Copied' : 'Copy');
		button.innerHTML = copied ? checkIcon : copyIcon;
	}

	function addCopyButtons() {
		var blocks = document.querySelectorAll('pre');
		for (var i = 0; i < blocks.length; i++) {
			var pre = blocks[i];
			if (pre.querySelector('.pre-copy')) {
				continue;
			}

			var button = document.createElement('button');
			button.type = 'button';
			button.className = 'pre-copy';
			button.setAttribute('title', 'Copy');
			button.setAttribute('aria-label', 'Copy');
			button.innerHTML = copyIcon;
			button.addEventListener('click', function (event) {
				event.preventDefault();
				event.stopPropagation();
				var target = event.currentTarget;
				var host = target.parentNode;
				copyText(getPreText(host))
					.then(function () {
						setButtonState(target, true);
						window.setTimeout(function () {
							setButtonState(target, false);
						}, 1600);
					})
					.catch(function () {
						target.setAttribute('title', 'Copy failed');
						target.setAttribute('aria-label', 'Copy failed');
					});
			});
			pre.appendChild(button);
		}
	}

	addCopyButtons();
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', addCopyButtons);
	}
})();
