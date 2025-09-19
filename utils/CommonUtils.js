import cryptoJs from 'crypto-js';

export default class CommonUtils {
  constructor() {
    if (process.env.SECRET_KEY) {
      this.secretKey = process.env.SECRET_KEY;
    } else {
      throw new Error("Please provide secret key while starting execution");
    }
  }

  /**
   * Encrypt given plain text
   * @param {string} plainText
   * @returns {string} Encrypted text
   */
  encryptData(plainText) {
    const encrypted = cryptoJs.AES.encrypt(plainText, this.secretKey).toString();
    return encrypted;
  }

  /**
   * Decrypt given encrypted text
   * @param {string} cipherText
   * @returns {string} Decrypted plain text
   */
  decryptData(cipherText) {
    const bytes = cryptoJs.AES.decrypt(cipherText, this.secretKey);
    const decrypted = bytes.toString(cryptoJs.enc.Utf8);
    return decrypted;
  }
}
