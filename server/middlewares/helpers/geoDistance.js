// This module exports a function to calculate the distance between two geographical coordinates using the Haversine formula.
module.exports = (lon1, lat1, lon2, lat2) => {
  // Mean radius of Earth = 6,371 km
  const R = 6371;
  // Distance between latitude and longitude in radians
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  // Haversine formula to calculate distance
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  // The commented-out code below would format the distance into kilometers or meters.
  // if (d > 1) return Math.round(d) + "km";
  // else if (d <= 1) return Math.round(d * 1000) + "m";
  return d;
};