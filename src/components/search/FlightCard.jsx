

const FlightCard = ({ flight }) => {
    // Format date for display
    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-4 flex flex-col md:flex-row justify-between items-center transition-shadow hover:shadow-md">
            {/* Airline Info */}
            <div className="flex-1 w-full flex items-center mb-4 md:mb-0">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4">
                    {flight.flightNumber.substring(0, 2)}
                </div>
                <div>
                    <h3 className="font-semibold text-gray-800">{flight.flightNumber}</h3>
                    <p className="text-sm text-gray-500">{flight.aircraftType}</p>
                </div>
            </div>

            {/* Timing Info */}
            <div className="flex-2 w-full flex justify-between items-center px-4 mb-4 md:mb-0">
                <div className="text-right">
                    <p className="text-xl font-bold text-gray-800">{formatTime(flight.departureTime)}</p>
                    <p className="text-sm font-medium text-gray-500">{flight.originAirportCode}</p>
                </div>
                
                <div className="flex-1 px-4 flex flex-col items-center">
                    <p className="text-xs text-gray-400 mb-1">{Math.floor(flight.durationMinutes / 60)}h {flight.durationMinutes % 60}m</p>
                    <div className="w-full h-px bg-gray-300 relative flex items-center justify-center">
                        <span className="bg-white px-2 text-gray-400 text-xs tracking-wider">DIRECT</span>
                    </div>
                </div>

                <div className="text-left">
                    <p className="text-xl font-bold text-gray-800">{formatTime(flight.arrivalTime)}</p>
                    <p className="text-sm font-medium text-gray-500">{flight.destinationAirportCode}</p>
                </div>
            </div>

            {/* Price & Action */}
            <div className="flex-1 w-full flex flex-row md:flex-col justify-between md:justify-center items-center md:items-end border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-4">
                <div className="text-left md:text-right mb-0 md:mb-2">
                    <p className="text-sm text-gray-500">Price per adult</p>
                    <p className="text-2xl font-bold text-blue-600">Rs {flight.basePrice}</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors">
                    Select
                </button>
            </div>
        </div>
    );
};

export default FlightCard;
