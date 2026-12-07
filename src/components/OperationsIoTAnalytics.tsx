import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Cpu,
  Download,
  Plus,
  RefreshCw,
  Wifi,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ActivityLogEntry,
  ComprehensiveReport,
  FarmRecord,
  IoTSensorNode,
} from '../types';

interface OperationsIoTAnalyticsProps {
  farms: FarmRecord[];
  activityLogs: ActivityLogEntry[];
  sensors: IoTSensorNode[];
  reportsHistory: ComprehensiveReport[];
  onAddActivity: (entry: ActivityLogEntry) => void;
  onSimulateSensorTick: () => void;
}

export const OperationsIoTAnalytics: React.FC<OperationsIoTAnalyticsProps> = ({
  farms,
  activityLogs,
  sensors,
  reportsHistory,
  onAddActivity,
  onSimulateSensorTick,
}) => {
  const { t } = useLanguage();
  const [subTab, setSubTab] = useState<'tracker' | 'iot' | 'analytics'>('tracker');

  // Activity Log Form
  const [farmName, setFarmName] = useState(farms[0]?.name ?? 'North Ridge Plot A1');
  const [category, setCategory] = useState<ActivityLogEntry['category']>('Irrigation');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expenseUsd, setExpenseUsd] = useState(45);

  const totalExpenses = activityLogs.reduce((acc, a) => acc + a.expenseUsd, 0);
  const totalYieldKg = activityLogs.reduce((acc, a) => acc + (a.yieldKg ?? 0), 0);

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    onAddActivity({
      id: `act-${Date.now()}`,
      farmName,
      date: '2026-12-07',
      category,
      description: description.trim(),
      quantity: quantity.trim() || '1 unit',
      expenseUsd,
    });
    setDescription('');
    setQuantity('');
  };

  const handleExportAnalyticsCsv = () => {
    const rows = [
      ['ReportID', 'Farm', 'Crop', 'Disease', 'Severity', 'Confidence', 'Water_mm_day'].join(','),
      ...reportsHistory.map((r) =>
        [
          r.id,
          `"${r.farmName}"`,
          `"${r.cropIdentified}"`,
          `"${r.diseaseClassification}"`,
          r.severity,
          r.confidence,
          r.estimatedWaterMmDay,
        ].join(',')
      ),
    ].join('\n');
    const blob = new Blob([rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'greenspire-analytics-summary.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {t.modules.operationsTitle}
          </h1>
          <p className="text-sm text-[#9AB3A1]">
            {t.modules.operationsSub}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'tracker' as const, label: 'Activity & Expenses' },
            { id: 'iot' as const, label: 'IoT ESP32 Monitor' },
            { id: 'analytics' as const, label: 'Advanced Analytics' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                subTab === tab.id
                  ? 'bg-[#70C66B] text-[#050E08]'
                  : 'glass-pill text-white/80 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* #13 FARM PERFORMANCE & ACTIVITY TRACKER */}
      {subTab === 'tracker' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs text-[#9AB3A1]">Total Season Expenses</p>
                <p className="font-display text-2xl font-bold text-white mt-1">
                  ${totalExpenses.toLocaleString()}
                </p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs text-[#9AB3A1]">Recorded Harvest</p>
                <p className="font-display text-2xl font-bold text-[#70C66B] mt-1">
                  {totalYieldKg.toLocaleString()} kg
                </p>
              </div>
            </div>

            <form onSubmit={handleLogSubmit} className="glass-card rounded-2xl p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#70C66B]" />
                Log Farm Activity
              </h2>
              <select
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              >
                {farms.map((f) => (
                  <option key={f.id} value={f.name} className="bg-[#07140C]">
                    {f.name}
                  </option>
                ))}
              </select>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ActivityLogEntry['category'])}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              >
                {(['Planting', 'Irrigation', 'Fertilizer', 'Pesticide', 'Treatment', 'Harvest', 'Disease Incident'] as const).map(
                  (c) => (
                    <option key={c} value={c} className="bg-[#07140C]">
                      {c}
                    </option>
                  )
                )}
              </select>
              <input
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Activity details..."
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Qty (e.g. 20 kg)"
                  className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                />
                <input
                  type="number"
                  min={0}
                  value={expenseUsd}
                  onChange={(e) => setExpenseUsd(Number(e.target.value))}
                  placeholder="Cost USD"
                  className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#86d681] cursor-pointer"
              >
                Add Record
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 glass-card rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Planting, Treatment, Irrigation &amp; Harvest Ledger
            </h2>
            <div className="space-y-2.5">
              {activityLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-[#70C66B]/20 text-[#B7E4A8] font-bold">
                        {log.category}
                      </span>
                      <span className="font-bold text-white">{log.farmName}</span>
                      <span className="text-[#9AB3A1]">· {log.date}</span>
                    </div>
                    <p className="text-white/90 mt-1">{log.description}</p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <p className="font-bold text-[#70C66B]">{log.quantity}</p>
                    <p className="text-[#9AB3A1]">${log.expenseUsd}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* #14 IOT SENSOR MONITORING */}
      {subTab === 'iot' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#9AB3A1]">
              Live ESP32-S3 LoRa &amp; Weather Station telemetry nodes (Demo simulation)
            </p>
            <button
              type="button"
              onClick={onSimulateSensorTick}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Simulate ESP32 Packet Refresh
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sensors.map((node) => {
              const abnormal = node.status === 'Abnormal Reading';
              return (
                <div
                  key={node.id}
                  className={`glass-card rounded-2xl p-5 space-y-4 ${
                    abnormal ? 'border-amber-500/45' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-[#70C66B]" />
                        {node.name}
                      </p>
                      <p className="text-[11px] text-[#9AB3A1]">{node.hardware}</p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                        abnormal
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-[#70C66B]/20 text-[#B7E4A8]'
                      }`}
                    >
                      {abnormal ? (
                        <AlertTriangle className="w-3 h-3" />
                      ) : (
                        <Wifi className="w-3 h-3" />
                      )}
                      {node.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-xl bg-white/[0.04] p-2.5">
                      <p className="text-[10px] text-[#9AB3A1]">Moisture</p>
                      <p className="font-bold text-base text-[#70C66B]">{node.soilMoisturePct}%</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] p-2.5">
                      <p className="text-[10px] text-[#9AB3A1]">Temp</p>
                      <p className="font-bold text-base text-white">{node.tempC}°C</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] p-2.5">
                      <p className="text-[10px] text-[#9AB3A1]">Humidity</p>
                      <p className="font-bold text-base text-white">{node.humidityPct}%</p>
                    </div>
                  </div>

                  {/* Mini Moisture History Bar Graph */}
                  <div className="flex items-end justify-between gap-2 h-16 pt-2 border-t border-white/10">
                    {node.history.map((pt) => (
                      <div key={pt.time} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <div
                          className={`w-full rounded-t ${abnormal ? 'bg-amber-400/80' : 'bg-[#70C66B]'}`}
                          style={{ height: `${pt.moisture}%` }}
                        />
                        <span className="text-[9px] text-[#9AB3A1]">{pt.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between text-[10px] text-[#9AB3A1]">
                    <span>Battery: {node.batteryPct}%</span>
                    <span>Synced {node.lastSync}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="glass-card rounded-2xl p-5 space-y-2">
            <h3 className="text-xs font-bold uppercase text-[#70C66B]">
              ESP32 &amp; External Sensor REST Integration Endpoint
            </h3>
            <pre className="rounded-xl bg-[#040A06] border border-white/10 p-3 text-[11px] text-[#B7E4A8] overflow-x-auto">
              {`POST /api/v1/iot/telemetry  Content-Type: application/json\n{ "nodeId": "esp32-a1", "farmId": "plot-a1", "soilMoisturePct": 64, "tempC": 23.1, "humidityPct": 76 }`}
            </pre>
          </div>
        </div>
      )}

      {/* #15 ADVANCED ANALYTICS & REPORTING */}
      {subTab === 'analytics' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#70C66B]" />
              Crop Disease, AI Verification &amp; Irrigation Analytics
            </h2>
            <button
              type="button"
              onClick={handleExportAnalyticsCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV Report
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="glass-card rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold text-[#B7E4A8]">Disease Frequency by Crop</p>
              {[
                { label: 'Heirloom Tomatoes', pct: 48 },
                { label: 'Winter Wheat', pct: 29 },
                { label: 'Bell Peppers', pct: 15 },
                { label: 'Sweet Corn', pct: 8 },
              ].map((row) => (
                <div key={row.label} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>{row.label}</span>
                    <span className="text-[#70C66B] font-bold">{row.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-[#70C66B]" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold text-[#B7E4A8]">
                AI Prediction vs Expert Agreement
              </p>
              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="font-display text-4xl font-bold text-[#70C66B]">94.8%</p>
                  <p className="text-xs text-[#9AB3A1] mt-1">
                    Verified concordance across {reportsHistory.length + 38} assessments
                  </p>
                </div>
                <Activity className="w-10 h-10 text-[#70C66B]" />
              </div>
              <p className="text-xs text-[#9AB3A1] pt-2 border-t border-white/10">
                Average AI confidence: 95.4% · Mean expert turnaround: 2.4 hours
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold text-[#B7E4A8]">Water &amp; Irrigation Efficiency</p>
              <p className="font-display text-4xl font-bold text-white">-31%</p>
              <p className="text-xs text-[#9AB3A1]">
                Water saved via ETo + rain-adjusted morning drip vs fixed sprinkler baseline.
              </p>
              <p className="text-xs text-[#70C66B] pt-2 border-t border-white/10">
                Total assessments archived: {reportsHistory.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
