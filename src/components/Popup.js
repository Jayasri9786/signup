import React from 'react';
import './Style.css';

class Popup extends React.Component {
  render() {
    return (
      <div className="Popup">
        <div className="Popup-inner">
          <h1 className="close" onClick={this.props.onClick}>×</h1>

          <div className="center">
            <span className="tick">&#10003;</span>
          </div>

          <h2 className="text2">
            You have <br />
            Successfully Signed Up!
          </h2>
        </div>
      </div>
    );
  }
}

export default Popup;
