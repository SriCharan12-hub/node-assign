const pool = require('../config/database');

// Haversine formula to calculate the distance between two points on the earth
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in km
  return distance;
};

// Add a new school
const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    // Validation
    if (!name || !address || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ error: 'All fields (name, address, latitude, longitude) are required.' });
    }

    if (typeof latitude !== 'number' || latitude < -90 || latitude > 90) {
      return res.status(400).json({ error: 'Latitude must be a valid number between -90 and 90.' });
    }

    if (typeof longitude !== 'number' || longitude < -180 || longitude > 180) {
      return res.status(400).json({ error: 'Longitude must be a valid number between -180 and 180.' });
    }

    // Insert into DB
    const [result] = await pool.execute(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name, address, latitude, longitude]
    );

    res.status(201).json({ 
      message: 'School added successfully.', 
      schoolId: result.insertId 
    });
  } catch (error) {
    console.error('Error adding school:', error);
    res.status(500).json({ error: 'Internal server error while adding school.' });
  }
};

// List schools sorted by distance
const listSchools = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    // Validation
    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'User coordinates (latitude, longitude) are required.' });
    }

    const userLat = parseFloat(latitude);
    const userLon = parseFloat(longitude);

    if (isNaN(userLat) || userLat < -90 || userLat > 90) {
      return res.status(400).json({ error: 'Invalid latitude provided.' });
    }

    if (isNaN(userLon) || userLon < -180 || userLon > 180) {
      return res.status(400).json({ error: 'Invalid longitude provided.' });
    }

    // Fetch all schools
    const [schools] = await pool.query('SELECT * FROM schools');

    // Calculate distance and sort
    const schoolsWithDistance = schools.map(school => {
      return {
        ...school,
        distance: calculateDistance(userLat, userLon, school.latitude, school.longitude)
      };
    });

    schoolsWithDistance.sort((a, b) => a.distance - b.distance);

    res.status(200).json(schoolsWithDistance);
  } catch (error) {
    console.error('Error listing schools:', error);
    res.status(500).json({ error: 'Internal server error while retrieving schools.' });
  }
};

module.exports = {
  addSchool,
  listSchools
};
