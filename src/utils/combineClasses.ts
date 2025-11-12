/** Joins any string parameters together */
export default function combineClasses(...classes: unknown[]) {
    return classes.filter(c =>
        typeof c === 'string' &&
        c.length
    ).join(' ');
}