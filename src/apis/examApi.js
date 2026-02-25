const BASE_URL = "http://localhost:4000/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const fetchExams = async () => {
  const response = await fetch(`${BASE_URL}/exams`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch exams");
  }

  return await response.json();
};

export const fetchQuestionsByExamId = async (examId) => {
  const response = await fetch(`${BASE_URL}/tests`);

  if (!response.ok) {
    throw new Error("Failed to fetch tests");
  }

  const tests = await response.json();

  const test = tests.find(t => t.examId === examId);

  if (!test) {
    throw new Error("Test not found for this exam");
  }

  const testResponse = await fetch(`${BASE_URL}/tests/${test.id}`);

  if (!testResponse.ok) {
    throw new Error("Failed to fetch test");
  }

  const fullTest = await testResponse.json();

  return fullTest.questions || [];
};

export const fetchExamByName = async (examName) => {
  const response = await fetch(`${BASE_URL}/exams`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch exams");
  }

  const exams = await response.json();

  return exams.find(
    (exam) => exam.name.trim() === examName.trim()
  );
};