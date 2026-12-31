
import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";

const ADMIN_ID = "014ee6cf-5148-461f-aca8-59b4c0c269ab";

interface Props {
  children: ReactNode;
}

function AdminProtectedRoute({ children }: Props) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;

    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (!active) return;

      setIsAdmin(session?.user.id === ADMIN_ID);
      setLoading(false);
    };

    checkAdmin();

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setIsAdmin(session?.user.id === ADMIN_ID);
        setLoading(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return <p>جارٍ التحقق من صلاحيات الدخول...</p>;
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}

export default AdminProtectedRoute;
