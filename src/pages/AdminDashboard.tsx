import {
  useState
} from "react";

import {
  Users,
  ClipboardList,
  IndianRupee,
  Wrench,
  Search,
  Bell,
  ArrowUpRight,
  Menu,
  X
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import AdminSidebar from "../components/AdminSidebar";

const chartData = [
  { month: "Jan", revenue: 32000 },
  { month: "Feb", revenue: 45000 },
  { month: "Mar", revenue: 38000 },
  { month: "Apr", revenue: 55000 },
  { month: "May", revenue: 62000 },
  { month: "Jun", revenue: 78000 },
];

const requests = [
  {
    id: "SR-1001",
    customer: "Green Valley Society",
    service: "Electrical Maintenance",
    date: "07 Dec 2026",
    status: "In Progress"
  },
  {
    id: "SR-1002",
    customer: "Tech Park Solutions",
    service: "Panel Inspection",
    date: "06 Dec 2026",
    status: "Pending"
  },
  {
    id: "SR-1003",
    customer: "Sunrise Residency",
    service: "Generator Maintenance",
    date: "05 Dec 2026",
    status: "Completed"
  },
  {
    id: "SR-1004",
    customer: "Business Square",
    service: "Electrical Installation",
    date: "04 Dec 2026",
    status: "Pending"
  }
];

const AdminDashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const stats = [
    {
      title: "Total Customers",
      value: "128",
      change: "+12%",
      icon: Users
    },
    {
      title: "Service Requests",
      value: "246",
      change: "+8%",
      icon: ClipboardList
    },
    {
      title: "Monthly Revenue",
      value: "₹4.8L",
      change: "+15%",
      icon: IndianRupee
    },
    {
      title: "Active Projects",
      value: "18",
      change: "+5%",
      icon: Wrench
    }
  ];

  return (
    <div className="admin-layout">

      {mobileOpen && (
        <button
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <div className={`admin-sidebar-wrap ${mobileOpen ? "open" : ""}`}>
        <AdminSidebar />
      </div>

      <main className="admin-main">

        <header className="admin-header">

          <button
            className="admin-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle dashboard menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>

          <div>
            <h2>Dashboard Overview</h2>
            <p>Welcome back, Administrator!</p>
          </div>

          <div className="admin-header-right">
            <button className="icon-button" aria-label="Search">
              <Search />
            </button>
            <button className="icon-button" aria-label="Notifications">
              <Bell />
            </button>
            <div className="avatar">AD</div>
          </div>

        </header>

        <div className="dashboard-content">

          <div className="dashboard-welcome">
            <div>
              <span className="eyebrow">BUSINESS OVERVIEW</span>
              <h1>Good Morning, Admin!</h1>
              <p>Here's what's happening with your business.</p>
            </div>

            <button className="btn-primary">
              + New Service Request
            </button>
          </div>

          {/* Statistics */}

          <div className="dashboard-stats">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="dashboard-stat" key={stat.title}>
                  <div className="stat-top">
                    <span>{stat.title}</span>
                    <div className="stat-icon">
                      <Icon />
                    </div>
                  </div>

                  <h2>{stat.value}</h2>

                  <span className="stat-change">
                    <ArrowUpRight size={15} />
                    {stat.change} from last month
                  </span>
                </div>
              );
            })}
          </div>

          {/* Chart */}

          <div className="dashboard-middle">

            <div className="dashboard-card revenue-card">
              <div className="card-heading">
                <div>
                  <h3>Revenue Overview</h3>
                  <p>Monthly business performance</p>
                </div>

                <select defaultValue="6months">
                  <option value="6months">Last 6 Months</option>
                  <option value="year">This Year</option>
                </select>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient
                        id="revenueGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2563eb"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor="#2563eb"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" vertical={false} />

                    <XAxis dataKey="month" />

                    <YAxis />

                    <Tooltip
                      formatter={(value) => [
                        `₹${Number(value).toLocaleString("en-IN")}`,
                        "Revenue"
                      ]}
                    />

                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#2563eb"
                      strokeWidth={3}
                      fill="url(#revenueGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="dashboard-card activity-card">
              <h3>Quick Overview</h3>

              <div className="activity-item">
                <span className="activity-dot blue"></span>
                <div>
                  <strong>18 Active Projects</strong>
                  <p>Currently in progress</p>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-dot amber"></span>
                <div>
                  <strong>12 Pending Requests</strong>
                  <p>Require attention</p>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-dot green"></span>
                <div>
                  <strong>35 Completed Jobs</strong>
                  <p>This month</p>
                </div>
              </div>
            </div>

          </div>

          {/* Requests Table */}

          <div className="dashboard-card table-card">

            <div className="card-heading">
              <div>
                <h3>Recent Service Requests</h3>
                <p>Latest customer service requests</p>
              </div>

              <button className="text-button">
                View All <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td>{request.id}</td>
                      <td>{request.customer}</td>
                      <td>{request.service}</td>
                      <td>{request.date}</td>
                      <td>
                        <span
                          className={`status ${request.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;