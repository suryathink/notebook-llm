type WithoutUndefined<T> = { [K in keyof T]: Exclude<T[K], undefined> };

/**
 * Returns a shallow copy without keys whose value is `undefined`.
 *
 * Needed with `exactOptionalPropertyTypes`: Zod's `.optional()` allows an
 * explicit `undefined`, but Prisma's input types only allow the key to be absent.
 */
export function omitUndefined<T extends object>(value: T): WithoutUndefined<T> {
    return Object.fromEntries(
        Object.entries(value).filter(([, v]) => v !== undefined),
    ) as WithoutUndefined<T>;
}
