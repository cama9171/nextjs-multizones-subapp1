import React from "react";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div>
          <main className="content-area">{children}</main>
        </div>
        {/* <div className="analytics-content">
          <h1>Analytics Dashboard</h1>
          <p>
            This content is being served independently from the `analytics-app`!
          </p>
          <div className="metrics-card">
            <h2>User Metrics</h2>
            <p>Active Users: 1,234</p>
            <p>Page Views: 56,789</p>
          </div>
        </div> */}
      </body>
    </html>
  );
}
