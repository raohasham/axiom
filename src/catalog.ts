import MousePointer2 from '@lucide/svelte/icons/mouse-pointer-2';
import ToggleRight from '@lucide/svelte/icons/toggle-right';
import Users from '@lucide/svelte/icons/users';
import TextCursorInput from '@lucide/svelte/icons/text-cursor-input';
import BadgeCheck from '@lucide/svelte/icons/badge-check';
import SlidersHorizontal from '@lucide/svelte/icons/sliders-horizontal';
import PanelTop from '@lucide/svelte/icons/panel-top';
import SquareCheck from '@lucide/svelte/icons/square-check';
import ChevronsUpDown from '@lucide/svelte/icons/chevrons-up-down';
import ListCollapse from '@lucide/svelte/icons/list-collapse';
import Info from '@lucide/svelte/icons/info';
import MessageSquareWarning from '@lucide/svelte/icons/message-square-exclamation-point';
import Ratio from '@lucide/svelte/icons/ratio';
import CircleUserRound from '@lucide/svelte/icons/circle-user-round';
import ChevronsRight from '@lucide/svelte/icons/chevrons-right';
import PanelsTopLeft from '@lucide/svelte/icons/panels-top-left';
import CalendarDays from '@lucide/svelte/icons/calendar-days';
import ChevronsDown from '@lucide/svelte/icons/chevrons-down';
import Search from '@lucide/svelte/icons/search';
import ListFilter from '@lucide/svelte/icons/list-filter';
import Command from '@lucide/svelte/icons/command';
import MousePointerClick from '@lucide/svelte/icons/mouse-pointer-click';
import Table2 from '@lucide/svelte/icons/table-2';
import CalendarRange from '@lucide/svelte/icons/calendar-range';
import Clock3 from '@lucide/svelte/icons/clock-3';
import AppWindow from '@lucide/svelte/icons/app-window';
import PanelRight from '@lucide/svelte/icons/panel-right';
import List from '@lucide/svelte/icons/list';
import Inbox from '@lucide/svelte/icons/inbox';
import FormInput from '@lucide/svelte/icons/rectangle-ellipsis';
import FileUp from '@lucide/svelte/icons/file-up';
import Grid2X2 from '@lucide/svelte/icons/grid-2x2';
import SquareMousePointer from '@lucide/svelte/icons/square-mouse-pointer';
import Keyboard from '@lucide/svelte/icons/keyboard';
import Type from '@lucide/svelte/icons/type';
import Link2 from '@lucide/svelte/icons/link-horizontal';
import Menu from '@lucide/svelte/icons/menu';
import Gauge from '@lucide/svelte/icons/gauge';
import SquareChevronDown from '@lucide/svelte/icons/square-chevron-down';
import Milestone from '@lucide/svelte/icons/milestone';
import Hash from '@lucide/svelte/icons/hash';
import Ellipsis from '@lucide/svelte/icons/ellipsis';
import LockKeyhole from '@lucide/svelte/icons/lock-keyhole';
import RectangleEllipsis from '@lucide/svelte/icons/rectangle-ellipsis';
import MessageSquare from '@lucide/svelte/icons/message-square';
import LoaderCircle from '@lucide/svelte/icons/loader-circle';
import CircleDot from '@lucide/svelte/icons/circle-dot';
import Star from '@lucide/svelte/icons/star';
import ScrollText from '@lucide/svelte/icons/scroll-text';
import Minus from '@lucide/svelte/icons/minus';
import Rows3 from '@lucide/svelte/icons/rows-3';
import Loader from '@lucide/svelte/icons/loader';
import Layers from '@lucide/svelte/icons/layers';
import Tags from '@lucide/svelte/icons/tags';
import AlignLeft from '@lucide/svelte/icons/text-align-start';
import Bell from '@lucide/svelte/icons/bell';
import Bold from '@lucide/svelte/icons/letter-b';
import Columns3 from '@lucide/svelte/icons/columns-3';
import Wrench from '@lucide/svelte/icons/wrench';
import MessageCircle from '@lucide/svelte/icons/message-circle';
import ListOrdered from '@lucide/svelte/icons/list-ordered';
import EyeOff from '@lucide/svelte/icons/eye-off';
import ListChecks from '@lucide/svelte/icons/list-checks';
import PanelLeft from '@lucide/svelte/icons/panel-left';
export const catalog = [
	{
		name: 'Button',
		title: 'Button',
		slug: 'button',
		category: 'Actions',
		summary: 'Trigger an action with a native button, including pending and disabled states.',
		tip: 'Use type="submit" for forms. Loading disables repeated clicks and preserves the accessible label. Pass an attachment or bind:ref for imperative focus.',
		icon: MousePointer2,
		api: [
			['variant', 'primary, secondary, outline, ghost, danger', 'primary'],
			['size', 'sm, md, lg', 'md'],
			['loading', 'boolean', 'false'],
			['fullWidth', 'boolean', 'false'],
			['type', 'button, submit, reset', 'button']
		]
	},
	{
		name: 'Switch',
		title: 'Switch',
		slug: 'switch',
		category: 'Forms',
		summary: 'Toggle a setting with a form-associated checkbox and switch semantics.',
		tip: 'Keep the label the same in both states. Space toggles the focused control. Unchecked switches are omitted from FormData.',
		icon: ToggleRight,
		api: [
			['bind:checked', 'boolean', 'false'],
			['name', 'string', 'optional'],
			['disabled', 'boolean', 'false']
		]
	},
	{
		name: 'AvatarGroup',
		title: 'Avatar Group',
		slug: 'avatar-group',
		category: 'Data display',
		summary: 'Stack profile images and summarize additional people.',
		tip: 'Supply stable IDs. Overflow exposes the remaining names to assistive technology. Replace the demo URLs with your own images.',
		icon: Users,
		api: [
			['people', 'array of id, name, src?, fallback?', 'required'],
			['limit', 'number', '4'],
			['size', 'sm, md, lg', 'md'],
			['label', 'string', 'required']
		]
	},
	{
		name: 'Input',
		title: 'Input',
		slug: 'input',
		category: 'Forms',
		summary: 'Collect text, contact details and browser-native dates.',
		tip: 'Prefer the appropriate input type and autocomplete value. Use Field for visible labels and descriptions. Use NumberInput for numeric binding.',
		icon: TextCursorInput,
		api: [
			['bind:value', 'string', 'optional'],
			['type', 'text, email, tel, search, url, password, date and more', 'text'],
			['size', 'sm, md, lg', 'md'],
			['bind:ref', 'HTMLInputElement', 'null']
		]
	},
	{
		name: 'Badge',
		title: 'Badge',
		slug: 'badge',
		category: 'Data display',
		summary: 'Label an item with a compact status or category.',
		tip: 'Use meaningful text alongside color. For clickable filters, put the badge content in a Toggle or Button.',
		icon: BadgeCheck,
		api: [
			['tone', 'neutral, info, success, warning, danger', 'neutral'],
			['dot', 'boolean', 'false'],
			['children', 'Snippet', 'optional']
		]
	},
	{
		name: 'Slider',
		title: 'Slider',
		slug: 'slider',
		category: 'Forms',
		summary: 'Adjust a number with a keyboard or pointer.',
		tip: 'Use arrow keys for single steps and Home or End for the bounds. Defer expensive changes to onValueCommit.',
		icon: SlidersHorizontal,
		api: [
			['bind:value', 'number', 'min'],
			['min / max', 'number', '0 / 100'],
			['step', 'number or number[]', '1'],
			['label', 'string', 'required'],
			['onValueCommit', '(value) => void', 'optional']
		]
	},
	{
		name: 'Tabs',
		title: 'Tabs',
		slug: 'tabs',
		category: 'Navigation',
		summary: 'Switch between related panels without leaving the page.',
		tip: 'Match triggers to panels by value. Left and Right move focus. Choose manual activation when a panel triggers an expensive request.',
		icon: PanelTop,
		api: [
			['Root.bind:value', 'string', 'optional'],
			['Root.activationMode', 'automatic, manual', 'automatic'],
			['List.aria-label', 'string', 'recommended'],
			['Trigger / Content.value', 'string', 'required']
		]
	},
	{
		name: 'Checkbox',
		title: 'Checkbox',
		slug: 'checkbox',
		category: 'Forms',
		summary: 'Select multiple independent options with native form controls.',
		tip: 'Label each option. An indeterminate parent represents a partially selected group. Only checked controls submit a value.',
		icon: SquareCheck,
		api: [
			['bind:checked', 'boolean', 'false'],
			['bind:indeterminate', 'boolean', 'false'],
			['value', 'string', 'on']
		]
	},
	{
		name: 'CheckboxGroup',
		title: 'Checkbox Group',
		slug: 'checkbox-group',
		category: 'Forms',
		summary: 'Pick several options with a shared legend, validation message and form name.',
		tip: 'Press Space to toggle the focused checkbox. Clear all enabled channels and apply to test required validation. Reset restores the original selection. Read checked, enabled entries using FormData.getAll.',
		icon: ListChecks,
		api: [
			['legend', 'string', 'required'],
			['items', 'readonly T[] where T extends Option', 'required'],
			['bind:value', 'string[]', 'empty'],
			['name / form', 'string', 'optional'],
			['required / disabled', 'boolean', 'false'],
			['hint / error', 'string', 'optional'],
			['requiredLabel / requiredMessage', 'string', 'English'],
			['orientation', 'vertical or horizontal', 'vertical'],
			['option', 'Snippet of item and checked', 'optional'],
			['onValueChange', '(next: string[]) => void', 'optional']
		]
	},
	{
		name: 'Select',
		title: 'Select',
		slug: 'select',
		category: 'Forms',
		summary: 'Pick a value from a list with keyboard navigation and typeahead.',
		tip: 'Enable virtual for fixed rows in long lists. The defaults are 40px per row, a 240px viewport and three extra rows on each side. Option snippets retain your custom item fields. Use unique values, pass name for form submission and set portalProps.to for scoped themes. For multiple values use MultiSelect.',
		icon: ChevronsUpDown,
		api: [
			['items', 'readonly T[] where T extends Option', 'required'],
			['label', 'string', 'required'],
			['form', 'owner form ID', 'nearest form'],
			['bind:value', 'string', 'empty'],
			['bind:open', 'boolean', 'false'],
			['option', 'Snippet of item and selected', 'optional'],
			['selected', 'Snippet of current item', 'optional'],
			['selectedItem', 'T matching the saved value', 'optional'],
			['unavailable', 'string', 'Selection unavailable'],
			['allowDeselect', 'boolean', 'false'],
			['virtual', 'boolean or { height, rowHeight, overscan }', 'false'],
			['empty', 'string', 'No results'],
			['triggerProps / contentProps / portalProps', 'part props', 'optional']
		]
	},
	{
		name: 'Accordion',
		title: 'Accordion',
		slug: 'accordion',
		category: 'Layout',
		summary: 'Expand one or more sections of related content.',
		tip: 'Choose the heading level that fits your page. Use arrow keys to navigate triggers and Enter or Space to toggle a section.',
		icon: ListCollapse,
		api: [
			['Root.type', 'single, multiple', 'required'],
			['Root.bind:value', 'string or string[]', 'optional'],
			['Item.value', 'string', 'required'],
			['Header.level', 'number', '3']
		]
	},
	{
		name: 'Alert',
		title: 'Alert',
		slug: 'alert',
		category: 'Feedback',
		summary: 'Announce a status, warning or error inline.',
		tip: 'Use role="alert" sparingly for urgent, dynamically inserted messages. Keep instructions visible until resolved.',
		icon: Info,
		api: [
			['heading', 'string', 'optional'],
			['tone', 'neutral, info, success, warning, danger', 'info'],
			['icon', 'Snippet', 'optional'],
			['role', 'ARIA role', 'status']
		]
	},
	{
		name: 'AlertDialog',
		title: 'Alert Dialog',
		slug: 'alert-dialog',
		category: 'Overlays',
		summary: 'Request a decision before a consequential action.',
		tip: 'Use a clear title and description. Keep Cancel reachable. For asynchronous work close the controlled root only after success.',
		icon: MessageSquareWarning,
		api: [
			['Root.bind:open', 'boolean', 'false'],
			['Content.onEscapeKeydown', 'callback', 'optional'],
			['Cancel.child / Action.child', 'Snippet', 'optional']
		]
	},
	{
		name: 'AspectRatio',
		title: 'Aspect Ratio',
		slug: 'aspect-ratio',
		category: 'Layout',
		summary: 'Reserve predictable space for images and media.',
		tip: 'Use width divided by height. Set object-fit on an image inside the container to control cropping.',
		icon: Ratio,
		api: [
			['Root.ratio', 'number', '1'],
			['Root.children', 'Snippet', 'optional']
		]
	},
	{
		name: 'Avatar',
		title: 'Avatar',
		slug: 'avatar',
		category: 'Data display',
		summary: 'Show a profile image with an initials fallback.',
		tip: 'Name supplies the accessible name. Use fallback to choose locale-appropriate initials or a monogram.',
		icon: CircleUserRound,
		api: [
			['name', 'string', 'required'],
			['src', 'string', 'optional'],
			['size', 'sm, md, lg', 'md'],
			['fallback', 'string', 'initials'],
			['imageProps', 'Avatar.ImageProps', 'optional']
		]
	},
	{
		name: 'Breadcrumbs',
		title: 'Breadcrumbs',
		slug: 'breadcrumbs',
		category: 'Navigation',
		summary: 'Show the path to the current location.',
		tip: 'Use unique URLs in parent-to-child order. The last item marks the current page. Use the link snippet for router integrations.',
		icon: ChevronsRight,
		api: [
			['items', 'array of href and label', 'required'],
			['label', 'string', 'Breadcrumb'],
			['link', 'Snippet of item', 'optional']
		]
	},
	{
		name: 'ButtonGroup',
		title: 'Button Group',
		slug: 'button-group',
		category: 'Actions',
		summary: 'Join related actions under one accessible group label.',
		tip: 'Each button remains independently tabbable. For a single tab stop with arrow navigation use Toolbar.',
		icon: PanelsTopLeft,
		api: [
			['label', 'string', 'required'],
			['children', 'Snippet', 'optional']
		]
	},
	{
		name: 'Calendar',
		title: 'Calendar',
		slug: 'calendar',
		category: 'Dates',
		summary: 'Select a day in a localized monthly grid.',
		tip: 'Arrow keys navigate days. With select navigation, a year jump stays inside the allowed range and preserves the selection. Supply a stable placeholder and locale when prerendering.',
		icon: CalendarDays,
		api: [
			['bind:value', 'DateValue', 'optional'],
			['bind:placeholder', 'DateValue', 'current date'],
			['locale', 'string', 'inherited'],
			['minValue / maxValue', 'DateValue', 'optional'],
			['navigation', 'buttons, select', 'buttons'],
			['monthProps / yearProps', 'Calendar select props', 'optional'],
			['previousProps / nextProps', 'Calendar button props', 'optional'],
			['isDateDisabled / isDateUnavailable', '(date) => boolean', 'optional'],
			['day', 'Snippet of date', 'optional']
		]
	},
	{
		name: 'Card',
		title: 'Card',
		slug: 'card',
		category: 'Layout',
		summary: 'Group related information and actions in a surface.',
		tip: 'The wrapper is a div. Provide a heading appropriate to the surrounding page in the header snippet.',
		icon: PanelTop,
		api: [
			['padding', 'CSS length', '1.25rem'],
			['variant', 'outline, elevated, soft', 'outline'],
			['header / footer', 'Snippet', 'optional'],
			['children', 'Snippet', 'optional']
		]
	},
	{
		name: 'Collapsible',
		title: 'Collapsible',
		slug: 'collapsible',
		category: 'Layout',
		summary: 'Reveal optional supporting content.',
		tip: 'Use a concise trigger that describes what will appear. If you keep content mounted, use the open state to hide it from focus navigation.',
		icon: ChevronsDown,
		api: [
			['Root.bind:open', 'boolean', 'false'],
			['Root.disabled', 'boolean', 'false'],
			['Content.forceMount', 'boolean', 'false']
		]
	},
	{
		name: 'AsyncCombobox',
		title: 'Async Combobox',
		slug: 'async-combobox',
		category: 'Forms',
		summary: 'Search a remote directory with cancelable requests and keyboard retry.',
		tip: 'Type a team name to find matching people. Fail next search simulates a network error. Enter retries the same query and Escape restores the committed label. Pass the signal to fetch and supply selectedItem for a saved value. The example uses local sample data.',
		icon: Search,
		api: [
			['load', '(query, signal) => Promise<readonly T[]>', 'required'],
			['label', 'string', 'required'],
			['form', 'owner form ID', 'nearest form'],
			['bind:value / bind:open', 'string / boolean', 'empty / false'],
			['selectedItem', 'T matching the saved value', 'optional'],
			['debounce', 'milliseconds', '250'],
			['minChars', 'number, 0 to load on open', '1'],
			['allowDeselect / required', 'boolean', 'false'],
			['prompt / loading / empty / loadError', 'string', 'English messages'],
			['resultsLabel', '(count) => string', 'English count'],
			['onQueryChange / onValueChange', '(text) => void', 'optional'],
			['onItemChange', '(item or undefined) => void', 'optional'],
			['onLoadError', '(error, query) => void', 'optional'],
			['option', 'Snippet of item and selected', 'optional'],
			['virtual', 'boolean or { height, rowHeight, overscan }', 'false'],
			['inputProps / contentProps / portalProps', 'part props', 'optional']
		]
	},
	{
		name: 'Combobox',
		title: 'Combobox',
		slug: 'combobox',
		category: 'Forms',
		summary: 'Search a set of labeled options and pick a single value.',
		tip: 'Start typing to filter. Enter selects, Escape closes and clears the filter. Set virtual to true for fixed 40px rows or specify your own rowHeight, height and overscan. Home and End move the text cursor. Filtering still searches every record.',
		icon: ListFilter,
		api: [
			['items', 'readonly T[] where T extends Option', 'required'],
			['label', 'string', 'required'],
			['form', 'owner form ID', 'nearest form'],
			['bind:value', 'string', 'empty'],
			['filter', 'false or (item, query) => boolean', 'substring'],
			['resolveSelection', '(value) => T or undefined', 'items or selectedItem'],
			['onReselect', '(item) => void', 'optional'],
			['allowDeselect', 'boolean', 'false'],
			['unavailable', 'string', 'Selection unavailable'],
			['selectedItem', 'T matching the saved value', 'optional'],
			['onQueryChange', '(query) => void', 'optional'],
			['resultsLabel', '(count) => string', 'optional'],
			['option', 'Snippet of item and selected', 'optional'],
			['virtual', 'boolean or { height, rowHeight, overscan }', 'false'],
			['empty', 'string', 'No results'],
			['inputProps / contentProps / portalProps', 'part props', 'optional']
		]
	},
	{
		name: 'Command',
		title: 'Command',
		slug: 'command',
		category: 'Navigation',
		summary: 'Filter commands and activate one with the keyboard.',
		tip: 'Use stable values with meaningful search keywords. Wrap the list in Dialog for a modal command palette.',
		icon: Command,
		api: [
			['Root.label', 'string', 'recommended'],
			['Root.filter', 'scoring function', 'built-in'],
			['Item.value', 'string', 'text'],
			['Item.onSelect', 'callback', 'optional']
		]
	},
	{
		name: 'ContextMenu',
		title: 'Context Menu',
		slug: 'context-menu',
		category: 'Overlays',
		summary: 'Offer actions for a particular item or region.',
		tip: 'Support a visible alternative for users without a secondary click. Shift+F10 opens the menu on a focused trigger where supported.',
		icon: MousePointerClick,
		api: [
			['Root.onOpenChange', 'callback', 'optional'],
			['Trigger.disabled', 'boolean', 'false'],
			['Item.onSelect', 'callback', 'optional']
		]
	},
	{
		name: 'DataTable',
		title: 'Data Table',
		slug: 'data-table',
		category: 'Data display',
		summary: 'Sort and page through records with selection across pages.',
		tip: 'Select all changes only available rows on this page. Selections follow row keys when you sort or page. Toggle status to customize the visible columns. Supply pagination.totalRows for server paging.',
		icon: Table2,
		api: [
			['rows / columns', 'readonly arrays', 'required'],
			['rowKey', '(row) => string or number', 'required'],
			['caption', 'string', 'required'],
			['bind:sort', 'Sort or undefined', 'unset'],
			['manualSort', 'boolean', 'true for server pages'],
			['selection', 'rowLabel, isDisabled, pageLabel, summary', 'optional'],
			['bind:selectedKeys', 'row key array', 'empty'],
			['pagination', 'pageSize, totalRows, labels, summary', 'optional'],
			['bind:page', 'one-based number', '1'],
			['onSelectionChange', '(keys) => void', 'optional'],
			['onPageChange / onSortChange', 'change callbacks', 'optional'],
			['empty', 'Snippet', 'optional']
		]
	},
	{
		name: 'DateField',
		title: 'Date Field',
		slug: 'date-field',
		category: 'Dates',
		summary: 'Birthday with locale-aware, keyboard-editable segments.',
		tip: 'Use a clear date label. Arrow keys adjust a segment, and typing moves across parts. Preserve the locale-specific order, separators and era.',
		icon: CalendarDays,
		api: [
			['Root.bind:value', 'DateValue', 'optional'],
			['Root.locale', 'string', 'inherited'],
			['Root.minValue / maxValue', 'DateValue', 'optional'],
			['Input.name', 'string', 'optional']
		]
	},
	{
		name: 'DateRangeField',
		title: 'Date Range Field',
		slug: 'date-range-field',
		category: 'Dates',
		summary: 'Travel dates with locale-aware, keyboard-editable segments.',
		tip: 'Give each endpoint a distinct name for forms. Compare dates with the date library so calendar systems remain consistent.',
		icon: CalendarRange,
		api: [
			['Root.bind:value', 'start and end values', 'optional'],
			['Root.locale', 'string', 'inherited'],
			['Root.minValue / maxValue', 'DateValue', 'optional'],
			['Input.name', 'string', 'optional']
		]
	},
	{
		name: 'TimeField',
		title: 'Time Field',
		slug: 'time-field',
		category: 'Dates',
		summary: 'Start time with locale-aware, keyboard-editable segments.',
		tip: 'Arrow keys adjust hours or minutes. Set hourCycle explicitly when your scheduling domain requires a 24-hour clock.',
		icon: Clock3,
		api: [
			['Root.bind:value', 'TimeValue', 'optional'],
			['Root.locale', 'string', 'inherited'],
			['Root.minValue / maxValue', 'TimeValue', 'optional'],
			['Input.name', 'string', 'optional']
		]
	},
	{
		name: 'TimeRangeField',
		title: 'Time Range Field',
		slug: 'time-range-field',
		category: 'Dates',
		summary: 'Office hours with locale-aware, keyboard-editable segments.',
		tip: 'Label both endpoints as a group. Validate overnight ranges explicitly according to your application rules.',
		icon: Clock3,
		api: [
			['Root.bind:value', 'start and end values', 'optional'],
			['Root.locale', 'string', 'inherited'],
			['Root.minValue / maxValue', 'TimeValue', 'optional'],
			['Input.name', 'string', 'optional']
		]
	},
	{
		name: 'DatePicker',
		title: 'Date Picker',
		slug: 'date-picker',
		category: 'Dates',
		summary: 'Due date with editable segments and a pop-up calendar.',
		tip: 'The field accepts typed segments as well as calendar selection. Escape closes the popup. Set a meaningful minimum date when booking.',
		icon: CalendarDays,
		api: [
			['Root.bind:value', 'DateValue', 'optional'],
			['Root.locale', 'string', 'inherited'],
			['Root.minValue / maxValue', 'DateValue', 'optional'],
			['Root.weekdayFormat', 'narrow, short, long', 'narrow']
		]
	},
	{
		name: 'DateRangePicker',
		title: 'Date Range Picker',
		slug: 'date-range-picker',
		category: 'Dates',
		summary: 'Stay dates with editable segments and a pop-up calendar.',
		tip: 'Keep start and end fields editable and use one trigger for the shared calendar. Test unavailable dates and keyboard selection across month boundaries.',
		icon: CalendarRange,
		api: [
			['Root.bind:value', 'start and end values', 'optional'],
			['Root.locale', 'string', 'inherited'],
			['Root.minValue / maxValue', 'DateValue', 'optional'],
			['Root.weekdayFormat', 'narrow, short, long', 'narrow']
		]
	},
	{
		name: 'RangeCalendar',
		title: 'Range Calendar',
		slug: 'range-calendar',
		category: 'Dates',
		summary: 'Vacation days with a keyboard-accessible date range grid.',
		tip: 'Select the first day and then the last. Make restricted dates unavailable with isDateUnavailable and check the full interval before submitting.',
		icon: CalendarRange,
		api: [
			['Root.bind:value', 'start and end values', 'optional'],
			['Root.locale', 'string', 'inherited'],
			['Root.minValue / maxValue', 'DateValue', 'optional'],
			['Root.weekdayFormat', 'narrow, short, long', 'narrow']
		]
	},
	{
		name: 'Dialog',
		title: 'Dialog',
		slug: 'dialog',
		category: 'Overlays',
		summary: 'Present a focused modal task and restore focus when it closes.',
		tip: 'Compose the trigger with child and spread all supplied props. Include a title and description, and test tab containment and Escape.',
		icon: AppWindow,
		api: [
			['Root.bind:open', 'boolean', 'false'],
			['Content.trapFocus', 'boolean', 'true'],
			['Content.escapeKeydownBehavior', 'dismiss, ignore, defer variants', 'dismiss'],
			['Trigger.child', 'Snippet of props', 'optional']
		]
	},
	{
		name: 'Drawer',
		title: 'Drawer',
		slug: 'drawer',
		category: 'Overlays',
		summary: 'Keep a secondary task in a modal side panel.',
		tip: 'Start and end follow text direction. Set closeLabel to translate the dismiss button and use close after a successful operation.',
		icon: PanelRight,
		api: [
			['title', 'string', 'required'],
			['side', 'start, end, top, bottom', 'end'],
			['size', 'CSS length', '27rem or auto'],
			['triggerProps', 'Dialog.TriggerProps', 'optional'],
			['bind:open', 'boolean', 'false'],
			['trigger', 'Snippet', 'optional'],
			['children', 'Snippet receiving close', 'required'],
			['contentProps / portalProps', 'Dialog part props', 'optional']
		]
	},
	{
		name: 'DropdownMenu',
		title: 'Dropdown Menu',
		slug: 'dropdown-menu',
		category: 'Overlays',
		summary: 'Group related actions behind a menu button.',
		tip: 'Open with Enter or ArrowDown, navigate with arrows and select with Enter. Use Select for a persistent field value.',
		icon: List,
		api: [
			['Root.bind:open', 'boolean', 'false'],
			['Content.sideOffset', 'number', '0'],
			['Item.onSelect', 'callback', 'optional'],
			['Item.disabled', 'boolean', 'false']
		]
	},
	{
		name: 'EmptyState',
		title: 'Empty State',
		slug: 'empty-state',
		category: 'Feedback',
		summary: 'Explain an empty collection and offer a next step.',
		tip: 'Distinguish an empty collection from a failed request. Include one action that helps someone proceed.',
		icon: Inbox,
		api: [
			['heading', 'string', 'required'],
			['description', 'string', 'optional'],
			['icon / children', 'Snippet', 'optional']
		]
	},
	{
		name: 'Field',
		title: 'Field',
		slug: 'field',
		category: 'Forms',
		summary: 'Connect a label, description and validation message to a control.',
		tip: 'Spread the snippet arguments onto exactly one control. Field maintains aria-describedby, aria-invalid and the label association through hydration.',
		icon: FormInput,
		api: [
			['label', 'string', 'required'],
			['hint / error', 'string', 'optional'],
			['controlId', 'string', 'stable generated ID'],
			['children', 'Snippet receiving control attributes', 'required']
		]
	},
	{
		name: 'FileDropzone',
		title: 'File Dropzone',
		slug: 'file-dropzone',
		category: 'Forms',
		summary: 'Choose or drop documents, review errors and remove individual files.',
		tip: 'Press Enter on the picker to browse. A drop replaces the selection. Remove a file with its named button. Read repeated entries with FormData.getAll and always validate uploads on the server. This demo stays local.',
		icon: FileUp,
		api: [
			['label', 'string', 'required'],
			['bind:files', 'FileList', 'optional'],
			['accept / name / form', 'string', 'optional'],
			['multiple / required / disabled', 'boolean', 'false'],
			['maxFiles / maxBytes', 'count / bytes per file', 'optional'],
			['hint / error / requiredMessage', 'string', 'optional'],
			['prompt / file', 'drag state / file and index snippets', 'optional'],
			['formatProblem', '(problem: FileProblem) => string', 'English messages'],
			['removeLabel', '(file, index) => string', 'English label']
		]
	},
	{
		name: 'FileInput',
		title: 'File Input',
		slug: 'file-input',
		category: 'Forms',
		summary: 'Select files with the browser picker and bind a FileList.',
		tip: 'Use multipart form encoding for uploads. The accept attribute guides the picker. Validate file size, type and authorization on the server.',
		icon: FileUp,
		api: [
			['bind:files', 'FileList', 'optional'],
			['multiple', 'boolean', 'false'],
			['accept', 'string', 'optional']
		]
	},
	{
		name: 'Grid',
		title: 'Grid',
		slug: 'grid',
		category: 'Layout',
		summary: 'Auto-fit columns to their container without JavaScript measurement.',
		tip: 'Set min to the narrowest comfortable width of an item. When the container is narrower the column contracts to fit.',
		icon: Grid2X2,
		api: [
			['min', 'CSS length', '14rem'],
			['gap', 'CSS length', '1rem'],
			['children', 'Snippet', 'optional']
		]
	},
	{
		name: 'IconButton',
		title: 'Icon Button',
		slug: 'icon-button',
		category: 'Actions',
		summary: 'Give an icon-only action a required accessible label.',
		tip: 'Pass a decorative icon and a short action label. Use aria-pressed for persistent toggles.',
		icon: SquareMousePointer,
		api: [
			['label', 'string', 'required'],
			['variant', 'Button variant', 'ghost'],
			['size', 'sm, md, lg', 'md'],
			['loading', 'boolean', 'false']
		]
	},
	{
		name: 'Kbd',
		title: 'Kbd',
		slug: 'kbd',
		category: 'Data display',
		summary: 'Display a shortcut in semantic keyboard markup.',
		tip: 'Supply an accessible name for unfamiliar glyphs. Add the keyboard handler separately and respect editable targets.',
		icon: Keyboard,
		api: [
			['children', 'Snippet', 'optional'],
			['class', 'ClassValue', 'optional']
		]
	},
	{
		name: 'Label',
		title: 'Label',
		slug: 'label',
		category: 'Forms',
		summary: 'Associate a visible label with a form control.',
		tip: 'Generate an ID with $props.id() for each instance. Clicking the label focuses or activates its associated input.',
		icon: Type,
		api: [
			['Root.for', 'string', 'optional'],
			['Root.child', 'Snippet', 'optional']
		]
	},
	{
		name: 'LinkPreview',
		title: 'Link Preview',
		slug: 'link-preview',
		category: 'Overlays',
		summary: 'Reveal contextual details on hover or focus.',
		tip: 'Keep essential information in the link text for touch and keyboard users. Avoid interactive controls in a transient preview.',
		icon: Link2,
		api: [
			['Root.openDelay', 'milliseconds', 'optional'],
			['Trigger.href', 'string', 'required for navigation'],
			['Content.sideOffset', 'number', '0']
		]
	},
	{
		name: 'Menubar',
		title: 'Menubar',
		slug: 'menubar',
		category: 'Navigation',
		summary: 'Organize desktop-style commands into adjacent menus.',
		tip: 'Use Left and Right to travel between menus. Keep ordinary site links in a navigation landmark.',
		icon: Menu,
		api: [
			['Root.loop', 'boolean', 'optional'],
			['Menu.value', 'string', 'generated'],
			['Item.onSelect', 'callback', 'optional']
		]
	},
	{
		name: 'Meter',
		title: 'Meter',
		slug: 'meter',
		category: 'Data display',
		summary: 'Show a measurement within known bounds.',
		tip: 'Supply an accessible name and visible units. Use Progress for work moving toward completion.',
		icon: Gauge,
		api: [
			['Root.value', 'number', '0'],
			['Root.min / max', 'number', '0 / 100'],
			['Root.aria-label', 'string', 'recommended']
		]
	},
	{
		name: 'MultiSelect',
		title: 'Multi Select',
		slug: 'multi-select',
		category: 'Forms',
		summary: 'Choose several options and remove individual selections.',
		tip: 'Use Space or Enter to toggle the highlighted option. Escape closes the list. Give each item a stable value and read repeated fields with FormData.getAll. Use virtual for long fixed-height lists.',
		icon: ListChecks,
		api: [
			['items', 'readonly T[] where T extends Option', 'required'],
			['label', 'string', 'required'],
			['form', 'owner form ID', 'nearest form'],
			['bind:value', 'string[]', 'empty'],
			['bind:open', 'boolean', 'false'],
			['name', 'string', 'optional'],
			['option / chip', 'typed item snippets', 'optional'],
			['summary / removeLabel', 'text formatters', 'English'],
			['virtual', 'boolean or { height, rowHeight, overscan }', 'false'],
			['triggerProps / contentProps / portalProps', 'part props', 'optional']
		]
	},
	{
		name: 'NativeSelect',
		title: 'Native Select',
		slug: 'native-select',
		category: 'Forms',
		summary: 'Keep the browser’s native picker and submission behavior.',
		tip: 'Use string values and a label. The native mobile picker works without client JavaScript.',
		icon: SquareChevronDown,
		api: [
			['bind:value', 'string', 'optional'],
			['name', 'string', 'optional'],
			['children', 'option or optgroup snippet', 'optional']
		]
	},
	{
		name: 'NavigationMenu',
		title: 'Navigation Menu',
		slug: 'navigation-menu',
		category: 'Navigation',
		summary: 'Organize related links inside a navigation landmark.',
		tip: 'Label each navigation landmark distinctly. Mark the current destination active and keep standard link behavior.',
		icon: Milestone,
		api: [
			['Root.aria-label', 'string', 'recommended'],
			['Link.href', 'string', 'required for navigation'],
			['Link.active', 'boolean', 'false']
		]
	},
	{
		name: 'NumberInput',
		title: 'Number Input',
		slug: 'number-input',
		category: 'Forms',
		summary: 'Bind a native numeric control to a number or an empty value.',
		tip: 'Empty and invalid values produce undefined. Use step for precision. Keep identifiers such as postal codes as text.',
		icon: Hash,
		api: [
			['bind:value', 'number or undefined', 'optional'],
			['min / max', 'number', 'optional'],
			['step', 'number or any', '1']
		]
	},
	{
		name: 'Pagination',
		title: 'Pagination',
		slug: 'pagination',
		category: 'Navigation',
		summary: 'Navigate pages with compact page ranges.',
		tip: 'Keep the active page in the URL for shareable views. Reset it when a filter changes and retain stable page keys.',
		icon: Ellipsis,
		api: [
			['Root.count', 'total item count', 'required'],
			['Root.perPage', 'number', '1'],
			['Root.bind:page', 'one-based number', '1'],
			['Root.siblingCount', 'number', '1']
		]
	},
	{
		name: 'PasswordInput',
		title: 'Password Input',
		slug: 'password-input',
		category: 'Forms',
		summary: 'Let users inspect an entered password without leaving the field.',
		tip: 'Use current-password or new-password autocomplete. Keep password manager support and allow paste. Never log the bound value.',
		icon: LockKeyhole,
		api: [
			['bind:value', 'string', 'optional'],
			['bind:visible', 'boolean', 'false'],
			['showLabel / hideLabel', 'string', 'Show password / Hide password']
		]
	},
	{
		name: 'PinInput',
		title: 'Pin Input',
		slug: 'pin-input',
		category: 'Forms',
		summary: 'Enter a short code through one paste-friendly input.',
		tip: 'Use inputmode for mobile keyboards and autocomplete for one-time codes. Keep codes as strings to preserve leading zeros.',
		icon: RectangleEllipsis,
		api: [
			['Root.maxlength', 'number', 'required'],
			['Root.bind:value', 'string', 'empty'],
			['Root.onComplete', 'callback', 'optional'],
			['Cell.cell', 'cell data', 'required']
		]
	},
	{
		name: 'Popover',
		title: 'Popover',
		slug: 'popover',
		category: 'Overlays',
		summary: 'Place contextual content beside a trigger.',
		tip: 'Provide a meaningful accessible name for interactive content. Portal out of clipping containers and check that focus returns on Escape.',
		icon: MessageSquare,
		api: [
			['Root.bind:open', 'boolean', 'false'],
			['Content.side', 'top, bottom, left, right', 'bottom'],
			['Content.sideOffset', 'number', '0']
		]
	},
	{
		name: 'Progress',
		title: 'Progress',
		slug: 'progress',
		category: 'Feedback',
		summary: 'Report task completion or an indeterminate operation.',
		tip: 'Omit value when duration is unknown. For measured work, keep the text and native progress element synchronized.',
		icon: LoaderCircle,
		api: [
			['label', 'string', 'required'],
			['value', 'number', 'indeterminate'],
			['max', 'positive number', '100']
		]
	},
	{
		name: 'RadioGroup',
		title: 'Radio Group',
		slug: 'radio-group',
		category: 'Forms',
		summary: 'Choose one value from a visible set.',
		tip: 'Name the group with aria-label or aria-labelledby. Arrow keys move selection. Item text supplies the name for each choice.',
		icon: CircleDot,
		api: [
			['Root.bind:value', 'string', 'optional'],
			['Root.name', 'string', 'optional'],
			['Item.value', 'string', 'required']
		]
	},
	{
		name: 'RangeSlider',
		title: 'Range Slider',
		slug: 'range-slider',
		category: 'Forms',
		summary: 'Select a lower and upper bound on one track.',
		tip: 'Give each thumb a distinct accessible name. Use Tab to move between them and arrows to adjust each bound.',
		icon: SlidersHorizontal,
		api: [
			['bind:value', 'number pair', 'required'],
			['labels', 'string pair', 'required'],
			['min / max', 'number', '0 / 100'],
			['step', 'number or number[]', '1']
		]
	},
	{
		name: 'RatingGroup',
		title: 'Rating Group',
		slug: 'rating-group',
		category: 'Forms',
		summary: 'Collect a keyboard-adjustable score.',
		tip: 'Provide a group label. When enabling half steps, style the partial item state so the displayed score stays accurate.',
		icon: Star,
		api: [
			['Root.bind:value', 'number', '0'],
			['Root.max', 'number', '5'],
			['Root.allowHalf', 'boolean', 'false'],
			['Item.index', 'number', 'required']
		]
	},
	{
		name: 'ScrollArea',
		title: 'Scroll Area',
		slug: 'scroll-area',
		category: 'Layout',
		summary: 'Add custom scrollbars to a native scroll viewport.',
		tip: 'Give the root a bounded height and provide a keyboard-focusable viewport. For thousands of rows use VirtualList.',
		icon: ScrollText,
		api: [
			['Root.type', 'hover, scroll, auto, always', 'hover'],
			['Scrollbar.orientation', 'horizontal, vertical', 'required'],
			['Viewport.children', 'Snippet', 'optional']
		]
	},
	{
		name: 'Separator',
		title: 'Separator',
		slug: 'separator',
		category: 'Layout',
		summary: 'Divide adjacent groups horizontally or vertically.',
		tip: 'Set decorative for visual-only lines. A vertical divider stretches inside a row layout.',
		icon: Minus,
		api: [
			['orientation', 'horizontal, vertical', 'horizontal'],
			['decorative', 'boolean', 'false']
		]
	},
	{
		name: 'Sidebar',
		title: 'Sidebar',
		slug: 'sidebar',
		category: 'Navigation',
		summary: 'A labeled navigation landmark with a collapsible icon rail.',
		tip: 'Use unique URLs and pass the current URL from your router. The compact layout preserves accessible link names. For a modal mobile menu place an expanded Sidebar inside Drawer and close on navigation.',
		icon: PanelLeft,
		api: [
			['items', 'readonly { label, href }[]', 'required'],
			['label', 'string', 'required'],
			['current', 'active URL', 'optional'],
			['collapsible / bind:collapsed', 'boolean', 'true / false'],
			['header / footer', 'Snippet of collapsed', 'optional'],
			['icon / trailing', 'Snippet of item', 'optional'],
			['onNavigate', '(item, event) => void', 'optional'],
			['collapseLabel / expandLabel', 'string', 'English'],
			['onCollapsedChange', 'callback', 'optional']
		]
	},
	{
		name: 'Skeleton',
		title: 'Skeleton',
		slug: 'skeleton',
		category: 'Feedback',
		summary: 'Reserve space while content is loading.',
		tip: 'Place aria-busy on the loading container and provide a separate status. The placeholder stays hidden from assistive technology and respects reduced motion.',
		icon: Rows3,
		api: [
			['width / height', 'CSS length', '100% / 1em'],
			['circle', 'boolean', 'false']
		]
	},
	{
		name: 'Spinner',
		title: 'Spinner',
		slug: 'spinner',
		category: 'Feedback',
		summary: 'Indicate a busy operation with an accessible status.',
		tip: 'Provide a specific label. When another element announces the same state, hide the decorative spinner from assistive technology.',
		icon: Loader,
		api: [
			['label', 'string', 'Loading'],
			['size', 'sm, md, lg', 'md']
		]
	},
	{
		name: 'Stack',
		title: 'Stack',
		slug: 'stack',
		category: 'Layout',
		summary: 'Arrange children with consistent inline or vertical spacing.',
		tip: 'Use wrap for rows of unknown length. Preserve meaningful DOM order across viewport sizes.',
		icon: Layers,
		api: [
			['direction', 'column, row', 'column'],
			['gap', 'CSS length', '0.75rem'],
			['align / justify', 'CSS alignment', 'browser default'],
			['wrap', 'boolean', 'false']
		]
	},
	{
		name: 'TagInput',
		title: 'Tag Input',
		slug: 'tag-input',
		category: 'Forms',
		summary: 'Add distinct tags with Enter or comma and remove them with Backspace.',
		tip: 'Enter commits a trimmed tag outside IME composition. With name each tag becomes a repeated hidden field. Read all entries with FormData.getAll.',
		icon: Tags,
		api: [
			['label', 'string', 'required'],
			['bind:value', 'string[]', 'empty'],
			['name', 'string', 'optional'],
			['limit', 'number', 'unlimited'],
			['pattern', 'HTML pattern for each trimmed tag', 'optional'],
			['minlength', 'minimum length after trimming', 'optional'],
			['minLengthMessage', '(minimum) => string', 'English message'],
			['required / requiredMessage', 'boolean / string', 'false / English'],
			['announce', '(tag, action) => string', 'English'],
			['onValueChange', 'callback', 'optional']
		]
	},
	{
		name: 'Textarea',
		title: 'Textarea',
		slug: 'textarea',
		category: 'Forms',
		summary: 'Collect a multiline response with optional content-based sizing.',
		tip: 'Autosize uses field-sizing where supported and falls back to rows. Pair a character limit with a visible hint.',
		icon: AlignLeft,
		api: [
			['bind:value', 'string', 'optional'],
			['rows', 'number', '4'],
			['autosize', 'boolean', 'false']
		]
	},
	{
		name: 'Toast',
		title: 'Toast',
		slug: 'toast',
		category: 'Feedback',
		summary: 'Queue temporary notifications with optional actions.',
		tip: 'Mount one Toaster at the application root. Trigger notifications from browser events. Keep critical errors visible in the owning form. Powered by svelte-sonner.',
		icon: Bell,
		api: [
			['Toaster.position', 'placement', 'bottom-right'],
			['toast.success', 'message and options', 'function'],
			['toast.dismiss', 'toast ID', 'function']
		]
	},
	{
		name: 'Toggle',
		title: 'Toggle',
		slug: 'toggle',
		category: 'Actions',
		summary: 'Switch an individual action between pressed and released.',
		tip: 'Use a fixed accessible label and let aria-pressed announce the state. For related actions use ToggleGroup.',
		icon: Bold,
		api: [
			['Root.bind:pressed', 'boolean', 'false'],
			['Root.disabled', 'boolean', 'false'],
			['Root.onPressedChange', 'callback', 'optional']
		]
	},
	{
		name: 'ToggleGroup',
		title: 'Toggle Group',
		slug: 'toggle-group',
		category: 'Actions',
		summary: 'Control a set of mutually exclusive or independent toggles.',
		tip: 'A single group can clear selection. Choose RadioGroup when the question permits exactly one answer.',
		icon: Columns3,
		api: [
			['Root.type', 'single, multiple', 'required'],
			['Root.bind:value', 'string or string[]', 'optional'],
			['Item.value', 'string', 'required']
		]
	},
	{
		name: 'Toolbar',
		title: 'Toolbar',
		slug: 'toolbar',
		category: 'Actions',
		summary: 'Navigate a collection of actions with one tab stop and arrow keys.',
		tip: 'Label the toolbar. Keep a logical focus order and use Toolbar.Link for destinations.',
		icon: Wrench,
		api: [
			['Root.orientation', 'horizontal, vertical', 'horizontal'],
			['Root.loop', 'boolean', 'optional'],
			['Button.disabled', 'boolean', 'false']
		]
	},
	{
		name: 'Tooltip',
		title: 'Tooltip',
		slug: 'tooltip',
		category: 'Overlays',
		summary: 'Show a short explanation on hover or keyboard focus.',
		tip: 'The trigger still needs its own accessible name. Escape dismisses the tip. For interactive content use Popover.',
		icon: MessageCircle,
		api: [
			['Provider.delayDuration', 'milliseconds', 'optional'],
			['Root.bind:open', 'boolean', 'false'],
			['Content.sideOffset', 'number', '0']
		]
	},
	{
		name: 'VirtualList',
		title: 'Virtual List',
		slug: 'virtual-list',
		category: 'Data display',
		summary: 'Window large read-only collections with bounded DOM work.',
		tip: 'Rows must have a fixed height. The example exposes list positions for 10,000 items. Avoid focusable children that could unmount during scrolling. Provide pagination for find-in-page or full assistive access.',
		icon: ListOrdered,
		api: [
			['items', 'readonly array', 'required'],
			['itemKey', '(item) => string or number', 'required'],
			['height / rowHeight', 'positive pixels', 'required'],
			['overscan', 'row count', '4'],
			['children', 'Snippet of item and index', 'required'],
			['label', 'string', 'required']
		]
	},
	{
		name: 'VisuallyHidden',
		title: 'Visually Hidden',
		slug: 'visually-hidden',
		category: 'Layout',
		summary: 'Keep descriptive text available to screen readers.',
		tip: 'Use for supplemental context. Keep focusable descendants visible on focus and test the resulting accessible name.',
		icon: EyeOff,
		api: [
			['children', 'Snippet', 'optional'],
			['class', 'ClassValue', 'optional']
		]
	}
];
export type Entry = (typeof catalog)[number];
export const alphabetical = [...catalog].sort((a, b) => a.name.localeCompare(b.name, 'en'));
export const categories = [...new Set(catalog.map((entry) => entry.category))].sort();
export function matches(entry: Entry, term: string) {
	const query = term.trim().toLowerCase();
	return [entry.name, entry.title, entry.category, entry.slug].some((key) =>
		key.toLowerCase().includes(query)
	);
}
