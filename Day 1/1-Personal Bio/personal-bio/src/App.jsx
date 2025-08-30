import React from 'react';
import PersonalBio from './PersonalBio.jsx';

const App = () => {
  return (
    <div>
      <PersonalBio 
        name="Ramya" 
        age={30} 
        bio="I am a web developer learning React." 
      />
    </div>
  );
}

export default App;
