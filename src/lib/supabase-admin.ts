import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function getSupabaseAdmin() {
  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment."
    );
  }
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function uploadProductImage(
  fileBuffer: Buffer,
  fileName: string,
  contentType: string
) {
  const supabase = getSupabaseAdmin();
  const path = `catalog/${Date.now()}-${fileName}`;

  const { error } = await supabase.storage
    .from("products")
    .upload(path, fileBuffer, { contentType, upsert: false });

  if (error) throw new Error(`Error uploading product image: ${error.message}`);

  const { data } = supabase.storage.from("products").getPublicUrl(path);
  return data.publicUrl;
}

export async function uploadPaymentProof(
  fileBuffer: Buffer,
  fileName: string,
  contentType: string,
  orderNumber: string
) {
  const supabase = getSupabaseAdmin();
  const path = `proofs/${orderNumber}/${Date.now()}-${fileName}`;

  const { error } = await supabase.storage
    .from("payment-proofs")
    .upload(path, fileBuffer, { contentType, upsert: false });

  if (error) throw new Error(`Error uploading payment proof: ${error.message}`);
  return path;
}

export async function getPaymentProofSignedUrl(
  storagePath: string,
  expiresInSeconds = 3600
) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.storage
    .from("payment-proofs")
    .createSignedUrl(storagePath, expiresInSeconds);

  if (error) throw new Error(`Error generating signed URL: ${error.message}`);
  return data.signedUrl;
}
