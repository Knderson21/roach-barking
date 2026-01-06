import React from 'react';
import RoachAnimation from './RoachAnimation'; // Adjust path as needed
import './App.css'

const App: React.FC = () => {
    return (
        <div>
            {/* Other page content */}
            <div style={{ position: 'relative', width: '100%', height: '500px', border: '1px solid black' }}>
                {/* The RoachAnimation component will position itself absolutely within this div */}
                <RoachAnimation />
            </div>
            {/* More content */}
        </div>
    );
};

export default App
