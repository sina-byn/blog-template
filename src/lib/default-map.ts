export class DefaultMap<T, U> extends Map<T, U> {
  #factoryFn: (key: T) => U;

  constructor(factoryFn: (key: T) => U) {
    super();
    this.#factoryFn = factoryFn;
  }

  get(key: T) {
    const hasKey = this.has(key);

    if (!hasKey) {
      this.set(key, this.#factoryFn(key));
    }

    return super.get(key)!;
  }
}