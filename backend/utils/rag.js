export const buildContext = (docs) => {
  return docs.map(d => d.content).join("\n");
};