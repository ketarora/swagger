export function reverseObjectKeys<T>(
  originalObject: Record<string, T>
): Record<string, T> {
  const reversedObject: Record<string, T> = {};
  const keys = Object.keys(originalObject).reverse();
  for (const key of keys) {
    reversedObject[key] = originalObject[key];
  }
  return reversedObject;
}
