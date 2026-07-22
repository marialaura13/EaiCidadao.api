import firebaseAdmin from "firebase-admin";
import crypto from "crypto";

const serviceAccount = require("../../eaicidadao-3580b-firebase-adminsdk-2drxf-bc9051d322.json");
import multer, { StorageEngine } from "multer";
import path from "path";

interface IUploadConfig {
  multer: { storage: StorageEngine };
}

export const admin = firebaseAdmin.initializeApp({
  credential: firebaseAdmin.credential.cert(serviceAccount),
});

const tmpFolder = path.resolve(__dirname, "..", "..", "tmp");
const uploadsFolder = path.resolve(__dirname, "..", "..", "tmp", "uploads");

export const storageRef = admin
  .storage()
  .bucket(`gs://eaicidadao-3580b.appspot.com`);

export default {
  multer: {
    storage: multer.diskStorage({
      destination: tmpFolder,
      filename(request, file, callback) {
        const fileHash = crypto.randomBytes(10).toString("hex");
        const fileName = `${fileHash}-${file.originalname}`;
        return callback(null, fileName);
      },
    }),
  },
} as IUploadConfig;

// (async () => {
//   const url = await uploadFile("./mypic.png", "my-image.png");
//   console.log(url);
// })();
