/**
 * @module
 * Addresses of chosen pictures, for the avatar and the rows of the list. The browser keeps a whole
 * file in memory for each address until it is released, so one is made per picture shown and
 * released as soon as it is not.
 */
import { onBeforeUnmount, onMounted, shallowReactive, watch } from 'vue';
import { warn } from '../../internal/index';
import { useComponentName } from '../../composables/use-component-name';

/** What `usePreviews` gives the render. */
export interface Previews {
    /** The address of a file; `undefined` before mount, or when it cannot be drawn. */
    of: (file: File | undefined) => string | undefined;
    /** An address of the app's, `undefined` once it failed. */
    good: (address: string | null | undefined) => string | undefined;
    /** Remembers that an address cannot be drawn. For `@error` of the `<img>`. */
    fail: (address: string) => void;
}

/**
 * The address of a file, if one can be made. In an app's own tests it cannot: jsdom has no such
 * function, and Vitest's own refuses jsdom's files. The picture then counts as missing, as one that
 * cannot be drawn does.
 */
const addressOf = (file: File, component: string): string | undefined => {
    // eslint-disable-next-line no-restricted-syntax -- nothing tells beforehand whether it throws, and a missing picture is a state we draw.
    try {
        return URL.createObjectURL(file);
    } catch {
        // By its name: a file of another window is a file too.
        if (!/File|Blob/.test(Object.prototype.toString.call(file)))
            warn(
                component,
                'a `file` is not a `File` of the browser, so its picture is not drawn. For a picture that lies on a server give its address.'
            );
        return undefined;
    }
};

/**
 * Keeps one address per file, from mount to unmount. On the server there is none.
 *
 * @param files - the files whose picture is shown now
 */
export const usePreviews = (files: () => readonly File[]): Previews => {
    const component = useComponentName();

    const addresses = shallowReactive(new Map<File, string>());

    const broken = shallowReactive(new Set<string>());

    const release = (file: File, address: string): void => {
        URL.revokeObjectURL(address);
        addresses.delete(file);
        broken.delete(address);
    };

    const follow = (now: ReadonlySet<File>): void => {
        for (const [file, address] of addresses) if (!now.has(file)) release(file, address);
        for (const file of now) {
            const address = addresses.has(file) ? undefined : addressOf(file, component);
            if (address) addresses.set(file, address);
        }
    };

    onMounted(() => {
        watch(() => new Set(files()), follow, { immediate: true });
    });

    onBeforeUnmount(() => {
        follow(new Set());
    });

    const good = (address: string | null | undefined): string | undefined =>
        address && !broken.has(address) ? address : undefined;

    return {
        of: (file) => good(file && addresses.get(file)),
        good,
        fail: (address) => {
            broken.add(address);
        }
    };
};

/**
 * Lets pictures that failed before Vue listened fail once more. A server-rendered `<img>` with a
 * dead address has had its `error` by the time the page is hydrated.
 *
 * @param root - the element that holds the pictures
 */
export const recheckPictures = (root: HTMLElement | null): void => {
    for (const picture of root?.querySelectorAll('img') ?? []) {
        const address = picture.getAttribute('src');
        if (address && picture.complete && picture.naturalWidth === 0)
            picture.setAttribute('src', address);
    }
};
