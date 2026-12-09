function App() {
    const subjects = [
        "HTML",
        "CSS",
        "JavaScript",
        "React"
    ];

    return (
        <div>
            <h1>Subject List</h1>

            <ol>
                {subjects.map((subject, index) => (
                    <li key={index}>{subject}</li>
                ))}
            </ol>
        </div>
    );
}

export default App;
