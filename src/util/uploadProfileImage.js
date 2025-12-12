import { APIT_ENDPOINTS } from "./apiEndpoints";

const CLOUDNARY_UPLOAD_PRESET = "moneysaviour";

const uploadProfileImage = async (image) => {
  const formData = new FormData();
  formData.append("file", image);
  formData.append("upload_preset", CLOUDNARY_UPLOAD_PRESET);

  try {
    const response = await fetch(APIT_ENDPOINTS.UPLOAD_IMAGE, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `Cloudnary upload failed: ${
          errorData.error.message || response.statusText
        }`
      );
    }
    const data = await response.json();
    console.log("Ïmage Uploaded Successfully", data);
    return data.secure_url;
  } catch (err) {
    console.error("Error uploding image", err);
    throw err;
  }
};

export default uploadProfileImage;
