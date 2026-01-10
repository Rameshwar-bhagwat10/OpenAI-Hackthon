'use client';

import { useState, useMemo } from 'react';
import { FileText, Clock, AlertTriangle } from 'lucide-react';
import ReportsTable from '@/components/dashboard/ReportsTable';
import ReportsFilters from '@/components/dashboard/ReportsFilters';
import { mockAllReports } from '@/components/dashboard/mockAllReports';
import Card, { CardBody } from '@/components/ui/Card';

export default function ReportsPage() {
  const [hazardType, setHazardType] = useState('');
  const [riskLevel, setRiskLevel] = useState('');
  const [status, setStatus] = useState('');

  const filteredReports = useMemo(() => {
    return mockAllReports.filter((report) => {
      return (!hazardType || report.hazardType === hazardType) && (!riskLevel || report.riskLevel === riskLevel) && (!status || report.status === status);
    });
  }, [hazardType, riskLevel, status]);

  const stats = {
    total: mockAllReports.length,
    pending: mockAllReports.filter((r) => r.status === 'pending').length,
    high: mockAllReports.filter((r) => r.riskLevel === 'high').length,
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary">All Reports</h1>
          <p className="text-text-muted">Manage and review all hazard reports</p>
        </div>
        <div className="flex gap-4 text-sm">
          <Card><CardBody className="px-4 py-2 flex items-center gap-2"><FileText className="w-4 h-4 text-text-muted" /><span className="text-text-muted">Total:</span> <span className="font-bold text-text-primary">{stats.total}</span></CardBody></Card>
          <Card><CardBody className="px-4 py-2 flex items-center gap-2"><Clock className="w-4 h-4 text-warning" /><span className="text-text-muted">Pending:</span> <span className="font-bold text-warning">{stats.pending}</span></CardBody></Card>
          <Card><CardBody className="px-4 py-2 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-danger" /><span className="text-text-muted">High Risk:</span> <span className="font-bold text-danger">{stats.high}</span></CardBody></Card>
        </div>
      </div>

      <ReportsFilters hazardType={hazardType} riskLevel={riskLevel} status={status} onHazardTypeChange={setHazardType} onRiskLevelChange={setRiskLevel} onStatusChange={setStatus} onReset={() => { setHazardType(''); setRiskLevel(''); setStatus(''); }} />

      <div className="text-sm text-text-muted">Showing {filteredReports.length} of {mockAllReports.length} reports</div>

      <ReportsTable reports={filteredReports} />
    </div>
  );
}
