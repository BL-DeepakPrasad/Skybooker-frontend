import React, { useState } from 'react';
import SearchForm from '../components/search/SearchForm';
import FlightResults from '../components/search/FlightResults';
import RoundTripResults from '../components/search/RoundTripResult';
import { searchFlights, searchRoundTripFlights } from '../services/flightApi';

const FlightSearchPage = () => {
    const [outboundFlights, setOutboundFlights] = useState([]);
    const [inboundFlights, setInboundFlights] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [error, setError] = useState(null);
    const [lastTripType, setLastTripType] = useState('oneway');

    const handleSearch = async (searchParams) => {
        setIsLoading(true);
        setHasSearched(true);
        setError(null);
        setLastTripType(searchParams.tripType);
        
        try {
            if (searchParams.tripType === 'roundtrip') {
                // Round-trip search
                const results = await searchRoundTripFlights(
                    searchParams.origin,
                    searchParams.destination,
                    searchParams.departureDate,
                    searchParams.returnDate,
                    searchParams.passengers
                );
                setOutboundFlights(results.outbound || []);
                setInboundFlights(results.inbound || []);
            } else {
                // One-way search
                const results = await searchFlights(
                    searchParams.origin,
                    searchParams.destination,
                    searchParams.departureDate,
                    searchParams.passengers
                );
                setOutboundFlights(results);
                setInboundFlights([]);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch flights. Server may be down.');
            setOutboundFlights([]);
            setInboundFlights([]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Find Your Flight
                    </h1>
                    <p className="mt-4 text-lg text-gray-500">
                        Search for one-way or round-trip flights across our network.
                    </p>
                </div>

                <SearchForm onSearch={handleSearch} isLoading={isLoading} />

                {error && (
                    <div className="mt-6 bg-red-50 border-l-4 border-red-400 p-4">
                        <div className="flex">
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-8">
                    {lastTripType === 'roundtrip' ? (
                        <RoundTripResults 
                            outboundFlights={outboundFlights}
                            inboundFlights={inboundFlights}
                            hasSearched={hasSearched}
                            isLoading={isLoading}
                        />
                    ) : (
                        <FlightResults 
                            flights={outboundFlights}
                            hasSearched={hasSearched}
                            isLoading={isLoading}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default FlightSearchPage;