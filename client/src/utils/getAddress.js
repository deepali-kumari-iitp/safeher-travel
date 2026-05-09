const getAddress = async (latitude, longitude) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
    );

    const data = await res.json();

    return data.display_name || "Unknown Location";
  } catch (error) {
    console.log(error);

    return "Location not found";
  }
};

export default getAddress;
