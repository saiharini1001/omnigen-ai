export const saveHistory = (tool, prompt, result) => {
  const existingHistory =
    JSON.parse(localStorage.getItem("omnigenHistory")) || [];

  const newEntry = {
    id: Date.now(),
    tool,
    prompt,
    result,
    createdAt: new Date().toLocaleString(),
  };

  existingHistory.unshift(newEntry);

  localStorage.setItem(
    "omnigenHistory",
    JSON.stringify(existingHistory)
  );
};

export const getHistory = () => {
  return (
    JSON.parse(localStorage.getItem("omnigenHistory")) || []
  );
};

export const clearHistory = () => {
  localStorage.removeItem("omnigenHistory");
};

export const getStats = () => {
  const history =
    JSON.parse(localStorage.getItem("omnigenHistory")) || [];

  const imagesCreated = history.filter(
    (item) => item.tool === "Image Generator"
  ).length;

  const audioProduced = history.filter(
    (item) => item.tool === "Audio Generator"
  ).length;

  const textGenerated = history.filter(
    (item) =>
      item.tool !== "Image Generator" &&
      item.tool !== "Audio Generator"
  ).length;

  return {
    totalPrompts: history.length,
    textGenerated,
    imagesCreated,
    audioProduced,
  };
};