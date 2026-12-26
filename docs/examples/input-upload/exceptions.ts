import type { ExampleException } from '../types';

/** Who accepted them all. */
const ACCEPTED = { by: 'architect', on: '2026-12-25' } as const;

const STOPPED = {
    region: 'loading',
    check: 'adds',
    tag: 'input',
    attributes: ['aria-disabled'],
    reason: 'the window for files does not open while loading, and a screen reader has to say so',
    endsWhen: "the input of css-ui's loading box cannot be used, and says it",
    accepted: ACCEPTED
} as const;

const exceptions: ExampleException[] = [
    ...[
        'input-upload-inline-default',
        'input-upload-inline-primary',
        'input-upload-avatar-default'
    ].map((example) => ({ ...STOPPED, example })),
    {
        example: 'input-upload-avatar-default',
        region: 'error',
        check: 'adds',
        tag: 'input',
        attributes: ['aria-invalid'],
        reason: 'the picture is red, and a screen reader has to say it too',
        endsWhen: 'the input has `aria-invalid="true"`',
        accepted: ACCEPTED
    },
    {
        example: 'input-upload-zone-default',
        region: 'list',
        check: 'adds',
        tag: 'button',
        attributes: ['aria-label'],
        reason: '"Retry" alone does not say which file',
        endsWhen: 'the button is named after its file, as the cross beside it is',
        accepted: ACCEPTED
    },
    {
        example: 'input-upload-zone-default',
        region: 'error',
        check: 'markup',
        from: `<span class="field-label" id="u-scan-label">Passport scan</span>
    <div class="input-upload input-upload-zone input-outlined animate-on-hover">
        <span class="input-upload-icon" aria-hidden="true"></span>
        <span class="input-upload-text">Drop the scan here, or <span class="input-upload-browse">browse</span></span>
        <span class="input-upload-hint" id="u-scan-hint">One PDF, up to 4 MB</span>
        <input type="file" accept=".pdf" aria-labelledby="u-scan-label" aria-describedby="u-scan-hint"`,
        to: `<label class="field-label" for="u-scan">Passport scan</label>
    <div class="input-upload input-upload-zone input-outlined animate-on-hover">
        <span class="input-upload-icon" aria-hidden="true"></span>
        <span class="input-upload-text">Drop the scan here, or <span class="input-upload-browse">browse</span></span>
        <span class="input-upload-hint" id="u-scan-hint">One PDF, up to 4 MB</span>
        <input id="u-scan" type="file" accept=".pdf" aria-describedby="u-scan-hint u-scan-error"`,
        count: 1,
        reason: 'a click on the label opens the window for files, and the error is read with the hint',
        endsWhen: 'the label is a `<label for>`, and the description names the error too',
        accepted: ACCEPTED
    }
];

export default exceptions;
