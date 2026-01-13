"use client";
import { useState } from "react";

export default function AITranslator() {
  const [input, setInput] = useState("");
  const [translation, setTranslation] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const Translate = () => {
    if (!input) return;
    setIsLoading(true);

    fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5-nano",
        messages: [
          {
            role: "system",
            content: "You are a AI translator and translate into hindi.",
          },
          {
            role: "user",
            content: input,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "translation_result",
            schema: {
              type: "object",
              properties: {
                source_language: {
                  type: "string",
                  description: "The language of the original text",
                },
                target_language: {
                  type: "string",
                  description: "The language the text is translated into",
                },
                original_text: {
                  type: "string",
                  description: "The original input text",
                },
                translated_text: {
                  type: "string",
                  description: "The translated text output",
                },
              },
              required: [
                "source_language",
                "target_language",
                "original_text",
                "translated_text",
              ],
            },
          },
        },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const jsonData = data.choices[0].message.content;
        let aiTranslate = JSON.parse(jsonData);
        console.log(aiTranslate);
        setTranslation(aiTranslate.translated_text);
        setIsLoading(false);
      });
  };


  return (
    <div className="p-6 max-w-2xl mx-auto min-h-screen bg-gray-100 text-center">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">AI Translator</h1>

      <textarea
        placeholder="Enter text..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full p-3 rounded-lg border text-lg mb-4 text-red-500"
      />

      <button
        onClick={Translate}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Translator
      </button>
      {isLoading && <div className="text-red-500">Translating...</div>}

      {translation && (
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md text-left">
          <h2 className="font-semibold text-gray-800 mb-2">Translated Text:</h2> 
           <p className="text-lg text-gray-900">{translation}</p>
        </div>
      )}
    </div>
  );
}
