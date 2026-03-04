'use client'

import React from 'react'

export const ModeratorDashboard: React.FC = () => {
    const reportedEndings = [
        { id: '1', title: 'Low Quality Rewrite', reason: 'Plagiarism Suspected', author: 'SpamBot_1' },
        { id: '2', title: 'Offensive Dialogue', reason: 'Profanity Filter', author: 'ToxicUser' },
    ]

    return (
        <div className="bg-white rounded-2xl border-2 border-red-100 shadow-xl p-8">
            <header className="flex items-center justify-between mb-8 pb-4 border-b">
                <div>
                    <h2 className="font-serif text-2xl font-bold text-red-600">Guardian Dashboard</h2>
                    <p className="text-xs opacity-50 font-bold uppercase tracking-widest">Community Safety & Originality Oversight</p>
                </div>
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-bold">
                    {reportedEndings.length} Alerts
                </span>
            </header>

            <div className="space-y-4">
                {reportedEndings.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-200">
                        <div>
                            <h4 className="font-serif font-bold text-[#1A2B3C]">{report.title}</h4>
                            <p className="text-xs text-red-600">Reason: {report.reason} • <span className="opacity-50">Author: {report.author}</span></p>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-white text-xs font-bold border rounded hover:bg-red-600 hover:text-white transition-colors">Reject</button>
                            <button className="px-4 py-2 bg-[#1A2B3C] text-white text-xs font-bold rounded hover:bg-green-600 transition-colors">Clear</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
