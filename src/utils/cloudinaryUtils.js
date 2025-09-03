import { uploadToCloudinary } from "../api/Modules/claudinary";
import { validateImageFile } from "./validationConstants";
import { enqueueSnackbar } from "notistack";

/**
 * Dynamic Cloudinary Upload Hook
 * @param {Object} options - Configuration options
 * @param {string} options.folder - Base folder name for uploads
 * @param {Array} options.allowedTypes - Array of allowed file types
 * @param {number} options.maxSize - Maximum file size in MB
 * @param {boolean} options.autoUpload - Whether to auto-upload on file selection
 * @param {boolean} options.showNotifications - Whether to show success/error notifications
 * @returns {Object} Upload utilities and state
 */
export const useCloudinaryUpload = (options = {}) => {
  const {
    folder = "uploads",
    allowedTypes = ["image/*"],
    maxSize = 5,
    autoUpload = true,
    showNotifications = true,
  } = options;

  // State management
  const [uploadState, setUploadState] = useState({
    files: {},
    urls: {},
    uploading: {},
    errors: {},
    previews: {},
  });

  /**
   * Upload single file to Cloudinary
   * @param {File} file - File to upload
   * @param {string} fieldName - Field name for state management
   * @param {string} subFolder - Optional subfolder
   * @returns {Promise<string|null>} Uploaded URL or null
   */
  const uploadFile = async (file, fieldName, subFolder = "") => {
    try {
      // Validate file
      const validationError = validateImageFile(file, { maxSize });
      if (validationError) {
        setUploadState(prev => ({
          ...prev,
          errors: { ...prev.errors, [fieldName]: validationError }
        }));
        if (showNotifications) {
          enqueueSnackbar(validationError, { variant: "error" });
        }
        return null;
      }

      // Set uploading state
      setUploadState(prev => ({
        ...prev,
        uploading: { ...prev.uploading, [fieldName]: true },
        errors: { ...prev.errors, [fieldName]: "" }
      }));

      // Create preview
      const preview = URL.createObjectURL(file);
      setUploadState(prev => ({
        ...prev,
        previews: { ...prev.previews, [fieldName]: preview }
      }));

      // Upload to Cloudinary
      const uploadFolder = subFolder ? `${folder}/${subFolder}` : folder;
      const result = await uploadToCloudinary(file, uploadFolder);

      if (result.success) {
        setUploadState(prev => ({
          ...prev,
          files: { ...prev.files, [fieldName]: file },
          urls: { ...prev.urls, [fieldName]: result.url },
          uploading: { ...prev.uploading, [fieldName]: false }
        }));

        if (showNotifications) {
          enqueueSnackbar(`${fieldName} uploaded successfully!`, { variant: "success" });
        }
        return result.url;
      } else {
        throw new Error(result.error || "Upload failed");
      }
    } catch (error) {
      setUploadState(prev => ({
        ...prev,
        uploading: { ...prev.uploading, [fieldName]: false },
        errors: { ...prev.errors, [fieldName]: error.message }
      }));

      if (showNotifications) {
        enqueueSnackbar(`Failed to upload ${fieldName}`, { variant: "error" });
      }
      console.error(`Upload error for ${fieldName}:`, error);
      return null;
    }
  };

  /**
   * Handle file input change
   * @param {Event} event - File input event
   * @param {string} fieldName - Field name
   * @param {string} subFolder - Optional subfolder
   */
  const handleFileChange = async (event, fieldName, subFolder = "") => {
    const file = event.target.files[0];
    if (!file) return;

    if (autoUpload) {
      await uploadFile(file, fieldName, subFolder);
    } else {
      // Just store the file without uploading
      setUploadState(prev => ({
        ...prev,
        files: { ...prev.files, [fieldName]: file },
        previews: { ...prev.previews, [fieldName]: URL.createObjectURL(file) }
      }));
    }
  };

  /**
   * Remove file and clear state
   * @param {string} fieldName - Field name to clear
   */
  const removeFile = (fieldName) => {
    // Clean up preview URL
    if (uploadState.previews[fieldName]) {
      URL.revokeObjectURL(uploadState.previews[fieldName]);
    }

    setUploadState(prev => ({
      ...prev,
      files: { ...prev.files, [fieldName]: null },
      urls: { ...prev.urls, [fieldName]: "" },
      previews: { ...prev.previews, [fieldName]: null },
      errors: { ...prev.errors, [fieldName]: "" }
    }));
  };

  /**
   * Upload all pending files
   * @returns {Promise<Object>} Object with field names as keys and URLs as values
   */
  const uploadAllPending = async () => {
    const results = {};
    const pendingFiles = Object.entries(uploadState.files).filter(([_, file]) => file && !uploadState.urls[_]);

    for (const [fieldName, file] of pendingFiles) {
      const url = await uploadFile(file, fieldName);
      if (url) {
        results[fieldName] = url;
      }
    }

    return results;
  };

  /**
   * Get file info for a specific field
   * @param {string} fieldName - Field name
   * @returns {Object} File information
   */
  const getFileInfo = (fieldName) => ({
    file: uploadState.files[fieldName],
    url: uploadState.urls[fieldName],
    preview: uploadState.previews[fieldName],
    uploading: uploadState.uploading[fieldName],
    error: uploadState.errors[fieldName],
    hasFile: !!uploadState.files[fieldName],
    hasUrl: !!uploadState.urls[fieldName],
  });

  /**
   * Reset all upload state
   */
  const resetUploads = () => {
    // Clean up all preview URLs
    Object.values(uploadState.previews).forEach(url => {
      if (url) URL.revokeObjectURL(url);
    });

    setUploadState({
      files: {},
      urls: {},
      uploading: {},
      errors: {},
      previews: {},
    });
  };

  /**
   * Set initial URLs (for editing existing data)
   * @param {Object} urls - Object with field names as keys and URLs as values
   */
  const setInitialUrls = (urls) => {
    setUploadState(prev => ({
      ...prev,
      urls: { ...prev.urls, ...urls }
    }));
  };

  return {
    // State
    uploadState,
    
    // Actions
    uploadFile,
    handleFileChange,
    removeFile,
    uploadAllPending,
    resetUploads,
    setInitialUrls,
    
    // Utilities
    getFileInfo,
    
    // Individual state getters
    get files() { return uploadState.files; },
    get urls() { return uploadState.urls; },
    get uploading() { return uploadState.uploading; },
    get errors() { return uploadState.errors; },
    get previews() { return uploadState.previews; },
  };
};

