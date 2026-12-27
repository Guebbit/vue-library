// Written by `npm run gen:props`. Do not edit.
/**
 * @module
 * The props of every component, written out so that Vue's compiler can read them in
 * `defineProps<UiButtonProps>()`. They are the same as those of the component itself.
 */
import type { CardBorder, CardWords, ChoiceCardModel, ChoiceCardValue, ChoiceOption, ChoiceOptionGroup, ChoiceSegment, ChoiceTicks, ChoiceValue, Color, ColorTriplet, CssColor, CurrencyPlacement, DateInput, DioramaLayers, Entries, FoilDetail, HeadingLevel, Held, HostTarget, IconPlacement, ImageSource, InputType, InputValue, ItemKey, Listener, MoonPose, Offered, OpeningHoursItem, PanelIframe, RefusedFile, Sent, SentChoiceCard, SentFiles, SentSelect, SentTicks, ShowcaseItems, TicketDetail, TicketPart, TicketRoute, To, Told, UiCardFanItem, UiPanelStripsChoiceItem, UiPanelStripsItem, UiPanelStripsLinkItem, UiPanelStripsPlainItem, UploadItem } from '../index';
import type { HTMLAttributes } from 'vue';

/** What `UiAnimationMapPinPulse` takes beside the native attributes of its root. */
export interface UiAnimationMapPinPulseProps {
    /** How the pin arrives, from the top of the window: `drop` falls, `bounce` falls and bounces once. Unset: it is there at once. With `animate` `hover` or `active` it arrives again each time the motion starts. */
    entrance?: 'drop' | 'bounce';
    /** Unset: the ring pulses without end. `hover`: only while the pointer is over the pin's box, never on a touch screen. `active`: only while `active` is set. `once`: one pulse, then the ring stays still. */
    animate?: 'hover' | 'active' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and still, whatever `animate` says. Unset: normal. */
    disabled?: boolean;
    /** Colour role of the pin and its dot; ring and shadow keep their own colours. Unset: the role of an element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the pin's head. The whole box is 1.8 times as wide and 2.1 times as high. */
        readonly size?: string;
        /** Time of the drop or bounce. One pulse of the ring takes twice as long. */
        readonly duration?: string;
        /** Colour of the pin. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the dot in the middle of the pin. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Opacity of the pin, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the dot, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Colour the ring is made from: it is drawn half way to white. The role does not change it. */
        readonly 'pulse-color'?: ColorTriplet;
        /** Colour of the shadow under the pin, drawn at 0.3. The role does not change it. */
        readonly 'shadow-color'?: ColorTriplet;
    };
}

/** What `UiAnimationRaindropConcentric` takes beside the native attributes of its root. */
export interface UiAnimationRaindropConcentricProps {
    /** How the rings follow each other. `even`, the same as unset: one after the other, at one pace. `irregular`: each ring has its own speed. `drift`: heavier rings, each at its own pace, that end in the role's active colour. */
    pattern?: 'even' | 'irregular' | 'drift';
    /** Colour role of the rings. Unset takes the role of the element around it, else the page's text colour. */
    color?: Color;
    /** Unset: stands still. When the rings run: `hover` while the pointer is over them, never on a touch screen; `active` while `active` is set; `always` without end; `once` a single run, after which no ring is left. A new `key` runs it again. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** The rings stand still and fade. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Diameter a ring is drawn at. A running ring grows from nothing to five times this. */
        readonly size?: string;
        /** Thickness of the line. It grows with the ring, to five times this. In `em` it follows `size`. */
        readonly 'border-size'?: string;
        /** Time one ring takes from the centre to its full size. With `pattern="drift"`, the time of the slowest ring. */
        readonly duration?: string;
        /** Outer margin. It moves the point. */
        readonly margin?: string;
        /** Colour of the rings. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the rings, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the rings while they run. With `pattern="drift"`, the colour they end in. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of that colour, from 0 to 1. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiAnimationRotatingSquares` takes beside the native attributes of its root. */
export interface UiAnimationRotatingSquaresProps {
    /** What is loading, for screen readers: the drawing becomes a progress indicator with this name. Unset or blank: hidden from them, right when a visible text beside it says the same. */
    label?: string;
    /** Unset: turns without end. `hover`: only under the pointer, never on a touch screen. `active`: only while `active` is set. `once`: one full turn, then still. */
    animate?: 'hover' | 'active' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and still, whatever `animate` says. Unset: normal. */
    disabled?: boolean;
    /** Colour role of the frames. Unset: the role of an element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Side of a square. The turning corners reach 21 % further out on every side. Unset: 200px; beside a text 24px to 48px. */
        readonly size?: string;
        /** Thickness of the frame. Unset: 2.5 % of the size, at least 2px. */
        readonly 'border-width'?: string;
        /** Added to the thickness of the frame, inside it. Always with a unit, `0px` too. */
        readonly 'border-gap'?: string;
        /** Corner radius of a square. Always with a unit, `0px` too. */
        readonly 'border-radius'?: string;
        /** Time of one full turn. The next turn goes back. Unset: 2s. */
        readonly duration?: string;
        /** Outer margin: the room for the turning corners. Unset: 21 % of the size. With `0` they cross what stands beside. */
        readonly margin?: string;
        /** Colour of the frames. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the frames, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Inside of a frame, a whole colour: the one of the ground behind it. `transparent` gives solid squares. A variable that holds three numbers goes in `rgb()`: `rgb(var(--surface))`. Unset: the page's surface colour. */
        readonly 'main-background'?: CssColor;
    };
}

/** What `UiAnimationScrollDownArrow` takes beside the native attributes of its root. */
export interface UiAnimationScrollDownArrowProps {
    /** Address of the next section, such as `#content`. Unset, and without `to`: a plain box, only decoration. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Accessible name of the link, written as `aria-label`. Needed when the slot has no words; beside words it is what is read, so repeat them in it. Unset: the words are the name. Not written on a plain box. */
    label?: string;
    /** Unset: falls without end, in the resting colour. `always` is faster and in the active colour. `hover` stands still until pointer or keyboard focus, `active` until `active`, `once` runs one loop. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and still; a link cannot be reached or followed. Unset: off. */
    disabled?: boolean;
    /** Colour role of the chevrons; the words keep the page's text colour. Unset: the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of a chevron; its thickness and its fall follow it. Unset: `2em`. */
        readonly size?: string;
        /** Time of one loop at rest. Unset: `3s`. */
        readonly 'animation-duration'?: string;
        /** Time of one loop while engaged. Unset: `1.5s`. */
        readonly 'active-animation-duration'?: string;
        /** Time of the colour change, not of the loop. Unset: the page's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Chevrons. Unset: the role's colour, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Chevrons while engaged. Unset: the role's active colour, then the resting colour. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the resting colour. Unset: `1`. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the engaged colour. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Outer margin. Unset: the page's `--margin`, then none. */
        readonly margin?: string;
        /** Space around words and chevrons, inside the link. Unset: the page's `--padding`, then none. */
        readonly padding?: string;
        /** Corner of the box and of the focus ring. Unset: the page's `--border-radius`, then none. */
        readonly 'border-radius'?: string;
        /** Border width. Seen only with a `border-style` of your own. Unset: the page's `--border-width`, then `0`. */
        readonly 'border-width'?: string;
        /** Colour of that border. Unset: the resting colour, then the page's `--border-color`, then the text colour. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that border. Unset: the opacity of the resting colour, then `1`. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiAnimationScrollDownMouse` takes beside the native attributes of its root. */
export interface UiAnimationScrollDownMouseProps {
    /** Address of the next section, such as `#content`. Unset, and without `to`: a plain box, only decoration. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Accessible name of the link, written as `aria-label`. A link needs one. Unset: no name is written. Not written on a plain box. */
    label?: string;
    /** Unset: stands still. `hover` also answers to keyboard focus, `active` waits for `active`, `once` runs one loop. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** An arrow under the mouse. Unset: none. */
    chevron?: boolean;
    /** One character that falls in place of the dot, such as `↓`. A longer text leaves the outline. Unset or empty: the dot. It is not a name. */
    glyph?: string;
    /** Faded and still; a link cannot be reached or followed. Unset: off. */
    disabled?: boolean;
    /** Colour role. Unset: the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Height of the mouse; everything else follows it. Unset: `50px`. */
        readonly size?: string;
        /** Time of one loop. Unset: `1.5s`. */
        readonly duration?: string;
        /** Outline, dot and chevron. Unset: the role's colour, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Outline, dot and chevron while engaged. Unset: the role's active colour, then the resting colour. */
        readonly 'active-main-color'?: ColorTriplet;
        /** The outline alone, at rest and engaged. Unset: the two colours above. */
        readonly 'outline-color'?: ColorTriplet;
        /** Opacity of the resting colour. Unset: `1`. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the engaged colour. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Outer margin. Unset: the page's `--margin`, then none. */
        readonly margin?: string;
        /** Space around the mouse, inside the link. Unset: the page's `--padding`, then none. */
        readonly padding?: string;
        /** Corner of the focus ring. Unset: it follows the outline. */
        readonly 'border-radius'?: string;
    };
}

/** What `UiAnimationStatusCircle` takes beside the native attributes of its root. */
export interface UiAnimationStatusCircleProps {
    /** `outlined` is a hollow dot without a halo, for "offline" or "nobody": a sign that does not need colour. Unset: the full dot, `filled`. */
    variant?: 'filled' | 'outlined';
    /** Unset: stands still. `hover`: pulses while the pointer is on the dot itself, never on a touch screen. `active`: only while `active` is set. `always`: without end. `once`: one pulse, then it keeps the engaged colour. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and still, whatever `animate` says. Unset: normal. */
    disabled?: boolean;
    /** Colour role of the dot and its halo. Unset: the role of an element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Time of one pulse. */
        readonly duration?: string;
        /** Opacity of the halo at rest, from 0 to 1. */
        readonly opacity?: number | `var(--${string})`;
        /** Colour of the dot and of its halo. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the dot and of its halo while it pulses, and after `once`. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the dot, from 0 to 1. The halo does not follow it. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the dot while it pulses, and after `once`, from 0 to 1. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiAnimationTrapezoid` takes beside the native attributes of its root. */
export interface UiAnimationTrapezoidProps {
    /** A fill, or only a line. Unset: `filled`. */
    variant?: 'filled' | 'outlined';
    /** The shape reacts by itself, also in a disabled element. `hover`: only while the pointer is on a free part of the shape, never on keyboard focus. `active` needs `active`. Unset, the usual case: it follows the element that holds it and has `animationTrapezoidHostClass`. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Stays at rest, also when the element that holds it moves the other shapes. */
    disabled?: boolean;
    /** Colour role of this shape alone. Unset: the role of the element that holds it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Opacity of the whole shape, from 0 to 1. */
        readonly opacity?: number | `var(--${string})`;
        /** Distance of the tilt, a length. A larger one bends the shape less: on a tall element take about a fifth of its height. Unset: `10px`, twice that on a phone. */
        readonly perspective?: string;
        /** Tilt. A negative angle turns the shape upside down. Unset: `2deg`. */
        readonly 'transform-rotate'?: string;
        /** Size, `1` is as large as the element that holds it. */
        readonly 'transform-scale'?: number | `var(--${string})`;
        /** Distance from the top of the element that holds it. Unset: `5%`. */
        readonly 'position-top'?: string;
        /** Distance from the left of the element that holds it. Unset: `0`. */
        readonly 'position-left'?: string;
        /** Line width of an outlined shape. Unset: `2px`. */
        readonly 'border-size'?: string;
        /** Corner radius. Unset: `6px`. */
        readonly 'border-radius'?: string;
        /** Tilt while engaged. It does not follow `transform-rotate`: set both. */
        readonly 'active-transform-rotate'?: string;
        /** Size while engaged. Unset: `1.04`, whatever `transform-scale` is. */
        readonly 'active-transform-scale'?: number | `var(--${string})`;
        /** Distance from the top while engaged. It does not follow `position-top`: set both. */
        readonly 'active-position-top'?: string;
        /** Distance from the left while engaged. It does not follow `position-left`: set both. */
        readonly 'active-position-left'?: string;
        /** Line width while engaged. It does not follow `border-size`: set both. */
        readonly 'active-border-size'?: string;
        /** Time of the change. Unset: the theme's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Fill, or the line of an outlined shape. In an element with a role set `active-main-color` too, or the role's engaged colour takes its place. */
        readonly 'main-color'?: ColorTriplet;
        /** Fill or line while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the fill or line, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill or line while engaged. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiBlockquote` takes beside the native attributes of a quotation. */
export interface UiBlockquoteProps {
    /** A border on one side, or on a list of sides. Left and right are those of the screen. Unset draws none. */
    border?: 'left' | 'right' | 'top' | 'bottom' | readonly ('left' | 'right' | 'top' | 'bottom')[];
    /** Which quote marks are drawn: the opening one at the left, the closing one at the right, or both. Unset draws none. */
    quotes?: 'left' | 'right' | 'both';
    /** `sides` puts the marks at mid-height, `center` above and below the text, which it centres. Use it with `quotes`. Unset: at the first and the last line. */
    quotePlacement?: 'sides' | 'center';
    /** Who said it, in a `<cite>` under the text. The slot `cite` wins. Unset draws no cite. */
    cite?: string;
    /** Where the cite stands. Unset: at the start of the line. */
    citeAlign?: 'right' | 'center';
    /** Draws the cite as a badge, without the dash. */
    citeTag?: boolean;
    /** Address of the source, written as the native `cite` attribute. Browsers do not show it: for a visible link use the slot `cite`. Unset writes none. */
    citeUrl?: string;
    /** When the block fills with its colour: on hover and keyboard focus, while `active`, or always. It needs a `color` to be seen. Unset: never. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role of cite, marks, badge, borders and fill. Unset takes the role around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the borders drawn by `border`. */
        readonly 'border-size'?: string;
        /** Padding. A quote mark widens its own side to 3em, `quotePlacement="center"` the top and the bottom. */
        readonly padding?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Duration of the colour change. */
        readonly duration?: string;
        /** Colour of cite, quote marks, badge and borders. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of that colour, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Text of the badge. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill when engaged. Unset: the main colour. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text, cite and quote marks when engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Corner radius. */
        readonly 'border-radius'?: string;
        /** Border width of the sides that `border` does not name. */
        readonly 'border-width'?: string;
        /** Border colour. It wins over the colour role. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border colour, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiButton` takes beside the native attributes of a button or a link. */
export interface UiButtonProps {
    /** Fill and border. Unset draws the filled button. `outlined` and `plain` write in the role colour: on a light page prefer `tonal`. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'plain' | 'transparent';
    /** Size. Unset is the medium size, `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. Unset keeps css-ui's small corner. In a group set the corner on the group. */
    shape?: 'rounded' | 'circular' | 'pill';
    /** Shadow: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it never reacts. */
    animate?: 'hover' | 'active' | 'always';
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** As wide as it is tall, for one icon. Needs `label`. */
    iconOnly?: boolean;
    /** A small button in the page's own case, for a tag or a filter. The icon gets its own box. */
    chip?: boolean;
    /** Icon above the text. */
    column?: boolean;
    /** The whole width of its container. */
    block?: boolean;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. A tonal or a grouped button shows it at once. For a toggle use `pressed`. */
    active?: boolean;
    /** Makes it a toggle and writes `aria-pressed`. Seen on a tonal button and with `animate="active"`. Unset: a plain button. Not for links. */
    pressed?: boolean;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** Cannot be used. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** Working: a ring in place of the content, `aria-busy="true"`, and it cannot be used. The label stays its name. */
    loading?: boolean;
    /** The accessible name, for a button without words. Unset: the text is the name. */
    label?: string;
    /** Makes it a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Unset is `button`, so in a form write `submit`. Not used on a link. */
    type?: 'button' | 'submit' | 'reset';
    /** What the button is worth in a `UiButtonGroup`; elsewhere the native `value`. Unset in a group: a plain action. */
    value?: ChoiceValue;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner radius. Wins over `shape`. For buttons in a group set it on the group. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** How many times the padding stands above and below the label. Wins over `size`. */
        readonly 'scale-y'?: number | `var(--${string})`;
        /** How many times the padding stands at the sides. Wins over `size`. */
        readonly 'scale-x'?: number | `var(--${string})`;
        /** Border width of a button that is not outlined. */
        readonly 'border-width'?: string;
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        readonly edge?: string;
        /** Border colour, of an outlined button too. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Border width of `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** Share of the role colour in the fill of a tonal button while engaged or selected: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Fill; the text colour of outlined and plain. */
        readonly 'main-color'?: ColorTriplet;
        /** Text and icon on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text and icon while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** The padding of a chip: its sizes derive from it. */
        readonly 'chip-padding'?: string;
        /** Corner radius of a chip with `shape="pill"`. */
        readonly 'chip-rounded-border-radius'?: string;
        /** Turn of a chip's icon: `'10deg'`. */
        readonly 'chip-icon-rotate'?: string;
        /** Scale of a chip's icon. */
        readonly 'chip-icon-scale'?: number | `var(--${string})`;
        /** Shift of a chip's icon on x: `'2px'`. */
        readonly 'chip-icon-slide-x'?: string;
        /** Shift of a chip's icon on y. */
        readonly 'chip-icon-slide-y'?: string;
        /** Turn of a chip's icon while engaged. */
        readonly 'chip-icon-active-rotate'?: string;
        /** Scale of a chip's icon while engaged. */
        readonly 'chip-icon-active-scale'?: number | `var(--${string})`;
        /** Shift of a chip's icon on x while engaged. */
        readonly 'chip-icon-active-slide-x'?: string;
        /** Shift of a chip's icon on y while engaged. */
        readonly 'chip-icon-active-slide-y'?: string;
    };
}

/** What `UiButtonCyberpunk` takes beside the native attributes of a button or a link. */
export interface UiButtonCyberpunkProps {
    /** The second word, about as long as the label: the glitch turns the label into it. Needs `animate`. Unset or blank: the label stays. */
    flickerText?: string;
    /** `sm` is as tall as a `UiButton`, for use inside a page. Unset is `md`, the size for a hero. */
    size?: 'sm' | 'md';
    /** When it glitches: `hover`, once, under the pointer and on keyboard focus; `active`, once, when it becomes active; `always`, in a loop. Unset: never. */
    animate?: 'hover' | 'active' | 'always';
    /** Colour role. Unset takes the page's text colour as the fill, and its surface as the text. */
    color?: Color;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. For a toggle use `pressed`. */
    active?: boolean;
    /** Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"`. Unset: a plain button. Not for links. */
    pressed?: boolean;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** Cannot be used. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** The accessible name. Unset: the text of the slot. Needed with `flickerText` when a component draws that text. */
    label?: string;
    /** Makes it a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Unset is `button`, so in a form write `submit`. Not used on a link. */
    type?: 'button' | 'submit' | 'reset';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Time of one round of the glitch. */
        readonly duration?: string;
        /** Rounds of the glitch: `'3'`, or `'infinite'` for a loop. `animate="always"` loops by itself. */
        readonly 'iteration-count'?: string;
        /** Space between the edge and the label. */
        readonly padding?: string;
        /** Least width, where there is room for it. */
        readonly 'min-width'?: string;
        /** Size of the label. */
        readonly 'font-size'?: string;
        /** Width of the strip. */
        readonly 'strip-width'?: string;
        /** The cut corner, measured along the diagonal. */
        readonly cut?: string;
        /** Corner radius. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Border width. On a link nothing is drawn. */
        readonly 'border-width'?: string;
        /** Fill. */
        readonly 'main-color'?: ColorTriplet;
        /** Text. Set it when you set the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Second colour: the strip, and the edge and text shadow of the glitch. Unset: the fill, darker. */
        readonly 'border-color'?: ColorTriplet;
        /** The strip while engaged, and the edge of the second word. */
        readonly 'active-border-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the second colour, when you set one. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the engaged strip, when you set its colour. */
        readonly 'active-border-color-opacity'?: number | `var(--${string})`;
        /** The slice at rest: nothing. A `clip-path` shape, as the next five. */
        readonly 'slice-0'?: string;
        /** The first slice the glitch shows. */
        readonly 'slice-1'?: string;
        /** The second slice. */
        readonly 'slice-2'?: string;
        /** The third slice. */
        readonly 'slice-3'?: string;
        /** The fourth slice. */
        readonly 'slice-4'?: string;
        /** The fifth slice. */
        readonly 'slice-5'?: string;
    };
}

/** The props of `UiButtonExpressive` that follow no rule. */
export interface UiButtonExpressiveSharedProps {
    /** Fill and border. Unset draws the filled button. There is no `tonal` here. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** Corners. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'circular' | 'pill';
    /** Shadow: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** A solid drop below the button, in its own colour made darker: give the button a `color`. Drawn in place of `elevation`. Unset: no drop. */
    solid?: boolean;
    /** Doors only: when they open. It takes the place of `animate`, which only tilts them. `doors-vertical` differs from `doors` only when they open. Unset: they never open. */
    openOn?: 'hover' | 'active' | 'always';
    /** The two colours of the effect swapped, so that it is seen on a filled button. */
    invert?: boolean;
    /** What makes it react: hover and keyboard focus, being active, or always. An effect and `pushDown` show only with it. Unset: it never reacts. */
    animate?: 'hover' | 'active' | 'always';
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** As wide as it is tall, for one icon. Needs `label`. */
    iconOnly?: boolean;
    /** A small button in the page's own case, for a tag or a filter. The icon gets its own box. */
    chip?: boolean;
    /** Icon above the text. */
    column?: boolean;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. `openOn="active"` answers to it too. For a toggle use `pressed`. */
    active?: boolean;
    /** Makes it a toggle and writes `aria-pressed`. Seen with `animate="active"` or `openOn="active"`. Unset: a plain button. Not for links. */
    pressed?: boolean;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** Cannot be used. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** The accessible name, for a button without words. Unset: the text is the name. */
    label?: string;
    /** Makes it a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Unset is `button`, so in a form write `submit`. Not used on a link. */
    type?: 'button' | 'submit' | 'reset';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner radius. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Height of the solid drop, and how far `pushDown` moves the button. */
        readonly 'elevation-height'?: string;
        /** Colour of the solid drop, a whole CSS colour, the same at rest and engaged. Unset: the fill, darker. */
        readonly 'solid-color'?: CssColor;
        /** Time of every change, the effect too. */
        readonly duration?: string;
        /** How many times the padding stands above and below the label. Wins over `size`. */
        readonly 'scale-y'?: number | `var(--${string})`;
        /** How many times the padding stands at the sides. Wins over `size`. */
        readonly 'scale-x'?: number | `var(--${string})`;
        /** Border width of a button that is not outlined. */
        readonly 'border-width'?: string;
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        readonly edge?: string;
        /** Border colour, of an outlined button too, at rest and engaged. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Border width of `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** Fill; the text colour of outlined and plain. The effect takes it too when there is no active colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Text and icon on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged, and the colour of the effect. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text and icon while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Time of a rollup, doors or mirror alone. */
        readonly 'rollup-duration'?: string;
        /** Padding of a rollup button without a `size`. */
        readonly 'rollup-padding'?: string;
        /** Colour of the sweep, doors or reflection alone. */
        readonly 'rollup-main-color'?: ColorTriplet;
        /** The same while engaged. */
        readonly 'rollup-active-main-color'?: ColorTriplet;
        /** Colour of the text over the doors and over an inverted sweep. */
        readonly 'rollup-on-main-color'?: ColorTriplet;
        /** The same while engaged. */
        readonly 'rollup-active-on-main-color'?: ColorTriplet;
        /** Opacity of the sweep, doors or reflection. */
        readonly 'rollup-main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. */
        readonly 'rollup-active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text over the doors and over an inverted sweep. */
        readonly 'rollup-on-main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. */
        readonly 'rollup-active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Sweep on a filled button whose role has an active colour, a whole CSS colour. */
        readonly 'rollup-sweep'?: CssColor;
        /** Sweep on a filled button whose role has no active colour, a whole CSS colour. Unset: the fill, darker. */
        readonly 'rollup-shade'?: CssColor;
        /** Slant of the two slanted sweeps, an angle: `'-45deg'`. */
        readonly 'rollup-skew'?: string;
        /** How far outside the button a slanted sweep starts and ends: `'-20px'`. */
        readonly 'rollup-skew-distance'?: string;
        /** Slant of the two doors, an angle: `'15deg'`. */
        readonly 'rollup-tilt'?: string;
        /** Strength of the reflection of `effect="mirror"`. */
        readonly 'rollup-opacity'?: number | `var(--${string})`;
        /** The same while engaged. */
        readonly 'rollup-active-opacity'?: number | `var(--${string})`;
        /** Angle of the reflection: `'35deg'`. */
        readonly 'rollup-rotation'?: string;
        /** The same while engaged. */
        readonly 'rollup-active-rotation'?: string;
        /** Height at which the reflection lies: `'-70%'`. */
        readonly 'rollup-position-top'?: string;
        /** The same while engaged. */
        readonly 'rollup-active-position-top'?: string;
        /** Time of a popup alone. */
        readonly 'popup-duration'?: string;
        /** Padding of a popup button without a `size`. */
        readonly 'popup-padding'?: string;
        /** Border width of an outlined popup button. */
        readonly 'popup-border-width'?: string;
        /** Colour of the popup alone. */
        readonly 'popup-main-color'?: ColorTriplet;
        /** The same while engaged. */
        readonly 'popup-active-main-color'?: ColorTriplet;
        /** Colour of the text of an inverted popup. */
        readonly 'popup-on-main-color'?: ColorTriplet;
        /** The same while engaged. */
        readonly 'popup-active-on-main-color'?: ColorTriplet;
        /** Opacity of the popup. */
        readonly 'popup-main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. */
        readonly 'popup-active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text of an inverted popup. */
        readonly 'popup-on-main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. */
        readonly 'popup-active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Wait before the bounce of `effect="popup-bounce"`. */
        readonly 'popup-delay'?: string;
        /** Easing of `effect="popup-slide"`. */
        readonly 'popup-slide-easing'?: string;
        /** The padding of a chip: its sizes derive from it. */
        readonly 'chip-padding'?: string;
        /** Corner radius of a chip with `shape="pill"`. */
        readonly 'chip-rounded-border-radius'?: string;
        /** Turn of a chip's icon: `'10deg'`. */
        readonly 'chip-icon-rotate'?: string;
        /** Scale of a chip's icon. */
        readonly 'chip-icon-scale'?: number | `var(--${string})`;
        /** Shift of a chip's icon on x: `'2px'`. */
        readonly 'chip-icon-slide-x'?: string;
        /** Shift of a chip's icon on y. */
        readonly 'chip-icon-slide-y'?: string;
        /** Turn of a chip's icon while engaged. */
        readonly 'chip-icon-active-rotate'?: string;
        /** Scale of a chip's icon while engaged. */
        readonly 'chip-icon-active-scale'?: number | `var(--${string})`;
        /** Shift of a chip's icon on x while engaged. */
        readonly 'chip-icon-active-slide-x'?: string;
        /** Shift of a chip's icon on y while engaged. */
        readonly 'chip-icon-active-slide-y'?: string;
    };
}
/** What `UiButtonExpressive` takes beside the native attributes of a button or a link. */
export type UiButtonExpressiveProps = UiButtonExpressiveSharedProps & (
    | {
          /** Size. Unset is the medium size, `md`. Not `xs` together with `effect`: the area to tap would be too small. */
          size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
          /** While engaged the button moves down. Needs `animate`; not together with `effect`. Unset: it stays in place. */
          pushDown?: boolean;
          /** What crosses the button while it is engaged. The side in a rollup's name is where it comes from; `rollup` alone comes from below. Needs `animate`, or `openOn` for the doors. Unset: no effect. */
          effect?: undefined;
      }
    | {
          /** Size. Unset is the medium size, `md`. Not `xs` together with `effect`: the area to tap would be too small. */
          size?: 'sm' | 'md' | 'lg' | 'xl';
          /** While engaged the button moves down. Needs `animate`; not together with `effect`. Unset: it stays in place. */
          pushDown?: false;
          /** What crosses the button while it is engaged. The side in a rollup's name is where it comes from; `rollup` alone comes from below. Needs `animate`, or `openOn` for the doors. Unset: no effect. */
          effect?: 'rollup' | 'rollup-top' | 'rollup-right' | 'rollup-left' | 'rollup-top-left' | 'rollup-bottom-right' | 'doors' | 'doors-vertical' | 'mirror' | 'popup-horizontal' | 'popup-vertical' | 'popup-explosion' | 'popup-fill' | 'popup-drop' | 'popup-bounce' | 'popup-slide';
      }
);

/** The props of `UiButtonGroup`. `T` is the type of its buttons' `value`. */
export interface UiButtonGroupProps<T extends ChoiceValue = ChoiceValue, TMultiple extends boolean | undefined = false> {
    /** The accessible name of the group. Leave it out only where `aria-labelledby` gives the name. */
    label: string;
    /** The `value` of the pressed button, a list with `multiple`. `null`: none. Unset: the group keeps it itself. */
    modelValue?: Held<T, TMultiple>;
    /** Several buttons can be pressed; the value is a list. */
    multiple?: TMultiple;
    /** Fill and border of its buttons. A button's own wins. Unset: each button's own. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'plain' | 'transparent';
    /** Size of its buttons. A button's own wins. Unset: each button's own. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** What makes its buttons react. A button's own wins. Unset: each button's own. */
    animate?: 'hover' | 'active' | 'always';
    /** Disables every button. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. Here only the corner of the whole group. */
    vars?: {
        /** Corner of the whole group. */
        readonly 'border-radius'?: string;
    };
    /** The new value after a press; with `multiple` a new list. */
    'onUpdate:modelValue'?: Listener<Sent<T, TMultiple>, undefined, TMultiple>;
}

/** What `UiButtonIconFocus` takes beside the native attributes of a button or a link. */
export interface UiButtonIconFocusProps {
    /** Fill and border. Unset draws the filled button. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** Size of text, icon and padding. Unset is the medium size, `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. `circular` draws a pill here. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'circular' | 'pill';
    /** Shadow: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** The icon before or after the label: `start` for a "back" beside a "next". Unset is `end`. Right-to-left pages mirror it. */
    iconPlacement?: 'start' | 'end';
    /** A small button in the page's own case and weight. */
    chip?: boolean;
    /** When the label slides out and the icon grows: on hover and keyboard focus, while the button is active, or always. Unset: never. */
    animate?: 'hover' | 'active' | 'always';
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. The label is then out of sight. For a toggle use `pressed`. */
    active?: boolean;
    /** Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"`. Unset: a plain button. Not for links. */
    pressed?: boolean;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** Cannot be used. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** The accessible name, in place of the label's text. Start it with that text. */
    label?: string;
    /** Makes it a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Unset is `button`, so in a form write `submit`. Not used on a link. */
    type?: 'button' | 'submit' | 'reset';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding. Every size derives from it. */
        readonly padding?: string;
        /** Corner radius. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change, the slide and the growth too. */
        readonly duration?: string;
        /** How many times the padding stands above and below the label. Wins over `size`. */
        readonly 'scale-y'?: number | `var(--${string})`;
        /** How many times the padding stands at the two sides of the label. Wins over `size`. */
        readonly 'scale-x'?: number | `var(--${string})`;
        /** Border width of a button that is not outlined. */
        readonly 'border-width'?: string;
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        readonly edge?: string;
        /** Border colour, of an outlined button too. Without a main colour, on a filled button also the line before the icon. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Width of the border of an outlined button, and of the line before the icon. */
        readonly 'outlined-border-width'?: string;
        /** Fill; the text colour of outlined and plain. */
        readonly 'main-color'?: ColorTriplet;
        /** Text and icon on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text and icon while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** The padding of a chip: its sizes derive from it. */
        readonly 'chip-padding'?: string;
        /** Corner radius of a chip with `shape="pill"`. */
        readonly 'chip-rounded-border-radius'?: string;
    };
}

