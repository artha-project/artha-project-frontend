const BASE_URL = "http://localhost:4200";

export const fetchResults = async () => {
  const response = await fetch(`${BASE_URL}/results`);
  if (!response.ok) {
    throw new Error("Failed to fetch results");
  }
  return await response.json();
};

export const createResult = async (resultData) => {
  const newResult = {
    id: Date.now().toString(),
    userId: resultData.userId,
    examId: resultData.examId,
    score: resultData.score,
    percentage: resultData.percentage,
    date: new Date().toISOString(),
  };

  const response = await fetch(`${BASE_URL}/results`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newResult),
  });

  if (!response.ok) {
    throw new Error("Failed to save result");
  }

  return await response.json();
};
