interface IExample {
  id: string;
  name: string;
}

export default {
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  render(example: IExample) {
    return {
      id: example.id,
      name: example.name,
    };
  },
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  renderMany(examples: IExample[]) {
    return examples.map((example) => this.render(example));
  },
};
