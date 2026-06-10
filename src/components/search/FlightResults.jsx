
import FlightCard from './FlightCard';

const FlightResults = ({ flights, hasSearched, isLoading }) => {
    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!hasSearched) {
        return (
            <div className="text-center py-12 text-gray-500">
                <p className="text-lg">Enter your travel details above to search for flights.</p>
            </div>
        );
    }

    if (flights.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-xl font-medium text-gray-800 mb-2">No flights found</h3>
                <p className="text-gray-500">Try adjusting your search criteria or travel dates.</p>
            </div>
        );
    }

    return (
        <div className="mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
                Available Flights ({flights.length})
            </h2>
            <div className="space-y-4">
                {flights.map((flight) => (
                    <FlightCard key={flight.flightId} flight={flight} />
                ))}
            </div>
        </div>
    );
};

export default FlightResults;
