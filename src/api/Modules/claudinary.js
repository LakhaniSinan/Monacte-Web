// Cloudinary config
const CLOUDINARY_CONFIG = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "dofa5sctg",
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "b1f5s93m",
};

/**
 * Upload file to Cloudinary
 * @param {File} file - File to upload
 * @param {string} folder - Optional folder name
 * @returns {Promise<Object>} Upload response
 */
export const uploadToCloudinary = async (file, folder = "uploads") => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);
    formData.append("folder", folder);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/auto/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Upload failed");
    }

    return {
      success: true,
      url: result.secure_url,
      publicId: result.public_id,
    };
  } catch (error) {
    console.error("Upload error:", error);
    return { success: false, error: error.message };
  }
};

/**
 * Delete file from Cloudinary
 * @param {string} publicId - Public ID of the file to delete
 * @returns {Promise<Object>} Delete response
 */
export const deleteFromCloudinary = async (publicId) => {
  try {
    // ⚠️ Delete ka kaam secure tarike se backend pe hona chahiye
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/resources/image/upload`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Basic ${btoa(
            CLOUDINARY_CONFIG.apiKey + ":" + CLOUDINARY_CONFIG.apiSecret
          )}`,
        },
        body: JSON.stringify({ public_id: publicId }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Delete failed");
    }

    return { success: true, result };
  } catch (error) {
    console.error("Delete error:", error);
    return { success: false, error: error.message };
  }
};
