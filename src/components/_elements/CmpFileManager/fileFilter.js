export function filterFileEntries(files, filter)
{
  const normalizedFilter = String(filter ?? "").trim().toLocaleLowerCase();

  return files
    .map((row, index) => ({row, index}))
    .filter(({row}) => !normalizedFilter || String(row.name_human ?? "")
      .toLocaleLowerCase()
      .includes(normalizedFilter));
}
