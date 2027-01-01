
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import toast from "react-hot-toast";
import "./Requests.css";

interface ServiceRequest {
  id: number;
  customer_name: string;
  customer_phone: string;
  service_type: string;
  description: string | null;
  status: "pending" | "completed" | "rejected";
  created_at: string;
}

function Requests({
  showCompleted = false,
}: {
  showCompleted?: boolean;
}) {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedRequest, setSelectedRequest] =
    useState<ServiceRequest | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [serviceFilter, setServiceFilter] = useState("all");

  const [editForm, setEditForm] = useState({
    customer_name: "",
    customer_phone: "",
    service_type: "",
    description: "",
  });

  useEffect(() => {
    const fetchRequests = async () => {
      const { data, error } = await supabase
        .from("service_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Fetch Requests Error:", error);
        setErrorMessage("تعذر تحميل الطلبات.");
      } else {
        setRequests(data ?? []);
      }

      setLoading(false);
    };

    fetchRequests();
  }, []);

  const getServiceName = (service: string) => {
    const services: Record<string, string> = {
      "customs-clearance": "التخليص الجمركي",
      "bill-payments": "سداد الفواتير",
      "car-insurance": "تأمين السيارات",
      "border-appointments": "حجز مواعيد المنافذ",
    };

    return services[service] || service;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("ar-SA", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("هل أنت متأكد من حذف هذا الطلب؟");

    if (!confirmed) return;

    const { error } = await supabase
      .from("service_requests")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete Request Error:", error);
      alert("تعذر حذف الطلب، حاول مرة أخرى.");
      return;
    }

    setRequests((prev) =>
      prev.filter((request) => request.id !== id)
    );

    alert("تم حذف الطلب بنجاح.");
  };

  const handleUpdate = async () => {
    if (!selectedRequest) return;

    const { error } = await supabase
      .from("service_requests")
      .update({
        customer_name: editForm.customer_name,
        customer_phone: editForm.customer_phone,
        service_type: editForm.service_type,
        description: editForm.description || null,
      })
      .eq("id", selectedRequest.id);

    if (error) {
      console.error("Update Request Error:", error);
      toast.error("تعذر تحديث الطلب، حاول مرة أخرى.");
      return;
    }

    setRequests((prev) =>
      prev.map((request) =>
        request.id === selectedRequest.id
          ? { ...request, ...editForm }
          : request
      )
    );

    setSelectedRequest(null);
    setIsEditing(false);

    toast.success("تم تحديث الطلب بنجاح.");
  };

  const filteredRequests = requests.filter((request) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesStatus = showCompleted
      ? request.status === "completed"
      : request.status !== "completed";

    const matchesSearch =
      request.customer_name.toLowerCase().includes(search) ||
      request.customer_phone.includes(search) ||
      request.id.toString().includes(search);

    const matchesService =
      serviceFilter === "all" ||
      request.service_type === serviceFilter;

    return matchesStatus && matchesSearch && matchesService;
  });

  const handleStatusChange = async (
    status: ServiceRequest["status"]
  ) => {
    if (!selectedRequest) return;

    const { error } = await supabase
      .from("service_requests")
      .update({ status })
      .eq("id", selectedRequest.id);

    if (error) {
      console.error("Update Status Error:", error);
      toast.error("تعذر تغيير حالة الطلب.");
      return;
    }

    setRequests((prev) =>
      prev.map((request) =>
        request.id === selectedRequest.id
          ? { ...request, status }
          : request
      )
    );

    setSelectedRequest((prev) =>
      prev ? { ...prev, status } : null
    );

    toast.success("تم تحديث حالة الطلب بنجاح.");
  };

  if (loading) {
    return <p>جارٍ تحميل الطلبات...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  return (
    <div className="requests-page">
      <h1>
        {showCompleted ? "الطلبات المكتملة" : "طلبات الخدمات"}
      </h1>

      <p>
        {showCompleted
          ? "عرض وإدارة الطلبات المكتملة"
          : "إدارة ومتابعة طلبات العملاء"}
      </p>

      <div className="requests-search">
        <input
          type="text"
          placeholder="ابحث بالاسم أو رقم الهاتف أو رقم الطلب..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
        >
          <option value="all">جميع الخدمات</option>
          <option value="customs-clearance">التخليص الجمركي</option>
          <option value="bill-payments">سداد الفواتير</option>
          <option value="car-insurance">تأمين السيارات</option>
          <option value="border-appointments">حجز مواعيد المنافذ</option>
        </select>
      </div>

      <div className="requests-table-wrapper">
        <table className="requests-table">
          <thead>
            <tr>
              <th>رقم الطلب</th>
              <th>اسم العميل</th>
              <th>رقم الهاتف</th>
              <th>نوع الخدمة</th>
              <th>تاريخ الطلب</th>
              <th>الإجراءات</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td>#{request.id}</td>
                  <td>{request.customer_name}</td>
                  <td>{request.customer_phone}</td>
                  <td>{getServiceName(request.service_type)}</td>
                  <td>{formatDate(request.created_at)}</td>

                  <td>
                    <div className="request-actions">
                      <button
                        className="view-request-btn"
                        onClick={() => {
                          setIsEditing(false);
                          setSelectedRequest(request);
                        }}
                      >
                        👁️ عرض
                      </button>

                      <button
                        className="edit-request-btn"
                        onClick={() => {
                          setIsEditing(true);
                          setEditForm({
                            customer_name: request.customer_name,
                            customer_phone: request.customer_phone,
                            service_type: request.service_type,
                            description: request.description || "",
                          });
                          setSelectedRequest(request);
                        }}
                      >
                        ✏️ تعديل
                      </button>

                      <button
                        className="delete-request-btn"
                        onClick={() => handleDelete(request.id)}
                      >
                        🗑️ حذف
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>
                  {searchTerm || serviceFilter !== "all"
                    ? "لا توجد نتائج مطابقة للبحث."
                    : showCompleted
                      ? "لا توجد طلبات مكتملة حتى الآن."
                      : "لا توجد طلبات حتى الآن."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedRequest && (
        <div
          className="request-modal-overlay"
          onClick={() => setSelectedRequest(null)}
        >
          <div
            className="request-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="request-modal-header">
              <h2>تفاصيل الطلب #{selectedRequest.id}</h2>

              <button
                className="close-request-modal"
                onClick={() => setSelectedRequest(null)}
              >
                ×
              </button>
            </div>

            <div className="request-details">
              <div>
                <strong>اسم العميل:</strong>

                {isEditing ? (
                  <input
                    type="text"
                    value={editForm.customer_name}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        customer_name: e.target.value,
                      })
                    }
                  />
                ) : (
                  <span>{selectedRequest.customer_name}</span>
                )}
              </div>

              <div>
                <strong>رقم الهاتف:</strong>

                {isEditing ? (
                  <input
                    type="tel"
                    value={editForm.customer_phone}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        customer_phone: e.target.value,
                      })
                    }
                  />
                ) : (
                  <span>{selectedRequest.customer_phone}</span>
                )}
              </div>

              <div>
                <strong>نوع الخدمة:</strong>

                {isEditing ? (
                  <select
                    value={editForm.service_type}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        service_type: e.target.value,
                      })
                    }
                  >
                    <option value="customs-clearance">
                      التخليص الجمركي
                    </option>
                    <option value="bill-payments">
                      سداد الفواتير
                    </option>
                    <option value="car-insurance">
                      تأمين السيارات
                    </option>
                    <option value="border-appointments">
                      حجز مواعيد المنافذ
                    </option>
                  </select>
                ) : (
                  <span>
                    {getServiceName(selectedRequest.service_type)}
                  </span>
                )}
              </div>

              <div>
                <strong>تاريخ الطلب:</strong>
                <span>{formatDate(selectedRequest.created_at)}</span>
              </div>

              <div>
                <strong>حالة الطلب:</strong>

                <div className="status-buttons">
                  <button
                    type="button"
                    className={
                      selectedRequest.status === "pending"
                        ? "active"
                        : ""
                    }
                    onClick={() => handleStatusChange("pending")}
                  >
                    معلق
                  </button>

                  <button
                    type="button"
                    className={
                      selectedRequest.status === "completed"
                        ? "active"
                        : ""
                    }
                    onClick={() => handleStatusChange("completed")}
                  >
                    مكتمل
                  </button>

                  <button
                    type="button"
                    className={
                      selectedRequest.status === "rejected"
                        ? "active"
                        : ""
                    }
                    onClick={() => handleStatusChange("rejected")}
                  >
                    مرفوض
                  </button>
                </div>
              </div>

              <div className="request-description">
                <strong>وصف الطلب:</strong>

                {isEditing ? (
                  <textarea
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        description: e.target.value,
                      })
                    }
                    placeholder="اكتب وصف الطلب..."
                    rows={4}
                  />
                ) : (
                  <p>
                    {selectedRequest.description ||
                      "لا يوجد وصف مضاف."}
                  </p>
                )}
              </div>

              {isEditing && (
                <button type="button" onClick={handleUpdate}>
                  حفظ التعديلات
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Requests;
