import crypto from "crypto";

function getVaultKey(): Buffer {
  const keyHex = process.env.VAULT_ENCRYPTION_KEY || process.env.ENCRYPTION_KEY;
  if (!keyHex || keyHex.length !== 64) {
    throw new Error(
      "VAULT_ENCRYPTION_KEY / ENCRYPTION_KEY must be a 64-character hex string."
    );
  }
  return Buffer.from(keyHex, "hex");
}

export function encryptCredential(plainText: string) {
  const key = getVaultKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    credentialData: encrypted.toString("base64"),
    iv: iv.toString("base64"),
    authTag: authTag.toString("base64"),
  };
}

export function decryptCredential(
  credentialData: string,
  iv: string,
  authTag: string
): string {
  const key = getVaultKey();
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    key,
    Buffer.from(iv, "base64")
  );
  decipher.setAuthTag(Buffer.from(authTag, "base64"));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(credentialData, "base64")),
    decipher.final(),
  ]);
  return decrypted.toString("utf8");
}
