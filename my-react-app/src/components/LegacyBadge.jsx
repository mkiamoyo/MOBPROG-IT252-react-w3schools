import React, { Component } from 'react';
import './LegacyBadge.css';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isVisible: true,
    };
  }

  toggleBadge = () => {
    this.setState((prevState) => ({
      isVisible: !prevState.isVisible,
    }));
  };

  render() {
    const {
      title = 'A Little About My Journey',
      description = 'Growing, creating, and exploring new possibilities through technology.',
      label = 'PERSONAL MILESTONE',
    } = this.props;

    return (
      <section className="aurora-badge-wrapper">
        {this.state.isVisible ? (
          <div className="aurora-badge">
            <div className="aurora-badge__glow"></div>

            <div className="aurora-badge__top">
              <span className="aurora-badge__label">
                ✦ {label}
              </span>

              <span className="aurora-badge__star">✧</span>
            </div>

            <div className="aurora-badge__body">
              <div className="aurora-badge__icon">
                <span>✦</span>
              </div>

              <div className="aurora-badge__text">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>

            <div className="aurora-badge__footer">
              <span>Inspired by the Northern Lights</span>
              <span className="aurora-badge__sparkle">✧ ✦ ✧</span>
            </div>
          </div>
        ) : (
          <p className="aurora-badge__hidden">
            Your milestone is hidden.
          </p>
        )}

        <button
          type="button"
          className="aurora-badge__toggle"
          onClick={this.toggleBadge}
        >
          {this.state.isVisible ? 'Hide milestone' : 'Show milestone'}
        </button>
      </section>
    );
  }
}

export default LegacyBadge;