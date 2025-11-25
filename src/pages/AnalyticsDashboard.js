import React, { useState, useEffect } from "react";
import { Card, Row, Col, Table, Pagination } from "react-bootstrap";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AnalyticsDashboard() {
  const BASE_URL = "http://localhost:7071/api";
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [staffPerformance, setStaffPerformance] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [serviceRevenue, setServiceRevenue] = useState({
    labels: ["Loading..."],
    datasets: [{ data: [0], backgroundColor: ["#ccc"] }],
  });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 4;

  // ✅ Fetch Data
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [bookingsRes, paymentsRes, feedbackRes, revenueRes, staffPerfRes] =
          await Promise.all([
            fetch(`${BASE_URL}/bookings`).then((r) => r.json()),
            fetch(`${BASE_URL}/payments`).then((r) => r.json()),
            fetch(`${BASE_URL}/feedback`).then((r) => r.json()).catch(() => []),
            fetch(`${BASE_URL}/bookings/revenue-by-service`).then((r) => r.json()),
            fetch(`${BASE_URL}/staff/performance`).then((r) => r.json()),
          ]);

        setBookings(Array.isArray(bookingsRes) ? bookingsRes : []);
        setPayments(Array.isArray(paymentsRes) ? paymentsRes : []);
        setFeedbacks(Array.isArray(feedbackRes) ? feedbackRes : []);

        if (Array.isArray(revenueRes)) {
          const labels = revenueRes.map((r) => r.serviceName || `Service ${r.serviceId}`);
          const data = revenueRes.map((r) => r.totalRevenue);
          setServiceRevenue({
            labels: labels.length ? labels : ["No Data"],
            datasets: [
              {
                data: data.length ? data : [0],
                backgroundColor: [
                  "#0F736B",
                  "#17A2B8",
                  "#FFC107",
                  "#DC3545",
                  "#6610F2",
                  "#20C997",
                ],
              },
            ],
          });
        }

        if (Array.isArray(staffPerfRes)) setStaffPerformance(staffPerfRes);
      } catch (err) {
        console.error("❌ Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  // ✅ Daily Sales Chart
  const dailySalesMap = {};
  bookings.forEach((b) => {
    if (b.bookingDate && b.price) {
      dailySalesMap[b.bookingDate] = (dailySalesMap[b.bookingDate] || 0) + b.price;
    }
  });

  const dailyLabels = Object.keys(dailySalesMap).slice(-7);
  const dailyValues = dailyLabels.map((d) => dailySalesMap[d]);

  const salesData = {
    labels: dailyLabels.length ? dailyLabels : ["No Data"],
    datasets: [
      {
        label: "Daily Sales (₹)",
        data: dailyValues.length ? dailyValues : [0],
        borderColor: "#0F736B",
        backgroundColor: "#0F736B90",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  // ✅ Monthly Sales Chart
  const monthlyRevenue = new Array(12).fill(0);
  payments.forEach((p) => {
    if (p.date && p.amount) {
      const month = new Date(p.date).getMonth();
      monthlyRevenue[month] += parseFloat(p.amount);
    }
  });

  const monthlySalesData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Monthly Sales (₹)",
        data: monthlyRevenue,
        backgroundColor: "#0F736B",
      },
    ],
  };

  // ✅ Staff Pagination
  const totalPages = Math.ceil(staffPerformance.length / rowsPerPage);
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = staffPerformance.slice(indexOfFirstRow, indexOfLastRow);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <h4>Loading analytics...</h4>
      </div>
    );

  const totalBookings = bookings.length;
  const totalRevenue = payments.reduce((a, b) => a + parseFloat(b.amount || 0), 0);
  const totalFeedbacks = feedbacks.length;

  return (
    <div className="container-fluid p-3">
      {/* Internal CSS */}
      <style>{`
        .dashboard-header {
          background-color: #0F736B;
          border-radius: 10px;
        }

        .summary-card {
          background-color: #EBBC6B;
          color: #fff;
          transition: transform 0.2s ease-in-out;
        }

        .summary-card:hover {
          transform: scale(1.03);
        }

        .chart-card {
          min-height: 350px;
        }

        .chart-container {
          height: 300px;
          width: 100%;
        }

        .table thead {
          background-color: #0F736B;
          color: #fff;
        }

        @media (max-width: 768px) {
          .chart-container {
            height: 250px;
          }
          .summary-card h3 {
            font-size: 1.5rem;
          }
          .summary-card h5 {
            font-size: 1rem;
          }
        }
      `}</style>

      {/* Header */}
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4 p-3">
        <h3 className="fw-bold text-white m-0">Analytics Dashboard</h3>
      </div>

      {/* Summary Cards */}
      <Row className="gy-3 mb-4">
        <Col lg={3} md={6} sm={12}>
          <Card className="summary-card border-0 shadow text-center">
            <Card.Body>
              <h5 className="fw-bold">Total Bookings</h5>
              <h3>{totalBookings}</h3>
              <p className="mb-0">Overall system bookings</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} sm={12}>
          <Card className="summary-card border-0 shadow text-center">
            <Card.Body>
              <h5 className="fw-bold">Total Revenue</h5>
              <h3>₹{totalRevenue.toLocaleString()}</h3>
              <p className="mb-0">From payments received</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} sm={12}>
          <Card className="summary-card border-0 shadow text-center">
            <Card.Body>
              <h5 className="fw-bold">Active Staff</h5>
              <h3>{staffPerformance.length}</h3>
              <p className="mb-0">Currently employed</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} sm={12}>
          <Card className="summary-card border-0 shadow text-center">
            <Card.Body>
              <h5 className="fw-bold"> Feedbacks</h5>
              <h3>{totalFeedbacks}</h3>
              <p className="mb-0">Total feedback received</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts Section */}
      <Row className="gy-4">
        <Col lg={6} md={12}>
          <Card className="shadow border-0 chart-card">
            <Card.Header className="fw-bold text-white" style={{ backgroundColor: "#0F736B" }}>
              Daily Sales Overview
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <Line data={salesData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} md={12}>
          <Card className="shadow border-0 chart-card">
            <Card.Header className="fw-bold text-white" style={{ backgroundColor: "#0F736B" }}>
              Monthly Sales Trend
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <Bar data={monthlySalesData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} md={12}>
          <Card className="shadow border-0 chart-card text-center">
            <Card.Header className="fw-bold text-white" style={{ backgroundColor: "#0F736B" }}>
              Revenue by Service
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <Pie
                  data={serviceRevenue}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: "bottom" } },
                  }}
                />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} md={12}>
          <Card className="shadow border-0 chart-card">
            <Card.Header className="fw-bold text-white" style={{ backgroundColor: "#0F736B" }}>
              Staff Performance & Footfall
            </Card.Header>
            <Card.Body className="p-0">
              <Table striped bordered hover responsive className="mb-0 text-center">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Staff</th>
                    <th>Clients Served</th>
                    <th>Revenue (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {currentRows.length ? (
                    currentRows.map((s, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{s.name || "N/A"}</td>
                        <td>{s.clientsServed || 0}</td>
                        <td>{(s.totalRevenue || 0).toLocaleString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-muted">
                        No staff performance data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>

              <div className="d-flex justify-content-between align-items-center p-3">
                <span className="fw-semibold">
                  Page {currentPage} of {totalPages || 1}
                </span>
                <Pagination className="mb-0">
                  <Pagination.Prev
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  />
                  <Pagination.Item active>{currentPage}</Pagination.Item>
                  <Pagination.Next
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  />
                </Pagination>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
