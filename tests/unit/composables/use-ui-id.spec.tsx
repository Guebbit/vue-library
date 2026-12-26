/** Ids. That server and browser agree is shown in `use-field-control.spec.tsx`. */
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { describe, expect, it } from 'vitest';
import { useUiId } from '../../../src/composables/index';

const Named = defineComponent({
    name: 'UiNamed',
    props: { id: { type: String, default: undefined } },
    setup(props) {
        const id = useUiId(() => props.id);

        return () => <p id={id.value} />;
    }
});

describe('useUiId', () => {
    it("is the app's id, and follows it", async () => {
        const wrapper = mount(Named, { props: { id: 'mine' } });

        expect(wrapper.attributes('id')).toBe('mine');

        await wrapper.setProps({ id: 'other' });

        expect(wrapper.attributes('id')).toBe('other');
    });

    it('is one of its own for each component without one', () => {
        const wrapper = mount(() => [<Named />, <Named id="" />, <Named />]);
        const ids = wrapper.findAll('p').map((paragraph) => paragraph.attributes('id'));

        expect(ids).toHaveLength(3);
        expect(ids).not.toContain('');
        expect(new Set(ids).size).toBe(3);
    });
});
