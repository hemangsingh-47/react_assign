import { useState } from 'react';
import { useLazyGetPostsQuery } from '../store/apiSlice';
import DataDisplay from './DataDisplay';

function ApiTwoPage() {
    // 1. RTK Query (Lazy): Will not fetch until trigger function is called
    const [fetchPosts, { data: posts, isLoading, error }] = useLazyGetPostsQuery();

    // 2. useState: Store an input user ID to be passed as a query param
    const [userId, setUserId] = useState('');

    // 3. Event listener function: Called when 'Fetch Posts' is clicked
    const handleFetchPosts = () => {
        // Tigger the API request manually, with optional userId
        fetchPosts(userId || undefined);
    };

    return (
        <div className="page">
            <h1>API 2: Posts</h1>
            <p>Demonstrating: <strong>RTK Query</strong> (lazy fetch on click), <strong>useState</strong>, and <strong>Event Listeners</strong></p>

            <div className="controls">
                <input
                    type="number"
                    placeholder="Enter User ID (Optional)..."
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)} // Update typed UI state
                    className="search-input"
                />
                <button onClick={handleFetchPosts} className="btn btn-primary">
                    Fetch Posts
                </button>
            </div>

            {isLoading && <p>Loading posts...</p>}
            {error && <p className="error">Error fetching posts!</p>}

            {/* Conditionally render our DataDisplay child component through props */}
            {!isLoading && !error && posts && (
                <DataDisplay data={posts} type="posts" />
            )}

            {!isLoading && !error && !posts && (
                <p>Click "Fetch Posts" to load data from the API manually.</p>
            )}
        </div>
    );
}

export default ApiTwoPage;
