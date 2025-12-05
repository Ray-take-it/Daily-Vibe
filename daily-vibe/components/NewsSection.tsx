import React, { useEffect, useState } from 'react';
import { fetchCommunicationNews } from '../services/geminiService';
import { NewsItem } from '../types';
import { BookOpen, ExternalLink, Loader2 } from 'lucide-react';

const NewsSection: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const data = await fetchCommunicationNews();
        setNews(data);
      } catch (err) {
        console.error("Failed to load news", err);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-starbucks-light/30 px-6 py-4 border-b border-gray-100 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-starbucks-green" />
        <h2 className="text-lg font-bold text-starbucks-dark tracking-wide">传播学每日播报 (Comm Studies Daily)</h2>
      </div>

      <div className="p-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-8 text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin mb-2 text-starbucks-green" />
            <p className="text-sm">正在检索最新学术动态...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {news.map((item, index) => (
              <div key={index} className="group relative pl-4 border-l-2 border-transparent hover:border-starbucks-accent transition-colors">
                <h3 className="text-base font-bold text-gray-800 mb-1 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                  {item.summary}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-starbucks-green bg-starbucks-light/50 px-2 py-1 rounded">
                    {item.source || 'Academic Source'}
                  </span>
                  {item.url && (
                    <a 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-xs text-gray-400 hover:text-starbucks-green transition-colors"
                    >
                      Read more <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400 italic">
            News curated by Gemini AI based on recent academic publications.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
