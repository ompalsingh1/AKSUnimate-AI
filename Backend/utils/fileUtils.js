import fs from "fs";
import path from "path";

export const deleteUploadedFile = (fileUrl) => {
    try {
        if (!fileUrl) {
            return;
        }

        const fileName = path.basename(fileUrl);
        const filePath = path.join(
            process.cwd(),
            "uploads",
            fileName
        );

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            console.log(`Deleted uploaded file: ${fileName}`);
        }
    } catch (error) {
        console.error("File deletion error:", error.message);
    }
};