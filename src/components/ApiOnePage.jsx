import { useState, useMemo, useRef } from 'react';
import { useGetUsersQuery } from '../store/apiSlice';
import DataDisplay from './DataDisplay';

function ApiOnePage() {
    // 1. RTK Query: Fetch users automatically when component mounts
    const { data: users, isLoading, error } = useGetUsersQuery();

    // 2. useState: Manage local state for a search term
    const [searchTerm, setSearchTerm] = useState('');

    // 3. useRef: Reference to the input element to focus it programmatically
    const inputRef = useRef(null);

    // 4. useMemo: Optimize filtering, only recalculate when users or searchTerm changes
    const filteredUsers = useMemo(() => {
        if (!users) return [];
        console.log('Filtering users based on search term...'); // Logs when useMemo recalculates
        return users.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    // 5. Event listener function
    const handleFocusClick = () => {
        // Direct DOM manipulation using useRef to focus the input field
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <div className="page">
            <h1>API 1: Users List</h1>
            <p>Demonstrating: <strong>RTK Query</strong> (auto fetch), <strong>useState</strong>, <strong>useRef</strong>, <strong>useMemo</strong>, and <strong>Props</strong></p>

            <div className="controls">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)} // Update state on change
                    ref={inputRef} // Assign ref
                    className="search-input"
                />
                <button onClick={handleFocusClick} className="btn">Focus Input (useRef)</button>
            </div>

            {isLoading && <p>Loading users...</p>}
            {error && <p className="error">Error fetching users! Please try again later.</p>}

            {/* 6. Props: Passing filtered data down to the child component */}
            {!isLoading && !error && (
                <DataDisplay data={filteredUsers} type="users" />
            )}
        </div>
    );
}

export default ApiOnePage;
