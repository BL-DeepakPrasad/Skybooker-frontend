import React from 'react';
import FlightCard from './FlightCard';

const RoundTripResults = ({ outboundFlights, inboundFlights, hasSearched, isLoading }) => {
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

    const hasOutbound = outboundFlights && outboundFlights.length > 0;
    const hasInbound = inboundFlights && inboundFlights.length > 0;

    if (!hasOutbound && !hasInbound) {
        return (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-xl font-medium text-gray-800 mb-2">No flights found</h3>
                <p className="text-gray-500">Try adjusting your search criteria or travel dates.</p>
            </div>
        );
    }

    return (
        <div className="mt-8 space-y-8">
            {/* Outbound Section */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-1 h-8 bg-blue-600 rounded"></div>
                    <h2 className="text-xl font-bold text-gray-800">Outbound Flights</h2>
                    <span className="text-sm text-gray-500">({outboundFlights?.length || 0} found)</span>
                </div>
                {hasOutbound ? (
                    <div className="space-y-4">
                        {outboundFlights.map((flight) => (
                            <FlightCard key={`out-${flight.flightId}`} flight={flight} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                        <p className="text-yellow-700">No outbound flights available for selected date.</p>
                    </div>
                )}
            </div>

            {/* Inbound Section (only show if round-trip) */}
            {hasSearched && (
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-1 h-8 bg-green-600 rounded"></div>
                        <h2 className="text-xl font-bold text-gray-800">Return Flights</h2>
                        <span className="text-sm text-gray-500">({inboundFlights?.length || 0} found)</span>
                    </div>
                    {hasInbound ? (
                        <div className="space-y-4">
                            {inboundFlights.map((flight) => (
                                <FlightCard key={`ret-${flight.flightId}`} flight={flight} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                            <p className="text-yellow-700">No return flights available for selected date.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default RoundTripResults;