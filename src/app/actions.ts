"use server";

import { suggestTimelineImage, type SuggestTimelineImageInput, type SuggestTimelineImageOutput } from "@/ai/flows/suggest-timeline-image";

type AIResult = SuggestTimelineImageOutput | { error: string };

export async function getSuggestedImage(input: SuggestTimelineImageInput): Promise<AIResult> {
    try {
        const result = await suggestTimelineImage(input);
        return result;
    } catch (error) {
        console.error("AI image suggestion failed:", error);
        return { error: "Không thể gợi ý hình ảnh vào lúc này. Vui lòng thử lại sau." };
    }
}
