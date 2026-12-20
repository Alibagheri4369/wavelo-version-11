import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
  retryLabel?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * React ErrorBoundary providing a calm, accessible recovery surface
 * if lazy route loading or WebGL initialization throws unexpectedly.
 */
export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('WaveIoT.tech UI boundary caught error:', error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  override render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="rounded-xl border border-dawn-300 bg-dawn-50 p-6 sm:p-8 text-center space-y-3 my-4 mx-auto max-w-xl"
        >
          <h2 className="font-display text-lg font-semibold text-dawn-900">
            {this.props.fallbackTitle ?? 'Something went wrong'}
          </h2>
          <p className="text-sm text-dawn-600 leading-relaxed">
            {this.props.fallbackMessage ??
              'An unexpected rendering issue occurred. You can retry loading this section.'}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-wave-700 text-white text-xs font-semibold hover:bg-wave-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
          >
            {this.props.retryLabel ?? 'Retry'}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
