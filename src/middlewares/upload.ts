import { storageRef } from "@config/upload";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

export async function uploadFile(path, filename, directory) {
  // Upload the File

  const storage = await storageRef.upload(path, {
    public: true,
    destination: `${directory}/${filename}`,
    metadata: {
      firebaseStorageDownloadTokens: uuidv4(),
    },
  });

  if (storage) {
    fs.unlinkSync(path);
  }

  return storage[0].metadata.mediaLink;
}
