declare module "virtual:component-props" {
  const props: Record<
    string,
    {
      name: string;
      type: string;
      required: boolean;
      initial?: string;
      note?: string;
    }[]
  >;
  export default props;
}
