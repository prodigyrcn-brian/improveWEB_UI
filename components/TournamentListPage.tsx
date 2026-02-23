import React, { useState } from 'react';

interface TournamentListPageProps {
  onBack: () => void;
  onLogout: () => void;
  onNavigateToDetail: () => void;
}

const TournamentListPage: React.FC<TournamentListPageProps> = ({ onBack, onLogout, onNavigateToDetail }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 대회 데이터 예시
  const tournaments = [
    {
      id: 1,
      title: "간시미 장수 프로젝트",
      date: "2026-04-01",
      location: "울산CC",
      region: "경상남도",
      applicants: 8,
      status: "모집중",
      isPrimary: true
    },
    {
      id: 2,
      title: "테스트 대회",
      date: "2026-02-28",
      location: "클럽 훅 금강",
      region: "충북",
      applicants: 0,
      status: "모집중",
      isPrimary: false
    },
    {
      id: 3,
      title: "qwer",
      date: "2026-02-19",
      location: "미지정",
      region: "-",
      applicants: 0,
      status: "종료",
      isPrimary: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* 상단 네비게이션 (통일감 유지) */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={onBack}>
            <span className="text-xl font-bold text-gray-900">⛳️ Just Golf</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-600">
            <span>o자몽o 님</span>
            <button className="px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-all text-gray-900">내 프로필</button>
            <button onClick={onLogout} className="px-3 py-1.5 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all text-red-500">로그아웃</button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-100 shadow-lg px-6 py-4 flex flex-col gap-4 animate-fade-in z-50">
             <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <span className="font-medium text-gray-900">o자몽o 님</span>
              <button className="text-sm text-gray-500 underline">내 정보 수정</button>
            </div>
            <button className="w-full py-3 text-left font-medium text-gray-700 hover:text-gray-900">
              내 프로필
            </button>
            <button 
              onClick={onLogout}
              className="w-full py-3 text-left font-medium text-red-600 hover:text-red-700"
            >
              로그아웃
            </button>
          </div>
        )}
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16">
        {/* 헤더 섹션 */}
        <div className="mb-12">
          <span className="text-green-600 font-bold text-sm tracking-widest uppercase">Tournaments</span>
          <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">대회 목록</h1>
          <p className="text-gray-500 text-lg">진행 중인 대회를 확인하고 바로 참가 신청하세요.</p>
        </div>

        {/* 대회 리스트 (카드 스타일) */}
        <div className="space-y-4">
          {tournaments.map((item) => (
            <div 
              key={item.id}
              className="bg-white p-6 md:p-8 rounded-[32px] shadow-sm border border-transparent hover:border-green-100 hover:shadow-md transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    item.status === "모집중" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-sm text-gray-400 font-medium">{item.date}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {item.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-500 text-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-300">📍</span> {item.location} ({item.region})
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-300">👤</span> 신청 {item.applicants}명
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={onNavigateToDetail}
                  className="px-6 py-3 rounded-2xl font-bold bg-gray-50 text-gray-600 hover:bg-gray-100 transition-all text-sm"
                >
                  상세 보기
                </button>
                {item.status === "모집중" && (
                  <button className="px-6 py-3 rounded-2xl font-bold bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-100 transition-all text-sm active:scale-[0.97]">
                    참가 신청
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TournamentListPage;