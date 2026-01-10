'use client';

import { useState } from 'react';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

type ActionStatus = 'pending' | 'verified' | 'flagged' | 'duplicate';

interface ReportActionPanelProps {
  initialStatus: ActionStatus;
  onStatusChange?: (status: ActionStatus) => void;
}

const statusMessages: Record<ActionStatus, { text: string; icon: string; color: string }> = {
  pending: { text: 'Awaiting review', icon: '⏳', color: 'text-text-muted' },
  verified: { text: 'Report verified and forwarded to response teams', icon: '✅', color: 'text-emerald-600' },
  flagged: { text: 'Report flagged for review - potential false report', icon: '🚩', color: 'text-red-600' },
  duplicate: { text: 'Marked as duplicate of existing report', icon: '📋', color: 'text-orange-600' },
};

export default function ReportActionPanel({ initialStatus, onStatusChange }: ReportActionPanelProps) {
  const [status, setStatus] = useState<ActionStatus>(initialStatus);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAction = (newStatus: ActionStatus) => {
    setIsProcessing(true);
    setTimeout(() => {
      setStatus(newStatus);
      onStatusChange?.(newStatus);
      setIsProcessing(false);
    }, 800);
  };

  const statusInfo = statusMessages[status];

  return (
    <Card>
      <CardBody className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl">⚡</span>
          <h3 className="font-semibold text-text-primary">Actions</h3>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-4">
          <Button
            variant="secondary"
            size="md"
            className="w-full justify-center bg-emerald-600 hover:bg-emerald-700"
            onClick={() => handleAction('verified')}
            disabled={isProcessing || status === 'verified'}
            isLoading={isProcessing}
          >
            ✓ Verify Report
          </Button>
          
          <Button
            variant="danger"
            size="md"
            className="w-full justify-center"
            onClick={() => handleAction('flagged')}
            disabled={isProcessing || status === 'flagged'}
          >
            🚩 Flag as False
          </Button>
          
          <Button
            variant="outline"
            size="md"
            className="w-full justify-center"
            onClick={() => handleAction('duplicate')}
            disabled={isProcessing || status === 'duplicate'}
          >
            📋 Mark as Duplicate
          </Button>
        </div>

        {/* Status Message */}
        <div className={`p-3 rounded-xl bg-slate-50 ${statusInfo.color}`}>
          <p className="text-sm flex items-center gap-2">
            <span>{statusInfo.icon}</span>
            {statusInfo.text}
          </p>
        </div>
      </CardBody>
    </Card>
  );
}
