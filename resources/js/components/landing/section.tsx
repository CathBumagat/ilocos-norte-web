import React from 'react';

export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <>
            <h3 className="mb-2 text-lg font-semibold text-light-blue">{title}</h3>
            <div className="text-sm leading-relaxed">{children}</div>
        </>
    );
}
