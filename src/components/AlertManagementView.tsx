import React, { useState } from 'react';
import { AlertItem } from '../types';
import { AlertTriangle, Bell, CheckCircle2, ShieldAlert, Clock, Mail, MessageSquare, Send, UserCheck, RefreshCw } from 'lucide-react';

interface AlertManagementViewProps {
  alerts: AlertItem[];
  onAcknowledge: (id: string) => void;
  onResolve: (id: string) => void;
}

export const AlertManagementView: React.FC<AlertManagementViewProps> = ({ alerts, onAcknowledge, onResolve }) => {
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(alerts[0] || null);
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');

  const filteredAlerts = alerts.filter(a => {
    return filterSeverity === 'ALL' || a.severity === filterSeverity;
  });

  const activeCount = alerts.filter(a => a.status === 'ACTIVE').length;
  const ackCount = alerts.filter(a => a.status === 'ACKNOWLEDGED').length;
  const resolvedCount = alerts.filter(a => a.status === 'RESOLVED').length;

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <AlertTriangle className="w-4 h-4" />
            <span>Task Requirement 4 &bull; Alerting & Notification Hub</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">Automated Alert Dispatch & Incident Management</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Real-time severity classification (Critical, High, Medium, Low) with automated Slack and Email webhook payload generators, on-call assignment, and lifecycle resolution tracking.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 rounded-xl font-mono">
          <Bell className="w-4 h-4 text-amber-400" />
          <span>Active Incidents: <strong className="text-amber-400">{activeCount} Pending Action</strong></span>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Active Incidents</span>
            <p className="text-2xl font-black text-amber-400">{activeCount}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Acknowledged</span>
            <p className="text-2xl font-black text-blue-400">{ackCount}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Resolved History</span>
            <p className="text-2xl font-black text-emerald-400">{resolvedCount}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 bg-zinc-900/60 p-2 rounded-xl border border-zinc-800/80 text-xs font-semibold">
        {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
          <button
            key={sev}
            onClick={() => setFilterSeverity(sev)}
            className={`px-3 py-1.5 rounded-lg transition ${
              filterSeverity === sev
                ? 'bg-blue-600 text-white font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Main Grid: Alert List + Selected Alert Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col (5 cols): Alert Items */}
        <div className="lg:col-span-5 space-y-2.5">
          {filteredAlerts.map((alert) => {
            const isSelected = selectedAlert?.id === alert.id;
            return (
              <div
                key={alert.id}
                onClick={() => setSelectedAlert(alert)}
                className={`p-4 rounded-xl border text-xs cursor-pointer transition ${
                  isSelected
                    ? 'bg-blue-900/20 border-blue-500/50 shadow-md shadow-blue-500/10'
                    : 'bg-zinc-900/80 border-zinc-800 hover:bg-zinc-800/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-0.5 rounded font-extrabold text-[10px] ${
                    alert.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                    alert.severity === 'HIGH' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                    alert.severity === 'MEDIUM' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                    'bg-zinc-800 text-zinc-400'
                  }`}>
                    {alert.severity}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    alert.status === 'ACTIVE' ? 'bg-red-500/10 text-red-400' :
                    alert.status === 'ACKNOWLEDGED' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    {alert.status}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-white line-clamp-1">{alert.title}</h3>
                <p className="text-zinc-400 text-[11px] mt-1 line-clamp-2">{alert.details}</p>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-800 text-[10px] text-zinc-500 font-mono">
                  <span>Source: {alert.source}</span>
                  <span>{alert.triggered_at}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Col (7 cols): Selected Alert Inspector & Mock Payloads */}
        {selectedAlert && (
          <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-mono text-xs font-bold text-zinc-400">{selectedAlert.id}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-semibold">
                    Metric: {selectedAlert.metric_key}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-white">{selectedAlert.title}</h2>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                {selectedAlert.status === 'ACTIVE' && (
                  <button
                    onClick={() => {
                      onAcknowledge(selectedAlert.id);
                      setSelectedAlert({ ...selectedAlert, status: 'ACKNOWLEDGED' });
                    }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition"
                  >
                    Acknowledge
                  </button>
                )}
                {selectedAlert.status !== 'RESOLVED' && (
                  <button
                    onClick={() => {
                      onResolve(selectedAlert.id);
                      setSelectedAlert({ ...selectedAlert, status: 'RESOLVED' });
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>

            {/* Alert Details */}
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 text-xs space-y-2">
              <span className="text-[10px] font-bold text-zinc-500 uppercase block">Incident Diagnostic Summary</span>
              <p className="text-zinc-200 leading-relaxed">{selectedAlert.details}</p>
            </div>

            {/* Assigned On-Call Lead */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-zinc-800/40 p-3 rounded-xl border border-zinc-800">
                <span className="text-[10px] text-zinc-500 uppercase block mb-0.5">Assigned Engineer</span>
                <span className="font-bold text-zinc-200">{selectedAlert.assigned_to}</span>
              </div>
              <div className="bg-zinc-800/40 p-3 rounded-xl border border-zinc-800">
                <span className="text-[10px] text-zinc-500 uppercase block mb-0.5">Trigger Timestamp</span>
                <span className="font-bold text-zinc-200 font-mono">{selectedAlert.triggered_at}</span>
              </div>
            </div>

            {/* Mock Webhook Payload Viewer (Slack & Email) */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-400 flex items-center space-x-2">
                <Send className="w-3.5 h-3.5 text-blue-400" />
                <span>Dispatched Channel Payloads (Mock Webhooks)</span>
              </h4>

              {selectedAlert.slack_payload && (
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 font-mono text-[11px] space-y-1">
                  <span className="text-emerald-400 font-bold flex items-center space-x-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Slack Webhook Dispatch (#sre-alerts-critical)</span>
                  </span>
                  <pre className="text-zinc-400 overflow-x-auto p-2 bg-zinc-900 rounded border border-zinc-800 text-[10px]">
                    {selectedAlert.slack_payload}
                  </pre>
                </div>
              )}

              {selectedAlert.email_payload && (
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 font-mono text-[11px] space-y-1">
                  <span className="text-indigo-400 font-bold flex items-center space-x-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email Notification Payload (data-sre-alerts@placemux.internal)</span>
                  </span>
                  <pre className="text-zinc-400 overflow-x-auto p-2 bg-zinc-900 rounded border border-zinc-800 text-[10px] whitespace-pre-wrap">
                    {selectedAlert.email_payload}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
