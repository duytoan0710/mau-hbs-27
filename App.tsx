
import React from 'react';
import CoverPage from './components/CoverPage';
import InfoPage from './components/InfoPage';
import GradePage from './components/GradePage';

// --- DEMO DATA ---
const studentInfo = {
  fullName: 'Nguyễn Văn A',
  gender: 'Nam',
  dob: '01/01/2013',
  pob: 'Hà Nội',
  ethnicity: 'Kinh',
  nationality: 'Việt Nam',
  address: 'Số 1, đường ABC, phường XYZ, quận Ba Đình, Hà Nội',
  fatherName: 'Nguyễn Văn B',
  motherName: 'Trần Thị C',
  guardianName: '',
};

const academicHistory = [
    { year: '2018 - 2019', grade: '1A1', school: 'Trường Tiểu học XYZ', studentId: 'HS079213000123', entryDate: '05/09/2018' },
    { year: '2019 - 2020', grade: '2A1', school: 'Trường Tiểu học XYZ', studentId: '', entryDate: '' },
    { year: '2020 - 2021', grade: '3A1', school: 'Trường Tiểu học XYZ', studentId: '', entryDate: '' },
    { year: '2021 - 2022', grade: '4A1', school: 'Trường Tiểu học XYZ', studentId: '', entryDate: '' },
    { year: '2022 - 2023', grade: '5A1', school: 'Trường Tiểu học XYZ', studentId: '', entryDate: '' },
    { year: '20...... - 20......', grade: '', school: '', studentId: '', entryDate: '' },
];

