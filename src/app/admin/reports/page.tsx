"use client";

import AdminLayout from "@/components/portal/AdminLayout";
import { useState } from "react";
import { 
  FileText, Download, Filter, Search, 
  Calendar, PieChart, BarChart3, TrendingUp,
  FileSpreadsheet, FileJson
} from "lucide-react";

export default function AdminReportsPage() {
  const [reportType, setReportType] = useState("epidemiological");

  const reports = [
    { id: 1, name: "Weekly Outbreak Summary - Metro City", date: "2025-05-12", type: "Epidemiological", size: "2.4 MB", status: "Generated" },
    { id: 2, name: "Hospital Capacity Audit - North Zone", date: "2025-05-10", type: "Resource", size: "1.8 MB", status: "Generated" },
    { id: 3, name: "AI Prediction Accuracy Report Q2", date: "2025-05-08", type: "AI Analytics", size: "5.6 MB", status: "Generated" },
    { id: 4, name: "Regional Dengue Trend Analysis", date: "2025-05-05", type: "Epidemiological", size: "3.1 MB", status: "Generated" },
    { id: 5, name: "Emergency Response Audit Log", date: "2025-05-01", type: "System", size: "0.9 MB", status: "Archived" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-syne">System Reports</h1>
            <p className="text-white/50 text-sm font-space">Generate and download comprehensive analytical reports for the health ministry.</p>
          </div>
          <button className="px-6 py-2.5 bg-[#00E676] text-[#0A0F1E] rounded-xl font-bold hover:scale-[1.02] transition-all flex items-center gap-2 shadow-lg shadow-[#00E676]/10">
            <FileText className="w-4 h-4" />
            Generate New Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 space-y-6">
            <div className="jagaruka-card p-6">
              <h3 className="font-bold text-sm mb-4 uppercase tracking-wider text-white/40 font-mono-data">Report Type</h3>
              <div className="space-y-2">
                {[
                  { id: "epidemiological", icon: TrendingUp, label: "Epidemiological" },
                  { id: "resource", icon: PieChart, label: "Resource Usage" },
                  { id: "ai", icon: BarChart3, label: "AI Analytics" },
                  { id: "system", icon: FileText, label: "System Logs" },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setReportType(type.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-space transition-all ${reportType === type.id ? "bg-[#4FC3F7]/10 text-[#4FC3F7] border border-[#4FC3F7]/20" : "text-white/40 hover:text-white hover:bg-white/[0.04]"}`}
                  >
                    <type.icon className="w-4 h-4" />
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="jagaruka-card p-6">
              <h3 className="font-bold text-sm mb-4 uppercase tracking-wider text-white/40 font-mono-data">Export Format</h3>
              <div className="grid grid-cols-2 gap-2">
                <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#00E676]/40 transition-all group">
                  <FileSpreadsheet className="w-6 h-6 text-[#00E676]/60 group-hover:text-[#00E676]" />
                  <span className="text-[10px] font-bold">EXCEL</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#4FC3F7]/40 transition-all group">
                  <FileJson className="w-6 h-6 text-[#4FC3F7]/60 group-hover:text-[#4FC3F7]" />
                  <span className="text-[10px] font-bold">JSON</span>
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <div className="flex items-center gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="text" placeholder="Filter reports..." className="w-full bg-transparent pl-10 pr-4 py-1 text-sm focus:outline-none" />
              </div>
              <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg border border-white/10 text-xs text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <Calendar className="w-3 h-3" />
                Date Range
              </button>
            </div>

            <div className="jagaruka-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                      <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Report Name</th>
                      <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Size</th>
                      <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {reports.map((report) => (
                      <tr key={report.id} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#4FC3F7]/10 flex items-center justify-center">
                              <FileText className="w-4 h-4 text-[#4FC3F7]" />
                            </div>
                            <span className="text-sm font-medium">{report.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs text-white/40 font-space">{report.type}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-white/60 font-mono-data">{report.date}</td>
                        <td className="px-6 py-4 text-sm text-white/30">{report.size}</td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 bg-white/[0.05] hover:bg-[#00E676]/20 border border-white/10 hover:border-[#00E676]/40 rounded-lg transition-all group/btn">
                            <Download className="w-4 h-4 text-white/40 group-hover/btn:text-[#00E676]" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
