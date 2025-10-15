export default function AnalyticsPage() {
  const styles = `
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      padding: 40px; /* Add some padding for preview */
      background-color: #f3f4f6;
    }
    .analytics-content h1 {
      font-size: 2.25rem;
      font-weight: 700;
      color: #047857;
      margin-bottom: 1rem;
      margin-top: 0;
    }
    .analytics-content p {
      font-size: 1.125rem;
      color: #4b5563;
    }
    .metrics-card {
      margin-top: 2rem;
      padding: 1.5rem;
      background-color: #fff;
      border-radius: 0.5rem;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
      border: 1px solid #a7f3d0;
    }
    .metrics-card h2 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
      margin-top: 0;
    }
  `;

  return (
    <div className="analytics-content">
      <h1>Analytics Dashboard</h1>
      <p>
        This content is being served independently from the `analytics-app`!
      </p>
      <div className="metrics-card">
        <h2>User Metrics</h2>
        <p>Active Users: 1,234</p>
        <p>Page Views: 56,789</p>
      </div>
    </div>
  );
}
