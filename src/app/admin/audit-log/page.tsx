import AdminLayout from "@/components/portal/AdminLayout";
import { ScrollText, Shield, Eye, Trash2, Edit, Plus, Bell, Upload } from "lucide-react";

const logs = [
  { id: 1, admin: "admin@health.gov", action: "BROADCAST_ALERT", resource: "Alert #001", detail: "Sent HIGH alert to North Zone", ip: "192.168.1.1", time: "Jan 15, 2025 09:00" },
  { id: 2, admin: "admin@health.gov", action: "RUN_PREDICTION", resource: "Prediction #042", detail: "Generated AI forecast for North Zone", ip: "192.168.1.1", time: "Jan 15, 2025 08:30" },
  { id: 3, admin: "admin@health.gov", action: "VIEW_HEATMAP", resource: "Heatmap", detail: "Accessed live outbreak heatmap", ip: "192.168.1.1", time: "Jan 15, 2025 08:15" },
  { id: 4, admin: "admin2@health.gov", action: "CREATE_ALERT", resource: "Alert #003", detail: "Created LOW alert for East Zone", ip: "192.168.1.5", time: "Jan 14, 2025 14:00" },
  { id: 5, admin: "admin@health.gov", action: "UPLOAD_DATA", resource: "Dataset #08", detail: "Uploaded historical CSV data (2024-Q4)", ip: "192.168.1.1", time: "Jan 14, 2025 11:00" },
  { id: 6, admin: "admin2@health.gov", action: "EDIT_SETTINGS", resource: "Threshold Config", detail: "Changed alert threshold from 65% to 70%", ip: "192.168.1.5", time: "Jan 13, 2025 16:30" },
  { id: 7, admin: "admin@health.gov", action: "DELETE_ALERT", resource: "Alert #000", detail: "Deleted resolved alert for West Zone", ip: "192.168.1.1", time: "Jan 13, 2025 10:00" },
];

const actionColors: Record<string, string> = {
  BROADCAST_ALERT: "#FF3B3B",
  RUN_PREDICTION: "#4FC3F7",
  VIEW_HEATMAP: "#4FC3F7",
  CREATE_ALERT: "#FFB800",
  UPLOAD_DATA: "#00E676",
  EDIT_SETTINGS: "#FFB800",
  DELETE_ALERT: "#FF3B3B",
};

const ActionIcon = ({ action }: { action: string }) => {
  if (action.includes("ALERT")) return <Bell className="w-4 h-4" />;
  if (action.includes("PREDICTION")) return <Shield className="w-4 h-4" />;
  if (action.includes("UPLOAD")) return <Upload className="w-4 h-4" />;
  if (action.includes("EDIT")) return <Edit className="w-4 h-4" />;
  if (action.includes("DELETE")) return <Trash2 className="w-4 h-4" />;
  return <Eye className="w-4 h-4" />;
};

export default function AdminAuditLogPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-syne text-2xl font-bold text-white">Audit Log</h1>
          <p className="text-white/50 text-sm font-space mt-1">Complete trail of all admin actions — immutable record</p>
        </div>

        <div className="jagaruka-card overflow-hidden">
          <div className="p-4 border-b border-white/[0.06] flex items-center gap-2">
            <ScrollText className="w-4 h-4 text-[#4FC3F7]" />
            <span className="font-syne font-semibold text-white">System Activity Log</span>
            <span className="ml-auto text-xs text-white/40 font-space">{logs.length} entries shown</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Admin", "Action", "Resource", "Details", "IP Address", "Timestamp"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-white/40 uppercase tracking-wider font-mono-data">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3 text-xs font-mono-data text-[#4FC3F7]">{log.admin}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span style={{ color: actionColors[log.action] || "#ffffff" }}>
                          <ActionIcon action={log.action} />
                        </span>
                        <span className="text-xs font-mono-data" style={{ color: actionColors[log.action] || "#ffffff" }}>{log.action}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-white/60 font-space">{log.resource}</td>
                    <td className="px-4 py-3 text-xs text-white/60 font-space max-w-48 truncate">{log.detail}</td>
                    <td className="px-4 py-3 text-xs font-mono-data text-white/40">{log.ip}</td>
                    <td className="px-4 py-3 text-xs font-mono-data text-white/40">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
