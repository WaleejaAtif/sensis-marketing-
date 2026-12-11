const assetFiles = import.meta.glob(
  "../assets/client-*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, import: "default" }
);

const getClientLogo = (baseName) => {
  const extensions = ["png", "jpg", "jpeg", "webp", "PNG", "JPG", "JPEG", "WEBP"];
  for (const ext of extensions) {
    const match = assetFiles[`../assets/${baseName}.${ext}`];
    if (match) return match;
  }
  return "";
};

export const clientsData = [
  { id: 1, name: "Gandhara City", logo: getClientLogo("client-gandhara") },
  { id: 2, name: "Property Time", logo: getClientLogo("client-property") },
  { id: 3, name: "Asset Management Group", logo: getClientLogo("client-asset") },
  { id: 4, name: "ECHO by Mehar Group", logo: getClientLogo("client-echo") },
  { id: 5, name: "Gandhara Enclave", logo: getClientLogo("client-enclave") },
  { id: 6, name: "Kohinoor City Chakwal", logo: getClientLogo("client-kohinoor") },
  { id: 7, name: "Khanpur Arcade", logo: getClientLogo("client-khanpur") },
  { id: 8, name: "Home Town Mart", logo: getClientLogo("client-hometown") },
  { id: 9, name: "Sahulat Mart", logo: getClientLogo("client-mart") },
  { id: 10, name: "Mavi Beauty Zone", logo: getClientLogo("client-mavi") },
  { id: 11, name: "Mehar Group", logo: getClientLogo("client-mehar") },
  { id: 12, name: "Global Village", logo: getClientLogo("client-global") },
  { id: 13, name: "Halaqat", logo: getClientLogo("client-halaqat") },
];