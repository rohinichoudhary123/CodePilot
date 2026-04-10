const useHuggingFace = async (prompt, key) => {
  let finalPrompt = `You are a  helpFul assistant . always reply in english and try to cover full answer in 500 tokens only`;

  const query = async (data) => {
    const response = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify(data),
      },
    );
    const result = await response.json();
    return result;
  };

  let response = await query({
    messages: [
      {
        role: "user",
        // content: finalPrompt,
        content: `${finalPrompt}\nUser: ${prompt}`,
      },
    ],
    model: "zai-org/GLM-5.1:novita",
    max_tokens: 500,
    temperature: 0.7,
  });
  console.log("This is Response", response);
  if (response.error) {
    return response.error;
  }

//   return (
//   response?.choices?.[0]?.message?.content ||
//   response?.generated_text ||
//   "No response"
// );

  // return response.data;
  return response.choices[0].message.content || "No response";
  // return response?.choices?.[0]?.message?.content || "No Response"
};

export default useHuggingFace;
