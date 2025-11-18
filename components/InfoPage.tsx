
import React from 'react';

const DottedLine: React.FC<{ className?: string }> = ({ className = 'w-full' }) => (
  <span className={`border-b border-dotted border-black ml-2 ${className}`}></span>
);

const InfoValue: React.FC<{ value: string; className?: string }> = ({ value, className }) => (
  <span className={`px-2 ${className}`}>{value || '................'}</span>
);

interface StudentInfo {
  fullName: string;
  gender: string;
  dob: string;
  pob: string;
  ethnicity: string;
  nationality: string;
  address: string;
  fatherName: string;
  motherName: string;
  guardianName: string;
}

interface AcademicHistoryEntry {
  year: string;
  grade: string;
  school: string;
  studentId: string;
  entryDate: string;
}

interface InfoPageProps {
  pageNumber: number;
  studentInfo: StudentInfo;
  academicHistory: AcademicHistoryEntry[];
}

const InfoPage: React.FC<InfoPageProps> = ({ pageNumber, studentInfo, academicHistory }) => {
  const principalSignDate = "Hà Nội, ngày 31 tháng 05 năm 2023";

  return (
    <div className="bg-white shadow-lg p-8 md:p-16 w-full max-w-4xl min-h-[297mm] border border-black flex flex-col">
      <div className="text-center font-bold text-lg mb-4">{pageNumber}</div>
      <h2 className="text-center font-bold text-2xl my-6">HỌC BẠ</h2>

      <div className="space-y-3 text-base">
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Họ và tên học sinh :</span>
          <InfoValue value={studentInfo.fullName} className="flex-grow" />
          <span className="whitespace-nowrap ml-4">Giới tính:</span>
          <InfoValue value={studentInfo.gender} className="w-24" />
        </div>
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Ngày, tháng, năm sinh :</span>
          <InfoValue value={studentInfo.dob} />
          <span className="whitespace-nowrap ml-4">Dân tộc:</span>
          <InfoValue value={studentInfo.ethnicity} />
          <span className="whitespace-nowrap ml-4">Quốc tịch:</span>
          <InfoValue value={studentInfo.nationality} />
        </div>
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Nơi sinh :</span>
          <InfoValue value={studentInfo.pob} />
        </div>
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Quê quán :</span>
          <DottedLine />
        </div>
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Nơi ở hiện nay :</span>
          <InfoValue value={studentInfo.address} />
        </div>
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Họ và tên cha :</span>
          <InfoValue value={studentInfo.fatherName} />
        </div>
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Họ và tên mẹ :</span>
          <InfoValue value={studentInfo.motherName} />
        </div>
        <div className="flex items-baseline">
          <span className="whitespace-nowrap">Người giám hộ (nếu có) :</span>
          <InfoValue value={studentInfo.guardianName} />
        </div>
      </div>

      <div className="ml-auto w-fit">
        <div className="text-right italic my-8">
          {principalSignDate}
        </div>
        <div className="text-center font-bold">
          <p>HIỆU TRƯỞNG</p>
          <p className="font-normal italic">(Kí, ghi rõ họ tên và đóng dấu)</p>
        </div>
      </div>


      <div className="mt-40">
        <h3 className="text-center font-bold text-xl mb-4">QUÁ TRÌNH HỌC TẬP</h3>
        <table className="w-full border-collapse border border-black text-center table-fixed">
          <thead>
            <tr>
              <th className="border border-black p-2 font-bold w-2/12">Năm học</th>
              <th className="border border-black p-2 font-bold w-1/12">Lớp</th>
              <th className="border border-black p-2 font-bold w-4/12">Tên trường</th>
              <th className="border border-black p-2 font-bold w-3/12">Số đăng bộ</th>
              <th className="border border-black p-2 font-bold w-2/12">Ngày nhập học/ chuyển đến</th>
            </tr>
          </thead>
          <tbody>
            {academicHistory.map((entry, i) => (
              <tr key={i}>
                <td className="border border-black p-2 h-10">{entry.year}</td>
                <td className="border border-black p-2">{entry.grade}</td>
                <td className="border border-black p-2 text-left">{entry.school}</td>
                <td className="border border-black p-2">{entry.studentId}</td>
                <td className="border border-black p-2">{entry.entryDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InfoPage;
