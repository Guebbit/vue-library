/**
 * @module
 * css-ui's two drawings of a credit card, copied from its example, with our texts in them. Functions,
 * never constants: Vue may not draw one node twice.
 */
import type { VNodeChild } from 'vue';
import { uiClass } from '../../internal/index';
import { fit } from './card-credit-text';
import { parts } from './UiCardCredit.options';

/** What the app gave, ready to draw. */
export interface CardTexts {
    isEmail: boolean;
    /** The number, or the address in email mode. */
    number: string;
    holder: string;
    expiration: string;
}

/** The small words printed on the card. */
export type CardWords = Record<
    'number' | 'email' | 'holder' | 'expiration' | 'securityCode' | 'valid' | 'thru',
    string
>;

/** css-ui's signs in place of the security code: a mask, no word to translate. */
const HIDDEN_CODE = 'XXX';

/** The start of both drawings. Spread, because Vue's types do not know `xml:space`. */
const SHEET = {
    version: '1.1',
    x: '0px',
    y: '0px',
    viewBox: '0 0 750 471',
    'xml:space': 'preserve'
};

/** The front: number, name and date, the wave and the chip. */
export const drawFront = (texts: CardTexts, words: CardWords): VNodeChild => (
    <svg {...SHEET} class={uiClass(parts.front)}>
        <g>
            <g>
                <g>
                    <g>
                        <path d="M0,0h750v471H0z" />
                    </g>
                </g>
                <path
                    class={uiClass(parts.wave)}
                    d="M750,471V193.2c-217.6-57.5-556.4-13.5-750,24.9V471z"
                />
            </g>
            <text
                transform="matrix(1 0 0 1 64 295.0121)"
                class={uiClass(parts.number)}
                {...fit(texts.number, texts.isEmail ? 32 : 19, 622)}
            >
                {texts.number}
            </text>
            <text
                transform="matrix(1 0 0 1 64 428.1723)"
                class={uiClass(parts.name)}
                {...fit(texts.holder, 20, 400)}
            >
                {texts.holder}
            </text>
            <text
                transform="matrix(1 0 0 1 64 389.8793)"
                class={uiClass(parts.label)}
                {...fit(words.holder, 27, 389)}
            >
                {words.holder}
            </text>
            <text
                transform="matrix(1 0 0 1 479.3848 389.8793)"
                class={uiClass(parts.expirationLabel)}
                {...fit(words.expiration, 14, 207)}
            >
                {words.expiration}
            </text>
            <text transform="matrix(1 0 0 1 64 241.5)" class={uiClass(parts.label)}>
                {texts.isEmail ? words.email : words.number}
            </text>
            <g>
                <text
                    transform="matrix(1 0 0 1 574.4219 428.1723)"
                    class={uiClass(parts.expiration)}
                    {...fit(texts.expiration, 5, 112)}
                >
                    {texts.expiration}
                </text>
                <text
                    transform="matrix(1 0 0 1 479.3848 411.3725)"
                    class={uiClass(parts.validThru)}
                    {...fit(words.valid, 6, 58)}
                >
                    {words.valid}
                </text>
                <text
                    transform="matrix(1 0 0 1 479.3848 430.0390)"
                    class={uiClass(parts.validThru)}
                    {...fit(words.thru, 6, 58)}
                >
                    {words.thru}
                </text>
                <polygon
                    class={uiClass(parts.arrow)}
                    points="554.5,415.4 540.4,408.6 540.4,422.3"
                />
            </g>
            <g class={uiClass(parts.chip)}>
                <g>
                    <path
                        class={uiClass(parts.chipShape)}
                        d="M168.1,143.6H82.9c-10.2,0-18.5-8.3-18.5-18.5V74.9c0-10.2,8.3-18.5,18.5-18.5h85.3 c10.2,0,18.5,8.3,18.5,18.5v50.2C186.6,135.3,178.3,143.6,168.1,143.6z"
                    />
                </g>
                <g>
                    <g>
                        <rect
                            x="82"
                            y="70"
                            class={uiClass(parts.chipLine)}
                            width="1.5"
                            height="60"
                        />
                    </g>
                    <g>
                        <rect
                            x="167.4"
                            y="70"
                            class={uiClass(parts.chipLine)}
                            width="1.5"
                            height="60"
                        />
                    </g>
                    <g>
                        <path
                            class={uiClass(parts.chipLine)}
                            d="M125.5,130.8c-10.2,0-18.5-8.3-18.5-18.5c0-4.6,1.7-8.9,4.7-12.3c-3-3.4-4.7-7.7-4.7-12.3 c0-10.2,8.3-18.5,18.5-18.5s18.5,8.3,18.5,18.5c0,4.6-1.7,8.9-4.7,12.3c3,3.4,4.7,7.7,4.7,12.3 C143.9,122.5,135.7,130.8,125.5,130.8z M125.5,70.8c-9.3,0-16.9,7.6-16.9,16.9c0,4.4,1.7,8.6,4.8,11.8l0.5,0.5l-0.5,0.5 c-3.1,3.2-4.8,7.4-4.8,11.8c0,9.3,7.6,16.9,16.9,16.9s16.9-7.6,16.9-16.9c0-4.4-1.7-8.6-4.8-11.8l-0.5-0.5l0.5-0.5 c3.1-3.2,4.8-7.4,4.8-11.8C142.4,78.4,134.8,70.8,125.5,70.8z"
                        />
                    </g>
                    <g>
                        <rect
                            x="82.8"
                            y="82.1"
                            class={uiClass(parts.chipLine)}
                            width="25.8"
                            height="1.5"
                        />
                    </g>
                    <g>
                        <rect
                            x="82.8"
                            y="117.9"
                            class={uiClass(parts.chipLine)}
                            width="26.1"
                            height="1.5"
                        />
                    </g>
                    <g>
                        <rect
                            x="142.4"
                            y="82.1"
                            class={uiClass(parts.chipLine)}
                            width="25.8"
                            height="1.5"
                        />
                    </g>
                    <g>
                        <rect
                            x="142"
                            y="117.9"
                            class={uiClass(parts.chipLine)}
                            width="26.2"
                            height="1.5"
                        />
                    </g>
                </g>
            </g>
        </g>
        <g></g>
    </svg>
);

