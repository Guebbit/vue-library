/** What a playground is mounted with. */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { type ControlsFiles, playgroundProps } from '../../support/examples/playground';

/** The settings of one folder. */
const loadControls = () =>
    Promise.resolve({
        default: { UiInputChoice: {}, UiInputChoiceSwitch: { initial: { label: 'Wi-Fi' } } }
    });

const files: ControlsFiles = Object.fromEntries([
    ['/docs/examples/input-choice/controls.ts', loadControls]
]);

describe('playgroundProps', () => {
    it('gives a playground the first values of its component', async () => {
        await expect(playgroundProps('input-choice/vue-playground-switch', files)).resolves.toEqual(
            { values: { label: 'Wi-Fi' } }
        );
        await expect(playgroundProps('input-choice/vue-playground', files)).resolves.toEqual({
            values: {}
        });
    });

    it('gives any other example nothing', async () => {
        await expect(playgroundProps('button/vue-toggle', files)).resolves.toEqual({});
    });

    it('is red without the file, and without the component in it', async () => {
        await expect(playgroundProps('button/vue-playground', files)).rejects.toThrow(
            'button/vue-playground is a playground, and there is no /docs/examples/button/controls.ts'
        );
        await expect(playgroundProps('input-choice/vue-playground-tile', files)).rejects.toThrow(
            'has no "UiInputChoiceTile"'
        );
    });
});
