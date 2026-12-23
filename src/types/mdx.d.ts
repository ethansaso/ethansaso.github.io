// Types the `frontmatter` export that remark-mdx-frontmatter adds to every MDX file.
declare module "*.mdx" {
  export const frontmatter: Record<string, unknown> | undefined;
}
