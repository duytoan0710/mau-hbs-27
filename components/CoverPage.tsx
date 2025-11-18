import React from 'react';

const DottedLineInput: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-baseline mt-4 text-lg">
    <span className="font-semibold whitespace-nowrap">{label}</span>
    <span className="w-full border-b-2 border-dotted border-black ml-2"></span>
  </div>
);

const CoverPage: React.FC = () => {
  return (
    <div className="bg-white shadow-lg p-8 md:p-16 w-full max-w-4xl aspect-[210/297] border border-black flex flex-col">
      <div className="text-center font-bold text-xl">
        <p>BỘ GIÁO DỤC VÀ ĐÀO TẠO</p>
      </div>

      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <h1 className="text-7xl font-extrabold tracking-[0.2em] px-4">HỌC BẠ</h1>
        <h2 className="text-5xl font-extrabold tracking-[0.1em] mt-2">TIỂU HỌC</h2>
      </div>

      <div className="w-full mt-auto mb-20">
        <DottedLineInput label="Họ và tên học sinh :" />
        <DottedLineInput label="Trường :" />
        <DottedLineInput label="Phường/Xã :" />
        <DottedLineInput label="Tỉnh/Thành :" />
      </div>
    </div>
  );
};

export default CoverPage;
