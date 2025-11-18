import React from 'react';

interface SubjectData { name: string; level: string; score: string | null; remark: string; }
interface CompetencyData { name: string; level: string; remark?: string; }

interface GradeData {
  grade: number;
  schoolYear: string;
  school: string;
  class: string;
  subjects: SubjectData[];
  qualities: CompetencyData[];
  generalCompetencies: CompetencyData[];
  specificCompetencies: CompetencyData[];
  finalAssessment: string;
  awards: string;
  completionStatus: string;
  date: string;
  teacher: string;
}

interface GradePageProps {
  gradeData: GradeData;
  pageNumber: number;
}

const DottedLine: React.FC<{ className?: string }> = ({ className = 'flex-grow' }) => (
  <span className={`border-b border-dotted border-black ml-2 ${className}`}></span>
);

const InfoValue: React.FC<{ value: string; className?: string }> = ({ value, className }) => (
    <span className={`px-2 ${className}`}>{value}</span>
);

const getSubjectLevelAbbreviation = (level: string): string => {
  switch (level) {
    case 'Hoàn thành tốt':
      return 'T';
    case 'Tốt':
      return 'T';
    case 'Hoàn thành':
      return 'H';
    case 'Đạt':
      return 'H';
    default:
      return level;
  }
};

const getCompetencyLevelAbbreviation = (level: string): string => {
  switch (level) {
    case 'Tốt':
      return 'T';
    case 'Đạt':
      return 'Đ';
    case 'Cần cố gắng':
      return 'C';
    default:
      return level;
  }
};

