/**
 * @module
 * Html with the attributes of each element in one order. An attribute that goes and comes back
 * stands last in the browser's text, and means the same there.
 */

/**
 * Sorts the attributes of every element by name, and puts a `<div>` around the text.
 *
 * @param html - as `wrapper.html()` gives it
 *
 * @example sortAttributes('<b id="x" class="y"></b>') // '<div><b class="y" id="x"></b></div>'
 */
export const sortAttributes = (html: string): string => {
    const holder = document.createElement('div');
    holder.innerHTML = html;
    for (const element of holder.querySelectorAll('*')) {
        const attributes = [...element.attributes].toSorted((a, b) => a.name.localeCompare(b.name));
        for (const attribute of attributes) element.removeAttributeNode(attribute);
        for (const attribute of attributes) element.setAttributeNode(attribute);
    }
    return holder.outerHTML;
};
