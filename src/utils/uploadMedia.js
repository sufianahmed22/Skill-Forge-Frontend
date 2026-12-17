import API from "../api";
import { supabase } from "../supabaseClient";

// Uploads an image or video file straight from the browser to Supabase
// Storage, so large videos never pass through the backend's serverless
// function (which has a small request-body limit). The backend only ever
// hands out a short-lived signed upload URL and gets told the resulting
// public URL back — it never sees the file bytes for these.
//
// folder: 'images' | 'videos'
// onProgress: optional (0-100) => void. Supabase's upload call doesn't
// expose byte-level progress, so this is reported as indeterminate steps
// rather than a precise percentage.
export async function uploadMediaFile(file, folder, onProgress) {
  onProgress?.(10);

  const { data: signed } = await API.post("/uploads/sign", {
    fileName: file.name,
    folder,
  });

  const { bucket, path, token, publicUrl } = signed;

  onProgress?.(40);

  const { error } = await supabase.storage
    .from(bucket)
    .uploadToSignedUrl(path, token, file);

  if (error) {
    throw new Error(error.message || "Upload to storage failed");
  }

  onProgress?.(100);
  return publicUrl;
}
