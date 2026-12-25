/**
 * Split a "provider/model" id at the first slash.
 * The provider is lowercased; the model name keeps its case.
 */
export function parseModelId(id) {
  const [, provider, model] =
    (typeof id === "string" && id.match(/^\s*([^/\s]+)\/(\S+)\s*$/)) || [];
  if (!provider) {
    throw new TypeError(`Expected "provider/model", got ${JSON.stringify(id)}`);
  }
  return { provider: provider.toLowerCase(), model };
}
