import { useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const OAuth2RedirectHandler = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useContext(AuthContext);

    useEffect(() => {
        const getUrlParameter = (name) => {
            name = name.replace(/\[/, '\\[').replace(/\]/, '\\]');
            var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
            var results = regex.exec(location.search);
            return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
        };

        const token = getUrlParameter('token');
        const error = getUrlParameter('error');

        if (token) {
            login(token);
            navigate('/search');
        } else {
            navigate('/login', { state: { error: error || 'OAuth2 login failed' } });
        }
    }, [location, navigate, login]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <h2 className="mt-4 text-xl font-semibold text-gray-700">Authenticating...</h2>
                <p className="text-gray-500 mt-2">Please wait while we log you in securely.</p>
            </div>
        </div>
    );
};

export default OAuth2RedirectHandler;
