import axios from 'axios';

const BASE_URL = 'http://localhost:8082/api/flights';

export const searchFlights = async (origin, destination, travelDate, passengers) => {
    // Format date from yyyy-MM-dd to dd-MM-yyyy (as expected by backend now)
    const [year, month, day] = travelDate.split('-');
    const formattedDate = `${day}-${month}-${year}`;

    const queryParams = new URLSearchParams({
        origin,
        destination,
        travelDate: formattedDate,
        passengers
    });

    console.log(`Searching flights with params: ${queryParams.toString()}`);

    try {
        const response = await axios.get(`${BASE_URL}/search?${queryParams}`);
        return response.data.data;
    } catch (error) {
        console.error("Error fetching flights:", error);
        throw error;
    }
};

export const searchRoundTripFlights = async (origin, destination, departureDate, returnDate, passengers) => {
    // Format dates as yyyy-MM-dd (backend expects this format now)
    const queryParams = new URLSearchParams({
        origin: origin.toUpperCase(),
        destination: destination.toUpperCase(),
        departureDate: departureDate,  // Already yyyy-MM-dd from date input
        returnDate: returnDate,
        passengers
    });
    
    try {
        const response = await axios.get(`${BASE_URL}/search/roundtrip?${queryParams}`);
        return response.data.data; // Returns { outbound: [], inbound: [] }
    } catch (error) {
        console.error("Error fetching round-trip flights:", error);
        throw error;
    }
};