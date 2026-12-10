
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

const COLORS = [
  "#a78bfa",
  "#60a5fa",
  "#34d399",
  "#fbbf24",
  "#f472b6",
  "#22d3ee",
  "#fb923c"
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);

function Analytics({ subscriptions = [] }) {
  const activeSubscriptions = subscriptions.filter(
    (sub) => sub.status === "Active"
  );

  const monthlyEquivalent = (sub) => {
    const amount = Number(sub.amount) || 0;

    if (sub.billingCycle === "Quarterly") return amount / 3;
    if (sub.billingCycle === "Yearly") return amount / 12;

    return amount;
  };

  const monthlyTotal = activeSubscriptions.reduce(
    (total, sub) => total + monthlyEquivalent(sub),
    0
  );

  const yearlyTotal = monthlyTotal * 12;

  const barData = activeSubscriptions.map((sub) => ({
    name:
      (sub.name || "Subscription").length > 12
        ? sub.name.slice(0, 12) + "..."
        : sub.name || "Subscription",
    amount: Number(monthlyEquivalent(sub).toFixed(2))
  }));

  const categoryData = {};

  activeSubscriptions.forEach((sub) => {
    const category = sub.category || "Other";

    categoryData[category] =
      (categoryData[category] || 0) + monthlyEquivalent(sub);
  });

  const pieData = Object.entries(categoryData).map(
    ([name, value]) => ({
      name,
      value: Number(value.toFixed(2))
    })
  );

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not specified";
    }

    return parsedDate.toLocaleDateString("en-IN");
  };

  const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  const downloadCSV = () => {
    const headers = [
      "Subscription Name",
      "Category",
      "Billing Cycle",
      "Original Amount (INR)",
      "Estimated Monthly Cost (INR)",
      "Estimated Yearly Cost (INR)",
      "Next Renewal Date"
    ];

    const rows = activeSubscriptions.map((sub) => {
      const monthly = monthlyEquivalent(sub);

      return [
        sub.name || "Subscription",
        sub.category || "Other",
        sub.billingCycle || "Monthly",
        Number(sub.amount) || 0,
        monthly.toFixed(2),
        (monthly * 12).toFixed(2),
        formatDate(sub.nextRenewalDate)
      ];
    });

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(","))
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `SubTrack_Expense_Report_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const downloadPDF = () => {
    const reportWindow = window.open("", "_blank");

    if (!reportWindow) {
      alert("Please allow pop-ups in your browser to generate the PDF report.");
      return;
    }

    const categoryRows = pieData.length
      ? pieData
          .map(
            (item) => `
              <tr>
                <td>${escapeHTML(item.name)}</td>
                <td>${money(item.value)}</td>
                <td>${monthlyTotal > 0
                  ? ((item.value / monthlyTotal) * 100).toFixed(1)
                  : 0}%</td>
              </tr>
            `
          )
          .join("")
      : `<tr><td colspan="3">No category data available</td></tr>`;

    const subscriptionRows = activeSubscriptions.length
      ? activeSubscriptions
          .map(
            (sub) => `
              <tr>
                <td>${escapeHTML(sub.name || "Subscription")}</td>
                <td>${escapeHTML(sub.category || "Other")}</td>
                <td>${escapeHTML(sub.billingCycle || "Monthly")}</td>
                <td>${money(Number(sub.amount) || 0)}</td>
                <td>${money(monthlyEquivalent(sub))}</td>
                <td>${escapeHTML(formatDate(sub.nextRenewalDate))}</td>
              </tr>
            `
          )
          .join("")
      : `<tr><td colspan="6">No active subscriptions available</td></tr>`;

    const reportHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>SubTrack Expense Report</title>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            color: #222;
            padding: 30px;
            max-width: 1100px;
            margin: auto;
          }

          h1 {
            color: #6d45b5;
            margin-bottom: 5px;
          }

          h2 {
            margin-top: 30px;
            color: #51358c;
            font-size: 19px;
          }

          .subtitle {
            color: #666;
            margin-bottom: 25px;
          }

          .summary {
            display: flex;
            gap: 15px;
            margin: 25px 0;
          }

          .summary-card {
            flex: 1;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 15px;
          }

          .summary-card p {
            color: #666;
            margin: 0 0 8px;
          }

          .summary-card strong {
            font-size: 20px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
            font-size: 12px;
          }

          th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
          }

          th {
            background: #f0ebfa;
            color: #38265c;
          }

          .note {
            margin-top: 25px;
            padding: 12px;
            background: #f6f3fb;
            border-left: 4px solid #8b5cf6;
            font-size: 12px;
            color: #555;
          }

          .footer {
            margin-top: 30px;
            color: #777;
            font-size: 11px;
            text-align: center;
          }

          @media print {
            body {
              padding: 0;
            }

            .summary {
              display: flex;
            }

            tr {
              page-break-inside: avoid;
            }
          }
        </style>
      </head>

      <body>
        <h1>SubTrack</h1>
        <div class="subtitle">Subscription Expense Report</div>

        <p><strong>Generated on:</strong> ${new Date().toLocaleDateString("en-IN")}</p>

        <div class="summary">
          <div class="summary-card">
            <p>Active Subscriptions</p>
            <strong>${activeSubscriptions.length}</strong>
          </div>

          <div class="summary-card">
            <p>Estimated Monthly Expense</p>
            <strong>${money(monthlyTotal)}</strong>
          </div>

          <div class="summary-card">
            <p>Estimated Yearly Expense</p>
            <strong>${money(yearlyTotal)}</strong>
          </div>
        </div>

        <h2>Category-wise Expense Breakdown</h2>

        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Monthly Expense</th>
              <th>Share of Total</th>
            </tr>
          </thead>
          <tbody>
            ${categoryRows}
          </tbody>
        </table>

        <h2>Subscription-wise Details</h2>

        <table>
          <thead>
            <tr>
              <th>Subscription</th>
              <th>Category</th>
              <th>Billing Cycle</th>
              <th>Original Amount</th>
              <th>Monthly Equivalent</th>
              <th>Next Renewal</th>
            </tr>
          </thead>
          <tbody>
            ${subscriptionRows}
          </tbody>
        </table>

        <div class="note">
          Note: This report shows estimated recurring expenses based on
          active subscription amounts and billing cycles. It does not
          represent verified historical payments.
        </div>

        <div class="footer">
          Generated by SubTrack – Smart Subscription Management System
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        <\/script>
      </body>
      </html>
    `;

    reportWindow.document.open();
    reportWindow.document.write(reportHTML);
    reportWindow.document.close();
  };

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);

  return (
    <div>
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>📊 Spending by Subscription</h3>

          <p className="analytics-description">
            Monthly equivalent cost of each active subscription
          </p>

          {barData.length === 0 ? (
            <div className="analytics-empty">
              Add active subscriptions to see your spending chart.
            </div>
          ) : (
            <div
              className="analytics-chart"
              style={{ width: "100%", height: "300px", minWidth: 0 }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barData}
                  margin={{ top: 15, right: 15, left: 5, bottom: 10 }}
                >
                  <CartesianGrid
                    stroke="#302744"
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#aaa3bd"
                    tick={{ fill: "#aaa3bd", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                    height={55}
                  />

                  <YAxis
                    stroke="#aaa3bd"
                    tick={{ fill: "#aaa3bd", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `₹${value}`}
                  />

                  <Tooltip
                    formatter={(value) => [money(value), "Monthly cost"]}
                    contentStyle={{
                      background: "#211c32",
                      border: "1px solid #59417f",
                      borderRadius: "10px",
                      color: "#fff"
                    }}
                  />

                  <Bar
                    dataKey="amount"
                    fill="#a78bfa"
                    radius={[7, 7, 0, 0]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="analytics-card">
          <h3>🍩 Spending by Category</h3>

          <p className="analytics-description">
            See which categories take up your subscription budget
          </p>

          {pieData.length === 0 ? (
            <div className="analytics-empty">
              Add active subscriptions to see your category breakdown.
            </div>
          ) : (
            <div
              className="analytics-chart"
              style={{ width: "100%", height: "300px", minWidth: 0 }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    innerRadius={55}
                    outerRadius={95}
                    paddingAngle={4}
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => [money(value), "Monthly cost"]}
                    contentStyle={{
                      background: "#211c32",
                      border: "1px solid #59417f",
                      borderRadius: "10px",
                      color: "#fff"
                    }}
                  />

                  <Legend
                    verticalAlign="bottom"
                    formatter={(value) => (
                      <span style={{ color: "#c9c1d8", fontSize: 11 }}>
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div
        className="analytics-card"
        style={{ marginTop: "25px", padding: "24px" }}
      >
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px"
        }}>
          <div>
            <h3 style={{ margin: "0 0 8px" }}>📄 Expense Reports</h3>
            <p className="analytics-description" style={{ margin: 0 }}>
              Download and review your subscription expense report.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={downloadCSV}
              style={{
                background: "#6d45b5",
                color: "#fff",
                border: "none",
                padding: "11px 17px",
                borderRadius: "9px",
                cursor: "pointer",
                fontWeight: 600
              }}
            >
              ⬇ Download CSV
            </button>

            <button
              type="button"
              onClick={downloadPDF}
              style={{
                background: "#27213a",
                color: "#fff",
                border: "1px solid #59417f",
                padding: "11px 17px",
                borderRadius: "9px",
                cursor: "pointer",
                fontWeight: 600
              }}
            >
              📑 Download PDF
            </button>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "15px",
          marginTop: "25px"
        }}>
          <div style={{
            background: "#211c32",
            padding: "17px",
            borderRadius: "10px"
          }}>
            <p style={{ color: "#aaa3bd", margin: "0 0 8px", fontSize: "13px" }}>
              Active Subscriptions
            </p>
            <h2 style={{ margin: 0, color: "#fff" }}>
              {activeSubscriptions.length}
            </h2>
          </div>

          <div style={{
            background: "#211c32",
            padding: "17px",
            borderRadius: "10px"
          }}>
            <p style={{ color: "#aaa3bd", margin: "0 0 8px", fontSize: "13px" }}>
              Estimated Monthly Expense
            </p>
            <h2 style={{ margin: 0, color: "#a78bfa" }}>
              {money(monthlyTotal)}
            </h2>
          </div>

          <div style={{
            background: "#211c32",
            padding: "17px",
            borderRadius: "10px"
          }}>
            <p style={{ color: "#aaa3bd", margin: "0 0 8px", fontSize: "13px" }}>
              Estimated Yearly Expense
            </p>
            <h2 style={{ margin: 0, color: "#34d399" }}>
              {money(yearlyTotal)}
            </h2>
          </div>
        </div>

        <h4 style={{ color: "#fff", marginTop: "28px" }}>
          Category-wise Monthly Breakdown
        </h4>

        {pieData.length === 0 ? (
          <div className="analytics-empty">
            No active subscription expenses to report yet.
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              color: "#e6e0f0",
              minWidth: "350px"
            }}>
              <thead>
                <tr style={{ textAlign: "left", color: "#aaa3bd" }}>
                  <th style={{ padding: "12px" }}>Category</th>
                  <th style={{ padding: "12px" }}>Monthly Expense</th>
                  <th style={{ padding: "12px" }}>Share</th>
                </tr>
              </thead>

              <tbody>
                {pieData.map((item) => (
                  <tr key={item.name} style={{ borderTop: "1px solid #302744" }}>
                    <td style={{ padding: "12px" }}>{item.name}</td>
                    <td style={{ padding: "12px" }}>{money(item.value)}</td>
                    <td style={{ padding: "12px" }}>
                      {monthlyTotal > 0
                        ? ((item.value / monthlyTotal) * 100).toFixed(1)
                        : 0}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p style={{
          color: "#aaa3bd",
          fontSize: "12px",
          marginTop: "18px",
          lineHeight: 1.6
        }}>
          Note: Reports include active subscriptions only. Monthly and yearly
          figures are estimates calculated from each subscription's billing
          cycle, not records of completed payments.
        </p>
      </div>
    </div>
  );
}

export default Analytics;