const gradeDetails = [
  // Grade 1
  {
    grade: 1, schoolYear: '2018 - 2019', school: 'Trường Tiểu học XYZ', class: '1A1', teacher: 'Nguyễn Thị D', date: '31/05/2019',
    subjects: [
      { name: 'Tiếng Việt', level: 'Hoàn thành tốt', score: '9', remark: 'Đọc to, rõ ràng, diễn cảm.' }, { name: 'Toán', level: 'Hoàn thành tốt', score: '10', remark: 'Nắm vững kiến thức, làm bài tốt.' },
      { name: 'Ngoại ngữ 1', level: 'Hoàn thành', score: '8', remark: '' }, { name: '....................', level: '', score: '', remark: '' },
      { name: 'Lịch sử và Địa lí', level: 'Hoàn thành', score: '', remark: '' }, { name: 'Khoa học', level: 'Hoàn thành', score: '', remark: '' },
      { name: 'Tin học và Công nghệ', level: 'Hoàn thành', score: '', remark: '' }, { name: 'Đạo đức', level: 'Tốt', score: null, remark: 'Ngoan, lễ phép với thầy cô.' },
      { name: 'Tự nhiên và Xã hội', level: 'Hoàn thành tốt', score: null, remark: 'Ham học hỏi, khám phá.' }, { name: 'Giáo dục thể chất', level: 'Đạt', score: null, remark: '' },
      { name: 'Nghệ thuật (Âm nhạc)', level: 'Đạt', score: null, remark: '' }, { name: 'Nghệ thuật (Mĩ thuật)', level: 'Đạt', score: null, remark: '' },
      { name: 'Hoạt động trải nghiệm', level: 'Tốt', score: null, remark: 'Tích cực tham gia các hoạt động.' }, { name: 'Tiếng dân tộc', level: '', score: null, remark: '' }
    ],
    qualities: [ { name: 'Yêu nước', level: 'Tốt' }, { name: 'Nhân ái', level: 'Tốt' }, { name: 'Chăm chỉ', level: 'Tốt' }, { name: 'Trung thực', level: 'Tốt' }, { name: 'Trách nhiệm', level: 'Tốt' } ],
    generalCompetencies: [ { name: 'Tự chủ và tự học', level: 'Tốt' }, { name: 'Giao tiếp và hợp tác', level: 'Tốt' }, { name: 'Giải quyết vấn đề và sáng tạo', level: 'Đạt' } ],
    specificCompetencies: [ { name: 'Ngôn ngữ', level: 'Tốt' }, { name: 'Tính toán', level: 'Tốt' }, { name: 'Khoa học', level: 'Đạt' }, { name: 'Công nghệ', level: 'Đạt' }, { name: 'Tin học', level: 'Đạt' }, { name: 'Thẩm mĩ', level: 'Đạt' }, { name: 'Thể chất', level: 'Đạt' } ],
    finalAssessment: 'Hoàn thành', awards: 'Học sinh Tiên tiến.', completionStatus: 'Được lên lớp 2.',
  },
  // Grade 2
  {
    grade: 2, schoolYear: '2019 - 2020', school: 'Trường Tiểu học XYZ', class: '2A1', teacher: 'Lê Thị E', date: '31/05/2020',
    subjects: [
      { name: 'Tiếng Việt', level: 'Hoàn thành tốt', score: '9', remark: 'Tiến bộ trong viết chữ và diễn đạt.' }, { name: 'Toán', level: 'Hoàn thành tốt', score: '9', remark: 'Tính toán nhanh, chính xác.' },
      { name: 'Ngoại ngữ 1', level: 'Hoàn thành', score: '8', remark: '' }, { name: '....................', level: '', score: '', remark: '' },
      { name: 'Lịch sử và Địa lí', level: 'Hoàn thành', score: '', remark: '' }, { name: 'Khoa học', level: 'Hoàn thành', score: '', remark: '' },
      { name: 'Tin học và Công nghệ', level: 'Hoàn thành', score: '', remark: '' }, { name: 'Đạo đức', level: 'Tốt', score: null, remark: 'Biết giúp đỡ bạn bè.' },
      { name: 'Tự nhiên và Xã hội', level: 'Hoàn thành tốt', score: null, remark: 'Tích cực phát biểu xây dựng bài.' }, { name: 'Giáo dục thể chất', level: 'Đạt', score: null, remark: '' },
      { name: 'Nghệ thuật (Âm nhạc)', level: 'Đạt', score: null, remark: '' }, { name: 'Nghệ thuật (Mĩ thuật)', level: 'Đạt', score: null, remark: '' },
      { name: 'Hoạt động trải nghiệm', level: 'Tốt', score: null, remark: 'Năng nổ, nhiệt tình.' }, { name: 'Tiếng dân tộc', level: '', score: null, remark: '' }
    ],
    qualities: [ { name: 'Yêu nước', level: 'Tốt' }, { name: 'Nhân ái', level: 'Tốt' }, { name: 'Chăm chỉ', level: 'Tốt' }, { name: 'Trung thực', level: 'Tốt' }, { name: 'Trách nhiệm', level: 'Tốt' } ],
    generalCompetencies: [ { name: 'Tự chủ và tự học', level: 'Tốt' }, { name: 'Giao tiếp và hợp tác', level: 'Tốt' }, { name: 'Giải quyết vấn đề và sáng tạo', level: 'Tốt' } ],
    specificCompetencies: [ { name: 'Ngôn ngữ', level: 'Tốt' }, { name: 'Tính toán', level: 'Tốt' }, { name: 'Khoa học', level: 'Tốt' }, { name: 'Công nghệ', level: 'Đạt' }, { name: 'Tin học', level: 'Đạt' }, { name: 'Thẩm mĩ', level: 'Đạt' }, { name: 'Thể chất', level: 'Đạt' } ],
    finalAssessment: 'Hoàn thành tốt', awards: 'Học sinh Giỏi.', completionStatus: 'Được lên lớp 3.',
  },
  // Grade 3
  {
    grade: 3, schoolYear: '2020 - 2021', school: 'Trường Tiểu học XYZ', class: '3A1', teacher: 'Trần Văn F', date: '31/05/2021',
    subjects: [
      { name: 'Tiếng Việt', level: 'Hoàn thành tốt', score: '9', remark: 'Viết văn có cảm xúc.' }, { name: 'Toán', level: 'Hoàn thành tốt', score: '10', remark: 'Giải được các bài toán khó.' },
      { name: 'Ngoại ngữ 1', level: 'Hoàn thành tốt', score: '9', remark: '' }, { name: '....................', level: '', score: '', remark: '' },
      { name: 'Lịch sử và Địa lí', level: 'Hoàn thành tốt', score: '', remark: '' }, { name: 'Khoa học', level: 'Hoàn thành tốt', score: '', remark: '' },
      { name: 'Tin học và Công nghệ', level: 'Hoàn thành', score: '', remark: '' }, { name: 'Đạo đức', level: 'Tốt', score: null, remark: 'Là tấm gương tốt cho các bạn.' },
      { name: 'Tự nhiên và Xã hội', level: 'Hoàn thành tốt', score: null, remark: 'Có nhiều câu hỏi sáng tạo.' }, { name: 'Giáo dục thể chất', level: 'Đạt', score: null, remark: '' },
      { name: 'Nghệ thuật (Âm nhạc)', level: 'Đạt', score: null, remark: '' }, { name: 'Nghệ thuật (Mĩ thuật)', level: 'Đạt', score: null, remark: '' },
      { name: 'Hoạt động trải nghiệm', level: 'Tốt', score: null, remark: 'Luôn hoàn thành tốt nhiệm vụ được giao.' }, { name: 'Tiếng dân tộc', level: '', score: null, remark: '' }
    ],
    qualities: [ { name: 'Yêu nước', level: 'Tốt' }, { name: 'Nhân ái', level: 'Tốt' }, { name: 'Chăm chỉ', level: 'Tốt' }, { name: 'Trung thực', level: 'Tốt' }, { name: 'Trách nhiệm', level: 'Tốt' } ],
    generalCompetencies: [ { name: 'Tự chủ và tự học', level: 'Tốt' }, { name: 'Giao tiếp và hợp tác', level: 'Tốt' }, { name: 'Giải quyết vấn đề và sáng tạo', level: 'Tốt' } ],
    specificCompetencies: [ { name: 'Ngôn ngữ', level: 'Tốt' }, { name: 'Tính toán', level: 'Tốt' }, { name: 'Khoa học', level: 'Tốt' }, { name: 'Công nghệ', level: 'Tốt' }, { name: 'Tin học', level: 'Tốt' }, { name: 'Thẩm mĩ', level: 'Đạt' }, { name: 'Thể chất', level: 'Đạt' } ],
    finalAssessment: 'Hoàn thành tốt', awards: 'Học sinh Giỏi.', completionStatus: 'Được lên lớp 4.',
  },
  // Grade 4
  {
    grade: 4, schoolYear: '2021 - 2022', school: 'Trường Tiểu học XYZ', class: '4A1', teacher: 'Phạm Thị G', date: '31/05/2022',
    subjects: [
      { name: 'Tiếng Việt', level: 'Hoàn thành tốt', score: '10', remark: 'Viết chữ đẹp, trình bày sạch sẽ.' }, { name: 'Toán', level: 'Hoàn thành tốt', score: '10', remark: 'Luôn tìm tòi các cách giải mới.' },
      { name: 'Ngoại ngữ 1', level: 'Hoàn thành tốt', score: '9', remark: '' }, { name: '....................', level: '', score: '', remark: '' },
      { name: 'Lịch sử và Địa lí', level: 'Hoàn thành tốt', score: '', remark: 'Nắm vững kiến thức lịch sử.' }, { name: 'Khoa học', level: 'Hoàn thành tốt', score: '', remark: 'Thích làm thí nghiệm.' },
      { name: 'Tin học và Công nghệ', level: 'Hoàn thành tốt', score: '', remark: '' }, { name: 'Đạo đức', level: 'Tốt', score: null, remark: 'Chấp hành tốt nội quy trường lớp.' },
      { name: 'Tự nhiên và Xã hội', level: 'Hoàn thành tốt', score: null, remark: '' }, { name: 'Giáo dục thể chất', level: 'Tốt', score: null, remark: '' },
      { name: 'Nghệ thuật (Âm nhạc)', level: 'Đạt', score: null, remark: '' }, { name: 'Nghệ thuật (Mĩ thuật)', level: 'Đạt', score: null, remark: '' },
      { name: 'Hoạt động trải nghiệm', level: 'Tốt', score: null, remark: 'Có khả năng lãnh đạo nhóm.' }, { name: 'Tiếng dân tộc', level: '', score: null, remark: '' }
    ],
    qualities: [ { name: 'Yêu nước', level: 'Tốt' }, { name: 'Nhân ái', level: 'Tốt' }, { name: 'Chăm chỉ', level: 'Tốt' }, { name: 'Trung thực', level: 'Tốt' }, { name: 'Trách nhiệm', level: 'Tốt' } ],
    generalCompetencies: [ { name: 'Tự chủ và tự học', level: 'Tốt' }, { name: 'Giao tiếp và hợp tác', level: 'Tốt' }, { name: 'Giải quyết vấn đề và sáng tạo', level: 'Tốt' } ],
    specificCompetencies: [ { name: 'Ngôn ngữ', level: 'Tốt' }, { name: 'Tính toán', level: 'Tốt' }, { name: 'Khoa học', level: 'Tốt' }, { name: 'Công nghệ', level: 'Tốt' }, { name: 'Tin học', level: 'Tốt' }, { name: 'Thẩm mĩ', level: 'Đạt' }, { name: 'Thể chất', level: 'Tốt' } ],
    finalAssessment: 'Hoàn thành xuất sắc', awards: 'Học sinh Xuất sắc.', completionStatus: 'Được lên lớp 5.',
  },
  // Grade 5
  {
    grade: 5, schoolYear: '2022 - 2023', school: 'Trường Tiểu học XYZ', class: '5A1', teacher: 'Hoàng Văn H', date: '31/05/2023',
    subjects: [
      { name: 'Tiếng Việt', level: 'Hoàn thành tốt', score: '10', remark: '' }, { name: 'Toán', level: 'Hoàn thành tốt', score: '10', remark: '' },
      { name: 'Ngoại ngữ 1', level: 'Hoàn thành tốt', score: '10', remark: '' }, { name: '....................', level: '', score: '', remark: '' },
      { name: 'Lịch sử và Địa lí', level: 'Hoàn thành tốt', score: '', remark: '' }, { name: 'Khoa học', level: 'Hoàn thành tốt', score: '', remark: '' },
      { name: 'Tin học và Công nghệ', level: 'Hoàn thành tốt', score: '', remark: '' }, { name: 'Đạo đức', level: 'Tốt', score: null, remark: '' },
      { name: 'Tự nhiên và Xã hội', level: 'Hoàn thành tốt', score: null, remark: '' }, { name: 'Giáo dục thể chất', level: 'Tốt', score: null, remark: '' },
      { name: 'Nghệ thuật (Âm nhạc)', level: 'Đạt', score: null, remark: '' }, { name: 'Nghệ thuật (Mĩ thuật)', level: 'Đạt', score: null, remark: '' },
      { name: 'Hoạt động trải nghiệm', level: 'Tốt', score: null, remark: '' }, { name: 'Tiếng dân tộc', level: '', score: null, remark: '' }
    ],
    qualities: [ { name: 'Yêu nước', level: 'Tốt' }, { name: 'Nhân ái', level: 'Tốt' }, { name: 'Chăm chỉ', level: 'Tốt' }, { name: 'Trung thực', level: 'Tốt' }, { name: 'Trách nhiệm', level: 'Tốt' } ],
    generalCompetencies: [ { name: 'Tự chủ và tự học', level: 'Tốt' }, { name: 'Giao tiếp và hợp tác', level: 'Tốt' }, { name: 'Giải quyết vấn đề và sáng tạo', 'level': 'Tốt' } ],
    specificCompetencies: [ { name: 'Ngôn ngữ', level: 'Tốt' }, { name: 'Tính toán', level: 'Tốt' }, { name: 'Khoa học', level: 'Tốt' }, { name: 'Công nghệ', level: 'Tốt' }, { name: 'Tin học', level: 'Tốt' }, { name: 'Thẩm mĩ', level: 'Tốt' }, { name: 'Thể chất', level: 'Tốt' } ],
    finalAssessment: 'Hoàn thành xuất sắc', awards: 'Học sinh Xuất sắc.', completionStatus: 'Hoàn thành chương trình tiểu học.',
  },
];


const App: React.FC = () => {
  return (
    <main className="bg-gray-300">
      <div className="p-4 sm:p-8 flex flex-col items-center gap-8">
        <CoverPage />
        <InfoPage 
          pageNumber={2}
          studentInfo={studentInfo}
          academicHistory={academicHistory}
        />
        {gradeDetails.map((gradeData, index) => (
          <GradePage 
            key={gradeData.grade} 
            gradeData={gradeData} 
            pageNumber={index + 3} 
          />
        ))}
      </div>
    </main>
  );
};

export default App;
