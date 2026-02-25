import React, { useEffect, useRef } from "react";

function ExamResult() {

  const hasSaved = useRef(false);   

  useEffect(() => {
    if (hasSaved.current) return;
    if (!user?.id) return;

    hasSaved.current = true;

    const saveResult = async () => {
      try {
        await createResult({
          userId: user.id,
          examId,
          score: totalMarks,
          percentage,
        });
      } catch (error) {
        console.error("Error saving result:", error);
      }
    };

    saveResult();
  }, []);

  
}

export default ExamResult;
