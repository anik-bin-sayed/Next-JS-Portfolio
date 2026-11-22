import React from "react";

const SectionLabel = ({ index, children }) => {
  return (
    <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
      <span className="font-mono text-accent">{index}</span>
      <span className="h-px w-8 bg-line" />
      <span>{children}</span>
    </p>
  );
};

export default SectionLabel;
