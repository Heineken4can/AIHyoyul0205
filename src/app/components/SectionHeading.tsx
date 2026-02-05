import React from 'react';

type SectionHeadingProps = {
  number: string;
  title: string;
};

const SectionHeading = ({ number, title }: SectionHeadingProps) => (
  <div className="mb-12 md:mb-20">
    <span className={`block text-sm font-mono mb-2 text-[#00FFD1]`}>{number}</span>
    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white">{title}</h2>
  </div>
);

export default SectionHeading;
