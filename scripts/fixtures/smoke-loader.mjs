const entry = new URL('../../lib/index.js', import.meta.url).href;
const stubs = new Map(['dsh-tools', 'dsh-typert-protocol'].map(name => [
  `@deepseek-ai/${name}`, new URL(`./${name}/index.js`, import.meta.url).href,
]));

export function resolve(specifier, context, nextResolve) {
  if (context.parentURL === entry && stubs.has(specifier)) {
    return { shortCircuit: true, url: stubs.get(specifier) };
  }
  return nextResolve(specifier, context);
}