/** What `UiButtonNeon` takes beside the native attributes of a button or a link. */
export interface UiButtonNeonProps {
    /** Border and text. Unset is the neon button: text and lines in the colour, no fill. `outlined` adds a border, `plain` looks as unset, `transparent` keeps the text in the colour of its surroundings. */
    variant?: 'outlined' | 'plain' | 'transparent';
    /** Size. Unset is the medium size, `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. With any of the three no line runs: a still frame is the whole drawing. Unset keeps css-ui's small corner, with the lines. */
    shape?: 'rounded' | 'circular' | 'pill';
    /** Shadow. Unset casts none, `elevated` casts one. `flat` only takes away the shadow of an engaged `outlined` button. */
    elevation?: 'flat' | 'elevated';
    /** While engaged it lights the page around it. Needs `animate`. Made for a dark page. */
    glow?: boolean;
    /** The lines rest as a frame and run only while the button is engaged. Unset: they never stop. */
    calm?: boolean;
    /** When it is engaged: on hover and keyboard focus, while it is active, or always. Unset: it never reacts, but the lines run all the same, unless `calm`. */
    animate?: 'hover' | 'active' | 'always';
    /** Colour role of the text and the lines, for a dark page only. Unset takes the text colour of the page. */
    color?: Color;
    /** As wide as it is tall, for one icon. Needs `label`. */
    iconOnly?: boolean;
    /** Icon above the text. */
    column?: boolean;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. For a toggle use `pressed`. */
    active?: boolean;
    /** Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"`. Unset: a plain button. Not for links. */
    pressed?: boolean;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** Cannot be used, and the lines rest. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** The accessible name, for a button without words. Unset: the text is the name. */
    label?: string;
    /** Makes it a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Unset is `button`, so in a form write `submit`. Not used on a link. */
    type?: 'button' | 'submit' | 'reset';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Time the four lines take to go once round the button. Unset: `1.2s`. */
        readonly 'animation-duration'?: string;
        /** The same time while the button is engaged. Unset: `0.6s`. */
        readonly 'active-animation-duration'?: string;
        /** Padding. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner radius. Wins over `shape`. A radius set here does not stop the lines, only `shape` does. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of the change of colour. */
        readonly duration?: string;
        /** How many times the padding stands above and below the label. Wins over `size`. */
        readonly 'scale-y'?: number | `var(--${string})`;
        /** How many times the padding stands at the sides. Wins over `size`. */
        readonly 'scale-x'?: number | `var(--${string})`;
        /** Border width of a button that is not outlined: it draws a solid line. */
        readonly 'border-width'?: string;
        /** Taken off the padding: give it the width of the border and the button stays as tall. With a unit: `0px`, not `0`. */
        readonly edge?: string;
        /** Border colour, of an outlined button too. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Border width of `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** Colour of the text and the lines. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the text, the lines and the tint while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the text and the lines. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text and the lines while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiButtonParallelogram` takes beside the native attributes of a button or a link. */
export interface UiButtonParallelogramProps {
    /** When the shape tilts to the other side and takes the second colour: on hover and keyboard focus, while it is active, or always. Unset: it does not move. */
    animate?: 'hover' | 'active' | 'always';
    /** When the two ends of the shape differ in colour from its middle: the same three words, on their own or beside `animate`. With a `color`, that role needs an active colour, or nothing shows. Unset: one colour. */
    ends?: 'hover' | 'active' | 'always';
    /** Colour role of the shape. The label keeps the colour of the text around it. Unset: a light tint of that text colour. */
    color?: Color;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. `ends="active"` answers to it too. For a toggle use `pressed`. */
    active?: boolean;
    /** Makes it a toggle and writes `aria-pressed`. Seen only with `animate="active"` or `ends="active"`. Unset: a plain button. Not for links. */
    pressed?: boolean;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** Cannot be used. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** The accessible name, for a button without words. Unset: the text is the name. */
    label?: string;
    /** Makes it a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** Unset is `button`, so in a form write `submit`. Not used on a link. */
    type?: 'button' | 'submit' | 'reset';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Slant of the shape at rest, an angle: `'10deg'`. */
        readonly tilt?: string;
        /** Slant of the shape while engaged. Needs `animate`. */
        readonly 'active-tilt'?: string;
        /** Space above and below the label. The sides take four times this value, the coloured ends two and a half. */
        readonly padding?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Colour of the shape. Its opacity has a variable of its own. */
        readonly 'main-color'?: ColorTriplet;
        /** Second colour: of the shape while engaged, or of the ends when only they react. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the colour, from 0 to 1, before css-ui halves it. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. On the shape it works only with a colour. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCard` takes beside the native attributes of its root. */
export interface UiCardProps {
    /** Fill and border. Unset: filled with the role, or with the page's surface. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent' | 'tonal';
    /** Depth. Unset: css-ui's shadow. */
    elevation?: 'flat' | 'elevated';
    /** Large corners, on the pictures too. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** Blurs what is behind the card. Only seen with `outlined`, `plain` or `transparent`. */
    blurred?: boolean;
    /** A line on one side or on all, always, while `active`, or on hover and keyboard focus. Give a list for several sides. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role. Unset: the page's surface and text. A button inside needs a role of its own, or it is lost on the card. */
    color?: Color;
    /** When the card answers: on hover and keyboard focus, while `active`, or always. Unset: it stays still. */
    animate?: 'hover' | 'active' | 'always';
    /** The engaged card moves down instead of rising. Needs `animate`. */
    pushDown?: boolean;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Borders with `when: 'active'` answer to it too. */
    active?: boolean;
    /** The card does not react. A link card loses its link; on any other card, links and buttons inside still work. */
    disabled?: boolean;
    /** Tag of the card. Ignored when the card is a link. */
    as?: 'div' | 'article' | 'section' | 'li';
    /** Makes the whole card one link. Put no other link or button in it. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** The heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** A quiet line under the title, never a heading. The slot `subtitle` wins. Unset: none. */
    subtitle?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** Where the title stands. `header`: in the row on top, with the subtitle inside the heading. It writes no class. Unset: in the content. */
    titlePlacement?: 'content' | 'header';
    /** A picture above or beside the text; `alt` is required. Unset: none. */
    image?: ImageSource;
    /** A picture behind the text: add `overlay`, or the text may not be readable. Unset: none. */
    background?: ImageSource;
    /** A second picture, shown over `image` or `background` while the card is engaged. Needs `animate`. Unset: none. */
    activeImage?: ImageSource;
    /** The picture grows a little while the card is engaged. Needs `animate`. */
    mediaZoom?: boolean;
    /** A dark layer over `background`, with white text on it. */
    overlay?: boolean;
    /** How the sections lie. `media-left` and `media-right` put the picture beside the text. Unset: one under the other. Beside a picture, a header or footer that comes later draws the content anew: a slot that always holds something avoids it. */
    direction?: 'column' | 'row' | 'row-reverse' | 'media-left' | 'media-right';
    /** Where the slot `alert` stands. Unset: css-ui gives the slot no place. */
    alert?: 'top' | 'bottom' | 'left' | 'right';
    /** Centres the alert in its column. */
    alertCentered?: boolean;
    /** Where the slot `actions` stands. It writes no class. Unset: in the footer. */
    actionsPlacement?: 'content' | 'header' | 'footer';
    /** Where the actions stand in their row. In the header it moves the title too. Unset: at the start. */
    actionsAlign?: 'start' | 'center' | 'end';
    /** Stacks what is in the slot `corner`. */
    cornerColumn?: boolean;
    /** Attributes for the content section, `class` and `style` included. Unset: none. */
    contentAttrs?: HTMLAttributes;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Share of the role in the fill of `tonal`: a percentage, `12%`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged: `24%`. */
        readonly 'active-tonal-opacity'?: string;
        /** Padding at the card's edge. Half of it lies between two sections. */
        readonly padding?: string;
        /** Corner radius. The pictures follow. */
        readonly 'border-radius'?: string;
        /** Corner radius of the pictures, and of the first and last section. Set it too when `border-radius` has several values. */
        readonly 'image-border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Shape of a picture: a ratio (`3 / 1`) on a bare picture, a percentage (`33%`) on one in a box. */
        readonly 'image-aspect-ratio'?: string;
        /** Height of a divider. */
        readonly 'divider-height'?: string;
        /** Font size of the alert, which sizes its icon. */
        readonly 'alert-size'?: string;
        /** Time of every transition. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Opacity of the dark layer, from 0 to 1. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-overlay-opacity'?: number | `var(--${string})`;
        /** Fill and border; the title of an outlined or plain card. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Title and subtitle. */
        readonly 'title-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Icons. */
        readonly 'icon-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-icon-color'?: ColorTriplet;
        /** Colour of a divider. Unset: no line is seen. */
        readonly 'divider-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-divider-color'?: ColorTriplet;
        /** Fill of the header. */
        readonly 'header-color'?: ColorTriplet;
        /** Text of the header. */
        readonly 'on-header-color'?: ColorTriplet;
        /** Fill of the header while engaged. Unset: the resting colour. */
        readonly 'active-header-color'?: ColorTriplet;
        /** Text of the header while engaged. Unset: the resting colour. */
        readonly 'active-on-header-color'?: ColorTriplet;
        /** Fill of the footer. */
        readonly 'footer-color'?: ColorTriplet;
        /** Text of the footer. */
        readonly 'on-footer-color'?: ColorTriplet;
        /** Fill of the footer while engaged. Unset: the resting colour. */
        readonly 'active-footer-color'?: ColorTriplet;
        /** Text of the footer while engaged. Unset: the resting colour. */
        readonly 'active-on-footer-color'?: ColorTriplet;
        /** The dark layer. Unset: black. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Text on the dark layer. Unset: white. */
        readonly 'on-overlay-color'?: ColorTriplet;
        /** The dark layer while engaged. Unset: the resting colour. */
        readonly 'active-overlay-color'?: ColorTriplet;
        /** Text on the dark layer while engaged. Unset: the resting colour. */
        readonly 'active-on-overlay-color'?: ColorTriplet;
        /** Opacity of `main-color`, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-main-color`, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `border-color`, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `title-color`, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `icon-color`, from 0 to 1. */
        readonly 'icon-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-icon-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-icon-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `divider-color`, from 0 to 1. */
        readonly 'divider-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-divider-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-divider-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `header-color`, from 0 to 1. */
        readonly 'header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-header-color`, from 0 to 1. */
        readonly 'on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `footer-color`, from 0 to 1. */
        readonly 'footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-footer-color`, from 0 to 1. */
        readonly 'on-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `overlay-color`, from 0 to 1. */
        readonly 'overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-overlay-color`, from 0 to 1. */
        readonly 'on-overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-overlay-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardBook` takes beside the native attributes of its root. */
export interface UiCardBookProps {
    /** The title: a heading on the cover, and the text down the spine. Keep it short: a long one runs over the other texts of the cover and is cut on the spine. */
    title: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** A shorter title for the spine. An empty text leaves the spine without one. Unset: `title`. */
    spineTitle?: string;
    /** Small text at the top of the cover: the author, the volume. The slot `overline` wins. Unset: none. */
    overline?: string;
    /** The picture of the cover. It gives the book its size, unless the book has a width of its own. Give `alt: ''` when the title says enough. Unset: the slot `media` must hold a picture or a video. */
    image?: ImageSource;
    /** The picture of the spine, cropped to fill it. Its `alt` is never read out. Unset: `image`; without that either, the spine has no picture. */
    spineImage?: ImageSource;
    /** Colour role. The book paints nothing with it by itself: tint it with `overlay-color` in `vars`. Unset: no role. */
    color?: Color;
    /** When the book turns further: on hover and keyboard focus, while `active`, or always. Unset: it keeps its resting pose. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** The book does not turn. As a link it also cannot be followed or reached with Tab. */
    disabled?: boolean;
    /** Tag of the book. Ignored when the book is a link. */
    as?: 'div' | 'article';
    /** Makes the whole book one link. Put no other link or button in it. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Angle the book is turned by at rest. */
        readonly tilt?: string;
        /** Angle while engaged. It does not follow `tilt`: set both. */
        readonly 'active-tilt'?: string;
        /** How far the book moves to the right and towards the reader. Keep it in step with `tilt`. */
        readonly 'tilt-transform'?: string;
        /** The same while engaged. It is also the room kept above and below the book. */
        readonly 'active-tilt-transform'?: string;
        /** Width of the spine. */
        readonly 'spine-width'?: string;
        /** Shape of the cover, for example `2 / 3`. Only for an image. Unset: the picture's own. */
        readonly 'image-aspect-ratio'?: string;
        /** Space around each text of cover and spine. */
        readonly padding?: string;
        /** Time of every transition. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Opacity of the layer over both pictures, from 0 to 1. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-overlay-opacity'?: number | `var(--${string})`;
        /** Colour of the layer over both pictures. `var(--main-color)` tints the book with the role in `color`. Unset: black. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Colour of texts and icons on that layer. With a tint of the role: `var(--on-main-color)`. Unset: white. */
        readonly 'on-overlay-color'?: ColorTriplet;
        /** Heading on the cover. */
        readonly 'title-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Icon of the spine. */
        readonly 'icon-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-icon-color'?: ColorTriplet;
        /** Fill behind the overline and behind the spine's title. */
        readonly 'header-color'?: ColorTriplet;
        /** Overline and the spine's title. */
        readonly 'on-header-color'?: ColorTriplet;
        /** The same fill while engaged. Unset: the resting colour. */
        readonly 'active-header-color'?: ColorTriplet;
        /** The same texts while engaged. Unset: the resting colour. */
        readonly 'active-on-header-color'?: ColorTriplet;
        /** Fill behind the footer and behind the icon of the spine. */
        readonly 'footer-color'?: ColorTriplet;
        /** Text of the footer. */
        readonly 'on-footer-color'?: ColorTriplet;
        /** Fill of the footer while engaged. Unset: the resting colour. */
        readonly 'active-footer-color'?: ColorTriplet;
        /** Text of the footer while engaged. Unset: the resting colour. */
        readonly 'active-on-footer-color'?: ColorTriplet;
        /** The dark layer while engaged. Unset: the resting colour. */
        readonly 'active-overlay-color'?: ColorTriplet;
        /** Text on the dark layer while engaged. Unset: the resting colour. */
        readonly 'active-on-overlay-color'?: ColorTriplet;
        /** Opacity of `title-color`, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `icon-color`, from 0 to 1. */
        readonly 'icon-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-icon-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-icon-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `header-color`, from 0 to 1. */
        readonly 'header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-header-color`, from 0 to 1. */
        readonly 'on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `footer-color`, from 0 to 1. */
        readonly 'footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-footer-color`, from 0 to 1. */
        readonly 'on-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `overlay-color`, from 0 to 1. */
        readonly 'overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-overlay-color`, from 0 to 1. */
        readonly 'on-overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-overlay-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardCalendar` takes beside the native attributes of its root. */
export interface UiCardCalendarProps {
    /** The date. A day such as `'2030-12-31'` is the same day everywhere; an instant is shown in `timeZone`. One that cannot be read draws an empty card and warns. `null` or `undefined`: it is still loading, an empty card without a warning. */
    date: DateInput | null | undefined;
    /** Language of the names, such as `it`. Unset: `en`. */
    locale?: string;
    /** Time zone in which an instant is shown, such as `Europe/Rome`. It never moves a plain day. Unset: `UTC`. */
    timeZone?: string;
    /** Leaves out the head with month and year: a small date badge. The slot `head` is not drawn either. Writes no class. */
    hideHead?: boolean;
    /** Short names of month and weekday: `Aug`, `Thu`. Writes no class. */
    short?: boolean;
    /** Draws hours and minutes, 24 hours, under the day. Needs a `date` with a time. Writes no class. */
    showTime?: boolean;
    /** Draws the time small and dimmed. Does nothing without `showTime`. Writes no class. */
    mutedTime?: boolean;
    /** Colour role of the head; body and clips are tints of it. Unset turns the page round: its text colour as fill, its surface as text. */
    color?: Color;
    /** When it rises and takes the engaged colours: on hover and keyboard focus, while `active`, or always. Unset: it never reacts. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** No reaction. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding of the body. The head has three times it at the sides. */
        readonly padding?: string;
        /** Corner of the card. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Fill of the head. Body and clips are tints of it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text of the head. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill of the head while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text of the head while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the head's fill, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the head's text, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the head's fill while engaged. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the head's text while engaged. Unset: the resting one. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Fill of the body, in place of the tint. Any CSS colour. */
        readonly 'body-color'?: CssColor;
        /** Text of the body. Any CSS colour. */
        readonly 'on-body-color'?: CssColor;
        /** The two clips. Any CSS colour. */
        readonly 'clip-color'?: CssColor;
        /** Fill of the body while engaged. Unset: `body-color` if you set it, else the tint of the engaged head. */
        readonly 'active-body-color'?: CssColor;
        /** The two clips while engaged. Unset: `clip-color` if you set it, else the tint of the engaged head. */
        readonly 'active-clip-color'?: CssColor;
    };
}

/** The props of `UiCardChooseOption`. `T` is the type of the value. */
export interface UiCardChooseOptionProps<T extends ChoiceValue = ChoiceValue, TMultiple extends boolean | undefined = false> {
    /** The `value` of the chosen option, a list with `multiple`. `null`: none. Unset: the card keeps it itself. */
    modelValue?: Held<T, TMultiple>;
    /** The options, or groups of them: each group is a list with its `label` above. Do not mix the two. Give every option its own `value`. */
    options: readonly ChoiceOption<Offered<T>>[] | readonly ChoiceOptionGroup<Offered<T>>[];
    /** Several options can be chosen; the value is a list. */
    multiple?: TMultiple;
    /** The heading. The slot `title` wins over it. Unset: no heading. */
    title?: string;
    /** A quiet line under the title, never a heading. The slot `subtitle` wins over it. Unset: not drawn. */
    subtitle?: string;
    /** Level of the title, 1 to 6. The names of the options are one level below it, also without a title. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** The name of an option's button for a screen reader. Keep the option's `label` in it. Unset is English: `Choose Express`. */
    itemLabel?: ((option: ChoiceOption<Offered<T>>) => string);
    /** How the options lie. `grid`: boxes beside each other. Unset: rows. */
    layout?: 'list' | 'grid';
    /** No option can be chosen, and all are dimmed. The card does not react. */
    disabled?: boolean;
    /** `outlined`: a line and no shadow. `plain`: neither. Unset: no fill, with a shadow. */
    variant?: 'outlined' | 'plain';
    /** Depth. Unset: css-ui's shadow. */
    elevation?: 'flat' | 'elevated';
    /** Large corners. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** Blurs what is behind the card. Use it with `variant`: only then the text gets a ground of its own. */
    blurred?: boolean;
    /** A line on one side or on all, always, while `active`, or on hover. Give a list for several sides. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role of the title and of chosen options. Unset: the page's text colour. */
    color?: Color;
    /** When the title takes the engaged colour and the shadow grows: on hover and keyboard focus, while `active`, or always. The rows answer in any case. Unset: never. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Borders with `when: 'active'` answer to it too. It chooses no option. */
    active?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Icon box of an option that is not chosen, whatever the role. */
        readonly 'inactive-color'?: ColorTriplet;
        /** Icon in that box. */
        readonly 'inactive-on-color'?: ColorTriplet;
        /** Tint of a row under the pointer or with the keyboard focus, from 0 to 1. */
        readonly 'hover-opacity'?: number | `var(--${string})`;
        /** Tint of a chosen row, from 0 to 1. */
        readonly 'selected-opacity'?: number | `var(--${string})`;
        /** Opacity of a row that cannot be chosen, from 0 to 1. */
        readonly 'disabled-opacity'?: number | `var(--${string})`;
        /** Title, its line and the border. */
        readonly 'main-color'?: ColorTriplet;
        /** Icon of a chosen option, when `active-on-main-color` is unset. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Box and mark of a chosen option, tints of the rows, title of an engaged card. Unset: `main-color`. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Icon of a chosen option. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the title's line and of the border, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the icon of a chosen option, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of box and mark of a chosen option. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of its icon. Unset: the resting one. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Title, subtitle and group labels. Unset: the title has the role, the others the page's text. */
        readonly 'title-color'?: ColorTriplet;
        /** The same while engaged. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Opacity of these texts, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Its opacity, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Corner radius of the card and of its rows. */
        readonly 'border-radius'?: string;
        /** Corner radius of the card with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Size of the icon box. The icon is half of it. */
        readonly 'icon-size'?: string;
        /** Padding of the card. */
        readonly padding?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of the change of the card's shadow and border. The rows follow the theme's `--duration`. */
        readonly duration?: string;
    };
    /** The value after a press; with `multiple` a new list, the newest last. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
}

/** What `UiCardCountdown` takes beside the native attributes of its root. */
export interface UiCardCountdownProps {
    /** What the time runs to: `Sale ends in`. The accessible name of the group, not drawn. Leave it out only where `aria-labelledby` gives the name. */
    label: string;
    /** The end. `'2030-12-31'` is the start of that day in `timeZone`. Unset or `null`: dashes and no timer, for a date that is still loading or for units of your own. */
    until?: DateInput | null;
    /** The units shown, always from large to small. A unit left out goes into the next smaller one. The smallest is rounded up. Unset: all four. */
    units?: readonly ('days' | 'hours' | 'minutes' | 'seconds')[];
    /** The words under the numbers. Unset, each on its own: `Days`, `Hours`, `Minutes`, `Seconds`. */
    labels?: Partial<Record<'days' | 'hours' | 'minutes' | 'seconds', string>>;
    /** Language of the digits, never of the words. Unset: `en`. */
    locale?: string;
    /** Zone of an `until` without an offset. Unset: `UTC`. */
    timeZone?: string;
    /** Fill and border. `plain` reacts only with a `color`. Put on each unit it draws, not on units in the slot. Unset: filled. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** Blurs what is behind each unit it draws, not units in the slot. Only seen with `outlined`, `plain` or `transparent`. */
    blurred?: boolean;
    /** Depth of each unit it draws, not of units in the slot. Unset: css-ui's shadow. */
    elevation?: 'flat' | 'elevated';
    /** Large corners on each unit it draws, not on units in the slot. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** A line on one side or on all, always, while `active`, or on hover. Give a list for several sides. Put on each unit it draws, not on units in the slot. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role of each unit it draws, not of units in the slot. Unset: the role of an element around it, else the page's surface. */
    color?: Color;
    /** When each unit it draws reacts, not units in the slot: on hover, while `active`, or always. Unset: they stay still. */
    animate?: 'active' | 'hover' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Borders with `when: 'active'` answer to it too. Put on each unit it draws, not on units in the slot. */
    active?: boolean;
    /** The units it draws do not react. Only a look: the time goes on. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. Put on each unit it draws, not on units in the slot. */
    vars?: {
        /** Least width of a unit, so that all units are equal. `0`: the width of the content. */
        readonly 'min-width'?: string;
        /** Padding at the card's edge. */
        readonly padding?: string;
        /** Corner radius. */
        readonly 'border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Time of every transition. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Fill and border; the number of an outlined or plain unit. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of `main-color`, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-main-color`, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `border-color`, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
    /** A shown number changed. Also sent for the first numbers after mount. */
    onTick?: ((_time: Partial<Record<'days' | 'hours' | 'minutes' | 'seconds', number>>) => any);
    /** The end is reached: once for each `until`, after the last `tick`. Also sent when `until` is already past at mount. */
    onFinish?: (() => any);
}

/** What `UiCardCountdownUnit` takes beside the native attributes of its root. */
export interface UiCardCountdownUnitProps {
    /** Which unit it is. It gives the machine-readable duration and the word. */
    unit: 'days' | 'hours' | 'minutes' | 'seconds';
    /** The number: whole, 0 or more. At least two digits are drawn. Unset: two dashes. */
    value?: number;
    /** The word under the number. Unset: the English name of `unit`. */
    label?: string;
    /** Language of the digits. Unset: `en`. */
    locale?: string;
    /** Fill and border. `plain` reacts only with a `color`. Unset: filled. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** Blurs what is behind. Only seen with `outlined`, `plain` or `transparent`. */
    blurred?: boolean;
    /** Depth. Unset: css-ui's shadow. */
    elevation?: 'flat' | 'elevated';
    /** Large corners. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** A line on one side or on all, always, while `active`, or on hover. Give a list for several sides. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role. Unset: the role of an element around it, else the page's surface. */
    color?: Color;
    /** When it reacts: on hover, while `active`, or always. Unset: it stays still. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Borders with `when: 'active'` answer to it too. */
    active?: boolean;
    /** It does not react. Only a look. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Least width of a unit, so that all units are equal. `0`: the width of the content. */
        readonly 'min-width'?: string;
        /** Padding at the card's edge. */
        readonly padding?: string;
        /** Corner radius. */
        readonly 'border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Time of every transition. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Fill and border; the number of an outlined or plain unit. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of `main-color`, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-main-color`, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `border-color`, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** The props of `UiCardCredit` that follow no rule. */
export interface UiCardCreditSharedProps {
    /** The holder's name, on the front in capitals and on the back as the signature. `''` draws nothing. */
    holder: string;
    /** Draws the whole number. Unset: the last four digits, and the others are not in the page's HTML. */
    showNumber?: boolean;
    /** Shows the back; `v-model:flipped`. With `as="button"` a press changes it. `false` does not stop `animate`. Unset: only `animate` turns the card. */
    flipped?: boolean;
    /** When the card turns by itself: on hover and keyboard focus, or `always` turned. Unset: it does not. */
    animate?: 'hover' | 'always';
    /** Accessible name, all a screen reader hears of the card. Unset or blank: `Credit card ending in 8210`, `Credit card`, or `Card of` and the address. */
    label?: string;
    /** The small words printed on the card, each on its own. Unset: English. */
    labels?: Partial<CardWords>;
    /** A shadow under both sides. Unset: none. */
    elevation?: 'elevated';
    /** Colour role of the card and its texts. Unset: the page's text colour. */
    color?: Color;
    /** Tag of the card. Ignored when it is a link. */
    as?: 'div' | 'button';
    /** Makes the card a link. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`. Unset: not marked. */
    current?: boolean;
    /** The card does not turn, and a link or button does nothing. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Time the card takes to turn over. */
        readonly duration?: string;
        /** Corner radius. Unset: it follows the card's size; a length such as `22px` is fixed. */
        readonly 'border-radius'?: string;
        /** Colour of the wave on the front. Unset: the card's text colour. */
        readonly 'wave-color'?: ColorTriplet;
        /** Opacity of the wave, from 0 to 1. */
        readonly 'wave-opacity'?: number | `var(--${string})`;
        /** Colour of the chip. */
        readonly 'chip-color'?: ColorTriplet;
        /** Colour of the chip's lines. */
        readonly 'chip-on-color'?: ColorTriplet;
        /** Colour of the card. Unset: the role, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the texts, and of a logo with no fill of its own. Unset: the role's, then the page's surface. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Outer margin. */
        readonly margin?: string;
    };
    /** The other side was asked for: a press on `as="button"` while `flipped` is set. */
    'onUpdate:flipped'?: ((_flipped: boolean) => any);
}
/** What `UiCardCredit` takes beside the native attributes of its root. */
export type UiCardCreditProps = UiCardCreditSharedProps & (
    | {
          /** `email` draws an address in place of number and date, and no security code. Unset: `card`. */
          mode?: 'card';
          /** Card number. Required unless `mode="email"`. Only digits are grouped in fours, anything else keeps its own spacing: `3782 822463 10005`. `''` draws nothing. */
          number: string;
          /** Expiry date, drawn as given: `10/25`. Required unless `mode="email"`. `''` draws nothing. */
          expiration: string;
          /** Address, only with `mode="email"` and required there. */
          email?: undefined;
      }
    | {
          /** `email` draws an address in place of number and date, and no security code. Unset: `card`. */
          mode: 'email';
          /** Card number. Required unless `mode="email"`. Only digits are grouped in fours, anything else keeps its own spacing: `3782 822463 10005`. `''` draws nothing. */
          number?: undefined;
          /** Expiry date, drawn as given: `10/25`. Required unless `mode="email"`. `''` draws nothing. */
          expiration?: undefined;
          /** Address, only with `mode="email"` and required there. */
          email: string;
      }
);

/** What `UiCardDiorama` takes beside the native attributes of its root. */
export interface UiCardDioramaProps {
    /** The pictures of the scene, two to five, the farthest first. `depth` sets how many steps a picture stands behind the frame: `0` does not move, a larger number moves more, a negative one stands in front. Without it: from the order. The slot `layers` wins. */
    layers?: DioramaLayers;
    /** Small text above the title: the place, the date, the kind. Unset: not drawn. */
    overline?: string;
    /** The title. The slot `title` wins. Unset: not drawn. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. No effect on a link card, whose title is no heading. */
    headingLevel?: HeadingLevel;
    /** Turned to the other side. */
    reverse?: boolean;
    /** An upright window, 3 to 4. Without it 4 to 3, lying. */
    portrait?: boolean;
    /** Engaged, the card sways from side to side and does not turn to face you. It moves only with `animate`. */
    drift?: boolean;
    /** Colour role of the frame. Unset: a light tone of the page. */
    color?: Color;
    /** When the card is engaged: on hover and keyboard focus, while `active`, always, or `once` for one sway there and back, only with `drift`. Unset: it stays turned. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** The card does not react. A link card loses its link; on any other card links inside still work. */
    disabled?: boolean;
    /** Tag of the card. Ignored when it is a link. */
    as?: 'article' | 'div';
    /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Length of one step of depth. `7cqi` is 7 % of the card's width; `0px` makes the scene flat. */
        readonly 'depth-step'?: string;
        /** Angle of the card at rest, around its upright axis. Under about `20deg` the text stays easy to read. */
        readonly turn?: string;
        /** Angle its top leans back at rest. */
        readonly lean?: string;
        /** Distance of the eye. Smaller is stronger. */
        readonly perspective?: string;
        /** Time the card takes to turn. */
        readonly duration?: string;
        /** Time of one sway of `drift`, from one side to the other. */
        readonly 'drift-duration'?: string;
        /** Width to height of the card: `4 / 3`. Wins over `portrait`. */
        readonly ratio?: string;
        /** Width of the frame. No frame is `0px`, with the unit: a bare `0` also loses the round corners. */
        readonly 'frame-width'?: string;
        /** Thickness of the frame: its inner side shows while the card is turned. */
        readonly 'frame-depth'?: string;
        /** Corner radius of the card. */
        readonly 'border-radius'?: string;
        /** Padding of the texts. */
        readonly padding?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Colour of the ground under the texts. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Opacity of that ground. Under `0.7` white text is no longer sure to be read on a light picture. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Colour of the texts. */
        readonly 'on-overlay-color'?: ColorTriplet;
        /** Colour of the frame. Unset: the role, then a light tone of the page. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the engaged frame. Unset: the role's, then the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
    };
}

/** What `UiCardEventLite` takes beside the native attributes of its root. */
export interface UiCardEventLiteProps {
    /** The day of the event. Drawn as day, short month and year. A screen reader gets the whole date, with the time if it holds one. One that cannot be read is not drawn, and warns. `null` or `undefined`: it is still loading, no date and no warning. */
    date: DateInput | null | undefined;
    /** Language of the date, such as `it`. Unset: `en`. */
    locale?: string;
    /** Time zone in which an instant is shown, such as `Europe/Rome`. It never moves a plain day. Unset: `UTC`. */
    timeZone?: string;
    /** The words read aloud in place of the whole date, for an event of several days or a date drawn by the slot `date`: `14 to 16 August 2030`. Unset: the whole date. */
    dateLabel?: string;
    /** Draws day and month only. The year is still read aloud. Writes no class. */
    hideYear?: boolean;
    /** The name of the event, drawn as a heading. The slot `title` wins. Give one of the two. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** The picture, cropped to a square. `alt` is required: `''` when it only decorates. The slot `media` wins. Unset: no picture. */
    image?: ImageSource;
    /** Takes the fill away and draws a line: always, only while `active`, or on hover and on keyboard focus of the card itself. Unset: a filled card without a line. */
    outline?: 'always' | 'active' | 'hover';
    /** The phone layout at any width: the parts one above the other. Without it css-ui uses it by itself in a window of 600px or less. */
    stacked?: boolean;
    /** Colour role of the fill, or of the line with `outline`. Buttons inside take it too: on a filled card give them their own, such as `surface`. Unset: the page's surface and text. */
    color?: Color;
    /** When the card takes the engaged colours and a deeper shadow: on hover and keyboard focus, while `active`, or always. Unset: never. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. `outline="active"` answers to it too. */
    active?: boolean;
    /** The card does not react; it does not fade. A link card loses its link. On any other card, links and buttons inside still work. */
    disabled?: boolean;
    /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Smallest height of the card, and so the size of the picture. In the phone layout: the height of the picture. */
        readonly height?: string;
        /** Padding, and the gap between the parts; two thirds of it between two rows. Always with a unit: `0px`, not `0`. */
        readonly padding?: string;
        /** Corner radius of the card. */
        readonly 'border-radius'?: string;
        /** Width of the line. Only with `outline`. */
        readonly 'border-width'?: string;
        /** Time of every change of colour and shadow. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Fill, or the line with `outline`. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill or line while engaged. Unset: the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. Unset: the resting one. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill and of the line, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill and of the line while engaged. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. Unset: the resting one. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** The line of `outline`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that line, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardEventLong` takes beside the native attributes of its root. */
export interface UiCardEventLongProps {
    /** The day of the event. Drawn as day, short month, year and short weekday. A screen reader gets the whole date, with the time if it holds one. One that cannot be read is not drawn, and warns. `null` or `undefined`: it is still loading, no date and no warning. */
    date: DateInput | null | undefined;
    /** Language of the date, such as `it`. Unset: `en`. */
    locale?: string;
    /** Time zone in which an instant is shown, such as `Europe/Rome`. It never moves a plain day. Unset: `UTC`. */
    timeZone?: string;
    /** The words read aloud in place of the whole date, for an event of several days or a date drawn by the slot `date`: `14 to 16 August 2030`. Unset: the whole date. */
    dateLabel?: string;
    /** The name of the event, drawn as a heading. The slot `title` wins. Give one of the two. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** A quiet line under the title, never a heading. Unset: none. */
    subtitle?: string;
    /** The picture beside the date; it covers its square. `alt` is required: `''` when it only decorates. The slot `media` wins. Unset: no picture. */
    image?: ImageSource;
    /** `tonal`: the card on the page's surface, the date on a tint of the role. Unset: filled with the role, or with the page's surface. */
    variant?: 'filled' | 'tonal';
    /** Colour role. It also reaches the buttons inside: give them their own, or `variant="transparent"`. Unset: the page's surface and text. */
    color?: Color;
    /** Date and picture on top, the text under them, at any width. Without it only where the card itself is narrower than 700px. */
    stacked?: boolean;
    /** Where the buttons stand in their row. Unset: at the start. */
    actionsAlign?: 'start' | 'end';
    /** When the card takes the engaged colours: on hover and keyboard focus, while `active`, or always. Unset: it does not react. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** The card does not react. A link card loses its link; on any other card, links and buttons inside still work. */
    disabled?: boolean;
    /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Smallest height of the card, and the width of date and picture. Unset: `200px`. */
        readonly height?: string;
        /** Padding of the text; the gaps follow it. Unset: `16px`. */
        readonly padding?: string;
        /** Corner of the card. Unset: `6px`. */
        readonly 'border-radius'?: string;
        /** Time of the colour change. Unset: the page's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Outer margin. Unset: the page's `--margin`, then none. */
        readonly margin?: string;
        /** Border width. Set `border-color` with it: the border's own colour is that of the fill. Unset: the page's `--border-width`, then `0`. */
        readonly 'border-width'?: string;
        /** Border. Unset: the fill's own colour, then the page's `--border-color`. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Fill. Set `on-main-color` with it. Unset: the role, then the page's surface. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. Unset: the role's, then the page's text colour. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. Unset: the role's active colour, then the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. Unset: the role's active one, then the resting one. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Fill of the date. Set `on-date-color` with it. Unset: none; with `tonal`, a tint of the role. */
        readonly 'date-color'?: ColorTriplet;
        /** Text of the date. Unset: the text colour of the card. */
        readonly 'on-date-color'?: ColorTriplet;
        /** Title and subtitle. Unset: the text colour of the card. */
        readonly 'title-color'?: ColorTriplet;
        /** Icons. Unset: the colour of the link around the icon. */
        readonly 'icon-color'?: ColorTriplet;
        /** Fill of the date while engaged. Unset: the resting one; with `tonal`, a stronger tint. */
        readonly 'active-date-color'?: ColorTriplet;
        /** Text of the date while engaged. Unset: the resting one. */
        readonly 'active-on-date-color'?: ColorTriplet;
        /** Title and subtitle while engaged. Unset: the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Icons while engaged. Unset: the resting colour. */
        readonly 'active-icon-color'?: ColorTriplet;
        /** Opacity of `main-color`, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-main-color`, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `date-color`, from 0 to 1. */
        readonly 'date-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-date-color`, from 0 to 1. */
        readonly 'on-date-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `title-color`, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `icon-color`, from 0 to 1. */
        readonly 'icon-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-date-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-date-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-date-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-date-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-icon-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-icon-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardEventMinimal` takes beside the native attributes of its root. */
export interface UiCardEventMinimalProps {
    /** The day of the event. Drawn as day, short weekday and short month. A screen reader gets the whole date, with the time if it holds one. One that cannot be read is not drawn, and warns. `null` or `undefined`: it is still loading, no date and no warning. */
    date: DateInput | null | undefined;
    /** Language of the date, such as `it`. Unset: `en`. */
    locale?: string;
    /** Time zone in which an instant is shown, such as `Europe/Rome`. It never moves a plain day. Unset: `UTC`. */
    timeZone?: string;
    /** The words read aloud in place of the whole date, for an event of several days or a date drawn by the slot `date`: `14 to 16 August 2030`. Unset: the whole date. */
    dateLabel?: string;
    /** The name of the event, drawn as a heading. The slot `title` wins. Give one of the two. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** Colour role: fill and text. It also reaches a button inside, which is then lost on the card: give the button its own, such as `surface`. Unset: no fill, the page's text colour. */
    color?: Color;
    /** When the line below the card shows: always, while `active`, or on hover and keyboard focus. The fill stays. An engaged card (see `animate`) always shows it, so `active` and `hover` are for a card without `animate`. Unset: only while engaged. */
    line?: 'always' | 'active' | 'hover';
    /** Date, title and actions one above the other, centred, at any width. Without it one row, which wraps when the card has no room. */
    stacked?: boolean;
    /** When the card answers, with the role's active colour and the line below: on hover and keyboard focus, while `active`, or always. Unset: it does not react. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. `line="active"` answers to it too. */
    active?: boolean;
    /** The card does not react; it is not dimmed. A link card loses its link; on any other card, a button inside still works. */
    disabled?: boolean;
    /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding above and below. Twice it at the sides and between the parts. Unset: `8px`. */
        readonly padding?: string;
        /** Width of the line below the card. The room for it is always there. Unset: `2px`. */
        readonly 'border-width'?: string;
        /** Corner of the card. Unset: the page's `--border-radius`, then none. */
        readonly 'border-radius'?: string;
        /** Outer margin. Unset: the page's `--margin`, then none. */
        readonly margin?: string;
        /** Time of the colour change. Unset: the page's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Fill. Set `on-main-color` with it. Unset: the role, then no fill. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. Unset: the role's, then the page's text colour. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. Unset: the role's active colour, then the resting fill. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. Unset: the role's active one, then the resting one. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. Unset: the resting one. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the line. It does not make the line show: see `line`. Unset: the card's text colour. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the line, from 0 to 1. Only together with `border-color`. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** The props of `UiCardFan`. `T` is the type of its items. */
export interface UiCardFanProps<T extends UiCardFanItem = UiCardFanItem> {
    /** The cards, first to last: three to seven look best. */
    items: readonly T[];
    /** Name of the list for screen readers. Unset: it has none, so give one. */
    label?: string;
    /** A pile that opens when the pointer or the keyboard is in it. Not seen on touch and in a narrow fan. */
    closed?: boolean;
    /** No card rises and the links of the cards are off; a closed deck lies open. The covered parts cannot be read then. In the slot `item` pass it on to your card. */
    disabled?: boolean;
    /** Colour role of the built-in faces. Unset: the page's surface and text. */
    color?: Color;
    /** The key of an item, for lists that change their order. Unset: its place in the list. */
    itemKey?: ItemKey<T, UiCardFanItem, T>;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of a card. On a phone a card is narrower, so that the next one shows its edge. */
        readonly 'card-width'?: string;
        /** Least height of a card. All cards are as tall as the tallest. */
        readonly 'card-min-height'?: string;
        /** Turn between two neighbours: `'5deg'`. Negative turns the arc upside down. */
        readonly angle?: string;
        /** Share of a card that lies under the next one, from 0 to 1. More when the fan is short of room. */
        readonly overlap?: number | `var(--${string})`;
        /** How far a card rises. With a unit: `0px`, not `0`. */
        readonly rise?: string;
        /** How far the neighbours of the risen card move aside. With a unit: `0px`, not `0`. */
        readonly room?: string;
        /** How much more those neighbours turn: `'2deg'`. */
        readonly lean?: string;
        /** Space between two cards of the row, on touch and in a narrow fan. */
        readonly gap?: string;
        /** Degrees of hue between two faces that have a colour. `0`: all the same. */
        readonly 'hue-step'?: number | `var(--${string})`;
        /** Corner radius of the face. One length: with several values the picture loses its corners. */
        readonly 'border-radius'?: string;
        /** Padding of the face. With a unit: `0px`, not `0`. */
        readonly padding?: string;
        /** Time of the rise. */
        readonly duration?: string;
        /** Fill of the face. Each card turns it by `hue-step`. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text of the face. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill of the risen face, the same for every card. Unset: the colour's own engaged one, else no change. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text of the risen face. Unset: as above. */
        readonly 'active-on-main-color'?: ColorTriplet;
    };
}

/** What `UiCardFanCard` takes beside the native attributes of its root. */
export interface UiCardFanCardProps {
    /** The title. Unset: not drawn. */
    title?: string;
    /** Smaller text under the title. Unset: not drawn. */
    text?: string;
    /** Picture at the top, from edge to edge; `alt` is required. The slot `media` wins. Unset: no picture. */
    image?: ImageSource;
    /** Tag of the card. Ignored when it is a link. */
    as?: 'div' | 'article';
    /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** This card is the open page: writes `aria-current="page"`. Unset follows the router with `to`; `false` never marks it. */
    current?: boolean;
    /** Turns the link off. Give it the slot's `disabled`. On a card that is no link it does nothing. */
    disabled?: boolean;
}

/** What `UiCardFoil` takes beside the native attributes of its root. */
export interface UiCardFoilProps {
    /** The number, at the start of the top plate. Unset: not drawn; without `rarity` too there is no top plate. */
    number?: string;
    /** The rarity, at the end of the top plate. Unset: not drawn. */
    rarity?: string;
    /** The picture, cropped to fit; `alt` is required. The slot `media` wins. Unset: no picture. */
    image?: ImageSource;
    /** The title, drawn as a heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** A short text under the title. Unset: not drawn. */
    text?: string;
    /** A few facts in a row, each a label and its value. Unset or empty: not drawn. */
    details?: readonly FoilDetail[];
    /** The foil: soft `bands`, fine upright `lines`, or `cracked` like broken glass. Unset: `bands`. */
    pattern?: 'bands' | 'lines' | 'cracked';
    /** One metal in place of the rainbow, with any pattern: the role's colour, silver without a role, or your own with the variable `metal-color`. */
    metal?: boolean;
    /** Foil on the frame and the emblem only: the picture stays as it is. */
    frameOnly?: boolean;
    /** Colour role of the card and its plates. Unset: the page's surface and text. */
    color?: Color;
    /** When the card tilts and shines: on hover and keyboard focus, while `active`, or always. Unset: it stays still. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** The card does not react; at rest it looks the same. A link card loses its link; on any other card links and buttons inside still work. */
    disabled?: boolean;
    /** Tag of the card. Ignored when it is a link. */
    as?: 'div' | 'article';
    /** Makes the whole card one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the card, never more than its container. `100%` fills a grid cell. Unset: `280px`. */
        readonly width?: string;
        /** Width of the frame. Half of it lies between two parts. Always with a unit: `0px`, not `0`. */
        readonly padding?: string;
        /** Corner radius of the card, one value. The parts follow it. */
        readonly 'border-radius'?: string;
        /** Shape of the picture's place: `4 / 3`. */
        readonly 'image-aspect-ratio'?: string;
        /** Diameter of the emblem. The sign in it grows too. */
        readonly 'emblem-size'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of the tilt and of the light. The way back takes two thirds of it. */
        readonly duration?: string;
        /** Angle of the engaged card. `0deg`: it only rises a little and shines. */
        readonly tilt?: string;
        /** Strength of the foil at rest, from 0 to 1. */
        readonly 'foil-opacity'?: number | `var(--${string})`;
        /** The same while engaged. */
        readonly 'active-foil-opacity'?: number | `var(--${string})`;
        /** Share of that strength over the picture, from 0 to 1. It wins over `frameOnly`: use one of the two. */
        readonly 'image-foil'?: number | `var(--${string})`;
        /** A picture, `url('/wings.svg')`: the photo has foil only where this one is painted. Give an address from the root (`/…`) or a whole one. */
        readonly mask?: string;
        /** Colour of the foil with `metal`. Unset: the role, then the page's text colour. */
        readonly 'metal-color'?: ColorTriplet;
        /** Colour of the card and its plates. Unset: the role, then the page's surface. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the texts. Set it with `main-color`. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of the engaged card. Unset: the role's, then the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the texts while engaged. Unset: the role's, then the resting one. */
        readonly 'active-on-main-color'?: ColorTriplet;
    };
}

/** What `UiCardGlow` takes beside the native attributes of its root. */
export interface UiCardGlowProps {
    /** Where the light is. `edge`: one colour on the edge. `spectrum`: every hue, from the role's own and around. `backlit`: none on the edge, a soft one behind the card. Unset looks like `edge`. */
    glow?: 'edge' | 'spectrum' | 'backlit';
    /** Holds the light where it is; the ring still opens. Use it to let people stop the motion. Without it the light moves whenever `animate` is set. */
    paused?: boolean;
    /** A short label with a point of light: over the title, or beside the icon when the slot `icon` is used. The slot `overline` wins. Unset: none. */
    overline?: string;
    /** The heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** A quiet line under the title, never a heading. The slot `subtitle` wins. Unset: none. */
    subtitle?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** The picture at the top; `alt` is required. The slot `media` wins. Unset: none. */
    image?: ImageSource;
    /** Round corners, which the light follows. Unset: css-ui's soft ones. */
    shape?: 'rounded';
    /** `flat`: no shadow and no light on the page, so `glow="backlit"` shows no light at rest. Unset: css-ui's shadow. */
    elevation?: 'flat';
    /** Colour role of the light; the body keeps the page's surface. Unset: the light has the colour of the text. */
    color?: Color;
    /** Any word makes the light travel; it says when the ring opens: on hover and keyboard focus, while `active`, always, or `once`: open, one turn, then still. Unset: the light rests and nothing reacts. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** No light and no reaction. A link loses its address and is announced as disabled; on any other card it is only a look, and what is inside still works. */
    disabled?: boolean;
    /** Tag of the card. Ignored when the card is a link. */
    as?: 'div' | 'article';
    /** Makes the whole card one link. Put no other link or button in it. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the edge of an engaged card. At rest the edge looks like a thin line. */
        readonly 'rim-width'?: string;
        /** Length of the light on the edge. */
        readonly 'comet-size'?: string;
        /** Where the light rests, along the edge: `0%` is the top left corner, then clockwise. */
        readonly start?: string;
        /** Time of one lap of the light. The ring turns in twice this time. */
        readonly lap?: string;
        /** How far the light of the engaged card reaches on the page. */
        readonly spill?: string;
        /** Padding of the sections. */
        readonly padding?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Corner radius. The light follows it. */
        readonly 'border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Corner radius of a picture at the card's edge. `shape="rounded"` sets it too. */
        readonly 'image-border-radius'?: string;
        /** Shape of the picture: a ratio, `16 / 9`; for a `<div>` in the slot `media` a percentage, `33%`. Unset: the picture's own. */
        readonly 'image-aspect-ratio'?: string;
        /** Height of an `<hr class="card-divider">` in the content. The line shows once `--card-glow-divider-color` is set. */
        readonly 'divider-height'?: string;
        /** Time the ring takes to open. */
        readonly duration?: string;
        /** Colour of the light. Unset: the role's, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Second colour of the ring. Unset: the role's active colour, then the first colour. */
        readonly 'active-main-color'?: ColorTriplet;
    };
}

/** What `UiCardImageHover` takes beside the native attributes of its root. */
export interface UiCardImageHoverProps {
    /** Height of the card, such as `380px`: css-ui gives it none, and without one it cannot be seen. `100%` fills the parent; `auto` leaves it to an `aspect-ratio` in your `style`. A height in `style` wins. */
    height: string;
    /** The picture; `alt` is required. The slot `media` wins. Unset: none. */
    image?: ImageSource;
    /** Open, only a band of the picture shows. Without it the picture fills the open card. */
    contained?: boolean;
    /** Colour role for the cards placed inside; this card paints nothing. Unset: none. */
    color?: Color;
    /** When the card opens: on hover and keyboard focus, while `active`, or always. On a touch screen, and in a window up to 600px, it is open anyway. Unset: only on keyboard focus: with a mouse it stays closed. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Here it opens the card. */
    active?: boolean;
    /** `true` keeps the card open, whatever the other props say. Unset: that is up to `animate`, focus and the screen. */
    open?: boolean;
    /** The card does not react to the pointer or to `active`, and is no tab stop. A link inside still works, and focus on it opens the card. Do not hide needed text in it. */
    disabled?: boolean;
    /** For a text longer than the panel: the panel becomes the tab stop, so the arrow keys scroll it. Without it the card is the tab stop. */
    scrollable?: boolean;
    /** `false`: no tab stop, for a panel that holds a link or a button. `true`: a tab stop also with `animate="always"`, `open`, or while `active`. Unset: a tab stop where focus is the way to open the card. Has no effect with `scrollable`. */
    focusable?: boolean;
    /** Accessible name, for a group around the picture and the text, or around the panel with `scrollable`. Unset: no name. */
    label?: string;
    /** Tag of the card. */
    as?: 'div' | 'article';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Time the card takes to open and to close. */
        readonly duration?: string;
        /** Corner radius of the card: of the picture, the panel and the focus ring. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
    };
}

/** What `UiCardImageSlash` takes beside the native attributes of its root. */
export interface UiCardImageSlashProps {
    /** The heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** A quiet line under the title, never a heading. The slot `subtitle` wins. Unset: none. */
    subtitle?: string;
    /** The picture, cut by the diagonal. `alt` is required: `''` when it only decorates. The slot `media` wins. Unset: none; with actions their half stays empty. */
    image?: ImageSource;
    /** Side of the picture, the same on right-to-left pages. In a card up to 500px wide `media-left` lies above the text and `media-right` below it. Unset: `media-left`. */
    direction?: 'media-left' | 'media-right';
    /** Fill and border. Unset: filled with the role, or with the page's surface. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** Depth. Unset: css-ui's shadow. */
    elevation?: 'flat' | 'elevated';
    /** Large corners. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** Blurs what is behind the card. Only seen with `outlined`, `plain` or `transparent`. */
    blurred?: boolean;
    /** A line on one side or on all, always, while `active`, or on hover and keyboard focus. Give a list for several sides. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role of the card; the actions inside take it too. Unset: the page's surface and text. */
    color?: Color;
    /** When the card answers: on hover and on keyboard focus of an action inside, while `active`, or always. Unset: it stays still. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Borders with `when: 'active'` answer to it too. */
    active?: boolean;
    /** The card does not react. Only a look: its actions still work, disable each one. */
    disabled?: boolean;
    /** Tag of the card. */
    as?: 'div' | 'article';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Smallest height of the card: a longer text makes it taller. The cut is a fifth of it wide. */
        readonly height?: string;
        /** Padding of the text. */
        readonly padding?: string;
        /** Corner radius of the card and of the picture. */
        readonly 'border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every transition. */
        readonly duration?: string;
        /** Fill and border; the title of an outlined or plain card. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Title and subtitle. */
        readonly 'title-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Opacity of `main-color`, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-main-color`, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `border-color`, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `title-color`, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardInfoHover` takes beside the native attributes of its root. */
export interface UiCardInfoHoverProps {
    /** The heading. The slot `title` wins. Unset: no heading; then give an icon, or the text stands too high. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** A picture in the icon's place, cut to a square; `alt` is required. The slot `icon` wins. Unset: none. */
    image?: ImageSource;
    /** Fill and border. Unset: filled with the role, or with the page's surface. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** Depth. Unset: css-ui's shadow. */
    elevation?: 'flat' | 'elevated';
    /** Large corners. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** Blurs what is behind the card. Only seen with `outlined`, `plain` or `transparent`. */
    blurred?: boolean;
    /** A line on one side or on all, always, while `active`, or on hover and keyboard focus. Give a list for several sides. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role. Unset: the page's surface and text. */
    color?: Color;
    /** When the card opens: on hover and keyboard focus, while `active`, or always. On a touch screen `hover` is open from the start. Unset: only on focus. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Here it opens the card, and draws borders with `when: 'active'`. */
    active?: boolean;
    /** The card does not react to the pointer or to `active`, and is no tab stop. A link inside still works, and focus on it opens the card. Do not hide needed text in it. */
    disabled?: boolean;
    /** For a text longer than its room: the text becomes the tab stop, so the arrow keys scroll it. Without it the card is the tab stop. */
    scrollable?: boolean;
    /** `false`: no tab stop, for a text that holds a link or a button. `true`: a tab stop also with `animate="always"` or while `active`. Unset: a tab stop where focus is the way to open the card. Has no effect with `scrollable`. */
    focusable?: boolean;
    /** Accessible name, for a group around the whole card, or around the text with `scrollable`. Unset: no name. */
    label?: string;
    /** Tag of the card. */
    as?: 'div' | 'article';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width and height of the icon or picture. */
        readonly 'icon-size'?: string;
        /** Padding at the card's edge. Half of it lies above the text. */
        readonly padding?: string;
        /** Time the card takes to open and to close, and of every other change. */
        readonly duration?: string;
        /** Outer margin. The icon rises out of the card by a fifth of its height. */
        readonly margin?: string;
        /** Corner radius. */
        readonly 'border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Corner radius of the boxes inside the card. Unset: it follows the card's. Set it too when `border-radius` has several values. */
        readonly 'image-border-radius'?: string;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Fill and border; the title and icon of an outlined or plain card. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Title. */
        readonly 'title-color'?: ColorTriplet;
        /** Title while engaged. Unset: the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Icon, not a picture. */
        readonly 'icon-color'?: ColorTriplet;
        /** Icon while engaged. Unset: the resting colour. */
        readonly 'active-icon-color'?: ColorTriplet;
        /** Fill of the strip behind the title. */
        readonly 'header-color'?: ColorTriplet;
        /** Text on that strip. */
        readonly 'on-header-color'?: ColorTriplet;
        /** Fill of the strip while engaged. Unset: the resting colour. */
        readonly 'active-header-color'?: ColorTriplet;
        /** Text on the strip while engaged. Unset: the resting colour. */
        readonly 'active-on-header-color'?: ColorTriplet;
        /** Opacity of `main-color`, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-main-color`, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `border-color`, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `title-color`, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `icon-color`, from 0 to 1. */
        readonly 'icon-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-icon-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-icon-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `header-color`, from 0 to 1. */
        readonly 'header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-header-color`, from 0 to 1. */
        readonly 'on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-header-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardOverflow` takes beside the native attributes of its root. */
export interface UiCardOverflowProps {
    /** The heading, in large letters. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** The picture that leaves the card, shown whole and in its own size, never taller than twice the card. Use one with a transparent ground. For another width use the slot `media`: the key `width` has no effect here. The slot wins. Unset: none. */
    image?: ImageSource;
    /** A picture that fills the card, behind everything. Add `overlay`, or the text may not be readable. The slot `background` wins. Unset: none. */
    background?: ImageSource;
    /** A dark layer over `background`, with white text on it. */
    overlay?: boolean;
    /** Fill and border. Unset: filled with the role, or with the page's surface. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** Depth. Unset: css-ui's shadow. */
    elevation?: 'flat' | 'elevated';
    /** Large corners. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** Blurs what is behind the card. Only seen with `outlined`, `plain` or `transparent`. */
    blurred?: boolean;
    /** A line on one side or on all, always, while `active`, or on hover and keyboard focus. Give a list for several sides. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role. Unset: the page's surface and text. */
    color?: Color;
    /** When the card answers: on hover and keyboard focus, while `active`, or always. The picture itself does not move. Unset: it stays still. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Borders with `when: 'active'` answer to it too. */
    active?: boolean;
    /** The card does not react. Only a look: links and buttons inside still work. */
    disabled?: boolean;
    /** Tag of the card. */
    as?: 'div' | 'article';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Shape of the large picture when it is an `<img>`, a ratio: `3 / 1`. */
        readonly 'image-aspect-ratio'?: string;
        /** Padding at the card's edge. Half of it lies between two sections. */
        readonly padding?: string;
        /** Corner radius. The pictures follow. */
        readonly 'border-radius'?: string;
        /** Corner radius of the pictures, and of the first and last section. Set it too when `border-radius` has several values. */
        readonly 'image-border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Time of every transition. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Opacity of the dark layer, from 0 to 1. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-overlay-opacity'?: number | `var(--${string})`;
        /** Fill and border; the title of an outlined or plain card. Set `on-main-color` with it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Border, also of `outlined`, at rest and engaged. It wins over the role. */
        readonly 'border-color'?: ColorTriplet;
        /** Heading. */
        readonly 'title-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Fill of the header. */
        readonly 'header-color'?: ColorTriplet;
        /** Text of the header. */
        readonly 'on-header-color'?: ColorTriplet;
        /** Fill of the header while engaged. Unset: the resting colour. */
        readonly 'active-header-color'?: ColorTriplet;
        /** Text of the header while engaged. Unset: the resting colour. */
        readonly 'active-on-header-color'?: ColorTriplet;
        /** Fill of the footer. */
        readonly 'footer-color'?: ColorTriplet;
        /** Text of the footer. */
        readonly 'on-footer-color'?: ColorTriplet;
        /** Fill of the footer while engaged. Unset: the resting colour. */
        readonly 'active-footer-color'?: ColorTriplet;
        /** Text of the footer while engaged. Unset: the resting colour. */
        readonly 'active-on-footer-color'?: ColorTriplet;
        /** The dark layer. Unset: black. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Text on the dark layer. Unset: white. */
        readonly 'on-overlay-color'?: ColorTriplet;
        /** The dark layer while engaged. Unset: the resting colour. */
        readonly 'active-overlay-color'?: ColorTriplet;
        /** Text on the dark layer while engaged. Unset: the resting colour. */
        readonly 'active-on-overlay-color'?: ColorTriplet;
        /** Opacity of `main-color`, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-main-color`, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-main-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `border-color`, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `title-color`, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `header-color`, from 0 to 1. */
        readonly 'header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-header-color`, from 0 to 1. */
        readonly 'on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `footer-color`, from 0 to 1. */
        readonly 'footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-footer-color`, from 0 to 1. */
        readonly 'on-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `overlay-color`, from 0 to 1. */
        readonly 'overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-overlay-color`, from 0 to 1. */
        readonly 'on-overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-overlay-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-overlay-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardPricing` takes beside the native attributes of its root. */
export interface UiCardPricingProps {
    /** Name of the plan, its heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** `header`: the title is a coloured band on top. Not with `layout="wide"`. Unset: in the first block. */
    titlePlacement?: 'content' | 'header';
    /** A quiet line under the title; with a band, first under the band. Unset: not drawn. */
    subtitle?: string;
    /** A word on the upper edge, such as "Most popular". It stands half out of the plan: leave room above. Unset: none. */
    badge?: string;
    /** A number is written the way `locale` writes it; a text, such as "Ask us", is drawn as it is. In a template write `:price="29"` for a number. Unset: no price; `0` is a price. */
    price?: string | number;
    /** A code of three capital letters (`EUR`) becomes the sign of the language beside a number. Anything else (`€`, `Fr.`), and any currency beside a text, is drawn as given. Unset: the figure alone. */
    currency?: string;
    /** Side of the currency: `start` is before the figure. Unset: the language decides for a number with a code, else `start`. */
    currencyPlacement?: CurrencyPlacement;
    /** Language of the price, such as `it`. Unset: `en`. */
    locale?: string;
    /** A small text beside the figure, such as "/ month". Unset: none. */
    period?: string;
    /** One line about the plan. Unset: none. */
    text?: string;
    /** What is included, each with a tick. Unset or empty: no list. */
    features?: readonly string[];
    /** A quiet line under the buttons, such as "No card needed". Unset: none. */
    note?: string;
    /** The plan to point out: filled with the role and raised. Not with `outlined` or `plain`. */
    featured?: boolean;
    /** `wide`: one offer lying down, its price in a tinted box. Unset: a column. */
    layout?: 'column' | 'wide';
    /** `outlined`: a line in the role. `plain`: no fill. `transparent`: a centred poster in large type, for a place with a picture. Unset: the page's surface inside a thin line. */
    variant?: 'filled' | 'outlined' | 'plain' | 'transparent';
    /** A shadow for a quiet plan; a `featured` one has its own. Unset: css-ui's own. */
    elevation?: 'elevated';
    /** Large corners. Unset: css-ui's small ones. */
    shape?: 'rounded';
    /** Blurs what is behind the plan. Only seen with `outlined`, `plain` or `transparent`. */
    blurred?: boolean;
    /** A thicker line on one side or on all, always, while `active`, or on hover. It has the colour of the plan's line, not the role; `vars` with `border-color` changes it. Not seen on a `featured` plan. Unset: none. */
    border?: CardBorder | readonly CardBorder[];
    /** Colour role: the accent of a quiet plan, the fill of a `featured` one. The buttons take it by themselves. Unset: the page's text colour. */
    color?: Color;
    /** When the plan answers: on hover and while a button in it has keyboard focus, while `active`, or always. Unset: it does not react. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Borders with `when: 'active'` answer to it too. */
    active?: boolean;
    /** The plan does not react. Its buttons still work: disable them too. */
    disabled?: boolean;
    /** Tag of the plan. */
    as?: 'div' | 'article';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding at the card's edge. Half of it lies between two sections. */
        readonly padding?: string;
        /** Corner radius. The pictures follow. */
        readonly 'border-radius'?: string;
        /** Corner radius with `shape="rounded"`. */
        readonly 'rounded-border-radius'?: string;
        /** Width of the `border` lines; `outlined` takes half of it. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** Time of every transition. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Font size of the price. Unset: `3em`, and `5em` with `variant="transparent"`. */
        readonly 'price-size'?: string;
        /** Colour of the price. Unset: the text colour of the plan. */
        readonly 'price-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-price-color'?: ColorTriplet;
        /** Opacity of `price-color`, from 0 to 1. */
        readonly 'price-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-price-color-opacity'?: number | `var(--${string})`;
        /** Accent of a plan: ticks, badge, band, price box and the role of its buttons. On a `featured` plan, the fill. Set `on-main-color` with it. Unset: the role, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** What is written on the accent. On a `featured` plan, its text. Unset: the role's, then the page's surface. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Accent and line of the engaged plan; the fill of an engaged `featured` one. Unset: the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
        /** What is written on the engaged accent. Unset: the resting one. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Line around a quiet plan at rest. Unset: the page's `--border-color`, then a faint share of the text colour. */
        readonly 'border-color'?: ColorTriplet;
        /** Title and subtitle. */
        readonly 'title-color'?: ColorTriplet;
        /** The same while engaged. Unset: the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** Fill of the header. */
        readonly 'header-color'?: ColorTriplet;
        /** Text of the header. */
        readonly 'on-header-color'?: ColorTriplet;
        /** Fill of the header while engaged. Unset: the resting colour. */
        readonly 'active-header-color'?: ColorTriplet;
        /** Text of the header while engaged. Unset: the resting colour. */
        readonly 'active-on-header-color'?: ColorTriplet;
        /** Fill of the footer. */
        readonly 'footer-color'?: ColorTriplet;
        /** Text of the footer. */
        readonly 'on-footer-color'?: ColorTriplet;
        /** Fill of the footer while engaged. Unset: the resting colour. */
        readonly 'active-footer-color'?: ColorTriplet;
        /** Text of the footer while engaged. Unset: the resting colour. */
        readonly 'active-on-footer-color'?: ColorTriplet;
        /** Opacity of the fill of a `featured` plan, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text of a `featured` plan, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting one. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the line of `outlined`, from 0 to 1. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `title-color`, from 0 to 1. */
        readonly 'title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-title-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-title-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `header-color`, from 0 to 1. */
        readonly 'header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-header-color`, from 0 to 1. */
        readonly 'on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-header-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-header-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `footer-color`, from 0 to 1. */
        readonly 'footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `on-footer-color`, from 0 to 1. */
        readonly 'on-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-footer-color-opacity'?: number | `var(--${string})`;
        /** Opacity of `active-on-footer-color`, from 0 to 1. Unset: the resting opacity. */
        readonly 'active-on-footer-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiCardPricingGroup` takes beside the native attributes of its root. */
export interface UiCardPricingGroupProps {
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Space between two plans. Unset: `24px`. */
        readonly 'group-gap'?: string;
        /** The narrowest a plan gets before the row wraps. Unset: `15em`. */
        readonly 'group-min'?: string;
    };
}

/** What `UiCardTicket` takes beside the native attributes of its root. */
export interface UiCardTicketProps {
    /** A small line in capitals above the title. Unset: none. */
    overline?: string;
    /** The heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. No effect on a ticket that is a link or a button: its title is plain text. */
    headingLevel?: HeadingLevel;
    /** A quiet line under the title. Unset: none. */
    subtitle?: string;
    /** From a place to a place, a dotted line between them. `code` is drawn large, `name` small under it. Unset: none. */
    route?: TicketRoute;
    /** Pairs at the foot of the main part, each a label over its value. `large` draws the value as the figure. Unset or empty: none. */
    details?: readonly TicketDetail[];
    /** The same pairs in the stub. Unset or empty: none. */
    stubDetails?: readonly TicketDetail[];
    /** The one thing read first, large: a seat, a price, a place. Unset: none. */
    figure?: string;
    /** The small name above the figure. Not drawn without `figure`. Unset: none. */
    figureLabel?: string;
    /** Where the figure stands, with its label. Unset: in the stub. */
    figurePart?: TicketPart;
    /** An inked stamp, a little askew. Unset: none. */
    stamp?: string;
    /** Where the stamp stands. Unset: in the main part. */
    stampPart?: TicketPart;
    /** A drawn barcode in the stub, the same on every ticket: no scanner reads it. `true` or a blank `label`: hidden from screen readers. With `label`: a picture with that name. The slot `barcode` wins. Unset: none. */
    barcode?: boolean | { label: string; };
    /** The number under the barcode. Unset: none. */
    serial?: string;
    /** `outlined`: the page's paper with a line in the role colour, no shadow. Unset: filled with the role, or with the page's surface. */
    variant?: 'filled' | 'outlined';
    /** The outer edge: round corners, corners bitten out, or teeth at the two far ends. Unset: round. */
    edge?: 'round' | 'scooped' | 'coupon';
    /** The stub below the main part, at any width. Without it only on a narrow ticket. */
    stacked?: boolean;
    /** Colour role of the paper; of the line with `outlined`. Unset: the page's surface and text. */
    color?: Color;
    /** When the stub comes away: on hover and keyboard focus, while `active`, or always. Unset: never. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. On a button add `aria-pressed`: this says nothing to screen readers. */
    active?: boolean;
    /** The ticket does not react and stays readable. A link loses its link, a button is disabled; in any other ticket links and buttons inside still work. */
    disabled?: boolean;
    /** Tag of the ticket. Ignored when it is a link. */
    as?: 'div' | 'article' | 'button';
    /** Makes the whole ticket one link. Put no other link or button in it. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** Only with `as="button"`. Unset: `button`. */
    type?: 'button' | 'submit' | 'reset';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** The widest the ticket gets. */
        readonly 'max-width'?: string;
        /** Padding of both parts. */
        readonly padding?: string;
        /** The outer corners, round or scooped. One length, not several. */
        readonly 'border-radius'?: string;
        /** The rim, and the line of `outlined`. Always with a unit: `0px`, not `0`. */
        readonly 'border-width'?: string;
        /** How much of the text colour the rim takes, from 0 to 1. Never a percentage. */
        readonly 'rim-opacity'?: number | `var(--${string})`;
        /** Radius of the two bites at the ends of the perforation. Always with a unit. */
        readonly 'notch-size'?: string;
        /** Width of one hole of the perforation. `0px` here and on `notch-size`: no perforation. */
        readonly 'hole-size'?: string;
        /** Depth of one tooth with `edge="coupon"`. */
        readonly 'tooth-size'?: string;
        /** Width of the stub while it stands beside the main part. */
        readonly 'stub-size'?: string;
        /** How much of the text colour the stub's paper takes, a percentage. `outlined` takes twice as much of its line. */
        readonly 'stub-tint'?: string;
        /** Strength of the seal of fine lines and of the wavy rule. `0` takes both away. */
        readonly 'pattern-opacity'?: number | `var(--${string})`;
        /** Height of the drawn barcode. */
        readonly 'barcode-size'?: string;
        /** How far the stub turns when it comes away. Half of it when the stub is below. */
        readonly 'tear-angle'?: string;
        /** How far the stub moves off. Always with a unit. */
        readonly 'tear-gap'?: string;
        /** Time of the tear. The colours take two thirds of it. */
        readonly duration?: string;
        /** The paper; the line of `outlined`. */
        readonly 'main-color'?: ColorTriplet;
        /** The text, the barcode and the fine lines. */
        readonly 'on-main-color'?: ColorTriplet;
        /** The paper of the engaged ticket. Unset: the role's, else the paper with a little of its text. */
        readonly 'active-main-color'?: ColorTriplet;
        /** The text of the engaged ticket. Unset: the role's, else the resting one. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** A paper of its own for the stub. Unset: the ticket's, tinted. */
        readonly 'stub-color'?: ColorTriplet;
        /** The text on such a stub. Unset: the ticket's. */
        readonly 'on-stub-color'?: ColorTriplet;
    };
}

/** What `UiDialog` takes beside the native attributes of a `<dialog>`. */
export interface UiDialogProps {
    /** Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own state. */
    open?: boolean;
    /** The id of the dialog, for a button's `commandfor`. Unset: one is made. */
    id?: string;
    /** The heading, which also names the dialog. The slot `title` wins. Without one, set `label`. */
    title?: string;
    /** Level of the heading, 1 to 6. */
    headingLevel?: HeadingLevel;
    /** The accessible name of a dialog without a title. Not used when there is one. */
    label?: string;
    /** The page behind stays in use, and there is no dark layer. Escape does not close it, unless `closedby` says so. Read when it opens. */
    nonModal?: boolean;
    /** What closes it besides its buttons: `closerequest` is Escape or the phone's back gesture, `any` also a click outside, `none` nothing. Unset: `closerequest`, and `none` with `nonModal`. */
    closedby?: 'any' | 'closerequest' | 'none';
    /** Leaves the close button out. Then give another way to close it. */
    noClose?: boolean;
    /** The accessible name of the close button. */
    closeLabel?: string;
    /** Where it stands. `start` and `end` are a drawer at the side where the text starts or ends, `bottom` is a sheet from below. Unset: in the middle. */
    placement?: 'center' | 'start' | 'end' | 'bottom';
    /** Width: `sm` is 22em, `lg` 48em. Unset is `md`, 32em. */
    size?: 'sm' | 'md' | 'lg';
    /** Which part is a form that closes the dialog. `actions`: the slot `actions`, for a question. `all`: title, content and actions, for fields: Enter sends them. Unset: none. The buttons that close need `type="submit"`. */
    formScope?: 'actions' | 'all';
    /** The element of the content. Give a `nav` its name through `contentAttrs`. */
    contentAs?: 'div' | 'nav';
    /** Attributes, `class` and `style` for the element of the content. Unset: none. */
    contentAttrs?: HTMLAttributes;
    /** Colour role of the line; the buttons inside take it too. Unset: the line has the colour of the text. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the dialog itself. */
    vars?: {
        /** Width of the box, a drawer or a sheet; never more than the screen. Wins over `size`. */
        readonly width?: string;
        /** The least distance between the box and the edge of the screen. */
        readonly inset?: string;
        /** Padding of the parts. Half of it lies between two parts. */
        readonly padding?: string;
        /** Corner of the box. A drawer and a sheet have none at the edge of the screen. */
        readonly 'border-radius'?: string;
        /** Height of the coloured line along the first edge. With a unit: `'0px'` for none, not `'0'`. */
        readonly 'border-width'?: string;
        /** Colour of that line, in place of the role's. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the layer over the page behind, 0 to 1. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Colour of that layer. */
        readonly 'overlay-color'?: ColorTriplet;
        /** How high (z-index) a dialog with `nonModal` lies. A modal one is over everything. */
        readonly layer?: number | `var(--${string})`;
        /** Time of the opening. Closing takes two thirds of it. */
        readonly duration?: string;
    };
    /** It has closed. `value` is that of the button that did it, else an empty text. Comes after `update:open`, also for a change of your own. */
    onClose?: ((_value: string) => any);
    /** It was opened or closed by the user or by a native command. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiDialogEnvelope` takes beside the native attributes of a `<dialog>`. */
export interface UiDialogEnvelopeProps {
    /** Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own state. */
    open?: boolean;
    /** The id of the dialog, for a button's `commandfor`. Unset: one is made. */
    id?: string;
    /** The heading, which also names the dialog. The slot `title` wins. Without one, set `label`. */
    title?: string;
    /** Level of the heading, 1 to 6. */
    headingLevel?: HeadingLevel;
    /** The accessible name of a dialog without a title. Not used when there is one. */
    label?: string;
    /** The page behind stays in use, and there is no dark layer. Escape does not close it, unless `closedby` says so. Read when it opens. */
    nonModal?: boolean;
    /** What closes it besides its buttons: `closerequest` is Escape or the phone's back gesture, `any` also a click outside, `none` nothing. Unset: `closerequest`, and `none` with `nonModal`. */
    closedby?: 'any' | 'closerequest' | 'none';
    /** Leaves the close button out. Then give another way to close it. */
    noClose?: boolean;
    /** The accessible name of the close button. */
    closeLabel?: string;
    /** Width of the envelope: `sm` is 22em, `lg` 48em. Unset is `md`, 34em. */
    size?: 'sm' | 'md' | 'lg';
    /** Pale paper with a striped border. Set it on the opener too. */
    airmail?: boolean;
    /** Bits of paper fly out with the letter. */
    confetti?: boolean;
    /** One to three letters on the seal, a drawing nobody hears. Set the same on the opener. Unset: a plain seal. */
    seal?: string;
    /** A picture along the top of the letter; `alt` is required. The slot `media` wins. Unset: none. */
    image?: ImageSource;
    /** Which part is a form that closes the dialog. `all`: the whole letter, so each `type="submit"` button closes it and Enter in a field sends it. `actions`: the slot `actions`. Unset: none. */
    formScope?: 'actions' | 'all';
    /** Attributes, `class` and `style` for the element of the content. Unset: none. */
    contentAttrs?: HTMLAttributes;
    /** Colour role of the paper, the seal and the line; the buttons inside take it too. Unset: a dark envelope, in the colour of the text. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the dialog itself. */
    vars?: {
        /** Width of the open envelope; never more than the screen. The letter is a little narrower. Wins over `size`. */
        readonly width?: string;
        /** The least distance to the edge of the screen. */
        readonly inset?: string;
        /** Padding inside the letter. */
        readonly padding?: string;
        /** Corners of the envelope and of the letter. */
        readonly 'border-radius'?: string;
        /** Height of the line along the top of the letter. With a unit: `'0px'` for none, not `'0'`. */
        readonly 'border-width'?: string;
        /** The paper of the envelope and the line of the letter. */
        readonly 'main-color'?: ColorTriplet;
        /** What reads on the paper: here it only shades the side folds. Give it the opener's. */
        readonly 'on-main-color'?: ColorTriplet;
        /** The seal and the lining. */
        readonly 'seal-color'?: ColorTriplet;
        /** The text on the seal. */
        readonly 'on-seal-color'?: ColorTriplet;
        /** Opacity of the layer over the page behind, 0 to 1. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Colour of that layer. */
        readonly 'overlay-color'?: ColorTriplet;
        /** How high (z-index) one with `nonModal` lies. A modal one is over everything. */
        readonly layer?: number | `var(--${string})`;
        /** Time of the closing. The opening takes twice as long, the confetti four times. */
        readonly duration?: string;
    };
    /** It has closed. `value` is that of the button that did it, else an empty text. Comes after `update:open`, also for a change of your own. */
    onClose?: ((_value: string) => any);
    /** It was opened or closed by the user or by a native command. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiDialogEnvelopeOpener` takes beside the native attributes of a `<button>`. */
export interface UiDialogEnvelopeOpenerProps {
    /** One to three letters on the seal, a drawing nobody hears. Unset: a plain seal. */
    seal?: string;
    /** Pale paper with a striped border. */
    airmail?: boolean;
    /** `hover`: the flap lifts under the pointer and on keyboard focus. Unset: it stays down. */
    animate?: 'hover';
    /** Cannot be used: it fades and the flap stays down. */
    disabled?: boolean;
    /** The accessible name, for an envelope without words. Unset: the text is the name. */
    label?: string;
    /** Colour role of the paper and the seal. Unset: a dark envelope, in the colour of the text. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the opener itself. */
    vars?: {
        /** Width of the envelope on the page. Its height follows. */
        readonly 'opener-width'?: string;
        /** Corners of the envelope. */
        readonly 'border-radius'?: string;
        /** The paper. */
        readonly 'main-color'?: ColorTriplet;
        /** The text. */
        readonly 'on-main-color'?: ColorTriplet;
        /** The seal and the lining. */
        readonly 'seal-color'?: ColorTriplet;
        /** The text on the seal. */
        readonly 'on-seal-color'?: ColorTriplet;
        /** Time of the lifting flap. */
        readonly duration?: string;
    };
}

/** What `UiDisclosure` takes beside the native attributes of a `<details>`. */
export interface UiDisclosureProps {
    /** Whether the content shows, for `v-model:open`. Unset: closed at first, then it keeps its own state. */
    open?: boolean;
    /** The words of the title row. The slot `label` wins. One of the two is needed: it is the name of the row. */
    label?: string;
    /** Fill and border. Unset draws the filled one: a coloured title row over a content in the page's colours. `transparent` writes in the colour of the place it sits in. In a group, unset takes the group's. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'plain' | 'transparent';
    /** The sign at the end of the title row. `plus` turns into a cross. Unset draws the chevron. In a group, unset takes the group's. */
    sign?: 'chevron' | 'plus';
    /** What the title row answers to: `hover` is the pointer and the keyboard focus, `active` keeps the active colour while the content is open. One or a list. Unset: the row does not react. In a group, unset takes the group's. */
    animate?: 'hover' | 'active' | readonly ('hover' | 'active')[];
    /** The user cannot open or close it, and Tab goes past it. `open` still does. */
    disabled?: boolean;
    /** Colour role of the title row. Unset takes the colours of the surface. In a group, unset takes the group's. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the box itself. */
    vars?: {
        /** Room at the sides of the title row and around the content. The row has three quarters of it above and below. */
        readonly padding?: string;
        /** Corner of the box. In a group set it on the group. */
        readonly 'border-radius'?: string;
        /** Line of `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** The sign: any mask image, such as `'url(arrow.svg)'`. Wins over `sign`. */
        readonly sign?: string;
        /** How far the sign turns when the content opens: `'90deg'`. */
        readonly 'sign-turn'?: string;
        /** Time of the opening and of the sign. Closing takes two thirds of it. */
        readonly duration?: string;
        /** Colour of the title row, in place of the role's. */
        readonly 'main-color'?: ColorTriplet;
        /** Text and sign of the title row. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of the title row while it reacts. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text and sign of the title row while it reacts. */
        readonly 'active-on-main-color'?: ColorTriplet;
    };
    /** It was opened or closed by the user, the page search, or another row of its group. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiDisclosureFold` takes beside the native attributes of a `<details>`. */
export interface UiDisclosureFoldProps {
    /** Whether the sheet is unfolded, for `v-model:open`. Unset: folded at first, then it keeps its own state. */
    open?: boolean;
    /** The words of the title. The slot `label` wins. One of the two is needed: it is the name of the row. */
    label?: string;
    /** The paper. `tonal` is pale, `outlined` has the page's colour and drawn edges, `plain` is only the lines of the folds, `transparent` too, in the text colour of the place it sits in. Unset is `filled`: paper in the colour of the role. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'plain' | 'transparent';
    /** The sign at the end of the title. `plus` turns into a cross. Unset draws the chevron. */
    sign?: 'chevron' | 'plus';
    /** What the title answers to: `hover` is the pointer and the keyboard focus, and the folded edges loosen; `active` keeps the active colour while the sheet is open. One or a list. Unset: it does not react. The unfolding is always there. */
    animate?: 'hover' | 'active' | readonly ('hover' | 'active')[];
    /** The user cannot open or close it, and Tab goes past it. `open` still does. */
    disabled?: boolean;
    /** Colour role of the paper; the panels take their colours from it. Unset takes the colours of the surface. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the box itself. */
    vars?: {
        /** Time the whole sheet takes to unfold. It folds back in two thirds of it. */
        readonly unfold?: string;
        /** How far the hue of the panels turns from the title's, in degrees without a unit: one panel forwards, one not, one back. `0`: one hue. */
        readonly hue?: number | `var(--${string})`;
        /** How much lighter (under dark text) or darker (under light text) the panels are: a percentage. */
        readonly shade?: string;
        /** How much narrower the paper gets at a fold that points away. Keep it under `padding`. */
        readonly bend?: string;
        /** Thickness of the paper: its lower edge, and each folded edge under the title. */
        readonly thickness?: string;
        /** Room at the sides of the title and around the text of a panel. */
        readonly padding?: string;
        /** Corner of the title. The panels have sharp ones. */
        readonly 'border-radius'?: string;
        /** Line of `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** The sign: any mask image, such as `'url(arrow.svg)'`. Wins over `sign`. */
        readonly sign?: string;
        /** How far the sign turns when the sheet opens: `'90deg'`. */
        readonly 'sign-turn'?: string;
        /** Time of the title: its sign and its folded edges. The sheet has `unfold`. */
        readonly duration?: string;
        /** Colour of the paper, title and panels, in place of the role's. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the paper. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of the title while it reacts. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text and sign of the title while it reacts. */
        readonly 'active-on-main-color'?: ColorTriplet;
    };
    /** It was opened or closed by the user, the page search, or another one with the same `name`. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiDisclosureGroup` takes beside the native attributes of a `<div>`. */
export interface UiDisclosureGroupProps {
    /** Several rows can be open. Unset: opening one closes the other. */
    multiple?: boolean;
    /** The native `name` the rows share. Unset: the group makes one. Set it only if the same group is spread over several places. Not used with `multiple`. */
    name?: string;
    /** Fill and border of its rows. A row's own wins. Unset: each row's own. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'plain' | 'transparent';
    /** The sign of its rows. A row's own wins. Unset: each row's own. */
    sign?: 'chevron' | 'plus';
    /** What its title rows answer to, one word or a list. A row's own wins. Unset: each row's own. */
    animate?: 'hover' | 'active' | readonly ('hover' | 'active')[];
    /** Colour role of its rows. A row's own wins. Unset: each row's own. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. Here only the corner of the whole group. */
    vars?: {
        /** Corner of the whole group. */
        readonly 'border-radius'?: string;
    };
}

/** What `UiDropdown` takes beside the native attributes of a list. */
export interface UiDropdownProps {
    /** The id its button names: `popovertarget="…"`. Needed, except with `inPage`. */
    id: string;
    /** Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own state. */
    open?: boolean;
    /** Always there, in its place in the page, as a menu at its side. It needs no button. */
    inPage?: boolean;
    /** The element. A `ul` holds entries; a `div` or a `nav` holds `UiDropdownGroup`s. */
    as?: 'ul' | 'div' | 'nav';
    /** The accessible name of the list. Give a `nav` one. Unset: none. */
    label?: string;
    /** Where it stands: under its button, over it (`top`), or beside it, where the text starts or ends. It turns over where there is no room. Unset: `bottom`. */
    placement?: 'bottom' | 'top' | 'start' | 'end';
    /** Along its button: in the middle, or up to its end. Unset: the two start on one line. */
    align?: 'start' | 'center' | 'end';
    /** A line in the role colour, or a pale tint of it. Unset: the page's surface. */
    variant?: 'outlined' | 'tonal';
    /** Colour role of the icons, the chosen entry and the one that reacts. Unset takes the colours of the page. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the box itself. */
    vars?: {
        /** Space above and below the text of an entry. One and a half times it at its sides. */
        readonly 'item-padding'?: string;
        /** Space between the edge of the box and its entries. */
        readonly padding?: string;
        /** Corner of the box. An entry has it less the padding. */
        readonly 'border-radius'?: string;
        /** Line around the box, with its unit. */
        readonly 'border-width'?: string;
        /** The same line with `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** Distance between the box and its button. */
        readonly gap?: string;
        /** Never wider than this, unless its button is, nor than the screen. */
        readonly 'max-width'?: string;
        /** Taller than this it scrolls. Never more than the room there is. */
        readonly 'max-height'?: string;
        /** Share of the role in the fill of `variant="tonal"`: a percentage, `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** It arrives in two thirds of this time and leaves in half. */
        readonly duration?: string;
        /** Colour of the icons and the chosen entry, and the fill of an entry that reacts. */
        readonly 'main-color'?: ColorTriplet;
        /** Text of an entry that reacts. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Another fill for the entry that reacts. */
        readonly 'active-main-color'?: ColorTriplet;
        /** The text on that fill. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Colour of the entries with `danger`. */
        readonly 'danger-color'?: ColorTriplet;
    };
    /** It was opened or closed by the user, by its button or by an entry. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiDropdownGroup` takes beside the native attributes of a `<ul>`. */
export interface UiDropdownGroupProps {
    /** A small title over the group, which also names it. The slot `title` wins. Unset: none. */
    title?: string;
    /** Level of the title, 1 to 6. */
    headingLevel?: HeadingLevel;
    /** The accessible name of a group without a title. */
    label?: string;
}

/** What `UiDropdownItem` takes beside the native attributes of its link or button. */
export interface UiDropdownItemProps {
    /** Makes the entry a link. Unset, and without `to`, it is a button. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. The entry of the open page is marked by itself. */
    to?: To;
    /** The open page: writes `aria-current="page"` and looks chosen. Unset follows the router with `to`; `false` never marks it. */
    current?: boolean;
    /** Makes a button one that is on or off: chosen look and `aria-pressed`. The list then stays open. Unset: a plain action. Not for links. */
    pressed?: boolean;
    /** Selected: writes the class `active`. Only a look. */
    active?: boolean;
    /** Something that cannot be taken back: red, or the theme's `error`. */
    danger?: boolean;
    /** Cannot be used, and Tab goes past it. A link loses its address and is announced as disabled. */
    disabled?: boolean;
    /** Whether the list stays open when the entry is used. Unset: it closes, except by an entry with `pressed`. */
    keepOpen?: boolean;
    /** A few words at the end of the entry. The slot `note` wins. */
    note?: string;
    /** Colour role of this entry alone. Unset takes the list's. */
    color?: Color;
}

/** What `UiDropdownSigns` takes beside the native attributes of a list. */
export interface UiDropdownSignsProps {
    /** The id its button names: `popovertarget="…"`. Needed, except with `inPage`. */
    id: string;
    /** Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own state. */
    open?: boolean;
    /** Always there, in its place in the page, as a menu. It needs no button. */
    inPage?: boolean;
    /** The element. A `ul` holds entries; a `div` or a `nav` holds `UiDropdownGroup`s. */
    as?: 'ul' | 'div' | 'nav';
    /** The accessible name of the list. Give a `nav` one. Unset: none. */
    label?: string;
    /** Where it stands: under its button, over it (`top`), or beside it, where the text starts or ends. It turns over where there is no room. Unset: `bottom`. */
    placement?: 'bottom' | 'top' | 'start' | 'end';
    /** Along its button: in the middle, or up to its end. Unset: the two start on one line. */
    align?: 'start' | 'center' | 'end';
    /** Boards in the page's colour with a line in their own, or in a pale tint of it. Unset: boards in full colour. */
    variant?: 'outlined' | 'tonal';
    /** Every board points to the end of the line. */
    arrows?: boolean;
    /** Hung by hand: no two boards are level. */
    crooked?: boolean;
    /** `once`: with `inPage`, the boards fall one time when they come into the page. Unset: they are simply there. Behind a button they always fall, without this. */
    animate?: 'once';
    /** Colour role of the first board; each one below turns its hue a little further. Unset takes the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the list itself. */
    vars?: {
        /** How far the boards swing when they have fallen. With its unit: `'0deg'` for not at all, not `'0'`. */
        readonly swing?: string;
        /** Length of the links: the distance between two boards. */
        readonly link?: string;
        /** How far the hue of a board turns from the one above it, in degrees without a unit. `0`: all in one colour. */
        readonly 'hue-step'?: number | `var(--${string})`;
        /** Space above and below the text of a board. One and a half times it at its sides. */
        readonly 'item-padding'?: string;
        /** Corners of a board. */
        readonly 'border-radius'?: string;
        /** Line of `variant="outlined"`, and around the chosen board. */
        readonly 'outlined-border-width'?: string;
        /** Room around the boards, in which they swing. */
        readonly padding?: string;
        /** Distance between the button and the rail. With its unit: `'0px'`. */
        readonly gap?: string;
        /** Never wider than this, unless its button is, nor than the screen. */
        readonly 'max-width'?: string;
        /** Taller than this it scrolls. Never more than the room there is. */
        readonly 'max-height'?: string;
        /** Share of the colour in `variant="tonal"`: a percentage, `'20%'`. */
        readonly 'tonal-opacity'?: string;
        /** The first board falls in 0.6 of this time, the fourth in twice that. They are pulled up in 0.6 of it. */
        readonly duration?: string;
        /** Colour of the first board; the others turn away from it. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on all of them. */
        readonly 'on-main-color'?: ColorTriplet;
        /** The board that reacts. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Its text. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Colour of the boards with `danger`. */
        readonly 'danger-color'?: ColorTriplet;
    };
    /** It was opened or closed by the user, by its button or by an entry. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiField` takes beside the native attributes of its root. */
export interface UiFieldProps {
    /** The visible label. It names the control, or the group with `group`. */
    label: string;
    /** A line of help under the control, read after its name. Unset or empty: no line. */
    hint?: string;
    /** What is wrong. A text makes the field invalid and takes the place of the hint. An empty text keeps the line's room, so nothing moves and a screen reader hears the text when it comes. Unset: no line. */
    error?: string;
    /** Unset follows `error`. `false` with an `error`: the text waits until the browser's own check fails. `true` without an `error` hides the hint and shows nothing in its place. */
    invalid?: boolean;
    /** A short text at the end of the line, such as `46 / 140`. Your app writes it. Unset: none. */
    counter?: string;
    /** Draws the star and makes the control inside required. With `group`, checkboxes get only the star. */
    required?: boolean;
    /** Where the label stands. `horizontal`: beside the control when the field is 30em wide. `floating`: inside the empty control, which needs a `placeholder`, a space is enough. Unset: above, `stacked`. */
    layout?: 'stacked' | 'horizontal' | 'floating';
    /** Several controls under one label. Each control needs a name of its own. */
    group?: boolean;
    /** Id of the control; with `group`, of the field itself. Set it here and not on the control. Unset: made by Vue. */
    id?: string;
    /** Colour role: the label while the field is in use, and the line of a plain native control. A `UiInput` inside has a `color` of its own. Unset takes the role around it. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Distance between the label, the control and the line under it. */
        readonly gap?: string;
        /** Type size of the label, which is written in capitals. */
        readonly 'label-size'?: string;
        /** Weight of the label. */
        readonly 'label-weight'?: number | `var(--${string})`;
        /** Type size of the hint, the error and the counter. */
        readonly 'message-size'?: string;
        /** `layout="horizontal"`: the widest the label's column gets. */
        readonly 'label-width'?: string;
        /** `layout="floating"`: how far inside the control the label rests. More with an icon. */
        readonly 'float-inset'?: string;
        /** `layout="floating"`: how much larger the resting label is. Set it too when you change `label-size`. */
        readonly 'float-scale'?: number | `var(--${string})`;
        /** `layout="floating"`: how far down the label rests in a textarea. */
        readonly 'float-top'?: string;
        /** `layout="floating"`: colour of the resting label. */
        readonly 'float-color'?: CssColor;
        /** `group`: `'row'`, or `'column'` for one control under the other. */
        readonly 'group-direction'?: string;
        /** Colour of the error line and of the star. css-ui mixes it with the text colour, so that it can be read. */
        readonly 'error-color'?: ColorTriplet;
        /** Time of the change between hint and error, and of the floating label. */
        readonly duration?: string;
    };
}

/** What `UiHighlightBelt` takes beside the native attributes of its root. */
export interface UiHighlightBeltProps {
    /** Where the belt folds behind its card: one end, both ends, or a list. Left and right are those of the screen, in right-to-left pages too. An upper and a lower fold at the same end both hang below the belt, as a notched tail: `['top', 'bottom']`. Unset: a flat band. */
    bend?: 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | readonly ('top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right')[];
    /** Colour role of the belt. Unset: the role of the element it lies on, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Least height of the belt. A label on two lines makes it higher. */
        readonly size?: string;
        /** Height of the folds, and part of how far the belt passes its card. It is not a border. */
        readonly 'border-width'?: string;
        /** The belt is wider than its card by this and `border-width` together, less 6px. */
        readonly angle?: string;
        /** Radius of the corners without a fold. */
        readonly 'border-radius'?: string;
        /** Colour of the belt. Set `on-main-color` with it, so that the text can be read. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the text. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Opacity of the belt, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the folds: a whole colour, such as `#036`. Unset: the belt's colour, darker. */
        readonly 'fold-color'?: CssColor;
        /** Colour of the shadow. */
        readonly 'shadow-color'?: ColorTriplet;
        /** Outer margin. */
        readonly margin?: string;
    };
}

/** What `UiHighlightBorder` takes beside what its host takes. */
export interface UiHighlightBorderProps {
    /** The element or component that gets the lines. Unset: a `div`, or an `a` with `href` or `to`. Not a tag without content, such as `img`: put the picture inside. */
    as?: HostTarget;
    /** The edges that get a line. Unset: all four. An empty list draws none. */
    lines?: 'left' | 'right' | 'top' | 'bottom' | readonly ('left' | 'right' | 'top' | 'bottom')[];
    /** The lines that grow from the other end: top and bottom from the left, left and right from the bottom. No effect with `reveal`. Unset: top and bottom grow from the right, left and right from the top. */
    reverse?: 'left' | 'right' | 'top' | 'bottom' | readonly ('left' | 'right' | 'top' | 'bottom')[];
    /** The lines are at full length and grow in thickness. */
    reveal?: boolean;
    /** For an element filled in its colour role: the lines take the colour of its text. */
    invert?: boolean;
    /** Colour role of the lines, and of a component that has one. Unset: the role around it, or the page's text colour. */
    color?: Color;
    /** What draws the lines. `hover` answers to keyboard focus too, on the element or inside it; `active` needs `active`. Unset: they never show. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** No lines, and faded. A button gets the native attribute, a link loses its address, any other tag only the look. */
    disabled?: boolean;
    /** Address: the element becomes a link. For `target` or `rel` write `as="a"` too. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. The element's own go in `style`. */
    vars?: {
        /** Thickness of the lines. */
        readonly size?: string;
        /** Time a line takes to leave. It arrives in one and a half times that. */
        readonly duration?: string;
        /** Padding of a box that brings none of its own. */
        readonly padding?: string;
        /** Outer margin of a box that brings none of its own. */
        readonly margin?: string;
        /** Colour of the lines at rest. For your own colour set `active-main-color` too. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the resting colour. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the lines while they are drawn, which is when they are seen. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the colour while drawn. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Any CSS background for the lines, such as a gradient, in place of the colour. */
        readonly background?: string;
        /** Corner of a box that brings none of its own. The lines stay straight. */
        readonly 'border-radius'?: string;
        /** Width of a steady border around the box, beside the lines. */
        readonly 'border-width'?: string;
        /** Colour of that steady border. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that steady border. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiHighlightCornerRibbon` takes beside the native attributes of its root. */
export interface UiHighlightCornerRibbonProps {
    /** The corner of the card the ribbon lies across. */
    corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    /** `sm` is for a card of ordinary size. Unset: the large ribbon, `md`. */
    size?: 'sm' | 'md';
    /** Colour role of the band. Unset: the role around it, or the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Side of the square corner the ribbon covers. Band and text follow it, but not with `size="sm"`: there they keep their own sizes. */
        readonly size?: string;
        /** Least height of the band. For a thinner band lower the padding too. */
        readonly height?: string;
        /** Text size. */
        readonly 'font-size'?: string;
        /** Space above and below the text. */
        readonly padding?: string;
        /** Colour of the band. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the text. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Opacity of the band. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the two folds, a whole CSS colour. Unset: a darker shade of the band. */
        readonly 'fold-color'?: CssColor;
    };
}

/** What `UiHighlightLine` takes beside what its host takes. */
export interface UiHighlightLineProps {
    /** The tag or component that gets the effect. Unset: a `span`, or an `a` with `href` or `to`. */
    as?: HostTarget;
    /** Where the line is drawn. `full` is a bar behind the text, `marker` a soft band that follows it from row to row. */
    position: 'bottom' | 'top' | 'middle' | 'left' | 'right' | 'full' | 'marker';
    /** Where the line grows from. Unset: its centre. No effect with `marker`, which always grows from its start. */
    from?: 'center' | 'start' | 'afar' | 'afar-start';
    /** When the line shows; `hover` also answers to keyboard focus, `active` needs `active`. Unset: it never shows. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** No reaction. A button gets the native attribute, a link loses its address, any other tag gets a class. */
    disabled?: boolean;
    /** Colour role. Unset: the role around it, or the page's text colour. */
    color?: Color;
    /** Address: the element becomes a link. For `target` or `rel` write `as="a"` too. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. The element's own go in `style`. */
    vars?: {
        /** Thickness of the line at rest. Seen only with a `length`: for the line that shows, set `active-size`. */
        readonly size?: string;
        /** Thickness of the line when it shows. Not for `full`. */
        readonly 'active-size'?: string;
        /** Length at rest, `0` unless set. Not for `full`. */
        readonly length?: string;
        /** Length when it shows. Not for `full`. */
        readonly 'active-length'?: string;
        /** Distance from the edge of the element; negative is outside. Not for `middle` and `full`. */
        readonly distance?: string;
        /** Time the line takes to grow. It leaves in two thirds of it. */
        readonly duration?: string;
        /** Colour of the line. For `full` set `on-main-color` too. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the line. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the line when it shows. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the line when it shows. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the text on the bar of `full`. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Opacity of that text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Colour of that text when the bar shows. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Its opacity when the bar shows. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiHighlightPopup` takes beside what its host takes. */
export interface UiHighlightPopupProps {
    /** The element or component that gets the effect. Unset: a `div`, or an `a` with `href` or `to`. */
    as?: HostTarget;
    /** How the fill arrives. `horizontal`, `vertical`: opens from the centre. `explosion`: grows from the centre as the border closes into it. `fill`: grows as an ellipse. `drop`: starts larger and settles. `bounce`: grows, then bounces once with its text. `slide`: from the bottom left corner. */
    motion: 'horizontal' | 'vertical' | 'explosion' | 'fill' | 'drop' | 'bounce' | 'slide';
    /** A border in the fill's colour, until the fill arrives. */
    outlined?: boolean;
    /** Swaps fill and text colour, for an element already filled in its colour role. Without a role it changes nothing. */
    invert?: boolean;
    /** Colour role. Unset: the role around it, or the page's text colour. */
    color?: Color;
    /** What brings the fill; `hover` also answers to keyboard focus, `active` needs `active`. Unset: it never comes. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** No reaction, faded. A button or a link is really disabled, any other tag only looks so. */
    disabled?: boolean;
    /** Address: the element becomes a link. For `target` or `rel` write `as="a"` too. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. The element's own go in `style`. */
    vars?: {
        /** Space around the content. Only where the element has none of its own: a button or a card keeps its padding. */
        readonly padding?: string;
        /** Width of the border of `outlined`. */
        readonly 'border-width'?: string;
        /** Time the fill takes. */
        readonly duration?: string;
        /** Wait before the bounce of `motion="bounce"`. Unset: nine tenths of `duration`. */
        readonly delay?: string;
        /** Easing of `motion="slide"`. */
        readonly 'slide-easing'?: string;
        /** Colour of the border at rest, and of the fill when no engaged colour is set. A role may bring one: then set `active-main-color` too. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the text on the fill, when no engaged colour is set. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of the fill. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the text on the fill. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the border at rest, and of the fill when it has none of its own. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text on the fill, when it has none of its own. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text on the fill. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiHighlightRollup` takes beside what its host takes. */
export interface UiHighlightRollupProps {
    /** The element or component that gets the effect. Unset: a `div`, or an `a` with `href` or `to`. */
    as?: HostTarget;
    /** What moves: a fill behind the content, two doors behind it, or a mirror's sweep over it. Unset: `fill`. */
    kind?: 'fill' | 'doors' | 'mirror';
    /** Where the fill comes from; the four corners come slanted. `fill` only. Unset: `bottom`. */
    from?: 'bottom' | 'top' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    /** Swaps the fill's two colours, for an element already filled in its role. `fill` only. */
    invert?: boolean;
    /** The doors open sideways and nothing of them stays. `doors` only; seen when they open. */
    vertical?: boolean;
    /** Opens the doors, in place of `animate`, which tilts them. `active` needs `active`. `doors` only. Unset: they never open. */
    openOn?: 'hover' | 'active' | 'always';
    /** What sets it off; `hover` also answers to keyboard focus, `active` needs `active`. Unset: it never moves, unless an element around it has `highlightRollupHostClass`. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. `openOn="active"` answers to it too. */
    active?: boolean;
    /** No reaction. A button gets the native attribute, a link loses its address, any other tag is only faded. */
    disabled?: boolean;
    /** Colour role. Unset: the role around it, or the page's text colour. */
    color?: Color;
    /** Address: the element becomes a link. For `target` or `rel` write `as="a"` too. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. The element's own go in `style`. */
    vars?: {
        /** Padding, on an element that brings none. Fill only. Unset: `1em 2em`. */
        readonly padding?: string;
        /** Time the movement takes. Unset: the theme's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Slant of the four corner fills. Unset: `-45deg`. */
        readonly skew?: string;
        /** How far outside the element a corner fill waits. Unset: `-20px`. */
        readonly 'skew-distance'?: string;
        /** Tilt of the doors. Unset: `15deg`. */
        readonly tilt?: string;
        /** Opacity of the mirror's sweep at rest. Unset: `0.2`. */
        readonly opacity?: number | `var(--${string})`;
        /** Opacity of the sweep while engaged. Unset: `0.2`. */
        readonly 'active-opacity'?: number | `var(--${string})`;
        /** Rotation of the sweep at rest. Unset: `35deg`. */
        readonly rotation?: string;
        /** Rotation of the sweep while engaged. Unset: `10deg`. */
        readonly 'active-rotation'?: string;
        /** Top offset of the sweep at rest. Unset: `-70%`. */
        readonly 'position-top'?: string;
        /** Top offset of the sweep while engaged. Unset: `-40%`. */
        readonly 'active-position-top'?: string;
        /** Colour of fill, doors and sweep at rest. Unset: the role's, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** The same while engaged. Unset: the role's, then the resting colour. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text on it at rest. Unset: the role's, then the page's surface colour. */
        readonly 'on-main-color'?: ColorTriplet;
        /** The same while engaged. Unset: the role's, then the resting colour. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of fill, doors and sweep at rest. Unset: `1`. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text on it at rest. Unset: `1`. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** The same while engaged. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiInput` takes beside the native attributes of its control. `TType` decides the type of the value. */
export interface UiInputProps<TType extends InputType = 'text'> {
    /** The text, or for `type="number"` a number, `null` when empty. Unset: the box keeps its value itself. */
    modelValue?: InputValue<TType>;
    /** Set by `v-model.trim` and `v-model.lazy`. Unset: every change is sent as typed. */
    modelModifiers?: { trim?: boolean | undefined; lazy?: boolean | undefined; };
    /** The native type. A checkbox, a radio and a file are other components. */
    type?: TType;
    /** The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`; inside a UiField leave it out. */
    label?: string;
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse: a phone zooms the page on focus. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'pill';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the mark and writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui shows an error by itself when the control is invalid. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy="true"` on the box. The control stays in use: add `readonly` to stop typing. */
    loading?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** Can be read, focused and copied, not changed. A dashed line shows it. */
    readonly?: boolean;
    /** A short text before the value: `€`. Hidden from screen readers: say the unit in the label. Unset draws none. */
    prefix?: string;
    /** A short text after the value: `kg`. Hidden from screen readers: say the unit in the label. Unset draws none. */
    suffix?: string;
    /** The native `size`: width in characters. Chromium ignores it on numbers. Unset: the browser's own width. */
    htmlSize?: number;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner radius. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Width of the edge of a filled or tonal box. With a unit: `0px` for none. */
        readonly 'border-width'?: string;
        /** Border width of `outlined`, line width of `underlined`. */
        readonly 'outlined-border-width'?: string;
        /** How far the line of outlined and underlined moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the placeholder. */
        readonly 'placeholder-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged or focused: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Fill; the line of outlined and underlined. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text and icon on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged or focused. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text and icon while engaged or focused. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged or focused. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged or focused. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** The new value, at each key, or on leaving the box with `.lazy`. */
    'onUpdate:modelValue'?: Listener<InputValue<TType>, InputType, TType>;
}

/** The props of `UiInputChoiceCard`. `TModel` is what it holds; one value needs `type="radio"`. */
export interface UiInputChoiceCardProps<TModel extends ChoiceCardModel = undefined, TType extends 'checkbox' | 'radio' = 'checkbox', TValue extends ChoiceCardValue<TModel> = ChoiceCardValue<TModel>> {
    /** `type="checkbox"`: ticked or not, or a list. `type="radio"`: the chosen value, `null` for none. Inside a UiInputChoiceRadioGroup the group holds it. */
    modelValue?: TModel;
    /** `radio`: one of many. Unset: `radio` inside a UiInputChoiceRadioGroup, else `checkbox`. */
    type?: TType;
    /** What it is worth in the list, or as the choice; also the text a form sends. */
    value?: TValue;
    /** The visible title. The slot wins. */
    label?: string;
    /** A second, quieter line. Unset: none. */
    note?: string;
    /** A line that stands out, such as a price. Unset: none. */
    meta?: string;
    /** Size. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `tonal`: a pale fill before the choice. Unset: only the line. */
    variant?: 'tonal';
    /** `error` also writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui reads the control. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** Answers to the pointer and to keyboard focus. Unset: no answer. */
    animate?: 'hover';
    /** Colour role: the theme's, or your own. Unset: the page's text colour. */
    color?: Color;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** Cannot be changed. It keeps its focus stop and is sent with a form. */
    readonly?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Corner of the card and of its box. */
        readonly 'border-radius'?: string;
        /** The drawing of the mark as a mask, `url(heart.svg)`, black where it is drawn. On a thumb: the drawing that lies on it. In a rating: the empty star. */
        readonly 'mark-icon'?: string;
        /** The drawing when ticked. In a rating: the full star. Unset takes `mark-icon`. */
        readonly 'active-mark-icon'?: string;
        /** Side of the box, height of a switch. */
        readonly size?: string;
        /** Line of the box and of the track; a card takes half of it, a chosen card all. With a unit: `0px` for none, then add `variant="tonal"`. */
        readonly 'border-width'?: string;
        /** Step of the distances: beside the mark, and inside a card. */
        readonly padding?: string;
        /** Colour of the mark on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of what is ticked while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the mark while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Colour of the mark before the choice. With it the mark is seen before the tick, and a switch colours its thumb. Not in the error state. */
        readonly 'mark-color'?: ColorTriplet;
        /** Size of the mark, a number: `1` is css-ui's. */
        readonly 'mark-size'?: number | `var(--${string})`;
        /** Size of the mark when ticked. Unset takes `mark-size`. */
        readonly 'active-mark-size'?: number | `var(--${string})`;
        /** Colour of the lines before the choice. Unset takes the theme's border colour, else the page's text colour at 60%. */
        readonly 'border-color'?: ColorTriplet;
        /** Colour of the lines when ticked or engaged. Unset takes `border-color`, else the fill a tone deeper. */
        readonly 'active-border-color'?: ColorTriplet;
        /** Time of the mark, the thumb and the gliding shape. */
        readonly duration?: string;
        /** Colour of what is ticked. Prefer `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Least height of what reacts: `24px`, and `44px` for a finger from the medium size up. */
        readonly target?: string;
    };
    /** The new tick, or a new list with the newest value last; with `type="radio"` the chosen value. With `type="radio"` a form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<NoInfer<SentChoiceCard<TModel, TType, TValue>>, ChoiceCardModel, TModel>;
}

/** The props of `UiInputChoiceCheckbox`. `TModel` is what it holds: yes or no, or a list. */
export interface UiInputChoiceCheckboxProps<TModel extends ChoiceTicks = boolean> {
    /** Ticked or not; or a list, in which the box puts its `value`. Unset: the box keeps it itself. */
    modelValue?: TModel;
    /** What it is worth in the list, or as the choice; also the text a form sends. */
    value?: NoInfer<TModel extends readonly (infer T)[] ? T : ChoiceValue>;
    /** The visible text. The slot wins. */
    label?: string;
    /** A second, quieter line. Unset: none. */
    note?: string;
    /** Size. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `tonal`: a pale fill before the choice. Unset: only the line. */
    variant?: 'tonal';
    /** `error` also writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui reads the control. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** Answers to the pointer and to keyboard focus. Unset: no answer. */
    animate?: 'hover';
    /** Colour role: the theme's, or your own. Unset: the page's text colour. */
    color?: Color;
    /** The text first and the mark at the end of the row, at full width. */
    reverse?: boolean;
    /** Some of what it stands for is ticked. It looks and reads as mixed until you set it back; a press still sends true or false. */
    indeterminate?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** Cannot be changed. It keeps its focus stop and is sent with a form. */
    readonly?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Corner of the box, at most a quarter of its side. */
        readonly 'border-radius'?: string;
        /** The drawing of the mark as a mask, `url(heart.svg)`, black where it is drawn. On a thumb: the drawing that lies on it. In a rating: the empty star. */
        readonly 'mark-icon'?: string;
        /** The drawing when ticked. In a rating: the full star. Unset takes `mark-icon`. */
        readonly 'active-mark-icon'?: string;
        /** Side of the box, height of a switch. */
        readonly size?: string;
        /** Line of the box and of the track; a card takes half of it, a chosen card all. With a unit: `0px` for none, then add `variant="tonal"`. */
        readonly 'border-width'?: string;
        /** Step of the distances: beside the mark, and inside a card. */
        readonly padding?: string;
        /** Colour of the mark on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of what is ticked while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the mark while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Colour of the mark before the choice. With it the mark is seen before the tick, and a switch colours its thumb. Not in the error state. */
        readonly 'mark-color'?: ColorTriplet;
        /** Size of the mark, a number: `1` is css-ui's. */
        readonly 'mark-size'?: number | `var(--${string})`;
        /** Size of the mark when ticked. Unset takes `mark-size`. */
        readonly 'active-mark-size'?: number | `var(--${string})`;
        /** Colour of the lines before the choice. Unset takes the theme's border colour, else the page's text colour at 60%. */
        readonly 'border-color'?: ColorTriplet;
        /** Colour of the lines when ticked or engaged. Unset takes `border-color`, else the fill a tone deeper. */
        readonly 'active-border-color'?: ColorTriplet;
        /** Time of the mark, the thumb and the gliding shape. */
        readonly duration?: string;
        /** Colour of what is ticked. Prefer `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Least height of what reacts: `24px`, and `44px` for a finger from the medium size up. */
        readonly target?: string;
    };
    /** The new tick, or a new list with the newest value last. */
    'onUpdate:modelValue'?: Listener<NoInfer<SentTicks<TModel>>, ChoiceTicks, TModel>;
}

/** The props of `UiInputChoiceRadio`. `T` is the type of the value. */
export interface UiInputChoiceRadioProps<T extends ChoiceValue = ChoiceValue> {
    /** The chosen value; `null` for none. Inside a UiInputChoiceRadioGroup the group holds it. */
    modelValue?: T | null;
    /** What it is worth as the choice; also the text a form sends. */
    value?: Offered<T>;
    /** The visible text. The slot wins. */
    label?: string;
    /** A second, quieter line. Unset: none. */
    note?: string;
    /** Size. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `tonal`: a pale fill before the choice. Unset: only the line. */
    variant?: 'tonal';
    /** `error` also writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui reads the control. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** Answers to the pointer and to keyboard focus. Unset: no answer. */
    animate?: 'hover';
    /** Colour role: the theme's, or your own. Unset: the page's text colour. */
    color?: Color;
    /** The text first and the mark at the end of the row, at full width. */
    reverse?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** Cannot be changed. It keeps its focus stop and is sent with a form. */
    readonly?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Side of the box, height of a switch. */
        readonly size?: string;
        /** Line of the box and of the track; a card takes half of it, a chosen card all. With a unit: `0px` for none, then add `variant="tonal"`. */
        readonly 'border-width'?: string;
        /** Step of the distances: beside the mark, and inside a card. */
        readonly padding?: string;
        /** Colour of the mark on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of what is ticked while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the mark while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Colour of the mark before the choice. With it the mark is seen before the tick, and a switch colours its thumb. Not in the error state. */
        readonly 'mark-color'?: ColorTriplet;
        /** Size of the mark, a number: `1` is css-ui's. */
        readonly 'mark-size'?: number | `var(--${string})`;
        /** Size of the mark when ticked. Unset takes `mark-size`. */
        readonly 'active-mark-size'?: number | `var(--${string})`;
        /** Colour of the lines before the choice. Unset takes the theme's border colour, else the page's text colour at 60%. */
        readonly 'border-color'?: ColorTriplet;
        /** Colour of the lines when ticked or engaged. Unset takes `border-color`, else the fill a tone deeper. */
        readonly 'active-border-color'?: ColorTriplet;
        /** Time of the mark, the thumb and the gliding shape. */
        readonly duration?: string;
        /** Colour of what is ticked. Prefer `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Least height of what reacts: `24px`, and `44px` for a finger from the medium size up. */
        readonly target?: string;
    };
    /** The chosen value. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<Told<T>, ChoiceValue, T>;
}

/** The props of `UiInputChoiceRadioGroup`. `T` is the type of the value. */
export interface UiInputChoiceRadioGroupProps<T extends ChoiceValue = ChoiceValue> {
    /** The chosen value; `null` for none. Unset: the group keeps it itself. */
    modelValue?: T | null;
    /** Drawn as Radios, with their `note` and `disabled`. Unset: put Radios or Cards in the slot. */
    options?: readonly ChoiceOption<Offered<T>>[];
    /** The name for screen readers, not drawn. In a UiField leave it out: the name is the field's. */
    label?: string;
    /** Name in the form data. Unset: a made one, so that the arrow keys work. */
    name?: string;
    /** Id of a form elsewhere on the page. Unset: the form around it. */
    form?: string;
    /** An answer is needed. Unset: what the Field says. */
    required?: boolean;
    /** Size of its radios. A radio's own wins, as with the looks below. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `tonal`: a pale fill before the choice. Unset: only the line. */
    variant?: 'tonal';
    /** `error` also writes `aria-invalid="true"` on the group; `success` is only a look. Unset: css-ui reads the control. Say in a text what is wrong. */
    status?: 'success' | 'error';
    /** Answers to the pointer and to keyboard focus. Unset: no answer. */
    animate?: 'hover';
    /** Colour role: the theme's, or your own. Unset: the page's text colour. */
    color?: Color;
    /** The text first and the mark at the end of the row, at full width. */
    reverse?: boolean;
    /** None can be used, and nothing is sent with a form. */
    disabled?: boolean;
    /** The choice cannot be changed. It keeps its focus stop and is sent with a form. */
    readonly?: boolean;
    /** The chosen value. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<Told<T>, ChoiceValue, T>;
}

/** What `UiInputChoiceRating` takes beside the native attributes of its root. */
export interface UiInputChoiceRatingProps {
    /** How many stars, a whole number; `null` or `0` for none. Unset: it keeps the value itself. */
    modelValue?: number | null;
    /** The name for screen readers, not drawn. In a UiField leave it out: the name is the field's. */
    label?: string;
    /** How many stars there are, a whole number. */
    max?: number;
    /** The name of a star for screen readers. Unset is English: `1 star`, `3 stars`. */
    itemLabel?: ((value: number) => string);
    /** Name in the form data. Unset: a made one, so that the arrow keys work. */
    name?: string;
    /** Id of a form elsewhere on the page. Unset: the form around it. */
    form?: string;
    /** An answer is needed. Unset: what the Field says. */
    required?: boolean;
    /** Size. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `error` also writes `aria-invalid="true"` on the group; `success` is only a look. Unset: css-ui reads the control. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** Answers to the pointer and to keyboard focus. Unset: no answer. */
    animate?: 'hover';
    /** Colour role: the theme's, or your own. Unset: the page's text colour. */
    color?: Color;
    /** None can be used, and nothing is sent with a form. */
    disabled?: boolean;
    /** The choice cannot be changed. It keeps its focus stop and is sent with a form. */
    readonly?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Colour of the stars a click would give. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Side of one star. */
        readonly 'star-size'?: string;
        /** The drawing of the mark as a mask, `url(heart.svg)`, black where it is drawn. On a thumb: the drawing that lies on it. In a rating: the empty star. */
        readonly 'mark-icon'?: string;
        /** The drawing when ticked. In a rating: the full star. Unset takes `mark-icon`. */
        readonly 'active-mark-icon'?: string;
        /** Colour of the lines before the choice. Unset takes the theme's border colour, else the page's text colour at 60%. */
        readonly 'border-color'?: ColorTriplet;
        /** Colour of the lines when ticked or engaged. Unset takes `border-color`, else the fill a tone deeper. */
        readonly 'active-border-color'?: ColorTriplet;
        /** Time of the mark, the thumb and the gliding shape. */
        readonly duration?: string;
        /** Colour of what is ticked. Prefer `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Least height of what reacts: `24px`, and `44px` for a finger from the medium size up. */
        readonly target?: string;
    };
    /** The chosen number of stars. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: ((_value: number) => any);
}

/** The props of `UiInputChoiceSegmented`. `T` is the type of the values. */
export interface UiInputChoiceSegmentedProps<T extends ChoiceValue = ChoiceValue, TMultiple extends boolean | undefined = false> {
    /** The chosen value, `null` for none; with `multiple` a list. Unset: it keeps the value itself. */
    modelValue?: Held<T, TMultiple>;
    /** The segments, each value once. */
    options: readonly ChoiceSegment<Offered<T>>[];
    /** Several can be chosen: `modelValue` is a list. */
    multiple?: TMultiple;
    /** The name for screen readers, not drawn. In a UiField leave it out: the name is the field's. */
    label?: string;
    /** Name in the form data. Unset: radios get a made one, checkboxes none. */
    name?: string;
    /** Id of a form elsewhere on the page. Unset: the form around it. */
    form?: string;
    /** An answer is needed. Unset: what the Field says. Does nothing with `multiple`. */
    required?: boolean;
    /** Size. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `outlined`: a line in place of the fill. Unset: the filled box. */
    variant?: 'outlined';
    /** `error` also writes `aria-invalid="true"` on the group; `success` is only a look. Unset: css-ui reads the control. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** Answers to the pointer and to keyboard focus. Unset: no answer. */
    animate?: 'hover';
    /** Colour role: the theme's, or your own. Unset: the page's text colour. */
    color?: Color;
    /** None can be used, and nothing is sent with a form. */
    disabled?: boolean;
    /** The choice cannot be changed. It keeps its focus stop and is sent with a form. */
    readonly?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Line of the outlined box takes half of it. */
        readonly 'border-width'?: string;
        /** Step of the distances inside a segment. */
        readonly padding?: string;
        /** Text of the chosen segment. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Corner of the box. */
        readonly 'border-radius'?: string;
        /** Colour of the lines before the choice. Unset takes the theme's border colour, else the page's text colour at 60%. */
        readonly 'border-color'?: ColorTriplet;
        /** Colour of the lines when ticked or engaged. Unset takes `border-color`, else the fill a tone deeper. */
        readonly 'active-border-color'?: ColorTriplet;
        /** Time of the mark, the thumb and the gliding shape. */
        readonly duration?: string;
        /** Colour of what is ticked. Prefer `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Least height of what reacts: `24px`, and `44px` for a finger from the medium size up. */
        readonly target?: string;
    };
    /** The chosen value. With `multiple` a new list, the newest last. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
}

/** What `UiInputChoiceSwitch` takes beside the native attributes of its control. */
export interface UiInputChoiceSwitchProps {
    /** On or off. Unset: the switch keeps it itself. */
    modelValue?: boolean;
    /** The text a form sends while it is on. Unset: `on`. */
    value?: string;
    /** The visible text. The slot wins. */
    label?: string;
    /** A second, quieter line. Unset: none. */
    note?: string;
    /** Size. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** `tonal`: a pale fill before the choice. Unset: only the line. */
    variant?: 'tonal';
    /** `error` also writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui reads the control. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** Answers to the pointer and to keyboard focus. Unset: no answer. */
    animate?: 'hover';
    /** Colour role: the theme's, or your own. Unset: the page's text colour. */
    color?: Color;
    /** The text first and the mark at the end of the row, at full width. */
    reverse?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** Cannot be changed. It keeps its focus stop and is sent with a form. */
    readonly?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Length of the track. */
        readonly 'switch-width'?: string;
        /** The drawing of the mark as a mask, `url(heart.svg)`, black where it is drawn. On a thumb: the drawing that lies on it. In a rating: the empty star. */
        readonly 'mark-icon'?: string;
        /** The drawing when ticked. In a rating: the full star. Unset takes `mark-icon`. */
        readonly 'active-mark-icon'?: string;
        /** Side of the box, height of a switch. */
        readonly size?: string;
        /** Line of the box and of the track; a card takes half of it, a chosen card all. With a unit: `0px` for none, then add `variant="tonal"`. */
        readonly 'border-width'?: string;
        /** Step of the distances: beside the mark, and inside a card. */
        readonly padding?: string;
        /** Colour of the mark on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of what is ticked while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the mark while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Colour of the mark before the choice. With it the mark is seen before the tick, and a switch colours its thumb. Not in the error state. */
        readonly 'mark-color'?: ColorTriplet;
        /** Size of the mark, a number: `1` is css-ui's. */
        readonly 'mark-size'?: number | `var(--${string})`;
        /** Size of the mark when ticked. Unset takes `mark-size`. */
        readonly 'active-mark-size'?: number | `var(--${string})`;
        /** Colour of the lines before the choice. Unset takes the theme's border colour, else the page's text colour at 60%. */
        readonly 'border-color'?: ColorTriplet;
        /** Colour of the lines when ticked or engaged. Unset takes `border-color`, else the fill a tone deeper. */
        readonly 'active-border-color'?: ColorTriplet;
        /** Time of the mark, the thumb and the gliding shape. */
        readonly duration?: string;
        /** Colour of what is ticked. Prefer `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Least height of what reacts: `24px`, and `44px` for a finger from the medium size up. */
        readonly target?: string;
    };
    /** The new state. */
    'onUpdate:modelValue'?: ((_value: boolean) => any);
}

/** The props of `UiInputSelect`. `T` is the type of the values. */
export interface UiInputSelectProps<T extends ChoiceValue = ChoiceValue, TPlaceholder extends string | undefined = undefined> {
    /** The value of the chosen option. `null`: nothing chosen. Unset: the select keeps its value itself, starting with the first entry. */
    modelValue?: T | null;
    /** The entries, or groups of entries. `note` is a second line; a browser without the new list shows it after the label. Each value once. */
    options: Entries<Offered<T>>;
    /** Text of a first, empty entry, such as "Choose a country". It can be chosen again, so the value may be `null`. Unset: no such entry. */
    placeholder?: TPlaceholder;
    /** The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`. */
    label?: string;
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners of the box. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'pill';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the state and says it to screen readers; `success` is only a look. Unset: an error comes from the UiField around it, or from the browser's own check. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy`. The value cannot be changed meanwhile; focus and opening stay in use. */
    loading?: boolean;
    /** The value can be read, focused and sent, not changed. A dashed line shows it. */
    readonly?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Height at which the open list scrolls. Never more than 70% of the screen's height. */
        readonly 'list-max-height'?: string;
        /** Room between the box and the list. */
        readonly 'list-gap'?: string;
        /** Corner of the list. A row has it less 4px. */
        readonly 'list-radius'?: string;
        /** Padding of the box. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner of the box. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Edge of a filled or tonal box. With a unit: `0px` for none. */
        readonly 'border-width'?: string;
        /** Line of `outlined` and `underlined`. */
        readonly 'outlined-border-width'?: string;
        /** How far that line moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged or focused: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of what is chosen: tags, marks, the tint of a row. Unset takes the role. */
        readonly 'accent-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Fill; the line of outlined and underlined. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged or focused. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged or focused. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged or focused. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged or focused. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** The value of the chosen option; `null` when the empty entry of `placeholder` is chosen. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<SentSelect<Told<T>, TPlaceholder>, ChoiceValue, T>;
}

/** The props of `UiInputSelectChips`. `T` is the type of the values. */
export interface UiInputSelectChipsProps<T extends ChoiceValue = ChoiceValue, TMultiple extends boolean | undefined = true> {
    /** The chosen values, or one with `:multiple="false"`. Unset: the chips keep it themselves. */
    modelValue?: Held<T, TMultiple>;
    /** The chips. `note` is not drawn. Each value once. */
    options: readonly ChoiceOption<Offered<T>>[];
    /** Several values, with checkboxes. `false`: one, with radios. */
    multiple?: TMultiple;
    /** The accessible name of the group. Unset: the name comes from UiField or `aria-label`. */
    label?: string;
    /** Name in a form. Unset: radios get a made one, checkboxes none. */
    name?: string;
    /** Id of the form it belongs to. Unset: the form around it. */
    form?: string;
    /** One must be chosen. Unset: what UiField says. With several values the browser has no such rule: check it yourself and set `status`. */
    required?: boolean;
    /** As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners of each chip. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'pill';
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the state and says it to screen readers; `success` is only a look. Unset: an error comes from the UiField around it, or from the browser's own check. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Room in a chip. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner of a chip. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Colour of a chosen chip. Unset takes the role. */
        readonly 'accent-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
    };
    /** The chosen values, a new list with the newest last; with `:multiple="false"` the chosen one. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
}

/** The props of `UiInputSelectList`. `T` is the type of the values. */
export interface UiInputSelectListProps<T extends ChoiceValue = ChoiceValue, TMultiple extends boolean | undefined = false> {
    /** The chosen value, or a list with `multiple`. Unset: the list keeps it itself. */
    modelValue?: Held<T, TMultiple>;
    /** The rows, or groups of rows under a heading. Each value once. Keep chosen ones in it, or their tag is missing. */
    options: Entries<Offered<T>>;
    /** Several values, with checkboxes. Unset: one, with radios. */
    multiple?: TMultiple;
    /** The accessible name of the list. Unset: the name comes from UiField or `aria-label`. */
    label?: string;
    /** The words in the empty box; they stay the name of the control that opens the list. Unset: the words of `label`, else "Choose". */
    placeholder?: string;
    /** Whether the list is open: `v-model:open`. Unset: closed at first, then the user decides. */
    open?: boolean;
    /** The list lies over everything, also outside a box that cuts its content. An `open` from the start then shows only once the page's script runs. Unset: a `<details>`. */
    popover?: boolean;
    /** A cross on each tag, for the pointer; the keyboard takes a tag away in the list. Only with `multiple`. */
    removable?: boolean;
    /** One line: the chosen ones are counted, not shown. */
    compact?: boolean;
    /** With `compact`: the words after the number, "3 days chosen". */
    countText?: string;
    /** A search box in the list that hides the rows without its text. */
    filterable?: boolean;
    /** The words in the empty search box. */
    filterPlaceholder?: string;
    /** The accessible name of the search box. Unset: the words of `filterPlaceholder`. */
    filterLabel?: string;
    /** Shown when no row is left. */
    emptyText?: string;
    /** Name in a form. Unset: radios get a made one, checkboxes none. */
    name?: string;
    /** Id of the form it belongs to. Unset: the form around it. */
    form?: string;
    /** One must be chosen. Unset: what UiField says. With several values the browser has no such rule: check it yourself and set `status`. */
    required?: boolean;
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners of the box. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'pill';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the state and says it to screen readers; `success` is only a look. Unset: an error comes from the UiField around it, or from the browser's own check. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy`. The value cannot be changed meanwhile; focus, opening and filter stay in use. */
    loading?: boolean;
    /** The value can be read, focused and sent, not changed. A dashed line shows it. */
    readonly?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Corner of a tag. `'5em'` for a pill. */
        readonly 'tag-radius'?: string;
        /** Opacity of the placeholder. */
        readonly 'placeholder-opacity'?: number | `var(--${string})`;
        /** How high (z-index) a box whose list is open lies over the rest. Not with `popover`. */
        readonly layer?: number | `var(--${string})`;
        /** Height at which the open list scrolls. Never more than 70% of the screen's height. */
        readonly 'list-max-height'?: string;
        /** Room between the box and the list. */
        readonly 'list-gap'?: string;
        /** Corner of the list. A row has it less 4px. */
        readonly 'list-radius'?: string;
        /** Padding of the box. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner of the box. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Edge of a filled or tonal box. With a unit: `0px` for none. */
        readonly 'border-width'?: string;
        /** Line of `outlined` and `underlined`. */
        readonly 'outlined-border-width'?: string;
        /** How far that line moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged or focused: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of what is chosen: tags, marks, the tint of a row. Unset takes the role. */
        readonly 'accent-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Fill; the line of outlined and underlined. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged or focused. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged or focused. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged or focused. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged or focused. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** The list opened or closed. */
    'onUpdate:open'?: ((_open: boolean) => any);
    /** The text of the filter, at each change; empty when the list closes. */
    onFilter?: ((_text: string) => any);
    /** The chosen value; with `multiple` a new list, the newest last. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
    'onUpdate:modelValue'?: Listener<Sent<Told<T>, TMultiple>, undefined, TMultiple>;
}

/** What `UiInputSelectTags` takes beside the native attributes of its text box. */
export interface UiInputSelectTagsProps {
    /** The tags. Unset: the box keeps them itself. */
    modelValue?: readonly string[];
    /** The accessible name of the text box, such as "Add a guest". Unset: the name comes from UiField. */
    label?: string;
    /** Name in a form: each tag is sent under it. Unset: nothing is sent. */
    name?: string;
    /** Id of the form it belongs to. Unset: the form around it. */
    form?: string;
    /** Says why a tag is wrong, in a few words: "not an address". The tag is marked and its cross says the reason. It is still sent. Unset: no tag is wrong. */
    tagError?: ((tag: string) => string | undefined);
    /** First word of the name of each cross; the tag follows. */
    removeLabel?: string;
    /** Tags that cannot be removed: they have no cross. Unset: all can. */
    fixed?: readonly string[];
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners of the box. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'pill';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the state and says it to screen readers; `success` is only a look. Unset: an error comes from the UiField around it, or from the browser's own check. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy`. The value cannot be changed meanwhile; focus and copying stay in use. */
    loading?: boolean;
    /** The value can be read, focused and sent, not changed. A dashed line shows it. */
    readonly?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Corner of a tag. `'5em'` for a pill. */
        readonly 'tag-radius'?: string;
        /** Opacity of the placeholder. */
        readonly 'placeholder-opacity'?: number | `var(--${string})`;
        /** Padding of the box. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner of the box. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Edge of a filled or tonal box. With a unit: `0px` for none. */
        readonly 'border-width'?: string;
        /** Line of `outlined` and `underlined`. */
        readonly 'outlined-border-width'?: string;
        /** How far that line moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged or focused: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of what is chosen: tags, marks, the tint of a row. Unset takes the role. */
        readonly 'accent-color'?: ColorTriplet;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Fill; the line of outlined and underlined. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged or focused. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged or focused. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged or focused. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged or focused. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** A new list, the new tag last. */
    'onUpdate:modelValue'?: ((_value: string[]) => any);
}

/** What `UiInputTextarea` takes beside the native attributes of its control. */
export interface UiInputTextareaProps {
    /** The text. Unset: the box keeps its value itself. */
    modelValue?: string;
    /** Set by `v-model.trim` and `v-model.lazy`. Unset: every change is sent as typed. */
    modelModifiers?: { trim?: boolean | undefined; lazy?: boolean | undefined; };
    /** The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`; inside a UiField leave it out. */
    label?: string;
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** As tall as a button of the same size. Unset is `md`. `xs` and `sm` are for screens with a mouse: a phone zooms the page on focus. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'pill';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the mark and writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui shows an error by itself when the control is invalid. Say in a text what is wrong. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy="true"` on the box. The control stays in use: add `readonly` to stop typing. */
    loading?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** Can be read, focused and copied, not changed. A dashed line shows it. */
    readonly?: boolean;
    /** A short text before the value: `€`. Hidden from screen readers: say the unit in the label. Unset draws none. */
    prefix?: string;
    /** A short text after the value: `kg`. Hidden from screen readers: say the unit in the label. Unset draws none. */
    suffix?: string;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Lowest height, in lines. Unset: 3. */
        readonly 'textarea-rows'?: number | `var(--${string})`;
        /** The height in lines at which it stops growing and scrolls. Unset: 10. */
        readonly 'textarea-max-rows'?: number | `var(--${string})`;
        /** Padding. The gap and every size derive from it. */
        readonly padding?: string;
        /** Corner radius. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Width of the edge of a filled or tonal box. With a unit: `0px` for none. */
        readonly 'border-width'?: string;
        /** Border width of `outlined`, line width of `underlined`. */
        readonly 'outlined-border-width'?: string;
        /** How far the line of outlined and underlined moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the placeholder. */
        readonly 'placeholder-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged or focused: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** Fill; the line of outlined and underlined. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text and icon on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged or focused. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text and icon while engaged or focused. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged or focused. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged or focused. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** The new value, at each key, or on leaving the box with `.lazy`. */
    'onUpdate:modelValue'?: ((_value: string) => any);
}

/** What `UiInputUpload` takes beside the native attributes of its input. `TMultiple` decides the type of the value. */
export interface UiInputUploadProps<TMultiple extends boolean | undefined = false> {
    /** The held file, or a list with `multiple`; `null` or `[]` when empty. The native input always holds the same files, so a plain form sends them. Unset: the control keeps them itself. */
    modelValue?: Held<File, TMultiple>;
    /** Several files. A new choice replaces the old one. Unset: one file. */
    multiple?: TMultiple;
    /** What may be chosen: endings and types with commas, `.pdf,image/*`. Checked for dropped and pasted files too. Write the ending beside the type: a browser does not know every type. Unset: any file. */
    accept?: string;
    /** The largest size of one file, in bytes: `4_000_000` is 4 MB. Unset: no limit. */
    maxSize?: number;
    /** The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`. Inside a UiField leave it out. */
    label?: string;
    /** The look of a file held over the box. Unset: the component sees it by itself. `true` or `false` forces it, for an app that takes drops on the whole page. A `disabled` or `loading` box never has it. */
    over?: boolean;
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** As tall as a button of the same size. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. Unset keeps css-ui's small corner. */
    shape?: 'rounded' | 'pill';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the mark and writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui shows an error by itself when the control is invalid. Say in a text what is wrong: `error` of UiField. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy="true"`. Nothing can be chosen, dropped or pasted; focus and files stay, and a form still sends them. */
    loading?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding. Every size derives from it. */
        readonly padding?: string;
        /** Corner radius. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Width of the edge of a filled or tonal box. With a unit: `0px` for none. */
        readonly 'border-width'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Width of the line of `outlined` and `underlined`, and of the dashes of a zone. */
        readonly 'outlined-border-width'?: string;
        /** How far the line moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged, focused or with a file held over it: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** The role: fill, line, tint, drawings. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** Files that were not taken, each with its reason: `type`, `size` or `count`. Sent after `update:modelValue`. */
    onRefuse?: ((_files: readonly RefusedFile[]) => any);
    /** The held files, after a choice, a drop, a paste or a form reset. Files that were refused are not in it. */
    'onUpdate:modelValue'?: Listener<SentFiles<TMultiple>, undefined, TMultiple>;
}

/** What `UiInputUploadAvatar` takes beside the native attributes of its input. */
export interface UiInputUploadAvatarProps {
    /** The chosen picture, `null` when empty. The native input always holds the same file, so a plain form sends it. Unset: the control keeps it itself. */
    modelValue?: File | null;
    /** What may be chosen: endings and types with commas, `.pdf,image/*`. Checked for dropped and pasted files too. Write the ending beside the type: a browser does not know every type. Unset: any picture. */
    accept?: string;
    /** The largest size of one file, in bytes: `4_000_000` is 4 MB. Unset: no limit. */
    maxSize?: number;
    /** The accessible name, written as `aria-label`. Unset: the name comes from UiField or a `<label>`. Inside a UiField leave it out. */
    label?: string;
    /** Address of the present picture, shown until a file is chosen. Unset or broken: the initials. */
    src?: string;
    /** Shown when there is no picture. Unset: a drawn person. */
    initials?: string;
    /** The look of a file held over the box. Unset: the component sees it by itself. `true` or `false` forces it, for an app that takes drops on the whole page. A `disabled` or `loading` box never has it. */
    over?: boolean;
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** Size of the text, and of what derives from it. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. Unset is round; `rounded` makes it square. */
    shape?: 'rounded';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the mark and writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui shows an error by itself when the control is invalid. Say in a text what is wrong: `error` of UiField. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy="true"`. Nothing can be chosen, dropped or pasted; focus and files stay, and a form still sends them. */
    loading?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width and height. */
        readonly 'avatar-size'?: string;
        /** Between the line and the picture. */
        readonly 'avatar-gap'?: string;
        /** Corner radius. Wins over `shape`. */
        readonly 'border-radius'?: string;
        /** Width of the edge of a filled or tonal one. */
        readonly 'border-width'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Width of the line of `outlined` and `underlined`, and of the dashes of a zone. */
        readonly 'outlined-border-width'?: string;
        /** How far the line moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged, focused or with a file held over it: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** The role: fill, line, tint, drawings. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** The held picture, after a choice, a drop, a paste or a form reset. A refused file is not sent. */
    'onUpdate:modelValue'?: ((_value: File | null) => any);
    /** Files that were not taken, each with its reason: `type`, `size` or `count`. Sent after `update:modelValue`. */
    onRefuse?: ((_files: readonly RefusedFile[]) => any);
}

/** What `UiInputUploadList` takes. `TItem` is the app's own row, with whatever else it holds. */
export interface UiInputUploadListProps<TItem extends UploadItem = UploadItem> {
    /** The rows. Your app sends the files and keeps `status`, `progress` and `message` up to date. */
    items: readonly TItem[];
    /** The accessible name of the list. */
    label?: string;
    /** Name of the button of a waiting or running row. The file's name follows it. */
    stopLabel?: string;
    /** Name of the button that takes a finished or failed row away. The file's name follows it. */
    removeLabel?: string;
    /** The button that tries again. For a screen reader the file's name follows it. */
    retryLabel?: string;
    /** Beside the bar of a waiting row. */
    waitingLabel?: string;
    /** After the size of a sent row. */
    doneLabel?: string;
    /** Before the message of a failed row. */
    errorLabel?: string;
    /** Language of the sizes and the percent, such as `it` or `en-GB`. Unset: English. */
    locale?: string;
    /** Colour role of bar and badge. Unset takes the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Between two rows. */
        readonly 'list-gap'?: string;
        /** Picture or badge of a row. */
        readonly 'thumb-size'?: string;
        /** Height of the bar. */
        readonly 'progress-height'?: string;
        /** Corner radius of a row. */
        readonly 'border-radius'?: string;
        /** Line of a row, 1px at least. */
        readonly 'border-width'?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** The role: bar and badge. Prefer `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** How far the bar moves from the role colour toward the text colour, a percentage. */
        readonly 'line-depth'?: string;
        /** Share of the role colour in the badge, a percentage. */
        readonly 'tonal-opacity'?: string;
        /** Colour of a failed row. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the mark of a sent row. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
    };
    /** Stop or Remove was pressed: `item.status` tells which. The row goes when your app takes it out of `items`. The button is drawn only when you listen. */
    onRemove?: Listener<TItem, UploadItem, TItem>;
    /** Try again was pressed. The button is drawn only when you listen. */
    onRetry?: Listener<TItem, UploadItem, TItem>;
}

/** What `UiInputUploadZone` takes beside the native attributes of its input. `TMultiple` decides the type of the value. */
export interface UiInputUploadZoneProps<TMultiple extends boolean | undefined = false> {
    /** The held file, or a list with `multiple`; `null` or `[]` when empty. The native input always holds the same files, so a plain form sends them. Unset: the control keeps them itself. */
    modelValue?: Held<File, TMultiple>;
    /** Several files. A new choice replaces the old one. Unset: one file. */
    multiple?: TMultiple;
    /** What may be chosen: endings and types with commas, `.pdf,image/*`. Checked for dropped and pasted files too. Write the ending beside the type: a browser does not know every type. Unset: any file. */
    accept?: string;
    /** The largest size of one file, in bytes: `4_000_000` is 4 MB. Unset: no limit. */
    maxSize?: number;
    /** The accessible name, written as `aria-label`. Unset: the name comes from UiField or from the zone's own text. Inside a UiField leave it out. */
    label?: string;
    /** The line of text. Unset: "Drop a file here, or browse", with "files" for `multiple`. */
    text?: string;
    /** The word after `text`, with the look of a link. Unset: "browse" after the default text, none after your own. */
    browse?: string;
    /** A small line under the text: formats, size. Unset: none. */
    hint?: string;
    /** The look of a file held over the box. Unset: the component sees it by itself. `true` or `false` forces it, for an app that takes drops on the whole page. A `disabled` or `loading` box never has it. */
    over?: boolean;
    /** Fill and line. Unset draws the filled box; `outlined` and `tonal` are the everyday ones. */
    variant?: 'filled' | 'tonal' | 'outlined' | 'underlined' | 'plain';
    /** Size of the text, and of what derives from it. Unset is `md`. */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Corners. Unset keeps css-ui's own; `rounded` is rounder. */
    shape?: 'rounded';
    /** Shadow of a filled box: none or stronger. Unset keeps the normal one. */
    elevation?: 'flat' | 'elevated';
    /** What makes it react: hover and keyboard focus, being active, or always. Unset: it reacts to the focus alone. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Colour role. Unset takes the colours of the surface. */
    color?: Color;
    /** `error` draws the mark and writes `aria-invalid="true"`; `success` is only a look. Unset: css-ui shows an error by itself when the control is invalid. Say in a text what is wrong: `error` of UiField. */
    status?: 'error' | 'success';
    /** A turning ring and `aria-busy="true"`. Nothing can be chosen, dropped or pasted; focus and files stay, and a form still sends them. */
    loading?: boolean;
    /** Cannot be used and is not sent with a form. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Room around the icon and the texts. */
        readonly 'zone-padding'?: string;
        /** Corner radius. Wins over `shape`. */
        readonly 'zone-border-radius'?: string;
        /** Length of a dash of the line. */
        readonly dash?: string;
        /** Gap between two dashes. */
        readonly 'dash-gap'?: string;
        /** Time a dash takes to reach the next one while a file is held over the zone. */
        readonly 'march-duration'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Width of the line of `outlined` and `underlined`, and of the dashes of a zone. */
        readonly 'outlined-border-width'?: string;
        /** How far the line moves from the role colour toward the text colour, a percentage. `'25%'` reaches 3:1 on a white page with a bright role. */
        readonly 'line-depth'?: string;
        /** An own colour for the line, in every state: an error no longer colours the line. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of that own colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Share of the role colour in the fill of `variant="tonal"`, a percentage: `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** The same while engaged, focused or with a file held over it: `'24%'`. */
        readonly 'active-tonal-opacity'?: string;
        /** Colour of the error state. Unset takes the theme's `--error`. */
        readonly 'error-color'?: ColorTriplet;
        /** Colour of the success state. Unset takes the theme's `--success`. */
        readonly 'success-color'?: ColorTriplet;
        /** The role: fill, line, tint, drawings. Prefer `color`: set here, it also hides the colour of an error on the line. */
        readonly 'main-color'?: ColorTriplet;
        /** Text on the fill. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Fill while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text while engaged. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the fill. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the fill while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text while engaged. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
    };
    /** Files that were not taken, each with its reason: `type`, `size` or `count`. Sent after `update:modelValue`. */
    onRefuse?: ((_files: readonly RefusedFile[]) => any);
    /** The held files, after a choice, a drop, a paste or a form reset. Files that were refused are not in it. */
    'onUpdate:modelValue'?: Listener<SentFiles<TMultiple>, undefined, TMultiple>;
}

/** What `UiList` takes beside the native attributes of a list. */
export interface UiListProps {
    /** Which rows react: `hover` the one under the pointer or the keyboard, `active` the chosen one. Unset, no row reacts and a chosen row looks like the others. An inner list needs its own. */
    animate?: 'hover' | 'active' | readonly ('hover' | 'active')[];
    /** A thin line between two rows. */
    divided?: boolean;
    /** Rows side by side. */
    horizontal?: boolean;
    /** `elevated`: a shadow under each row. Set the variable `margin` too. Unset casts none. */
    elevation?: 'elevated';
    /** Rows as wide as their content, 55% at least; the row that reacts stretches. */
    spring?: boolean;
    /** Colour role of icons and tints. Unset takes the role around it, or the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Room of a row: 1.5 times this above and below, twice this at the sides. */
        readonly padding?: string;
        /** Margin of each row. Set it with `elevation`, so that the shadows do not touch. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Colour of the icons. The text keeps the page's colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the icon and of the tint in a row that reacts or is chosen. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the icons. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the icon in a row that reacts or is chosen. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Shadow colour of a row that reacts or is chosen, with `elevation`. */
        readonly 'active-shadow-color'?: ColorTriplet;
        /** Corner radius of a row. */
        readonly 'border-radius'?: string;
        /** Border width of a row. Unset draws no border. */
        readonly 'border-width'?: string;
        /** Border colour of a row. It wins over `color`. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiListItem` takes beside the native attributes of its link or button. */
export interface UiListItemProps {
    /** Makes the row a link. Unset, and without `to`, it is no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. The row of the open page is marked by itself. */
    to?: To;
    /** Makes the row a button. A link wins over it. */
    button?: boolean;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. The `animate` is that of the list. Unset follows the router with `to`; `false` never marks it. */
    current?: boolean;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. The `animate` is that of the list. */
    active?: boolean;
    /** `always`: the row always looks chosen, whatever the list's `animate`. Unset follows the list. */
    animate?: 'always';
    /** Dimmed; it does not react and cannot be followed or pressed. */
    disabled?: boolean;
    /** The icon before or after the label. Unset is `start`. */
    iconPlacement?: IconPlacement;
    /** The accessible name of a link or a button without words. Unset: the text is the name. Not written on a plain row. */
    label?: string;
}

/** What `UiListOpeningHours` takes beside the native attributes of a list. */
export interface UiListOpeningHoursProps {
    /** The rows, drawn in the order given. */
    items: readonly OpeningHoursItem[];
    /** Which day is today: `'auto'` finds it in `timeZone` once the page has loaded, a number (1 is Monday, 7 is Sunday) marks that day in the server's HTML too. Unset marks no row. */
    today?: 'auto' | 1 | 2 | 3 | 4 | 5 | 6 | 7;
    /** Language of the day names. Unset means `en`. */
    locale?: string;
    /** Time zone of the shop, not of the visitor, for `today="auto"`. Unset means `UTC`. */
    timeZone?: string;
    /** What a closed row says when its item has no `hours`. */
    closedLabel?: string;
    /** Which rows get a deeper stripe: under the pointer or the keyboard, those with `active`, or all. Unset, no row reacts. */
    animate?: 'hover' | 'active' | 'always' | readonly ('hover' | 'active' | 'always')[];
    /** The stripes run to both edges of the window. */
    infinite?: boolean;
    /** Rows side by side. */
    horizontal?: boolean;
    /** `elevated`: a shadow under each row. Unset casts none. */
    elevation?: 'elevated';
    /** Rows as wide as their content; the engaged row stretches. */
    spring?: boolean;
    /** Colour role of the ordinary stripes. Unset takes the role around the list, or the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding of a row: 1.5 times this above and below, 2.5 times at the sides. */
        readonly padding?: string;
        /** Margin of a row. */
        readonly margin?: string;
        /** Time of every change. */
        readonly duration?: string;
        /** Stripe of today's row. */
        readonly 'success-color'?: ColorTriplet;
        /** Stripe of a closed row. */
        readonly 'error-color'?: ColorTriplet;
        /** Stripe of an ordinary row. */
        readonly 'main-color'?: ColorTriplet;
        /** Stripe of an engaged ordinary row. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Corner radius of a row. */
        readonly 'border-radius'?: string;
        /** Border width of a row. */
        readonly 'border-width'?: string;
        /** Border colour of a row. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
        /** Opacity of an icon, and of a border in the role colour. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of an icon in an engaged row. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Shadow colour of an engaged row, with `elevation`. */
        readonly 'active-shadow-color'?: ColorTriplet;
    };
}

/** What `UiPanel` takes beside the native attributes of its root. */
export interface UiPanelProps {
    /** The picture behind the content, cropped to cover. `alt` is required: `''` when it only decorates. Unset: no picture; the slot `media` takes a video or anything else. */
    image?: ImageSource;
    /** A page behind the content: the attributes of an `<iframe>`. `src` and `title` are required. With `sizeFromMedia` it needs the variable `aspect-ratio`. Unset: none. */
    iframe?: PanelIframe;
    /** Dark layer between media and content. `gradient` darkens only the foot: use it with `placement="bottom"` and keep the text in the lower 40 %. Unset: over media the text has only a shadow, enough on a dark picture, not on a light one. */
    overlay?: boolean | 'gradient';
    /** Where the content stands in the panel. With `center` and `bottom` put one element around the content: several would stand side by side. Unset: at the top. */
    placement?: 'top' | 'center' | 'bottom';
    /** The media sets the height of the panel. Use one picture, video or iframe, and a short text: a longer one runs out at the bottom. Unset: the content sets the height; give a `min-height`. */
    sizeFromMedia?: boolean;
    /** A shadow on the text, also over a plain scrim. Unset: css-ui draws it by itself over media without a scrim and with `gradient`. */
    textShadow?: boolean;
    /** Tag of the panel. */
    as?: 'div' | 'section' | 'header' | 'article';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Opacity of the scrim, from 0 to 1. Unset: 0.75. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Colour of the scrim. Unset: black, whatever the theme. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Colour of the content while there is a picture or a scrim. Unset: white, whatever the theme. */
        readonly 'on-overlay-color'?: ColorTriplet;
        /** Padding of the content. The media stays edge to edge. */
        readonly padding?: string;
        /** An image, for example a gradient, in place of the scrim's colour. */
        readonly 'overlay-image'?: string;
        /** `url()` of the CSS picture on a `<div>` in the slot `media`. */
        readonly 'background-image'?: string;
        /** Height of the media as a share of its width, for an iframe that sets the size: `56.25%` is 16:9. */
        readonly 'aspect-ratio'?: string;
        /** Opacity of the scrim's colour, on top of `overlay-opacity`. Unset: 1. */
        readonly 'overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the content's colour. Unset: 1. */
        readonly 'on-overlay-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiPanelAction` takes beside the native attributes of its root. */
export interface UiPanelActionProps {
    /** The title, drawn as a heading. The slot `title` wins over it. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. It changes the tag, not the look. */
    headingLevel?: HeadingLevel;
    /** The text under the title, as one paragraph. For more, use the default slot. Unset: no paragraph. */
    text?: string;
    /** The picture behind the text. `alt` is required: `''` when it only decorates. Unset: no picture; the slot `media` takes a video or anything else. */
    image?: ImageSource;
    /** Dark layer between picture and text. `gradient` darkens only the foot: use it with `placement="bottom"`. Unset: the text has only its shadow, enough on a dark picture, not on a light one. */
    overlay?: boolean | 'gradient';
    /** Where title, text and actions stand in a panel taller than they are. `center` also centres the lines, unless the actions stand beside the text. Unset: at the top. */
    placement?: 'top' | 'center' | 'bottom';
    /** Where the actions stand. `left` and `right` put them beside the text while there is room, else under it; on right-to-left pages the two sides change places. Unset: below. */
    actionsPlacement?: 'below' | 'left' | 'right';
    /** The picture sets the height of the panel. Keep the text short: a longer one runs out at the bottom. Unset: the content sets it, and `min-height` makes it taller. */
    sizeFromMedia?: boolean;
    /** Colour role of the buttons inside. It never colours the panel. Unset: the buttons keep the colours around the panel. */
    color?: Color;
    /** Tag of the panel. */
    as?: 'div' | 'section' | 'header' | 'article';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Padding of the content, and the space before the actions. Half of it lies between two other parts, and between two actions. */
        readonly padding?: string;
        /** Longest line of the title and of the text. `none`: the whole panel. */
        readonly 'text-width'?: string;
        /** Opacity of the scrim, from 0 to 1. Unset: 0.75. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Colour of the scrim. Unset: black, whatever the theme. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Colour of the content while there is a picture or a scrim. Unset: white, whatever the theme. */
        readonly 'on-overlay-color'?: ColorTriplet;
        /** An image, for example a gradient, in place of the scrim's colour. */
        readonly 'overlay-image'?: string;
        /** `url()` of the CSS picture on a `<div>` in the slot `media`. */
        readonly 'background-image'?: string;
        /** Height of the media as a share of its width, for an iframe that sets the size: `56.25%` is 16:9. */
        readonly 'aspect-ratio'?: string;
        /** Opacity of the scrim's colour, on top of `overlay-opacity`. Unset: 1. */
        readonly 'overlay-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the content's colour. Unset: 1. */
        readonly 'on-overlay-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiPanelAurora` takes beside the native attributes of its root. */
export interface UiPanelAuroraProps {
    /** The scene. `horizon`: the light rises behind the edge of a world. `curtain`: upright rays that slide past each other. Unset: `clouds`. */
    sky?: 'clouds' | 'horizon' | 'curtain';
    /** Where the text stands: in the middle and centred, or at the foot. Unset: at the start of the line, half way up. */
    placement?: 'center' | 'bottom';
    /** Round corners, for a panel inside a page. Unset: straight, for a panel from edge to edge. */
    shape?: 'rounded';
    /** Colour role of the light, and of the buttons inside. Unset: the role around the panel, else a silver light in the text colour. */
    color?: Color;
    /** Short line above the title, with a point of light. The slot `overline` wins. Unset: not drawn. */
    overline?: string;
    /** The heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** One paragraph under the title. For more, use the default slot. Unset: none. */
    text?: string;
    /** What moves the light. `hover`: the pointer or the keyboard focus on the panel. `active`: while `active` is set. `always`: from the start, with a rest while the pointer or the focus is on the text. These three draw the pause control. `once`: the light comes up one time and stays. Unset: still. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** The light is held where it is: `v-model:paused`. Without `v-model` it is the start value and the panel keeps the state itself. It has no effect while there is no pause control. */
    paused?: boolean;
    /** Accessible name of the pause control, in the language of the page. It says what the tick does, so it stays the same while held. An empty text counts as unset. */
    pauseLabel?: string;
    /** The light rests and the pause control is hidden. Links and buttons inside still work. */
    disabled?: boolean;
    /** Tag of the panel. */
    as?: 'section' | 'header' | 'div';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Time of one sway of the light. The curtain crosses the panel in 2.5 times this. Unset: `24s`. */
        readonly duration?: string;
        /** Space around the text. A percentage is of the panel's width. Unset: `clamp(24px, 7%, 72px)`. */
        readonly padding?: string;
        /** Least height of the panel. Unset: `26em`. */
        readonly 'min-height'?: string;
        /** Longest line of the title and the text. Unset: `34em`. */
        readonly 'text-width'?: string;
        /** Corner radius. Works without `shape` too, and wins over it. Unset: `28px` with `shape="rounded"`, else the page's `--border-radius`, then none. */
        readonly 'border-radius'?: string;
        /** Strength of the light, 0 to 1. Unset: 0.8. */
        readonly 'glow-opacity'?: number | `var(--${string})`;
        /** How much of the ground lies between the light and the text, 0 to 1. Under 0.64 the text may be hard to read. Unset: 0.68. */
        readonly 'pocket-opacity'?: number | `var(--${string})`;
        /** Strength of the film grain, 0 to 1. Unset: 0.1. */
        readonly 'grain-opacity'?: number | `var(--${string})`;
        /** First colour of the light. Unset: the role's main colour, then the text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Second colour of the light. Unset: the role's active colour, then a hue beside the first. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Third colour of the light. Unset: a hue made from the first two. */
        readonly 'third-color'?: ColorTriplet;
    };
    /** The user held the light (`true`) or let it move again (`false`). */
    'onUpdate:paused'?: ((_value: boolean) => any);
}

/** What `UiPanelBento` takes beside the native attributes of its root. */
export interface UiPanelBentoProps {
    /** Fill of the tiles: `tonal` tints them with the colour role, `outlined` leaves only a line. Unset: `surface`, a quiet fill. */
    variant?: 'surface' | 'tonal' | 'outlined';
    /** Colour role of scenes, tint, light and filled tile. Unset: the page's text colour. */
    color?: Color;
    /** Which tile is engaged, lights up and plays its scene once: the one under the pointer or with the keyboard focus, the one that is `active` or `current`, or all of them. Only `hover` makes the others step back. Unset: no tile reacts. */
    animate?: 'hover' | 'active' | 'always';
    /** Tag of the grid. With `ul` every tile takes `as="li"`. */
    as?: 'div' | 'ul';
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Space between two tiles. Unset: `16px`. */
        readonly gap?: string;
        /** Least height of a tile, where the grid has two or three columns. Unset: `15em`. */
        readonly 'row-height'?: string;
        /** Padding of a tile. Unset: `24px`. */
        readonly padding?: string;
        /** Corner of a tile. Unset: `24px`. */
        readonly 'border-radius'?: string;
        /** Width of the tile's edge line. No line is `0px`, with the unit: a bare `0` also loses the round corners of the media. Unset: `1px`. */
        readonly 'border-width'?: string;
        /** Least height of the media. Unset: `9em`. */
        readonly 'media-height'?: string;
        /** Width of the light on the edge of the engaged tile. Unset: `2px`. */
        readonly 'edge-width'?: string;
        /** Time a scene plays, and the light takes around the edge. Unset: `1s`. */
        readonly duration?: string;
        /** Size of the tiles that step back; `1` keeps them still. Unset: `0.98`. */
        readonly 'back-scale'?: number | `var(--${string})`;
        /** Opacity of the media in the tiles that step back. Unset: `0.45`. */
        readonly 'back-opacity'?: number | `var(--${string})`;
        /** Colour of the scenes, of the tint and of a filled tile. Unset: the role, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Text of a filled tile. Unset: the role's, then the page's surface. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Light on the engaged edge, and an engaged filled tile. Unset: the role's, then the resting colour. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text of an engaged filled tile. Unset: the role's, then the resting colour. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Outer margin of the grid. Unset: the page's `--margin`, then none. */
        readonly margin?: string;
    };
}

/** What `UiPanelBentoScene` takes beside the native attributes of its root. */
export interface UiPanelBentoSceneProps {
    /** Which of css-ui's five drawings. A decoration: never let it stand for real numbers. Put it directly in the slot `media` of a tile. */
    kind: 'bars' | 'orbit' | 'chat' | 'line' | 'toggles';
    /** How many bars, only with `kind="bars"`. Unset: 6. */
    bars?: 5 | 6 | 7;
}

/** What `UiPanelBentoTile` takes beside the native attributes of its root. */
export interface UiPanelBentoTileProps {
    /** Small line above the title. Unset: not drawn. */
    overline?: string;
    /** The title. The slot `title` wins. Unset: not drawn. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** The text under the title. Unset: not drawn. */
    text?: string;
    /** A picture that fills the media, cropped. The slot `media` wins. Unset: no picture. */
    image?: ImageSource;
    /** Where the media stands: before or after the texts. Unset: after them. */
    mediaPlacement?: 'top' | 'bottom';
    /** Size in the grid: two columns, two rows, or both. One `span` on any tile turns css-ui's own arrangement off for all. Unset: the grid arranges three to eight tiles without a hole, the first one large. */
    span?: 'wide' | 'tall' | 'large';
    /** Painted in the colour role: for the one tile to point out. */
    filled?: boolean;
    /** `always` engages this tile whatever the grid's `animate` is: its scene plays once and its edge stays lit until you take it away. Unset: follows the grid. */
    animate?: 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. The `animate` is that of the grid. */
    active?: boolean;
    /** The tile does not react and stays readable. A link tile loses its address. */
    disabled?: boolean;
    /** Tag of the tile; `li` in a grid with `as="ul"`. Ignored when it is a link. */
    as?: 'div' | 'article' | 'li';
    /** Makes the whole tile one link. Put no other link or button in it. Unset: not a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. The `animate` is that of the grid. Unset: not marked. */
    current?: boolean;
}

/** What `UiPanelSimpleTypography` takes beside the native attributes of its root. */
export interface UiPanelSimpleTypographyProps {
    /** Small text above the title, with a short line before it. The slot `overline` wins. Unset: not drawn. */
    overline?: string;
    /** The heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** One paragraph, or a list with one paragraph for each text. An empty text draws none. For bold words or links use the default slot. Unset: no paragraph. */
    text?: string | readonly string[];
    /** Colour role of overline and title; the panel paints no background. Unset: both take the text colour around them. */
    color?: Color;
    /** What engages the panel: its colours change and the title gets a line. `hover` also answers to keyboard focus, `active` needs `active` or `current`. Unset: it does not react. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Tag of the root. Ignored when the panel is a link. */
    as?: 'div' | 'article';
    /** Makes the whole panel one link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Longest line of text. `none`: as wide as its place. Unset: `65ch`. */
        readonly 'max-width'?: string;
        /** Outer margin. `0 auto` puts the panel in the middle of a wider place. Unset: `0`. */
        readonly margin?: string;
        /** Padding. Unset: the page's `--padding`, then none. */
        readonly padding?: string;
        /** Time of the colour change. Unset: the page's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Overline and its short line. Unset: the role's active colour, then its main colour, then the text colour. */
        readonly 'category-color'?: ColorTriplet;
        /** Overline and its short line while engaged. Unset: the resting colour. */
        readonly 'active-category-color'?: ColorTriplet;
        /** Title. Unset: the role's main colour, then the text colour. */
        readonly 'title-color'?: ColorTriplet;
        /** Title while engaged. Unset: `title-color`, then the role's active colour, then the resting colour. */
        readonly 'active-title-color'?: ColorTriplet;
        /** The role's main colour, for this panel only. */
        readonly 'main-color'?: ColorTriplet;
        /** The role's active colour, for this panel only. Unset: the page's, then the main colour. */
        readonly 'active-main-color'?: ColorTriplet;
    };
}

/** What `UiPanelStack` takes beside the native attributes of the deck. */
export interface UiPanelStackProps {
    /** Tag of the deck. `ol`: the order means something. `ul`: it does not. `div`: no list for a screen reader. The slabs follow with `li` or `div`. */
    as?: 'ol' | 'ul' | 'div';
    /** Each slab starts with its number: 01, 02, … A slab with a `number` shows that instead. */
    numbered?: boolean;
    /** A plain list: nothing sticks. */
    loose?: boolean;
    /** The deck scrolls in a box of its own, not with the page. `label` is the name of the box for screen readers, not drawn. `height` is any CSS height; left out, it is 32em. Your attributes, `class` and `style` stay on the deck. Decide it once: a change draws the slabs anew. Unset: no box. */
    boxed?: { label: string; height?: string | undefined; };
    /** Colour role: four tones made from it, in turn. Unset: tones of the page's own colours. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Where the first slab stops, from the top of the screen or of the box. More under a fixed header. Write `0px`, never `0`: without a unit nothing sticks. Unset: 16px. */
        readonly top?: string;
        /** How much lower each next slab stops: the edge a covered slab leaves in sight. Write `0px`, never `0`. Unset: 14px. */
        readonly step?: string;
        /** Space between two slabs before they meet, and in the plain list. Unset: 24px. */
        readonly gap?: string;
        /** Share of its size a slab loses for each slab over it. `0`: none. Unset: 0.04. */
        readonly shrink?: number | `var(--${string})`;
        /** How much darker a slab gets for each slab over it, 0 to 1. Unset: 0.14. */
        readonly dim?: number | `var(--${string})`;
        /** Least height of a slab. Not read in a box, where each slab fills the box. Unset: 26em, less on a low screen. */
        readonly 'slab-height'?: string;
        /** Padding of a slab, and the space between text and picture. */
        readonly padding?: string;
        /** Corner radius of a slab. The picture takes half of it. Unset: 32px. */
        readonly 'border-radius'?: string;
        /** Fill of every slab, in place of the four tones. Set it with `on-main-color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Text of every slab. Set it with `main-color`. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Margin above and below the deck, `32px 0`. Not for a boxed deck. Unset: none. */
        readonly margin?: string;
    };
}

/** What `UiPanelStackSlab` takes beside the native attributes of its root. */
export interface UiPanelStackSlabProps {
    /** A big figure or short word at the head: `24/7`. Unset: none, or the deck's own with `numbered`. */
    number?: string;
    /** Small line in capitals above the title. Without a number it stands at the head of the slab. The slot `overline` wins. Unset: not drawn. */
    overline?: string;
    /** The heading. The slot `title` wins. Unset: no heading. */
    title?: string;
    /** Level of the heading, 1 to 6. The size stays the same. */
    headingLevel?: HeadingLevel;
    /** The running text. For more, use the default slot. Unset: none. */
    text?: string;
    /** The picture: under the text, beside it on a wide deck. Always cropped to fit. The slot `media` wins. Unset: the text takes the whole slab. */
    image?: ImageSource;
    /** This slab does not stick. For one that is taller than the screen. */
    loose?: boolean;
    /** Fills the slab with the role. Unset: the tone of its place in the deck. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. The two colours of this slab; all others go on the deck. */
    vars?: {
        /** Fill of this slab, in place of its tone and of `color`. Set it with `on-main-color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Text of this slab. Set it with `main-color`. */
        readonly 'on-main-color'?: ColorTriplet;
    };
}

/** The props of `UiPanelStrips` that follow no rule. */
export interface UiPanelStripsSharedProps {
    /** `slanted`: leaning strips. `rounded`: separate strips with round corners. Unset: `straight`. */
    shape?: 'straight' | 'slanted' | 'rounded';
    /** `hover`: a strip also opens under the pointer and with keyboard focus. Unset: only the chosen, current or active strip is open. */
    animate?: 'hover';
    /** No strip opens under the pointer, and no link or choice can be used. */
    disabled?: boolean;
    /** Colour role: the tint of the closed strips and the line over a caption. Unset: grey tint. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Height of the strips. They grow when a caption needs more. */
        readonly 'min-height'?: string;
        /** Width of the open strip, counted in closed strips. */
        readonly grow?: number | `var(--${string})`;
        /** Space between two strips. Always with a unit: `0px`, not `0`. */
        readonly gap?: string;
        /** Corner of the whole gallery. */
        readonly 'border-radius'?: string;
        /** Corner of each strip. */
        readonly 'strip-radius'?: string;
        /** Space around the title and the caption. */
        readonly padding?: string;
        /** Time a strip takes to open. */
        readonly duration?: string;
        /** Size of the title. */
        readonly 'title-size'?: string;
        /** The longest upright title, in the title's own `em`. A longer one ends in an ellipsis. */
        readonly 'title-length'?: string;
        /** How much colour a closed strip loses: `1` leaves one colour, `0` leaves the picture as it is. */
        readonly muted?: number | `var(--${string})`;
        /** With `shape="slanted"`: how far the top of a strip leans. With a unit. */
        readonly slant?: string;
        /** Height of the open band, when the gallery is narrow and stacked. */
        readonly 'band-height'?: string;
        /** Colour of the dark layer under the texts. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Strength of that layer, from 0 to 1. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Colour of the texts. */
        readonly 'on-overlay-color'?: ColorTriplet;
        /** Tint of the closed strips, and the line over the caption. Unset: the role's, else grey and the text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** That line while the strip is open under the pointer or the focus. Unset: the role's, else the colour at rest. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Outer margin. */
        readonly margin?: string;
    };
}
/** The props of `UiPanelStrips`: `mode` decides which. `T` is the type of the value, `TItem` the app's own item: `itemKey` and the slots know its fields. */
export type UiPanelStripsProps<T extends ChoiceValue = ChoiceValue, TItem extends object = UiPanelStripsItem> = UiPanelStripsSharedProps & (
    | {
          /** What a strip is: text, a link, or one choice of several. It decides the fields of `items`, and writes no class. Unset: `plain`. */
          mode?: 'plain';
          /** The strips, two to eight. `title` in every one; `text`, `mark` and `image` if you like. With `links` also `href` or `to`, `current`, `active`, `disabled`; with `choice` also `value` and `disabled`; with `plain` also `active`. */
          items: readonly TItem[] & readonly UiPanelStripsPlainItem[];
          /** The accessible name of the gallery. With `links` and `choice` leave it out only where `aria-labelledby` gives the name. Unset on plain strips: no name and no role. */
          label?: string;
          /** With `choice`: the `value` of the chosen strip; `null` for none. Unset: the component keeps it itself. */
          modelValue?: undefined;
          /** With `choice`: the name the value is sent with in a form. Unset: a made one, so that the arrow keys work. */
          name?: undefined;
          /** With `choice`: the id of the form it belongs to. Unset: the form around it. */
          form?: undefined;
          /** With `choice`: the form is not sent while nothing is chosen. Unset: what the Field around it says. */
          required?: undefined;
          /** The key of an item, for lists that change their order. Unset: its place in the list. Not with `choice`, where it is the `value`. */
          itemKey?: ItemKey<TItem, object, TItem>;
          /** The `value` of the strip the user chose, with its own type. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
          'onUpdate:modelValue'?: undefined;
      }
    | {
          /** What a strip is: text, a link, or one choice of several. It decides the fields of `items`, and writes no class. Unset: `plain`. */
          mode: 'links';
          /** The strips, two to eight. `title` in every one; `text`, `mark` and `image` if you like. With `links` also `href` or `to`, `current`, `active`, `disabled`; with `choice` also `value` and `disabled`; with `plain` also `active`. */
          items: readonly TItem[] & readonly UiPanelStripsLinkItem[];
          /** The accessible name of the gallery. With `links` and `choice` leave it out only where `aria-labelledby` gives the name. Unset on plain strips: no name and no role. */
          label: string;
          /** With `choice`: the `value` of the chosen strip; `null` for none. Unset: the component keeps it itself. */
          modelValue?: undefined;
          /** With `choice`: the name the value is sent with in a form. Unset: a made one, so that the arrow keys work. */
          name?: undefined;
          /** With `choice`: the id of the form it belongs to. Unset: the form around it. */
          form?: undefined;
          /** With `choice`: the form is not sent while nothing is chosen. Unset: what the Field around it says. */
          required?: undefined;
          /** The key of an item, for lists that change their order. Unset: its place in the list. Not with `choice`, where it is the `value`. */
          itemKey?: ItemKey<TItem, object, TItem>;
          /** The `value` of the strip the user chose, with its own type. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
          'onUpdate:modelValue'?: undefined;
      }
    | {
          /** What a strip is: text, a link, or one choice of several. It decides the fields of `items`, and writes no class. Unset: `plain`. */
          mode: 'links';
          /** The strips, two to eight. `title` in every one; `text`, `mark` and `image` if you like. With `links` also `href` or `to`, `current`, `active`, `disabled`; with `choice` also `value` and `disabled`; with `plain` also `active`. */
          items: readonly TItem[] & readonly UiPanelStripsLinkItem[];
          /** The accessible name of the gallery. With `links` and `choice` leave it out only where `aria-labelledby` gives the name. Unset on plain strips: no name and no role. */
          label?: string;
          /** With `choice`: the `value` of the chosen strip; `null` for none. Unset: the component keeps it itself. */
          modelValue?: undefined;
          /** With `choice`: the name the value is sent with in a form. Unset: a made one, so that the arrow keys work. */
          name?: undefined;
          /** With `choice`: the id of the form it belongs to. Unset: the form around it. */
          form?: undefined;
          /** With `choice`: the form is not sent while nothing is chosen. Unset: what the Field around it says. */
          required?: undefined;
          /** The key of an item, for lists that change their order. Unset: its place in the list. Not with `choice`, where it is the `value`. */
          itemKey?: ItemKey<TItem, object, TItem>;
          'aria-labelledby': string;
          /** The `value` of the strip the user chose, with its own type. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
          'onUpdate:modelValue'?: undefined;
      }
    | {
          /** What a strip is: text, a link, or one choice of several. It decides the fields of `items`, and writes no class. Unset: `plain`. */
          mode: 'choice';
          /** The strips, two to eight. `title` in every one; `text`, `mark` and `image` if you like. With `links` also `href` or `to`, `current`, `active`, `disabled`; with `choice` also `value` and `disabled`; with `plain` also `active`. */
          items: readonly TItem[] & readonly UiPanelStripsChoiceItem<NoInfer<Offered<T>>>[];
          /** The accessible name of the gallery. With `links` and `choice` leave it out only where `aria-labelledby` gives the name. Unset on plain strips: no name and no role. */
          label: string;
          /** With `choice`: the `value` of the chosen strip; `null` for none. Unset: the component keeps it itself. */
          modelValue?: T | null;
          /** With `choice`: the name the value is sent with in a form. Unset: a made one, so that the arrow keys work. */
          name?: string;
          /** With `choice`: the id of the form it belongs to. Unset: the form around it. */
          form?: string;
          /** With `choice`: the form is not sent while nothing is chosen. Unset: what the Field around it says. */
          required?: boolean;
          /** The key of an item, for lists that change their order. Unset: its place in the list. Not with `choice`, where it is the `value`. */
          itemKey?: undefined;
          /** The `value` of the strip the user chose, with its own type. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
          'onUpdate:modelValue'?: Listener<Told<T>, ChoiceValue, T>;
      }
    | {
          /** What a strip is: text, a link, or one choice of several. It decides the fields of `items`, and writes no class. Unset: `plain`. */
          mode: 'choice';
          /** The strips, two to eight. `title` in every one; `text`, `mark` and `image` if you like. With `links` also `href` or `to`, `current`, `active`, `disabled`; with `choice` also `value` and `disabled`; with `plain` also `active`. */
          items: readonly TItem[] & readonly UiPanelStripsChoiceItem<NoInfer<Offered<T>>>[];
          /** The accessible name of the gallery. With `links` and `choice` leave it out only where `aria-labelledby` gives the name. Unset on plain strips: no name and no role. */
          label?: string;
          /** With `choice`: the `value` of the chosen strip; `null` for none. Unset: the component keeps it itself. */
          modelValue?: T | null;
          /** With `choice`: the name the value is sent with in a form. Unset: a made one, so that the arrow keys work. */
          name?: string;
          /** With `choice`: the id of the form it belongs to. Unset: the form around it. */
          form?: string;
          /** With `choice`: the form is not sent while nothing is chosen. Unset: what the Field around it says. */
          required?: boolean;
          /** The key of an item, for lists that change their order. Unset: its place in the list. Not with `choice`, where it is the `value`. */
          itemKey?: undefined;
          /** The `value` of the strip the user chose, with its own type. A form's reset sends the first value again: `null` where there was none, which the type leaves out so that `v-model` takes a plain `ref`. */
          'onUpdate:modelValue'?: Listener<Told<T>, ChoiceValue, T>;
          'aria-labelledby': string;
      }
);

/** What `UiPanelTimelineTree` takes beside the native attributes of its root. */
export interface UiPanelTimelineTreeProps {
    /** The pillar in the middle and the items on both sides in turn, where the timeline is at least 600px wide. Unset: all items on one side. */
    alternate?: boolean;
    /** `sm` draws a dot, a thin pillar and closer steps, for short lines of text. Unset: `md`, with icons. */
    size?: 'sm' | 'md';
    /** What ties an item to the pillar: `balloon`, an arrow in the item's fill (set `slot-color` in `vars`); `line`, a short line from the icon (give the item an edge or a fill); `border`, the steps touch and a line closes each one. Unset: nothing. */
    decoration?: 'balloon' | 'line' | 'border';
    /** Which steps are engaged: the one under the pointer or holding the keyboard focus, or those with `active` or `current`. Unset: none, but for a step with its own `animate`. */
    animate?: 'hover' | 'active';
    /** Colour role of pillar, icons and lines. The items take no fill from it. Unset: the page's text colour. */
    color?: Color;
    /** Language of the dates, such as `it`. Unset: `en`. */
    locale?: string;
    /** Time zone in which an instant is shown, such as `Europe/Rome`. A plain day or month never moves. Unset: `UTC`. */
    timeZone?: string;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Size of the icons, or of the dots. With a unit. Unset: `40px`, small `16px`. */
        readonly 'pillar-icon-size'?: string;
        /** Thickness of the pillar, the lines and the borders. With a unit. Unset: `4px`, small `2px`. */
        readonly 'pillar-line-size'?: string;
        /** Distance of the pillar from the edge. With a unit. Unset: centred under the icons. */
        readonly 'pillar-distance'?: string;
        /** Space between two steps, and between an icon and its item. With a unit: `0px`, not `0`. Unset: `24px`, small `16px`. */
        readonly 'slot-distance'?: string;
        /** Pushes the icons down, to meet the first line of the items. With a unit: `0px`, not `0`. Unset: `0px`; small: the middle of the first line. */
        readonly 'pillar-icon-offset'?: string;
        /** Time of every change. Unset: the page's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Outer margin. Unset: the page's `--margin`, then none. */
        readonly margin?: string;
        /** Icons, lines and borders; the pillar at 30%. Unset: the role, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** What stands on an icon. Unset: the role's, then the page's surface. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Icon and line of an engaged step. Unset: the role's active colour, then the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
        /** What stands on the icon of an engaged step. Unset: the role's active one, then the resting one. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Fill of the items and of the balloon's arrow, any CSS colour. Not with `decoration="border"`. Unset: no fill, so no arrow either. */
        readonly 'slot-color'?: CssColor;
        /** Text of the items, any CSS colour. Unset: the text colour of the place. */
        readonly 'slot-on-color'?: CssColor;
        /** Fill of the item of an engaged step, any CSS colour. Unset: the resting one. */
        readonly 'active-slot-color'?: CssColor;
        /** Text of the item of an engaged step, any CSS colour. Unset: the resting one. */
        readonly 'active-slot-on-color'?: CssColor;
    };
}

/** What `UiPanelTimelineTreeSlot` takes beside the native attributes of its root. */
export interface UiPanelTimelineTreeSlotProps {
    /** Date of the step: a day, a moment, or a month alone, `'2026-12'`. Drawn as `12 Apr 2016`, with the time if there is one; a screen reader gets the whole date in words. One that cannot be read is not drawn, and warns. Unset or `null`: no date. */
    date?: DateInput | null;
    /** What a screen reader hears in place of the date. Needed when the slot `date` says more than the date, or those words are never heard. Unset: the whole date in words. */
    dateLabel?: string;
    /** Where the date stands: before or after the item. Unset: after it. */
    datePlacement?: 'start' | 'end';
    /** The step the user is at: writes `aria-current="step"`, and `animate="active"` answers to it. The `animate` is that of the timeline. Unset: not marked. */
    current?: boolean;
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. The `animate` is that of the timeline. For the step the user is at take `current`. */
    active?: boolean;
    /** `always`: this step is engaged, whatever the timeline does. Unset: it follows the timeline. */
    animate?: 'always';
    /** Language of this date. Unset: the timeline's. */
    locale?: string;
    /** Time zone of this date. Unset: the timeline's. */
    timeZone?: string;
}

/** What `UiPanelWall` takes beside the native attributes of its root. `T` is the type of an item. */
export interface UiPanelWallProps<T = UiPanelWallQuoteProps> {
    /** The cards, in reading order. They are split over the tracks, neighbours together. Without the slot `item` each one is drawn as a `UiPanelWallQuote`, from its `quote`, `author`, `job`, `initials`, `avatar`, `image` and `as`. */
    items: readonly T[];
    /** The accessible name of the wall. Leave it out only where `aria-labelledby` gives the name, as from a heading above. */
    label: string;
    /** How many columns, or rows with `layout="rows"`. Fewer cards than this: one track per card. */
    tracks?: 1 | 2 | 3 | 4 | 5 | 6;
    /** `columns`: a plane that leans back. `steep`: leans far and turns, for pictures. `rows`: upright, running sideways; with one track a marquee. Unset: `columns`. */
    layout?: 'columns' | 'steep' | 'rows';
    /** When the tracks slide: `always`, or `active` while `active` is set. Unset: a still grid of whole cards, without a pause control. */
    animate?: 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. Here it sets the wall in motion. */
    active?: boolean;
    /** The wall stands still, as the whole grid. Links in the cards still work. */
    disabled?: boolean;
    /** The tracks are held where they are: `v-model:paused`. Without `v-model` it is the start value and the wall keeps the state itself. */
    paused?: boolean;
    /** Text of the pause control, in the language of the page. An empty text counts as unset. */
    pauseLabel?: string;
    /** Colour role of the quote marks, the highlights and the drawn avatars. Unset: the page's text colour. */
    color?: Color;
    /** The key of an item, for lists that change their order. Unset: its place in the list. */
    itemKey?: ItemKey<T, unknown, T>;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Height of the moving wall of columns. Rows, and a still wall, are as tall as their cards. Unset: `28em`. */
        readonly height?: string;
        /** Time of one loop of a track. Every second track takes a fifth longer. Unset: `40s`. */
        readonly duration?: string;
        /** How far the plane leans back. Unset: `16deg`, steep `34deg`, rows `0deg`. */
        readonly tilt?: string;
        /** The plane turned on itself, like a sheet on a table. Unset: `0deg`, steep `-12deg`. */
        readonly turn?: string;
        /** Distance of the eye: shorter is more dramatic. Unset: `60em`, steep `48em`. */
        readonly perspective?: string;
        /** Size of the plane. Larger than 1, a plane that leans far fills the wall again. Unset: `1`, steep `1.3`. */
        readonly scale?: number | `var(--${string})`;
        /** How much of the head and of the foot dissolves, in columns. Unset: `16%`. */
        readonly fade?: string;
        /** How much of each side dissolves. Unset: `3em`, steep and rows `12%`. */
        readonly 'fade-side'?: string;
        /** Space between tracks and between cards. Unset: `1em`. */
        readonly gap?: string;
        /** Narrowest width of a column. It does not move the width at which columns become rows. Unset: `11em`. */
        readonly 'track-size'?: string;
        /** Width of a quote card in a row. Unset: `18em`. */
        readonly 'item-size'?: string;
        /** Padding of the quote card. Unset: `1.25em`. */
        readonly padding?: string;
        /** Corner of the quote card, and of a bare picture. Unset: `1em`. */
        readonly 'border-radius'?: string;
        /** Size of the avatar. Unset: `2.5em`. */
        readonly 'avatar-size'?: string;
        /** Degrees of hue between neighbouring cards. `0`: all in the role colour. Unset: `40`. */
        readonly 'hue-step'?: number | `var(--${string})`;
        /** Colour of the quote marks, the highlights and the drawn avatars. Unset: the role, then the page's text colour. */
        readonly 'main-color'?: ColorTriplet;
        /** Outer margin. Unset: the page's `--margin`, then none. */
        readonly margin?: string;
    };
    /** The user held the tracks (`true`) or let them move again (`false`). */
    'onUpdate:paused'?: ((_value: boolean) => any);
}

/** What `UiPanelWallQuote` takes beside the native attributes of its root. */
export interface UiPanelWallQuoteProps {
    /** The words. The default slot wins. Unset: a card without words. */
    quote?: string;
    /** Who said it. Unset: none. */
    author?: string;
    /** A role or a place, after the author. Unset: none. */
    job?: string;
    /** Two letters drawn as an avatar, not read aloud. `avatar` wins. Unset: none. */
    initials?: string;
    /** A small round picture beside the author. Unset: none. */
    avatar?: ImageSource;
    /** A picture at the head of the card, up to its edges. For a card without words: give it a `author` and a `job`, not a `quote`. Unset: none. */
    image?: ImageSource;
    /** `blockquote`: a short press quote, the words directly in it. */
    as?: 'figure' | 'blockquote';
}

/** What `UiPopover` takes beside the native attributes of a `<div>`. */
export interface UiPopoverProps {
    /** The id its button names: `popovertarget="…"`. Needed, except with `inPage`. */
    id: string;
    /** Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own state. */
    open?: boolean;
    /** No popover but a note: always there, in its place in the page. Then `placement` only gives it an arrow. */
    inPage?: boolean;
    /** A short heading. The slot `title` wins. Unset: none. */
    title?: string;
    /** Level of the heading, 1 to 6. */
    headingLevel?: HeadingLevel;
    /** Attributes, `class` and `style` for the element of the text, such as `tabindex` for a long one. With them even a few words have that element. Unset: none. */
    contentAttrs?: HTMLAttributes;
    /** Where it stands: under its button, over it (`top`), or beside it, where the text starts or ends. It turns over where there is no room. Unset: `bottom`. With `inPage`, `top`, `start` and `end` give the arrow toward what lies on the other side; unset gives none. */
    placement?: 'bottom' | 'top' | 'start' | 'end';
    /** Along its button: the two start, or end, on one line. Unset: in the middle. */
    align?: 'center' | 'start' | 'end';
    /** Fill and border: a line in the role colour, or a pale tint of it. Unset: filled with the role, or with the page's surface. Not for a `tooltip`. */
    variant?: 'filled' | 'outlined' | 'tonal';
    /** Small, for a few words, in the page's colours reversed or in the role. Add `interestfor` to its button to open it for the pointer and the focus too. */
    tooltip?: boolean;
    /** Colour role. Unset takes the colours of the page; the buttons inside take the role too. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the box itself. */
    vars?: {
        /** Padding at the edge of the box. Half of it lies between two parts. */
        readonly padding?: string;
        /** Corner of the box. */
        readonly 'border-radius'?: string;
        /** Line around the box and its arrow, with its unit. */
        readonly 'border-width'?: string;
        /** The same line with `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** How far the arrow reaches out of the box. With a unit: `'0px'` for none, not `'0'`. */
        readonly 'arrow-size'?: string;
        /** Distance between the arrow and the button. */
        readonly gap?: string;
        /** Never wider than this, nor than the screen. */
        readonly 'max-width'?: string;
        /** Never taller than this, nor than the room there is: then the text scrolls. */
        readonly 'max-height'?: string;
        /** Share of the role in the fill of `variant="tonal"`: a percentage, `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** It arrives in two thirds of this time and leaves in half. */
        readonly duration?: string;
        /** Colour of the box, in place of the role's. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of its text. */
        readonly 'on-main-color'?: ColorTriplet;
    };
    /** It was opened or closed by the user, by its button or by another popover. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiPopoverComic` takes beside the native attributes of a `<div>`. */
export interface UiPopoverComicProps {
    /** The id its button names: `popovertarget="…"`. Needed, except with `inPage`. */
    id: string;
    /** Whether it is open, for `v-model:open`. Unset: closed at first, then it keeps its own state. */
    open?: boolean;
    /** No popover but a note: always there, in its place in the page. Then `placement` only gives it a tail. */
    inPage?: boolean;
    /** A short heading. The slot `title` wins. Unset: none. */
    title?: string;
    /** Level of the heading, 1 to 6. */
    headingLevel?: HeadingLevel;
    /** Attributes, `class` and `style` for the element of the text, such as `tabindex` for a long one. With them even a few words have that element. Unset: none. */
    contentAttrs?: HTMLAttributes;
    /** Where it stands: under its button, over it (`top`), or beside it, where the text starts or ends. It turns over where there is no room. Unset: `bottom`. With `inPage`, `top`, `start` and `end` give the tail toward what lies on the other side; unset gives none. */
    placement?: 'bottom' | 'top' | 'start' | 'end';
    /** Along its button: the two start, or end, on one line. Unset: in the middle. */
    align?: 'center' | 'start' | 'end';
    /** `thought` is a cloud with bubbles for a tail, `shout` a burst with spikes and a large title. Both are made for a few lines. Unset: `speech`, a round balloon. */
    voice?: 'speech' | 'thought' | 'shout';
    /** Paper in the page's colour with the outline in the role, or in a pale tint of it. Unset: filled with the role, or with the page's surface. Not for a `tooltip`. */
    variant?: 'filled' | 'outlined' | 'tonal';
    /** A small balloon for a few words, in the page's colours reversed or in the role. Add `interestfor` to its button to open it for the pointer and the focus too. */
    tooltip?: boolean;
    /** Colour role. The shadow and the strip behind the title take its active colour. Unset takes the colours of the page. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. They are written on the balloon itself. */
    vars?: {
        /** Distance between two printed dots. With its unit: `'0px'` for none, not `'0'`. */
        readonly dots?: string;
        /** How far the printed shadow is shifted, to the right and down. `'0px'` for none. */
        readonly shadow?: string;
        /** Depth of the puffs of a thought and of the spikes of a shout. */
        readonly edge?: string;
        /** The outline, in whole pixels. It lies outside the box. */
        readonly 'border-width'?: string;
        /** The same line with `variant="outlined"`. */
        readonly 'outlined-border-width'?: string;
        /** How far the tail reaches out of the balloon. `'0px'` for none. */
        readonly 'arrow-size'?: string;
        /** Distance between the tip of the tail and the button. */
        readonly gap?: string;
        /** Corners of the speech balloon: each is a little more or less than this. */
        readonly 'border-radius'?: string;
        /** Room around the text. A thought and a shout add their `edge`. */
        readonly padding?: string;
        /** Never wider than this, nor than the screen. */
        readonly 'max-width'?: string;
        /** Never taller than this, nor than the room there is: then the text scrolls. */
        readonly 'max-height'?: string;
        /** Share of the role in the paper of `variant="tonal"`: a percentage, `'12%'`. */
        readonly 'tonal-opacity'?: string;
        /** It bursts out in four thirds of this time and leaves in half. */
        readonly duration?: string;
        /** Colour of the paper, in place of the role's. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the text and of the outline. */
        readonly 'on-main-color'?: ColorTriplet;
        /** The second colour: the printed shadow and the strip behind the title. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Text on that strip. */
        readonly 'active-on-main-color'?: ColorTriplet;
    };
    /** It was opened or closed by the user, by its button or by another popover. Not sent for a change of your own. */
    'onUpdate:open'?: ((_open: boolean) => any);
}

/** What `UiProgressCircularCss` takes beside the native attributes of its root. */
export interface UiProgressCircularCssProps {
    /** How much is done, from 0 to 100. Drawn and read as a whole number; 100 only when it is really reached. Unset or `null`: nobody knows, and the ring turns. */
    value?: number | null;
    /** What is measured, for screen readers: `Upload`. It is not drawn. Leave it out only where `aria-labelledby` gives the name. */
    label: string;
    /** The middle of the ring. `numberless`: empty. `simplified`: a full disc, filled like a pie, without a number. Unset: `number`, the percentage. A turning ring never has a number. */
    display?: 'number' | 'numberless' | 'simplified';
    /** When the active colours show: `hover` while the pointer is over the ring, never on a touch screen; `active` while `active` is set; `always` and `once` at all times. A turning ring turns only then, with `once` a single turn. Unset: the normal colours, and a turning ring turns without end. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded; a turning ring stands still. Only a look: say "paused" in `label`. */
    disabled?: boolean;
    /** Colour role of the part done. Unset: the role of an element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the ring. Unset: `100%`, the width of its container. */
        readonly size?: string;
        /** Width of the band: a percentage of the ring's width, or a length. Unset: `11%`. */
        readonly thickness?: string;
        /** Time of the fill on load, and of a later change of the value. Unset: `0.5s`. */
        readonly duration?: string;
        /** Time of one turn while the value is unknown. Unset: `1.2s`. */
        readonly 'turn-duration'?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Colour of the part done. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the part still to do; the role does not change it. Three numbers only: with an opacity (`0 0 0 / 0.5`) the ring disappears. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of the part done while `animate` shows the active colours. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the part still to do while `animate` shows the active colours. Three numbers only: with an opacity the ring disappears. */
        readonly 'active-on-main-color'?: ColorTriplet;
    };
}

/** What `UiProgressCircularSvg` takes beside the native attributes of its root. */
export interface UiProgressCircularSvgProps {
    /** How much is done, from 0 to 100. Drawn, written in the middle and read by screen readers as the same whole number; 100 only when it is really reached. For a progress nobody knows use `UiProgressCircularCss`. */
    value: number;
    /** The accessible name, what is measured: `Upload`. Neither the drawn number nor the caption is read. Leave it out only where `aria-labelledby` gives the name. */
    label: string;
    /** One short word under the number; leave it out in a ring under `7rem`. The slot `caption` wins. Unset: only the number. */
    caption?: string;
    /** Picture behind the number. Give it `alt: ''`: nothing inside the ring is read. The slot `media` wins. Unset: no picture. */
    image?: ImageSource;
    /** When the active colours show: `hover` on hover and keyboard focus, `active` while `active` is set, `always`. Seen only if the role has active colours, or `vars` sets them. Unset: the normal colours. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded, in its normal colours. Only a look: add `aria-disabled="true"` to say it too. */
    disabled?: boolean;
    /** Colour role of the filled line. Unset: the role of an element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the ring. Unset: as wide as its container, and 300px in a flex row. */
        readonly size?: string;
        /** Width of the filled line, a percentage of the ring's width. Unset: `3%`. */
        readonly thickness?: string;
        /** Width of the track under it, a percentage of the ring's width. Unset: `4%`. */
        readonly 'track-thickness'?: string;
        /** Time the ring takes to reach a new value, and of the colour changes. Unset: `0.5s`. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Opacity of the veil over the picture, from 0 to 1. Unset: no veil. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Opacity of the veil while `animate` shows the active colours. Unset: as at rest. */
        readonly 'active-overlay-opacity'?: number | `var(--${string})`;
        /** Colour of the veil: three numbers, no opacity. Unset: the page's surface. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Colour of the filled line: three numbers. With an opacity the line is not drawn. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the track: three numbers. With an opacity the track is not drawn. Unset: the page's text colour, at 20% opacity without a role. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of the filled line while `animate` shows it: three numbers, no opacity. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the track while `animate` shows it: three numbers, no opacity. */
        readonly 'active-on-main-color'?: ColorTriplet;
    };
}

/** What `UiProgressionBookFront` takes beside the native attributes of its root. */
export interface UiProgressionBookFrontProps {
    /** The accessible name: a screen reader hears a progress indicator with this name. Unset or blank: the book is hidden from screen readers, which is right beside a visible text. */
    label?: string;
    /** Unset: the pages turn without end, in the resting colours. `always`: the same in the role's active colours. `hover`: only while the pointer is over the book, never on a touch screen. `active`: only while the prop `active` is set. `once`: every page turns one time, then the book rests open; a new `key` plays it again. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and at rest, whatever `animate` says. Unset: neither. It does not change what a screen reader hears. */
    disabled?: boolean;
    /** Colour role that fills cover and pages. Unset takes the role of an element around it, else the theme's `--surface`; with neither the pages are see-through. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the whole book, a length; the height is about 0.65 times this. In `em` it follows the text around it. A percentage is of the text size, not of the container. */
        readonly size?: string;
        /** Time of one loop: every page turns once in it. */
        readonly duration?: string;
        /** Corner radius of the book and its pages. Use a length: with a percentage the pages do not match the book. */
        readonly 'border-radius'?: string;
        /** Outer margin. In `em` it counts from the size of the book, not from the text. */
        readonly margin?: string;
        /** Fill of cover and pages. Wins over `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the fill, from 0 to 1. Below 1 the lines behind a page show through. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the outline and the page edges. Unset: the page's text colour, whatever `color` is. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Opacity of the lines, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Fill while an `animate` word is at work. Unset: the role's active colour, else the resting fill. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of that fill. Unset: the resting opacity. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the lines while an `animate` word is at work. Unset: the resting colour. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of those lines. Unset: the resting opacity. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Shade a page takes while it lifts. Unset: `on-main-color`, else the role's text colour, else the page's. */
        readonly 'shadow-color'?: ColorTriplet;
        /** Strength of that shade, from 0 to 1. css-ui: 0.08. */
        readonly 'shadow-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiProgressionBookSide` takes beside the native attributes of its root. */
export interface UiProgressionBookSideProps {
    /** The accessible name: a screen reader hears a progress indicator with this name. Unset or blank: the drawing is hidden from screen readers, which is right beside a visible text. */
    label?: string;
    /** Unset: stands still, closed. `always` keeps turning the pages, `active` does while the prop `active` is set, `hover` under the mouse pointer and never on a touch screen, `once` plays one loop and ends closed. A new `key` on the component plays `once` again. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and closed, whatever `animate` says. Unset: neither. What a screen reader hears does not change: say it in `label`, "Loading, paused". */
    disabled?: boolean;
    /** Colour role of the book. Unset takes the role of the element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the whole drawing, a length; the height is 0.65 times this. A percentage is of the text size, not of the container. */
        readonly size?: string;
        /** Time of one whole loop, forth and back. */
        readonly duration?: string;
        /** Colour of the book, three numbers without an opacity. Wins over `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the whole book, from 0 to 1. Not used while `disabled`, which has its own. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiProgressionGear` takes beside the native attributes of its root. */
export interface UiProgressionGearProps {
    /** The accessible name: a screen reader hears a progress indicator with this name. Unset or blank: the drawing is hidden from screen readers, which is right beside a visible text. */
    label?: string;
    /** Unset: stands still. `always` keeps turning, `active` turns while the prop `active` is set, `hover` turns under the mouse pointer and never on a touch screen, `once` makes one full turn. A new `key` on the component plays `once` again. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and at rest, whatever `animate` says. Unset: neither. What a screen reader hears does not change: say it in `label`, "Loading, paused". */
    disabled?: boolean;
    /** Colour role of the gears. Unset takes the role of the element around them, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the whole drawing, a length; the height is 0.84 times this. In `em` it follows the text beside it. A percentage is of the text size, not of the container. */
        readonly size?: string;
        /** Time of one full turn. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Colour of both gears, three numbers without an opacity. Wins over `color`. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the whole drawing, from 0 to 1. Not used while `disabled`, which has its own. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiProgressionIconShowcase` takes beside the native attributes of its root. */
export interface UiProgressionIconShowcaseProps {
    /** Exactly three, shown one after the other. A text of one or two characters, a longer one is cut at the ring; or a picture, cropped to a circle. For `<svg>` icons give three names and draw them in the slot `item`. A list made in script needs `as const`. */
    items: ShowcaseItems;
    /** What is loading, for screen readers: the drawing becomes a progress indicator with this name, and its items are not read. Unset or blank: hidden from them, right when a visible text beside it says the same. */
    label?: string;
    /** Unset: turns without end, in the resting colour. The words turn it in the role's active colour. `hover`: only under the pointer, never on a touch screen. `active`: only while `active` is set. `always`: without end. `once`: one loop, then the first item stays. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and still around the first item, whatever `animate` says. Unset: normal. */
    disabled?: boolean;
    /** Colour role of the ring and its notch; the items keep the page's text colour. Unset: the role of an element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width and height of the whole disc, a length and not a percentage. The ring is 0.8 of it, a letter 0.4. Unset: 4em. */
        readonly size?: string;
        /** Time of one loop of the three items. The ring turns four times in it. Unset: 4s. */
        readonly duration?: string;
        /** Outer margin. Unset: the theme's, else none. */
        readonly margin?: string;
        /** Colour of the ring. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the notch in the ring. Unset: the role's text colour, else the colour of the disc. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Colour of the ring while `animate` is at work. Unset: the role's active colour, else the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Colour of the notch while `animate` is at work. Unset: as the ring's. */
        readonly 'active-on-main-color'?: ColorTriplet;
        /** Opacity of the ring, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the notch, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the ring while `animate` is at work. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the notch while `animate` is at work. Unset: the resting one. */
        readonly 'active-on-main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the disc behind ring and items. Unset: the page's surface colour. */
        readonly surface?: ColorTriplet;
        /** Colour of the items: letters and svg. Unset: the page's text colour, never the role. */
        readonly 'on-surface'?: ColorTriplet;
    };
}

/** What `UiProgressionSolarSystem` takes beside the native attributes of its root. */
export interface UiProgressionSolarSystemProps {
    /** Draws each orbit as a thin circle. Unset: only the sun and the planets. */
    orbits?: boolean;
    /** Unset: turns without end, as `always` does. `hover`: only while the pointer is over the drawing, never on a touch screen. `active`: only while `active` is set. `once`: one turn of each planet, then still. */
    animate?: 'hover' | 'active' | 'always' | 'once';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded and still, whatever `animate` says. Unset: normal. It does not change what is announced. */
    disabled?: boolean;
    /** The name a screen reader reads, such as "Loading": makes it a progress indicator. Unset or blank: hidden from screen readers, right where a visible text stands beside it. */
    label?: string;
    /** Colour role of the sun and the planets. Unset: the role of an element around it, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Width of the whole drawing, as a length: `'120px'`. A percentage does not follow the column. */
        readonly size?: string;
        /** Time of one turn of the first planet. The second takes twice as long, the fourth four times. */
        readonly duration?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Colour of the sun and of the planets. */
        readonly 'main-color'?: ColorTriplet;
        /** Opacity of the sun and of the planets, from 0 to 1. The orbit lines keep their own. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Colour of the planets and of their orbits alone. Unset: the sun's colour. */
        readonly 'satellite-color'?: ColorTriplet;
    };
}

/** What `UiRevealAdvancingMoon` takes beside the native attributes of its root. */
export interface UiRevealAdvancingMoonProps {
    /** The picture. Without a link it is the moon itself; in a link its `alt` is the link's name. Slot content wins over it. Unset: fill the slot. */
    image?: ImageSource;
    /** Address: the moon is a link around its picture or its slot. Unset: no link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** The box around slot content: `span` inside a button or a paragraph. No effect with a link, or where `image` is the moon. */
    as?: 'div' | 'span';
    /** The far pose, with the keys `slide-x`, `slide-y`, `scale`, `blur` and `opacity`. The moon waits here; with `leaving` it goes here. A key left out keeps css-ui's value. Unset: 60% of its width to the left, 0.6 of its size, dim and blurred. */
    start?: MoonPose;
    /** The near pose, with the same keys: where the moon arrives; with `leaving` it waits here. Unset: in its place, full size, sharp. */
    end?: MoonPose;
    /** The moon goes away instead of coming. It stops half visible: give `start` an `opacity` of `0` for a full fade. */
    leaving?: boolean;
    /** The slot holds two elements, and the second covers the first on the way. The first gives the size. */
    swap?: boolean;
    /** The moon reacts by itself. `hover`: also on keyboard focus; it slides away from the pointer, unless `start` has `'slide-x': '0'`. `active` needs `active`. Unset: it follows an element around it that has `revealAdvancingMoonHostClass`; without one it stays far, dim and blurred. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** The moon stays where it waits, also when an element around it moves the others. A link loses its address. */
    disabled?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. The journey then takes ten seconds. The poses are `start` and `end`. */
    vars?: {
        /** Time of the fade when the moon comes. The journey takes ten times as long, the blur two and a half times. Unset: `1s`. */
        readonly duration?: string;
        /** The same on the way back. Unset: `duration`. */
        readonly 'duration-return'?: string;
        /** Easing of fade, blur and journey. Unset: `ease`. */
        readonly easing?: string;
        /** Outer margin. */
        readonly margin?: string;
        /** Time of the blur when the moon comes, in times `duration`. Unset: `2.5`. */
        readonly 'reveal-filter-factor'?: number | `var(--${string})`;
        /** Time of the journey when the moon comes, in times `duration`. Unset: `10`. */
        readonly 'reveal-transform-factor'?: number | `var(--${string})`;
        /** Time of the blur on the way back, in times `duration-return`. Unset: `2.5`. */
        readonly 'hide-filter-factor'?: number | `var(--${string})`;
        /** Time of the journey on the way back, in times `duration-return`. Unset: `10`. */
        readonly 'hide-transform-factor'?: number | `var(--${string})`;
    };
}

/** What `UiRevealSlashContainer` takes beside the native attributes of its root. */
export interface UiRevealSlashContainerProps {
    /** The side of the container the slab covers. It does not follow the text direction. Unset: `left`. */
    side?: 'left' | 'right';
    /** The slab reacts by itself, also in a disabled container. `hover`: only while the pointer is on a part of the slab that nothing covers, never on keyboard focus. `active` needs `active`. Unset, the usual case: it follows the container, which has `revealSlashContainerHostClass`. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Stops the slab's own `animate`. It still follows its container: to stop that, disable the container. */
    disabled?: boolean;
    /** Colour role of this slab alone; a text over it does not follow. Unset: the container's role, else the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** How far the slab reaches, from its own side to where the slanted edge crosses the middle: a length or a percentage of the container. Write `0%`, never `0`. Unset: `50%`. */
        readonly size?: string;
        /** The same while engaged. It does not follow `size`: set both. Unset: `60%`. */
        readonly 'active-size'?: string;
        /** Slant of the edge, an angle. Unset: `20deg`. */
        readonly degree?: string;
        /** Slant while engaged. It does not follow `degree`: set both. Unset: `-20deg`. */
        readonly 'active-degree'?: string;
        /** Opacity of the slab, from 0 to 1. Under text take `0.8` or more. Unset: `0.5`, for a tint only. */
        readonly opacity?: number | `var(--${string})`;
        /** Time of the shift. Unset: the theme's `--duration`, then `0.3s`. */
        readonly duration?: string;
        /** Outer margin: it shifts the slab. Unset: the page's `--margin`, else none. */
        readonly margin?: string;
        /** Colour. In a container with a role set `active-main-color` too, or the role's engaged colour takes its place. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour while engaged. Unset: the role's engaged colour, else the resting one. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the colour, from 0 to 1, on top of `opacity`. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the colour while engaged. Unset: the resting one. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiText` takes beside the native attributes of a button or a link. */
export interface UiTextProps {
    /** The root element when there is no link. Unset is `span`. A `button` does not send a form unless you write `type="submit"`. */
    as?: 'span' | 'button';
    /** Makes it a link. */
    href?: string;
    /** Router address: makes it a link. Wins over `href`. */
    to?: To;
    /** The open page: writes `aria-current="page"`, and `animate="active"` answers to it. Unset: not marked. */
    current?: boolean;
    /** What engages the icon: `hover` (keyboard focus too), `active` (while `active` or `current`) or `always`. Unset: it never moves. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** Faded, no reaction. A button cannot be pressed, a link loses its address. */
    disabled?: boolean;
    /** The accessible name of a link or a button without words. Unset: the text is the name. Not written on a plain text. */
    label?: string;
    /** The icon before or after the label. Unset is `start`. */
    iconPlacement?: IconPlacement;
    /** Icon above the label, both centred. With `iconPlacement="end"`, below it. */
    column?: boolean;
    /** Engaged, the icon flattens instead of turning. */
    squeeze?: boolean;
    /** Colour role of the icon; the label keeps the colour of its place. Unset takes the role around it, or the page's text colour. */
    color?: Color;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Outer margin. */
        readonly margin?: string;
        /** Distance between icon and label. Raise it for a large icon, which needs room to turn. */
        readonly gap?: string;
        /** Turn of the icon at rest: `'10deg'`. */
        readonly rotate?: string;
        /** Scale of the icon at rest. */
        readonly scale?: number | `var(--${string})`;
        /** Shift of the icon on x at rest. Engaged it goes back to 0 unless `active-slide-x` is set too. */
        readonly 'slide-x'?: string;
        /** Shift of the icon on y at rest. Engaged it goes back to 0 unless `active-slide-y` is set too. */
        readonly 'slide-y'?: string;
        /** Turn of the icon while engaged. With `squeeze`, how far it flattens. */
        readonly 'active-rotate'?: string;
        /** Scale of the icon while engaged. */
        readonly 'active-scale'?: number | `var(--${string})`;
        /** Shift of the icon on x while engaged. */
        readonly 'active-slide-x'?: string;
        /** Shift of the icon on y while engaged. */
        readonly 'active-slide-y'?: string;
        /** Time the icon takes to move. */
        readonly duration?: string;
        /** Colour of the icon. The label keeps the colour of its place. */
        readonly 'main-color'?: ColorTriplet;
        /** Colour of the icon while engaged. */
        readonly 'active-main-color'?: ColorTriplet;
        /** Opacity of the icon's colour. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the icon's colour while engaged. */
        readonly 'active-main-color-opacity'?: number | `var(--${string})`;
        /** Inner padding. */
        readonly padding?: string;
        /** Corner radius. */
        readonly 'border-radius'?: string;
        /** Border width. It also needs a `border-style` of your own. */
        readonly 'border-width'?: string;
        /** Colour of the border. Unset takes the icon's colour. */
        readonly 'border-color'?: ColorTriplet;
        /** Opacity of the border's colour. */
        readonly 'border-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiTypographySpecialTitle` takes beside the native attributes of its root. */
export interface UiTypographySpecialTitleProps {
    /** The heading tag, `h1` to `h6`. It has no default: only the page knows its outline. */
    headingLevel: HeadingLevel;
    /** Address of a picture for the title. It is decoration, so it has no `alt`. Unset: no picture. */
    src?: string;
    /** Where the picture of `src` goes: `behind` the text, `overlay` under a dark veil with white text, `clipped` seen through the letters only. Needs `src`. Unset: `behind`. */
    picture?: 'behind' | 'overlay' | 'clipped';
    /** How the letters are drawn. Over a drawing or a picture only `outlined` shows. Unset: plain letters. */
    letters?: 'gradient' | 'depth' | 'outlined' | 'shadow';
    /** A line on each side of the text; with a drawing or a picture, one line behind both. Unset: none. */
    line?: boolean;
    /** A band behind the title, taller than the text. Unset: none. */
    band?: boolean;
    /** Colour role of the drawing, line, band, painted letters and coloured parts. Plain text keeps the page's colour. Unset: the role around the title, else the page's text colour. */
    color?: Color;
    /** When the title is engaged: its parts with `when` change and outlined letters fill. `hover` answers to a focused link inside too. Unset: never. */
    animate?: 'hover' | 'active' | 'always';
    /** Selected: writes the class `active`, which `animate="active"` answers to. Only a look. */
    active?: boolean;
    /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
    vars?: {
        /** Room above and below the text, for a drawing or a picture taller than one line: the title does not grow with it. */
        readonly 'padding-block'?: string;
        /** Thickness of the line, not the line height of the text. */
        readonly 'line-height'?: string;
        /** Opening in the middle of the line behind a drawing. Always with a unit: `0em`. */
        readonly 'line-gap'?: string;
        /** Style of the line beside a text: `dashed`, `dotted`. */
        readonly 'border-style'?: string;
        /** How far the side of `letters="depth"` reaches. */
        readonly depth?: string;
        /** Thickness of the outline of `letters="outlined"`. */
        readonly 'outline-width'?: string;
        /** Direction of the gradient of `letters="gradient"`. */
        readonly 'gradient-angle'?: string;
        /** Second colour of the gradient. Unset: worked out from the role. */
        readonly 'gradient-color'?: ColorTriplet;
        /** Opacity of that second colour, from 0 to 1. */
        readonly 'gradient-color-opacity'?: number | `var(--${string})`;
        /** Size of the picture, as `background-size`. */
        readonly 'image-size'?: string;
        /** Strength of the veil over the picture of `src`, from 0 to 1. */
        readonly 'overlay-opacity'?: number | `var(--${string})`;
        /** Colour of the veil. */
        readonly 'overlay-color'?: ColorTriplet;
        /** Top margin of an enlarged part: a negative length lifts it. */
        readonly adjust?: string;
        /** Time a part takes to appear, and outlined letters to fill. */
        readonly 'line-duration'?: string;
        /** Drawing, line, gradient, side, outlined letters, coloured and highlighted parts, text on a band. */
        readonly 'main-color'?: ColorTriplet;
        /** The band, and the text of a highlighted part. */
        readonly 'on-main-color'?: ColorTriplet;
        /** Text of a title with a drawing or a picture. */
        readonly 'text-color'?: ColorTriplet;
        /** What lies behind a title with a drawing or a picture: the box of the drawing and the soft edge of the letters. */
        readonly 'background-color'?: ColorTriplet;
        /** Colour of the soft shadow. */
        readonly 'shadow-color'?: ColorTriplet;
        /** Opacity of the main colour, from 0 to 1. */
        readonly 'main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the band and of the text of a highlighted part, from 0 to 1. */
        readonly 'on-main-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the text over a drawing or a picture, from 0 to 1. */
        readonly 'text-color-opacity'?: number | `var(--${string})`;
        /** Opacity of the box of the drawing. 0 shows what is behind it. */
        readonly 'background-color-opacity'?: number | `var(--${string})`;
    };
}

/** What `UiTypographySpecialTitlePart` takes beside the native attributes of its root. */
export interface UiTypographySpecialTitlePartProps {
    /** Twice the size, never broken into lines. Unset: the title's size. */
    enlarge?: boolean;
    /** Text in the role's colour. Unset: the title's colour. */
    colored?: boolean;
    /** On a fill of the role's colour, with the role's text colour. It wins over `colored`. Unset: no fill. */
    highlight?: boolean;
    /** Shown, or hidden, only while the title is engaged. One short word: it never breaks into lines. Unset: always shown. */
    when?: 'appear' | 'disappear';
    /** The tag. Unset: `span`. */
    as?: 'span' | 'b' | 'strong' | 'em';
}
