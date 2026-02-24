export const filterActiveParams = (params: Record<string, any>, initial: Record<string, any>) =>
  Object.fromEntries(Object.entries(params).filter(([_, v]) => v && v !== initial[_]));
