type ObjectData = { [key: string]: unknown };

export const skipObjectKeys = (object: ObjectData, skipKeys: string[]): ObjectData => {
  const keySet = new Set(skipKeys);
  const filteredEntries = Object.entries(object).filter(([key]) => !keySet.has(key));
  return {
    ...Object.fromEntries(filteredEntries),
  };
};
