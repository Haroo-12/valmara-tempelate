import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      const { fullScreen = false, title = 'Something went wrong' } = this.props;
      return (
        <div
          role="alert"
          className={`flex flex-col items-center justify-center gap-4 bg-obsidian px-6 text-center ${
            fullScreen ? 'fixed inset-0 z-50' : 'h-full w-full min-h-[200px]'
          }`}
        >
          <p className="font-display text-2xl font-light italic text-bone">{title}</p>
          <p className="max-w-sm text-sm text-bone-dim">
            This view could not be loaded right now. Please try again.
          </p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="mt-2 border-b border-gold pb-1 text-[0.63rem] uppercase tracking-[0.32em] text-bone transition-colors hover:text-gold"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
