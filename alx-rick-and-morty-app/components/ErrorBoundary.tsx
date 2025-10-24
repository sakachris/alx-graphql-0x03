import React, { ReactNode } from "react";
import * as Sentry from "@sentry/react";

interface State {
  hasError: boolean;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, State> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by ErrorBoundary:", error, errorInfo);

    // ✅ Safe, type-correct Sentry logging
    Sentry.captureException(error, {
      extra: { componentStack: errorInfo.componentStack },
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            Oops, there is an error!
          </h2>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            onClick={() => this.setState({ hasError: false })}
          >
            Try again?
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

// import React, { ReactNode } from "react";

// interface State {
//   hasError: boolean;
// }

// interface ErrorBoundaryProps {
//   children: ReactNode;
// }

// class ErrorBoundary extends React.Component<ErrorBoundaryProps, State> {
//   constructor(props: ErrorBoundaryProps) {
//     super(props);
//     this.state = { hasError: false };
//   }

//   static getDerivedStateFromError(error: Error): State {
//     // Update state so the next render shows the fallback UI
//     return { hasError: true };
//   }

//   componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
//     // Log the error for debugging or error tracking service
//     console.error("Error caught by ErrorBoundary:", error, errorInfo);
//   }

//   render() {
//     if (this.state.hasError) {
//       return (
//         <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-center">
//           <h2 className="text-2xl font-semibold text-red-600 mb-4">
//             Oops, there is an error!
//           </h2>
//           <button
//             onClick={() => this.setState({ hasError: false })}
//             className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//           >
//             Try again?
//           </button>
//         </div>
//       );
//     }

//     return this.props.children;
//   }
// }

// export default ErrorBoundary;
