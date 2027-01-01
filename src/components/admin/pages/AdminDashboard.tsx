import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Clock3,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Phone,
} from "lucide-react";

import { supabase } from "../../../lib/supabase";
import "./AdminDashboard.css";

interface DashboardStats {
  total: number;
  pending: number;
  completed: number;
  rejected: number;
  today: number;
}

interface RecentRequest {
  id: number;
  customer_name: string;
  customer_phone: string;
  service_type: string;
  status: "pending" | "completed" | "rejected";
  created_at: string;
}

function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    pending: 0,
    completed: 0,
    rejected: 0,
    today: 0,
  });
  const [recentRequests, setRecentRequests] = useState<RecentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      setLoading(true);
      setError("");

      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);

      const startOfTomorrow = new Date(startOfDay);
      startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);

      const [
        totalResult,
        pendingResult,
        completedResult,
        rejectedResult,
        todayResult,
      ] = await Promise.all([
        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "pending"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "completed"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .eq("status", "rejected"),

        supabase
          .from("service_requests")
          .select("*", { count: "exact", head: true })
          .gte("created_at", startOfDay.toISOString())
          .lt("created_at", startOfTomorrow.toISOString()),
      ]);

      const results = [
        totalResult,
        pendingResult,
        completedResult,
        rejectedResult,
        todayResult,
      ];

      const failed = results.some((result) => result.error);

      if (failed) {
        setError("حدث خطأ أثناء تحميل إحصائيات الطلبات.");
        setLoading(false);
        return;
      }

      setStats({
        total: totalResult.count ?? 0,
        pending: pendingResult.count ?? 0,
        completed: completedResult.count ?? 0,
        rejected: rejectedResult.count ?? 0,
        today: todayResult.count ?? 0,
      });
      const { data, error: requestsError } = await supabase
        .from("service_requests")
        .select(
          "id, customer_name, customer_phone, service_type, status, created_at",
        )
        .order("created_at", { ascending: false })
        .limit(5);

      if (requestsError) {
        setError("حدث خطأ أثناء تحميل أحدث الطلبات.");
      } else {
        setRecentRequests(data ?? []);
      }
      setLoading(false);
    }

    fetchStats();
  }, []);

  const cards = [
    {
      title: "إجمالي الطلبات",
      value: stats.total,
      icon: ClipboardList,
      color: "blue",
    },
    {
      title: "الطلبات المعلقة",
      value: stats.pending,
      icon: Clock3,
      color: "orange",
    },
    {
      title: "الطلبات المكتملة",
      value: stats.completed,
      icon: CheckCircle2,
      color: "green",
    },
    {
      title: "الطلبات المرفوضة",
      value: stats.rejected,
      icon: XCircle,
      color: "red",
    },
    {
      title: "طلبات اليوم",
      value: stats.today,
      icon: CalendarDays,
      color: "gold",
    },
  ];

  return (
    <div className="admin-dashboard" dir="rtl">
      <div className="dashboard-header">
        <div>
          <h1>
            <LayoutDashboard size={27} />
            لوحة تحكم الموعد بلس
          </h1>
          <p>مرحبًا بك، إليك ملخص نشاط الطلبات في الشركة.</p>
        </div>
      </div>

      <div className="dashboard-stats">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="dashboard-card" key={card.title}>
              <div className={`dashboard-card-icon ${card.color}`}>
                <Icon size={25} />
              </div>

              <div className="dashboard-card-info">
                <p>{card.title}</p>
                <h2>{loading ? "..." : card.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      {error && <p className="dashboard-error">{error}</p>}
      <div className="recent-requests">
        <div className="recent-requests-header">
          <h2>أحدث الطلبات</h2>
          <span>آخر 5 طلبات وصلت للشركة</span>
        </div>

        {recentRequests.length === 0 ? (
          <p className="no-recent-requests">لا توجد طلبات حتى الآن.</p>
        ) : (
          <div className="recent-requests-table-wrapper">
            <table className="recent-requests-table">
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>اسم العميل</th>
                  <th>رقم الهاتف</th>
                  <th>الخدمة</th>
                  <th>الحالة</th>
                  <th>التاريخ</th>
                </tr>
              </thead>

              <tbody>
                {recentRequests.map((request) => (
                  <tr key={request.id}>
                    <td>#{request.id}</td>
                    <td>{request.customer_name}</td>
                    <td>
                      <a href={`tel:${request.customer_phone}`}>
                        <Phone size={14} />
                        {request.customer_phone}
                      </a>
                    </td>
                    <td>{request.service_type}</td>
                    <td>
                      <span className={`recent-status ${request.status}`}>
                        {request.status === "pending"
                          ? "معلق"
                          : request.status === "completed"
                            ? "مكتمل"
                            : "مرفوض"}
                      </span>
                    </td>
                    <td>
                      {new Date(request.created_at).toLocaleDateString("ar-SA")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
