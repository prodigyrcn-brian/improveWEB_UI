import React, { useState } from 'react';

interface StartPageProps {
  onLogout: () => void;
  onNavigateToTournaments: () => void;
}

const StartPage: React.FC<StartPageProps> = ({ onLogout, onNavigateToTournaments }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menus = [
    {
      title: "대회 바로가기",
      desc: "대회 등록을 확인하고\n신청하세요.",
      buttonText: "대회 목록 보기",
      primary: true,
      onClick: onNavigateToTournaments
    },
    {
      title: "제주달콧 바로가기",
      desc: "준비 중인 페이지입니다.\n기다려 주세요.",
      buttonText: "페이지 열기",
      primary: false,
      onClick: () => {}
    },
    {
      title: "게시판 바로가기",
      desc: "피드백 요청, 버그 신고,\n제안을 남겨주세요.",
      buttonText: "게시판 이동",
      primary: false,
      onClick: () => {}
    },
    {
      title: "관리자 도움말",
      desc: "운영 설명서를 확인하고\n도움을 받으세요.",
      buttonText: "도움말 열기",
      primary: false,
      onClick: () => {}
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* 상단 네비게이션 */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">⛳️ Just Golf</span>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-600">
            <span>o자몽o 님</span>
            <button className="px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-all text-gray-900">내 프로필</button>
            <button 
              onClick={onLogout}
              className="px-3 py-1.5 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all"
            >
              로그아웃
            </button>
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

      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* 헤더 섹션 */}
        <div className="mb-12">
          <span className="text-green-600 font-bold text-sm tracking-widest uppercase">Quick Start</span>
          <h1 className="text-4xl font-bold text-gray-900 mt-2 mb-4">바로가기</h1>
          <p className="text-gray-500 text-lg">필요한 메뉴로 빠르게 이동하여 업무를 시작하세요.</p>
        </div>

        {/* 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menus.map((menu, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-[32px] border border-transparent shadow-sm hover:shadow-xl hover:border-green-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{menu.title}</h3>
                <p className="text-gray-500 leading-relaxed whitespace-pre-line mb-8">
                  {menu.desc}
                </p>
              </div>
              <button 
                onClick={menu.onClick}
                className={`w-full py-3.5 rounded-2xl font-bold transition-all active:scale-[0.97] ${
                  menu.primary 
                    ? 'bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-100' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {menu.buttonText}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StartPage;