import React from 'react';
import Switch from './switch/switch';
import Avatar from './avatar/avatar';
import './App.scss';

function App() {
  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">Components Demo</h1>
        
        <div className="app__section">
          <h2 className="app__section-title">Avatar Component</h2>
          <div className="app__components">
            <div className="app__component-item">
              <Avatar placeholder={false} text={false} size="md" />
              <span>Image - Medium</span>
            </div>
            <div className="app__component-item">
              <Avatar placeholder={false} text={false} size="lg" />
              <span>Image - Large</span>
            </div>
            <div className="app__component-item">
              <Avatar placeholder={true} text={false} size="md" />
              <span>Icon - Medium</span>
            </div>
            <div className="app__component-item">
              <Avatar placeholder={true} text={false} size="lg" />
              <span>Icon - Large</span>
            </div>
            <div className="app__component-item">
              <Avatar placeholder={true} text={true} size="md" />
              <span>Text - Medium</span>
            </div>
            <div className="app__component-item">
              <Avatar placeholder={true} text={true} size="lg" />
              <span>Text - Large</span>
            </div>
          </div>
        </div>

        <div className="app__section">
          <h2 className="app__section-title">Switch Component</h2>
          <Switch pressed={true} size="md" theme="Dark" state="Default" />
        </div>
      </div>
    </div>
  );
}

export default App;
