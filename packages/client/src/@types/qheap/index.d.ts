/**
 * QHeap types.
 * @types/qheap does not exist, so we define it here.
 * https://www.npmjs.com/package/qheap
 */
declare module 'qheap' {
  type QHeapOptions = {
    comparBefore?(a: unknown, b: unknown): boolean;
    compar?(a: unknown, b: unknown): number;
    freeSpace?: number;
    size?: number;
  };
  export class QHeap<T> {
    constructor(opts?: QHeapOptions);
    insert(item: T): void;
    push(item: T): void;
    enqueue(item: T): void;
    remove(): T | undefined;
    shift(): T | undefined;
    dequeue(): T | undefined;
    peek(): T | undefined;
    length: number;
    gc(opts: { minLength: number; maxLength: number }): void;
  }
}
