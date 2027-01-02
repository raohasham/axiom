// Listen above the form so changing the control's form attribute stays supported.
export function onFormReset(
	node: HTMLFieldSetElement | HTMLInputElement | HTMLButtonElement | HTMLSelectElement,
	restore: () => void
) {
	const root = node.getRootNode();
	let attached = true;
	function reset(event: Event) {
		if (event.target !== node.form) return;
		function finish() {
			if (attached && !event.defaultPrevented && node.isConnected && node.form === event.target)
				restore();
		}
		queueMicrotask(() => {
			// A native reset button can run microtasks between capture and the owner's
			// reset handler. A synchronous form.reset() has already finished dispatch.
			if (event.eventPhase === Event.NONE) finish();
			else setTimeout(finish, 0);
		});
	}
	root.addEventListener('reset', reset, true);
	return () => {
		attached = false;
		root.removeEventListener('reset', reset, true);
	};
}
