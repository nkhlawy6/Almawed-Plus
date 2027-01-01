import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (!error) {
      navigate("/admin/login", { replace: true });
    }
  };

  return (
    <div className="admin-layout" dir="rtl">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>الموعد بلس</h2>
          <span>لوحة التحكم</span>
        </div>

        <nav className="admin-nav">
          <NavLink to="/admin" end>
            <span>📊</span>
            الرئيسية
          </NavLink>

          <NavLink to="/admin/requests">
            <span>📋</span>
            طلبات الخدمات
          </NavLink>
          <NavLink to="/admin/completed-requests">
            <span>✅</span>
            الطلبات المكتملة
          </NavLink>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <span>🚪</span>
          تسجيل الخروج
        </button>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-header">
          <h3>لوحة الإدارة</h3>
          <span>مرحبًا بك، مدير النظام</span>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
