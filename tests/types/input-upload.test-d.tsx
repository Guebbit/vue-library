/**
 * The types of the four file controls: every right use compiles, every wrong one is an error.
 * Compiled by `npm run type-check`, never run. `v-model`: `input-upload.template.vue`.
 */
import { ref } from 'vue';
import {
    type RefusedFile,
    UiInputUpload,
    UiInputUploadAvatar,
    UiInputUploadList,
    UiInputUploadZone,
    type UploadItem
} from '@guebbit/vue-ui';

const one = ref<File | null>(null);

const several = ref<File[]>([]);

const kept: readonly File[] = [];

const reason = ref<RefusedFile['reason']>();

/** A row with a field of the app's own. */
type Row = UploadItem & { tries: number };

const rows: readonly Row[] = [{ id: 1, name: 'a.pdf', status: 'waiting', tries: 1 }];

const tries = ref(0);

/** Right. */
export const right = () => [
    <UiInputUpload
        label="x"
        modelValue={one.value}
        onUpdate:modelValue={(file) => {
            one.value = file;
        }}
        onRefuse={(files) => {
            reason.value = files.at(0)?.reason;
        }}
    />,
    <UiInputUpload
        multiple
        modelValue={kept}
        onUpdate:modelValue={(files) => {
            several.value = files;
        }}
    />,
    <UiInputUpload name="scan" required capture="environment" webkitdirectory />,
    <UiInputUpload shape="pill" size="xl" vars={{ padding: '8px', 'main-color': '1 2 3' }} />,
    <UiInputUploadZone
        accept=".pdf"
        maxSize={5_000_000}
        shape="rounded"
        vars={{ 'zone-padding': '8px' }}
        v-slots={{ default: ({ over }) => (over ? 'Let go' : 'Drop it') }}
    />,
    <UiInputUploadAvatar
        src="/me.jpg"
        initials="ID"
        vars={{ 'avatar-size': '6em' }}
        onUpdate:modelValue={(file) => {
            one.value = file;
        }}
    />,
    <UiInputUploadList
        items={rows}
        onRemove={(row) => {
            tries.value = row.tries;
        }}
        v-slots={{ meta: ({ item }) => item.tries }}
    />,
    <UiInputUploadList items={[{ id: 'a', file: new File([], 'a'), status: 'done' }]} />
];

/** Wrong. */
export const wrong = () => [
    // @ts-expect-error -- one file where a list is held
    <UiInputUpload multiple modelValue={one.value} />,
    // @ts-expect-error -- a list where one file is held
    <UiInputUpload modelValue={several.value} />,
    // @ts-expect-error -- one file where a list is held
    <UiInputUploadZone multiple modelValue={one.value} />,
    // @ts-expect-error -- a list where one file is held
    <UiInputUploadZone modelValue={several.value} />,
    // @ts-expect-error -- an avatar holds one picture
    <UiInputUploadAvatar modelValue={several.value} />,
    // @ts-expect-error -- an avatar holds one picture
    <UiInputUploadAvatar multiple />,
    // @ts-expect-error -- the held value is `modelValue`
    <UiInputUpload value="a.pdf" />,
    // @ts-expect-error -- html has no read-only files
    <UiInputUpload readonly />,
    // @ts-expect-error -- the type is always `file`
    <UiInputUpload type="text" />,
    // @ts-expect-error -- `size` is a word of css-ui
    <UiInputUpload size={8} />,
    // @ts-expect-error -- a number of bytes
    <UiInputUpload maxSize="10" />,
    // @ts-expect-error -- css-ui draws no round one
    <UiInputUpload shape="circular" />,
    // @ts-expect-error -- a zone is no pill
    <UiInputUploadZone shape="pill" />,
    // @ts-expect-error -- an avatar is round without a word
    <UiInputUploadAvatar shape="pill" />,
    // @ts-expect-error -- css-ui draws no such motion here
    <UiInputUpload animate="once" />,
    // @ts-expect-error -- css-ui draws no such state
    <UiInputUpload status="warning" />,
    // @ts-expect-error -- only a zone has room for a hint
    <UiInputUpload hint="PDF" />,
    // @ts-expect-error -- a variable of the zone
    <UiInputUpload vars={{ 'zone-padding': '8px' }} />,
    // @ts-expect-error -- does nothing on a zone, which has `zone-border-radius`
    <UiInputUploadZone vars={{ 'border-radius': '8px' }} />,
    // @ts-expect-error -- the rows are missing
    <UiInputUploadList />,
    // @ts-expect-error -- no such state
    <UiInputUploadList items={[{ id: 1, name: 'a', status: 'finished' }]} />,
    // @ts-expect-error -- neither a file nor a name
    <UiInputUploadList items={[{ id: 1, status: 'done' }]} />,
    // @ts-expect-error -- a list has no `variant`
    <UiInputUploadList items={rows} variant="outlined" />,
    // @ts-expect-error -- nor a motion
    <UiInputUploadList items={rows} animate="hover" />
];