const GradePage: React.FC<GradePageProps> = ({ gradeData, pageNumber }) => {
  const { 
    grade, schoolYear, school, class: className, subjects, 
    qualities, generalCompetencies, specificCompetencies, 
    finalAssessment, awards, completionStatus, date, teacher 
  } = gradeData;

  const [day, month, year] = date.split('/');
  const locationDate = `Hà Nội, ngày ${day} tháng ${month} năm ${year}`;

  return (
    <div className="bg-white shadow-lg p-8 md:p-12 w-full max-w-4xl min-h-[297mm] border border-black flex flex-col">
      <div className="text-center font-bold text-lg mb-4">{pageNumber}</div>
      
      <div className="flex justify-between items-start mb-4 space-x-4">
        <div className="flex-[3] flex items-baseline">
            <span className="font-semibold whitespace-nowrap">Năm học:</span>
            <div className="flex-grow ml-2">
                <div className="flex items-baseline">
                    <InfoValue value={schoolYear} className="whitespace-nowrap"/>
                    <DottedLine />
                </div>
            </div>
        </div>
        <div className="flex-[4] flex items-baseline">
            <span className="font-semibold whitespace-nowrap">Trường:</span>
            <div className="flex-grow ml-2">
                <div className="flex items-baseline">
                    <InfoValue value={school} className="whitespace-nowrap"/>
                    <DottedLine />
                </div>
            </div>
        </div>
        <div className="flex-[3] flex items-baseline">
            <span className="font-semibold whitespace-nowrap">Lớp:</span>
            <div className="flex-grow ml-2">
                <div className="flex items-baseline">
                    <InfoValue value={className} className="whitespace-nowrap"/>
                    <DottedLine />
                </div>
            </div>
        </div>
      </div>

      <h3 className="font-bold mb-2">1. Các môn học và hoạt động giáo dục</h3>
      <table className="w-full border-collapse border border-black text-center mb-6 table-fixed">
        <thead>
          <tr>
            <th className="border border-black p-1 font-bold w-5/12">Môn học và hoạt động giáo dục</th>
            <th className="border border-black p-1 font-bold w-2/12">Mức đạt được</th>
            <th className="border border-black p-1 font-bold w-5/12">Nhận xét</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subject, i) => (
            <tr key={i}>
              <td className="border border-black p-1 text-left h-8">{subject.name}</td>
              <td className="border border-black p-1">{getSubjectLevelAbbreviation(subject.level)}</td>
              <td className="border border-black p-1 text-left">{subject.remark}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="space-y-4">
        <div>
          <h3 className="font-bold mb-2">2. Những phẩm chất chủ yếu</h3>
          <table className="w-full border-collapse border border-black">
            <thead>
              <tr>
                <th className="border border-black p-1 font-bold w-1/3">Phẩm chất</th>
                <th className="border border-black p-1 font-bold w-1/6">Mức đạt được</th>
                <th className="border border-black p-1 font-bold">Nhận xét</th>
              </tr>
            </thead>
            <tbody>
              {qualities.map((q, i) => <tr key={i}><td className="border border-black p-1 text-left">{q.name}</td><td className="border border-black p-1 text-center">{getCompetencyLevelAbbreviation(q.level)}</td><td className="border border-black p-1 h-8 text-left">{q.remark || ''}</td></tr>)}
            </tbody>
          </table>
        </div>

        <div>
            <h3 className="font-bold mb-2">3. Những năng lực cốt lõi</h3>
            <h4 className="font-semibold mb-2 ml-4">3.1. Những năng lực lực chung</h4>
            <table className="w-full border-collapse border border-black">
              <thead><tr><th className="border border-black p-1 font-bold w-1/3">Năng lực</th><th className="border border-black p-1 font-bold w-1/6">Mức đạt được</th><th className="border border-black p-1 font-bold">Nhận xét</th></tr></thead>
              <tbody>
                  {generalCompetencies.map((c, i) => <tr key={i}><td className="border border-black p-1 text-left">{c.name}</td><td className="border border-black p-1 text-center">{getCompetencyLevelAbbreviation(c.level)}</td><td className="border border-black p-1 h-8 text-left">{c.remark || ''}</td></tr>)}
              </tbody>
            </table>
            <h4 className="font-semibold my-2 ml-4">3.2. Những năng lực lực đặc thù</h4>
             <table className="w-full border-collapse border border-black">
              <thead><tr><th className="border border-black p-1 font-bold w-1/3">Năng lực</th><th className="border border-black p-1 font-bold w-1/6">Mức đạt được</th><th className="border border-black p-1 font-bold">Nhận xét</th></tr></thead>
              <tbody>
                  {specificCompetencies.map((c, i) => <tr key={i}><td className="border border-black p-1 text-left">{c.name}</td><td className="border border-black p-1 text-center">{getCompetencyLevelAbbreviation(c.level)}</td><td className="border border-black p-1 h-8 text-left">{c.remark || ''}</td></tr>)}
              </tbody>
            </table>
        </div>
      </div>
      
      <div className="mt-auto pt-8 space-y-3 mb-8">
         <div className="flex items-baseline"><span className="font-bold whitespace-nowrap">4. Đánh giá kết quả giáo dục:</span><InfoValue value={finalAssessment}/><DottedLine/></div>
         <div className="flex items-baseline"><span className="font-bold whitespace-nowrap">5. Khen thưởng:</span><InfoValue value={awards}/><DottedLine/></div>
         <DottedLine/>
         {(
            <>
                <div className="flex items-baseline"><span className="font-bold whitespace-nowrap">6. Hoàn thành chương trình lớp học/chương trình tiểu học:</span><InfoValue value={completionStatus}/><DottedLine/></div>
                <DottedLine/>
            </>
         )}
         
         <div className="text-right italic my-8 pt-4">
             {locationDate}
         </div>

         <div className="flex justify-between text-center font-bold pt-4">
            <div>
                <p>Xác nhận của Hiệu trưởng</p>
                <p className="font-normal italic">(Kí, ghi rõ họ tên và đóng dấu)</p>
            </div>
            <div>
                <p>Giáo viên chủ nhiệm</p>
                <p className="font-normal italic">(Kí và ghi rõ họ tên)</p>
                <div className="pt-24 font-bold">{teacher}</div>
            </div>
         </div>
      </div>

    </div>
  );
};

export default GradePage;