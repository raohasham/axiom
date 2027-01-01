<svg class="blueprint" viewBox="0 0 530 222" fill="none" aria-hidden="true">
	<defs>
		<pattern id="mesh" width="66" height="36" patternUnits="userSpaceOnUse">
			<path d="M0 0 66 36M0 36 66 0" stroke="#6394ff" stroke-opacity=".24" stroke-width=".75" />
		</pattern>
		<radialGradient id="alpha">
			<stop offset=".28" stop-color="white" /><stop offset="1" />
		</radialGradient>
		<mask id="fade"><ellipse cx="292" cy="110" rx="262" ry="145" fill="url(#alpha)" /></mask>
		<linearGradient id="base" x2="0" y2="1">
			<stop stop-color="#a8ceff" stop-opacity=".06" /><stop
				offset="1"
				stop-color="#7cb1ff"
				stop-opacity=".47"
			/>
		</linearGradient>
		<linearGradient id="rim">
			<stop stop-color="#3872ff" /><stop offset=".5" stop-color="#1638cf" /><stop
				offset=".51"
				stop-color="#447efe"
			/><stop offset="1" stop-color="#0e4bf2" />
		</linearGradient>
		<linearGradient id="top" x1=".1" x2=".95" y2=".72">
			<stop stop-color="#81baff" /><stop offset=".43" stop-color="#508aff" /><stop
				offset="1"
				stop-color="#1748ed"
			/>
		</linearGradient>
		<filter id="shade" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="10" />
		</filter>
		<path
			id="slab"
			d="M-85 -5 -10 -46 Q0 -51 10 -46 L85 -5 Q95 0 85 5 L10 46 Q0 51 -10 46 L-85 5 Q-95 0 -85 -5Z"
		/>
		<path id="edge" d="M-90 0v10q0 3 5 5l75 41q10 5 20 0l75-41q5-2 5-5V0l-90 45Z" />
		<g id="glass" stroke="#70a4ff">
			<use href="#edge" fill="url(#base)" /><use
				href="#slab"
				fill="#eaf4ff"
				fill-opacity=".75"
			/><use href="#slab" fill="url(#mesh)" />
		</g>
		<g id="cross" stroke="#548bff" stroke-width="1.3"><path d="M-4 0H4M0 -4V4" /></g>
		<g id="cube" stroke="#659bff" stroke-linejoin="round">
			<path d="M0-20 19-10V11L0 21-19 11V-10Z" fill="#e8f2ff" fill-opacity=".8" /><path
				d="M-19-10 0 0 19-10V11L0 21-19 11Z"
				fill="#a6caff"
				fill-opacity=".5"
			/><path d="M19-10 0 0V21L19 11Z" fill="#8ebaff" fill-opacity=".7" />
		</g>
	</defs>
	<g mask="url(#fade)">
		<path d="M0 0H530V222H0Z" fill="url(#mesh)" /><path
			d="m0 90 242 132M120 0l407 222M450 0 43 222M525 54 217 222"
			stroke="#568dff"
			stroke-dasharray="3 4"
		/>
	</g>
	<g transform="translate(292 73)">
		<path
			d="M-90-18V99M90-18V99M0-64V136M-140 80 112-58M-168-17 96 127"
			stroke="#8aafff"
			stroke-dasharray="3 4"
		/>
		<use href="#slab" y="92" fill="#2761ed" opacity=".28" filter="url(#shade)" />
		<use href="#glass" y="70" />
		<use href="#glass" y="35" />
		<use href="#slab" y="19" fill="#2448df" opacity=".3" filter="url(#shade)" />
		<use href="#edge" fill="url(#rim)" stroke="#2557ff" />
		<use href="#slab" fill="url(#top)" stroke="#90bcff" stroke-width="1.1" />
		<g transform="matrix(1.5 .81 -1.5 .81 -3 -32)" fill="white">
			<path d="M.8 33 17.6 3.3a2.8 2.8 0 0 1 4.8 0L39.2 33H29L20 16.2 11 33Z" /><path
				d="M15.2 33 20 24l4.8 9Z"
			/>
		</g>
	</g>
	<use href="#cube" x="146" y="92" /><use
		href="#cube"
		x="437"
		y="135"
		transform="translate(88 27) scale(.8)"
	/>
	<use href="#cross" x="112" y="150" /><use href="#cross" x="191" y="41" /><use
		href="#cross"
		x="398"
		y="62"
	/><use href="#cross" x="374" y="187" /><use href="#cross" x="230" y="172" />
</svg>
