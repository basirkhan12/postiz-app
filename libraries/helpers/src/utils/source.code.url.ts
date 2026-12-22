// AGPL-3.0: users of a modified instance get a link to the exact source it
// runs. SOURCE_CODE_URL is the repository, SOURCE_COMMIT (baked into the image
// at build time) pins the link to the commit that was built.
export const sourceCodeUrl = () => {
  const repository = (process.env.SOURCE_CODE_URL || '').replace(/\/+$/, '');
  if (!repository) {
    return '';
  }
  return process.env.SOURCE_COMMIT
    ? `${repository}/tree/${process.env.SOURCE_COMMIT}`
    : repository;
};
