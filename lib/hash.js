import CryptoJS from "crypto-js";

export function createHash(data) {
  return CryptoJS.SHA256(JSON.stringify(data)).toString();
}
