// utils/decrypt.js
import CryptoJS from 'crypto-js';

// यह वही secret key होनी चाहिए जो आपके backend में है
const SECRET_KEY = 'XjMAsA8XIhi8jJhipe3kWAajUQCXJ36ZX-CDA5G-hUI=';

export const decryptResponse = (encryptedData) => {
  try {
    // Base64 decode करें
    const decodedData = CryptoJS.enc.Base64.parse(encryptedData);
    
    // Decrypt करें
    const decrypted = CryptoJS.AES.decrypt(
      { ciphertext: decodedData },
      CryptoJS.enc.Base64.parse(SECRET_KEY),
      { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 }
    );
    
    // UTF8 string में convert करें
    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
    
    // JSON parse करें
    return JSON.parse(decryptedText);
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Failed to decrypt response');
  }
};