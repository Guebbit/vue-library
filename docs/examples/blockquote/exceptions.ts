import type { ExampleException } from '../types';

export default [
    {
        example: 'blockquote-borders-default',
        region: 'border-left',
        check: 'text',
        from: '<cite>border-left</cite>',
        to: '<cite>Left</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-borders-default',
        region: 'border-sides',
        check: 'text',
        from: '<cite>border-left border-right</cite>',
        to: '<cite>Left and right</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-borders-default',
        region: 'border-top-bottom',
        check: 'text',
        from: '<cite>border-top border-bottom</cite>',
        to: '<cite>Top and bottom</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-borders-default',
        region: 'border-all',
        check: 'text',
        from: '<cite>border-left border-right border-top border-bottom</cite>',
        to: '<cite>All four</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-borders-default',
        region: 'border-background',
        check: 'text',
        from: '<cite>border-left with your own background</cite>',
        to: '<cite>Left, with your own background</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-quotes-default',
        region: 'quote-left',
        check: 'text',
        from: '<cite>quote-left</cite>',
        to: '<cite>Left</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-quotes-default',
        region: 'quote-right',
        check: 'text',
        from: '<cite>quote-right</cite>',
        to: '<cite>Right</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-quotes-default',
        region: 'quote-double',
        check: 'text',
        from: '<cite>quote-left quote-right</cite>',
        to: '<cite>Both</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-quotes-default',
        region: 'quote-sides',
        check: 'text',
        from: '<cite>quote-left quote-right quote-sides</cite>',
        to: '<cite>Both, at the sides</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-quotes-default',
        region: 'center-quote',
        check: 'text',
        from: '<cite>quote-left quote-right center-quote cite-center</cite>',
        to: '<cite>Both, in the middle</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-cite-default',
        region: 'default',
        check: 'text',
        from: '<cite>default</cite>',
        to: '<cite>At the start</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-cite-default',
        region: 'cite-right',
        check: 'text',
        from: '<cite>cite-right</cite>',
        to: '<cite>Right</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-cite-default',
        region: 'cite-center',
        check: 'text',
        from: '<cite>cite-center</cite>',
        to: '<cite>Center</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-cite-default',
        region: 'cite-tag',
        check: 'text',
        from: '<cite>cite-tag</cite>',
        to: '<cite>Tag</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-cite-default',
        region: 'cite-tag-right',
        check: 'text',
        from: '<cite>cite-tag cite-right</cite>',
        to: '<cite>Tag, right</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-cite-default',
        region: 'cite-tag-center',
        check: 'text',
        from: '<cite>cite-tag cite-center</cite>',
        to: '<cite>Tag, center</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-mixed-default',
        region: 'quotes-cite-tag',
        check: 'text',
        from: '<cite>center-quote cite-tag cite-center</cite>',
        to: '<cite>Marks and tag in the middle</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    },
    {
        example: 'blockquote-mixed-default',
        region: 'border-quotes',
        check: 'text',
        from: '<cite>borders, quotes, cite-tag</cite>',
        to: '<cite>Borders, marks and tag</cite>',
        count: 1,
        reason: 'the text names classes; our reader writes props',
        endsWhen: 'css-ui says it without its classes',
        accepted: { by: 'architect', on: '2026-12-25' }
    }
] satisfies ExampleException[];
