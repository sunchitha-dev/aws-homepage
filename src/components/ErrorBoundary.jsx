import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error(`[ErrorBoundary] ${this.props.sectionName || 'Component'} failed:`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px 32px',
          margin: '20px auto',
          maxWidth: 600,
          borderRadius: 16,
          background: 'rgba(255,255,255,0.8)',
          border: '1px solid rgba(229,231,235,0.6)',
          textAlign: 'center',
          fontFamily: "'Inter', system-ui, sans-serif",
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>&#9888;</div>
          <h3 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 20,
            fontWeight: 700,
            color: '#232F3E',
            marginBottom: 8,
          }}>
            {this.props.sectionName || 'This section'} could not load
          </h3>
          <p style={{ fontSize: 14, color: '#5A6577', marginBottom: 16 }}>
            Something went wrong. The rest of the page is still working.
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '10px 24px',
              borderRadius: 10,
              border: 'none',
              background: '#232F3E',
              color: '#fff',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
