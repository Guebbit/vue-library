/**
 * @module
 * What a playground (`vue-playground`) is mounted with: the first values in the folder's `controls`
 * file.
 */
import type { Controls } from '../../../docs/examples/types';

/** Loads the `controls` file of each folder that has one, by its path from the repo root. */
export type ControlsFiles = Record<string, () => Promise<{ default: Controls }>>;

/** `input-choice` and `switch` to `UiInputChoiceSwitch`. */
const exportName = (...words: string[]): string =>
    `Ui${words
        .flatMap((word) => word.split('-'))
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('')}`;

/**
 * The props of an example: none, unless it is a playground.
 *
 * @param example - its key: `button/vue-playground`
 * @param files - every `controls` file there is
 * @throws {Error} when a playground has no settings
 */
export const playgroundProps = async (
    example: string,
    files: ControlsFiles
): Promise<Record<string, unknown>> => {
    const [folder, file] = example.split('/', 2);
    if (!/^vue-playground(?:-|$)/.test(file)) return {};
    const path = `/docs/examples/${folder}/controls.ts`;
    if (!(path in files)) throw new Error(`${example} is a playground, and there is no ${path}`);
    const { default: settings } = await files[path]();
    const name = exportName(folder, ...file.split('-').slice(2));
    if (!(name in settings)) throw new Error(`${path} has no "${name}", which ${example} shows`);
    return { values: settings[name].initial ?? {} };
};