/** The back: the stripe, the signature, and css-ui's `XXX`. The security code itself is never taken. */
export const drawBack = (texts: CardTexts, words: CardWords): VNodeChild => (
    <svg {...SHEET} class={uiClass(parts.back)}>
        <g>
            <line class={uiClass(parts.speck)} x1="35.3" y1="10.4" x2="36.7" y2="11" />
        </g>
        <g>
            <g>
                <g>
                    <path class={uiClass(parts.backShape)} d="M0,0h750v471H0z" />
                </g>
            </g>
            <rect y="61.6" class={uiClass(parts.stripe)} width="750" height="78" />
            <g>
                <path
                    class={uiClass(parts.signatureStrip)}
                    d="M701.1,249.1H48.9c-3.3,0-6-2.7-6-6v-52.5c0-3.3,2.7-6,6-6h652.1c3.3,0,6,2.7,6,6v52.5 C707.1,246.4,704.4,249.1,701.1,249.1z"
                />
                <path
                    class={uiClass(parts.securityStrip)}
                    d="M701.1,184.6H618h-8h-10v64.5h10h8h83.1c3.3,0,6-2.7,6-6v-52.5C707.1,187.3,704.4,184.6,701.1,184.6z"
                />
            </g>
            <text transform="matrix(1 0 0 1 621.999 227.2734)" class={uiClass(parts.securityCode)}>
                {HIDDEN_CODE}
            </text>
            <g class={uiClass(parts.securityLabelGroup)}>
                <text
                    transform="matrix(1 0 0 1 518.083 280.0879)"
                    class={uiClass(parts.securityLabel)}
                    {...fit(words.securityCode, 13, 182)}
                >
                    {words.securityCode}
                </text>
            </g>
            <rect x="58.1" y="378.6" class={uiClass(parts.textStrip)} width="375.5" height="13.5" />
            <rect x="58.1" y="405.6" class={uiClass(parts.textStrip)} width="421.7" height="13.5" />
            <text
                transform="matrix(1 0 0 1 59.5073 228.6099)"
                class={uiClass(parts.signature)}
                {...fit(texts.holder, 20, 530)}
            >
                {texts.holder}
            </text>
        </g>
    </svg>
);
