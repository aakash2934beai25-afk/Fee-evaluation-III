import { Component } from 'react';
export class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <section role="alert" className="card"><h2>Something went wrong</h2><p>Please reload the application.</p><button onClick={() => window.location.reload()}>Reload</button></section>;
    return this.props.children;
  }
}
