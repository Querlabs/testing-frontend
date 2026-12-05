
import { getFileFromS3 } from "@/app/lib/digitalToBinary";
export const uploadResumeToPreIntel = async ({
    candidate_id,
    resume,
}) => {
    try {
        if (!candidate_id || !resume?.s3Key) {
            throw new Error("candidate_id and resume.s3Key are required");
        }

        // Get resume file from S3
        const fileBuffer = await getFileFromS3(resume.s3Key);

        // Prepare FormData
        const formData = new FormData();

        formData.append("candidate_id", candidate_id);

        formData.append(
            "file",
            new Blob([fileBuffer], {
                type: "application/pdf",
            }),
            resume.name || "resume.pdf"
        );

        // Call PreIntel Resume API
        const response = await fetch(
            "https://preintel.querlabs.com/api/v1/resume/upload",
            {
                method: "POST",
                body: formData,
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                `PreIntel Resume Upload Failed: ${JSON.stringify(result)}`
            );
        }

        return result;

    } catch (error) {
        console.error("PreIntel Resume Upload Error:", error);
        throw error;
    }
};
