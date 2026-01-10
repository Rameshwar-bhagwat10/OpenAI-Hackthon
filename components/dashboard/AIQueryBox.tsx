'use client';

import { useState } from 'react';
import { Bot, Search } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function AIQueryBox() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setQuery('');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="flex-1 relative">
        <Bot className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask AI: areas with high flood risk today..."
          className="w-full pl-12 pr-4 py-2.5 bg-bg-card border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          disabled={isLoading}
        />
      </div>
      <Button type="submit" variant="primary" size="md" isLoading={isLoading} disabled={isLoading || !query.trim()}>
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">Ask AI</span>
      </Button>
    </form>
  );
}