/**
 * Simple upload function for one-off uploads
 * @param {File} file - File to upload
 * @param {string} folder - Upload folder
 * @param {Object} options - Additional options
 * @returns {Promise<string|null>} Uploaded URL or null
 */
export const uploadToCloudinarySimple = async (file, folder = "uploads", options = {}) => {
  const { showNotifications = true, validateFile = true } = options;

  try {
    if (validateFile) {
      const validationError = validateImageFile(file);
      if (validationError) {
        if (showNotifications) {
          enqueueSnackbar(validationError, { variant: "error" });
        }
        return null;
      }
    }

    const result = await uploadToCloudinary(file, folder);
    
    if (result.success) {
      if (showNotifications) {
        enqueueSnackbar("File uploaded successfully!", { variant: "success" });
      }
      return result.url;
    } else {
      throw new Error(result.error || "Upload failed");
    }
  } catch (error) {
    if (showNotifications) {
      enqueueSnackbar("Upload failed", { variant: "error" });
    }
    console.error("Upload error:", error);
    return null;
  }
};

/**
 * Batch upload multiple files
 * @param {Array} files - Array of files to upload
 * @param {string} folder - Upload folder
 * @param {Object} options - Additional options
 * @returns {Promise<Array>} Array of uploaded URLs
 */
export const uploadMultipleFiles = async (files, folder = "uploads", options = {}) => {
  const { showNotifications = true, validateFile = true } = options;
  const results = [];

  for (const file of files) {
    const url = await uploadToCloudinarySimple(file, folder, { showNotifications, validateFile });
    results.push(url);
  }

  return results;
};

// Import useState for the hook
import { useState } from "react";
