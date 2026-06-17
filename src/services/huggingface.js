import { InferenceClient } from "@huggingface/inference";

const client = new InferenceClient(
  import.meta.env.VITE_HF_TOKEN
);

export const generateImage = async (prompt) => {
  const image = await client.textToImage({
    provider: "hf-inference",
    model: "black-forest-labs/FLUX.1-schnell",
    inputs: prompt,
  });

  return URL.createObjectURL(image);
};