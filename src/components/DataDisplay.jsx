/* eslint-disable react/prop-types */

function DataDisplay({ data, type }) {
    if (data.length === 0) {
        return <p>No data found.</p>;
    }

    return (
        <div className="data-grid">
            {data.map(item => (
                <div key={item.id} className="card">
                    {type === 'users' ? (
                        <>
                            <h3>{item.name}</h3>
                            <p>Email: {item.email}</p>
                            <p>Company: {item.company.name}</p>
                        </>
                    ) : (
                        <>
                            <h3>{item.title}</h3>
                            <p>{item.body}</p>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default DataDisplay;
