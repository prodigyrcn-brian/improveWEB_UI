import React, { useRef, useState, useEffect } from 'react';

interface TournamentDetailPageProps {
  onBack: () => void;
  onLogout: () => void;
  onEdit: () => void;
}

const TournamentDetailPage: React.FC<TournamentDetailPageProps> = ({ onBack, onLogout, onEdit }) => {
  const [activeTab, setActiveTab] = useState('applicants');
  const [isSheetOpen, setIsSheetOpen] = useState(false); // 바텀시트 상태 (상위로 올림)

  // 각 섹션을 가리키는 이름표(Ref)
  const sectionRefs = {
    applicants: useRef<HTMLElement>(null),
    rounds: useRef<HTMLElement>(null),
    prizes: useRef<HTMLElement>(null),
    groups: useRef<HTMLElement>(null),
  };

  // 탭 클릭 시 해당 위치로 이동
  const scrollToSection = (id: keyof typeof sectionRefs) => {
    setActiveTab(id);
    const offset = 120;
    const element = sectionRefs[id].current;
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const tabs = [
    { id: 'applicants', label: '참가자 목록' },
    { id: 'rounds', label: '라운드 현황' },
    { id: 'prizes', label: '경품 현황' },
    { id: 'groups', label: '조편성' },
  ];

  // 샘플 데이터
  const roundData = {
    title: "[사후] 골프존파크에서 울산cc",
    participants: [
      { name: 'o자몽o', status: '신청', meal: '미정', stay: '참여' },
      { name: '관심있어요(카)', status: '신청', meal: '미정', stay: '참여' }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F2F4F7] font-sans text-[#333D4B] pb-20">
      {/* 1. 상단 헤더 섹션 */}
      <header className="bg-white px-6 pt-12 pb-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">모집중</span>
            <span className="text-gray-400 text-xs font-medium">참가자 현황 확인</span>
          </div>
          <h1 className="text-2xl font-bold text-[#191F28] mb-1">간시미 장수 프로젝트</h1>
          <p className="text-gray-500 text-sm font-medium">2026-04-01</p>
        </div>
      </header>

      {/* 2. 네모난 이쁜 탭 메뉴 */}
      <nav className="sticky top-0 bg-white border-b border-gray-100 z-50">
        <div className="max-w-3xl mx-auto flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id as keyof typeof sectionRefs)}
              className={`flex-1 py-4 text-sm font-bold transition-all relative ${
                activeTab === tab.id ? 'text-green-600' : 'text-gray-400'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-green-600 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-5 py-8 space-y-6">
        
        {/* 3. 참가자 목록 섹션 (아코디언 통합) */}
        <section ref={sectionRefs.applicants} className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 pb-2 bg-white">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#191F28]">참가자 목록</h2>
                <p className="text-[13px] text-gray-400 mt-1 font-medium">참가 신청 상세 현황</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-[#191F28]">120명</p>
                <p className="text-[11px] text-green-600 font-bold">확정 40 · 신청 75 · 대기 5</p>
              </div>
            </div>
            <div className="space-y-4 mb-4">
              <div className="relative group">
                <input type="text" placeholder="참가자 닉네임 검색" className="w-full bg-[#F2F4F7] border-none rounded-2xl py-3.5 px-5 pl-11 text-sm outline-none focus:ring-2 focus:ring-green-500 transition-all" />
                <span className="absolute left-4 top-[14px] text-gray-400 text-lg">🔍</span>
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                {['전체', '확정', '신청', '대기'].map((filter) => (
                  <button key={filter} className={`px-5 py-2.5 rounded-xl text-[13px] font-bold whitespace-nowrap transition-all ${filter === '전체' ? 'bg-[#191F28] text-white' : 'bg-white border border-gray-100 text-gray-500'}`}>{filter}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-[#F9FAFB] max-h-[500px] overflow-y-auto">
            {[
              { id: 1, name: 'o자몽o 나', type: '회원', status: '신청', meal: '서양식 조식', activity: '대회 후 저녁 식사', carpool: '0석', location: '미정/미정', note: '-', memo: '-', date: '2026. 02. 14. 00:27' },
              { id: 2, name: '관심있어요(카)', type: '회원', status: '신청', meal: '황태해장국', activity: '대회 후 저녁 식사, 반성 스크린', carpool: '제공가능', location: '안산/상록구', note: '-', memo: '고기사주기 쿠폰증정', date: '2026. 02. 18. 01:19' }
            ].map((user, i) => {
              const [isOpen, setIsOpen] = useState(false);
              return (
                <div key={i} className="mb-2 bg-white border-b border-gray-100 last:mb-0">
                  <div onClick={() => setIsOpen(!isOpen)} className="p-5 flex justify-between items-center cursor-pointer active:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <span className="text-[12px] font-bold text-gray-300 w-5">{i + 1}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[16px] text-[#191F28]">{user.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${user.status === '신청' ? 'bg-blue-50 text-blue-500' : 'bg-orange-50 text-orange-500'}`}>{user.status}</span>
                        </div>
                        <p className="text-[11px] text-gray-400 font-medium mt-0.5">{user.type} · {user.date}</p>
                      </div>
                    </div>
                    <svg className={`w-5 h-5 text-gray-300 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                  {isOpen && (
                    <div className="px-5 pb-6 pt-1 animate-fade-in">
                      <div className="grid grid-cols-2 gap-3 bg-[#F9FAFB] rounded-2xl p-5 border border-gray-50 text-[13px]">
                        <div><p className="text-[10px] font-bold text-gray-400">🍴 식사</p><p className="font-semibold">{user.meal}</p></div>
                        <div><p className="text-[10px] font-bold text-gray-400">⛳️ 활동</p><p className="font-semibold">{user.activity}</p></div>
                        <div><p className="text-[10px] font-bold text-gray-400">🚗 카풀/출발</p><p className="font-semibold">{user.carpool} | {user.location}</p></div>
                        <div><p className="text-[10px] font-bold text-gray-400">📝 메모</p><p className={`font-bold ${user.memo !== '-' ? 'text-red-500' : ''}`}>{user.memo}</p></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

       {/* 4. 라운드 현황 섹션 (모바일 와이드 버튼 반영) */}
<section ref={sectionRefs.rounds} className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-[#191F28]">사전/사후 라운드 참가자 현황</h2>
    <p className="text-[13px] text-gray-400 mt-1 font-medium">라운드별 상세 명단을 확인하세요.</p>
  </div>

  <div className="space-y-4">
    {/* 라운드 카드 */}
    <div className="bg-[#F9FAFB] rounded-2xl p-5 border border-gray-50 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
      <div className="flex-1">
        <h3 className="text-[14px] font-bold text-[#333D4B] leading-tight mb-1 flex items-center gap-2">
          <span className="text-green-600 text-[10px]">●</span>
          {roundData.title}
        </h3>
        <p className="text-[12px] text-gray-400 font-medium">총 {roundData.participants.length}명 참여 중</p>
      </div>

      {/* 모바일/태블릿 전용: 가로로 긴 와이드 버튼 (md 미만 노출) */}
      <button 
        onClick={() => setIsSheetOpen(true)}
        className="block md:hidden w-full bg-white text-gray-900 border border-gray-200 py-3.5 rounded-xl text-[13px] font-bold shadow-sm active:scale-[0.98] transition-all"
      >
        참가자 명단 확인하기
      </button>
    </div>

    {/* [PC 버전] 기존처럼 테이블로 노출 (md 이상 노출) */}
    <div className="hidden md:block bg-white rounded-2xl border border-gray-100 overflow-hidden mt-4">
      <table className="w-full text-center border-collapse">
        <thead className="bg-[#F9FAFB] border-b border-gray-50">
          <tr>
            <th className="px-5 py-3 text-[11px] font-bold text-gray-400">닉네임</th>
            <th className="px-5 py-3 text-[11px] font-bold text-gray-400">상태</th>
            <th className="px-5 py-3 text-[11px] font-bold text-gray-400">식사</th>
            <th className="px-5 py-3 text-[11px] font-bold text-gray-400">숙박</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {roundData.participants.map((entry, idx) => (
            <tr key={idx} className="hover:bg-gray-50 transition-colors">
              <td className="px-5 py-4 text-[13px] font-bold text-[#333D4B]">{entry.name}</td>
              <td className="px-5 py-4">
                <span className="text-[10px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded font-bold">{entry.status}</span>
              </td>
              <td className="px-5 py-4 text-[13px] text-gray-500">{entry.meal}</td>
              <td className="px-5 py-4 text-[13px] text-green-600 font-bold">{entry.stay}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</section>

        {/* 5. 경품 지원 현황 */}
        <section ref={sectionRefs.prizes} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-5 text-[#191F28]">경품 지원 현황</h2>
          <div className="bg-[#F9FAFB] p-5 rounded-2xl border border-gray-50">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-[#191F28]">o자몽o</span>
              <span className="text-[11px] text-gray-400">2026. 2. 12.</span>
            </div>
            <p className="text-green-600 font-bold text-sm mb-1.5">한우투뿔에 관심있어요</p>
            <p className="text-xs text-gray-500 leading-relaxed">일단 관심있어요 고기사주기 쿠폰증정</p>
          </div>
        </section>

        {/* 6. 조편성 섹션 */}
        <section ref={sectionRefs.groups} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
          <h2 className="text-lg font-bold mb-5 text-[#191F28]">조편성</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-gray-100 py-4 rounded-2xl font-bold text-gray-600">조편성 보기</button>
            <button className="bg-green-600 py-4 rounded-2xl font-bold text-white shadow-md shadow-green-100">라이브 조편성</button>
          </div>
        </section>

     {/* 7. 반응형 플로팅 액션 바 (모바일 대회 목록 버튼 복구 버전) */}
<div className="fixed bottom-6 left-0 right-0 md:left-auto md:right-10 md:bottom-10 z-[100] flex flex-col items-center md:items-end gap-3 px-6 md:px-0 font-sans">
  
  <div className="flex items-center gap-2 w-full md:w-auto justify-center md:justify-end">
    
    {/* 대회 목록 버튼 (모바일에서도 보이도록 hidden 해제 및 디자인 최적화) */}
    <button 
      onClick={onBack}
      className="flex items-center justify-center bg-white/90 backdrop-blur-xl text-gray-500 w-[50px] h-[50px] md:w-auto md:h-auto md:px-5 md:py-2.5 rounded-full md:rounded-xl shadow-lg border border-gray-100 hover:text-gray-900 transition-all active:scale-95"
    >
      <span className="text-lg md:text-[13px] md:font-bold">🏠</span>
      <span className="hidden md:inline ml-2 text-[13px] font-bold">대회 목록</span>
    </button>

    {/* 메인 버튼: 참가 정보 수정 */}
    <button 
      onClick={onEdit}
      className="flex-1 md:flex-none flex items-center justify-center gap-2.5 bg-[#191F28]/95 backdrop-blur-xl text-white px-6 py-4 md:px-7 md:py-4 rounded-full md:rounded-[22px] shadow-[0_10px_30px_rgba(0,0,0,0.15)] border border-white/10 active:scale-95 transition-all md:hover:bg-[#2D3644] md:hover:-translate-y-1 group"
    >
      {/* 토스 스타일 포인트 아이콘 */}
      <div className="w-5 h-5 md:w-6 md:h-6 flex items-center justify-center bg-blue-500 rounded-full shadow-inner">
        <svg className="w-3 h-3 md:w-3.5 md:h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
        </svg>
      </div>
      
      <span className="text-[14px] md:text-[15px] font-bold tracking-tight whitespace-nowrap">
        참가 정보 수정
      </span>
    </button>
  </div>
</div>
      </main>

      {/* 바텀시트 UI (포털 없이 단순 렌더링) */}
      {isSheetOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsSheetOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[32px] p-8 animate-slide-up max-h-[80vh] overflow-y-auto">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
            <h3 className="text-lg font-bold mb-6 text-[#191F28]">{roundData.title}</h3>
            <div className="space-y-4">
              {roundData.participants.map((entry, idx) => (
                <div key={idx} className="bg-[#F9FAFB] p-5 rounded-2xl flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2"><span className="font-bold text-[15px]">{entry.name}</span><span className="text-[10px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded font-bold">{entry.status}</span></div>
                    <p className="text-[11px] text-gray-400 mt-1">식사: {entry.meal}</p>
                  </div>
                  <div className="text-right"><p className="text-[10px] text-gray-400 font-bold mb-1">숙박</p><p className="text-[13px] text-green-600 font-bold">{entry.stay}</p></div>
                </div>
              ))}
            </div>
            <button onClick={() => setIsSheetOpen(false)} className="w-full bg-[#191F28] text-white py-4 rounded-2xl font-bold mt-8">닫기</button>
          </div>
        </div>
      )}
      
      {/* 바텀시트 애니메이션용 스타일 */}
      <style>{`
        @keyframes slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default TournamentDetailPage;