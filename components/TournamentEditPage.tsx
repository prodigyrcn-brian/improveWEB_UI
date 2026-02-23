import React from 'react';

interface TournamentEditPageProps {
  onBack: () => void;
  onComplete: () => void;
}

const TournamentEditPage: React.FC<TournamentEditPageProps> = ({ onBack, onComplete }) => {
  return (
    <div className="min-h-screen bg-[#F2F4F7] font-sans text-[#333D4B] pb-32">
      {/* 1. 상단 네비게이션 */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-5 h-14 flex items-center justify-between z-50">
        <button onClick={onBack} className="text-gray-400 p-2">✕</button>
        <span className="font-bold text-[16px]">참가 정보 수정</span>
        <div className="w-10"></div> {/* 벨런스용 공간 */}
      </nav>

      <main className="max-w-2xl mx-auto px-5 py-8 space-y-6">
        {/* 2. 대회 요약 카드 (상단 정보 유지) */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">모집중</span>
          <h2 className="text-xl font-bold mt-2 text-[#191F28]">간시미 장수 프로젝트</h2>
          <p className="text-gray-400 text-xs mt-1 font-medium">대회 날짜: 2026-04-01</p>
        </section>

        {/* 3. 기본 참가 정보 입력 (참가 신청 섹션) */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-5">
          <h3 className="text-lg font-bold mb-2">기본 참가 정보</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-gray-400 ml-1">닉네임 (프로필)</label>
              <input type="text" value="o자붕o" disabled className="w-full bg-gray-50 border-none rounded-2xl py-4 px-5 text-gray-400 mt-1 cursor-not-allowed" />
              <p className="text-[10px] text-gray-400 mt-2 ml-1">닉네임 변경은 프로필 페이지에서 가능합니다.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-gray-400 ml-1">참가 상태</label>
                <select className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-4 text-sm font-bold mt-1 outline-none">
                  <option>신청</option>
                  <option>확정</option>
                  <option>대기</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-gray-400 ml-1">여성/남성</label>
                <select className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-4 text-sm font-bold mt-1 outline-none">
                  <option>선택</option>
                  <option>여성</option>
                  <option>남성</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-400 ml-1">카풀 정보</label>
              <select className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-4 text-sm font-bold mt-1 outline-none">
                <option>제공 가능</option>
                <option>요청</option>
                <option>직접 이동</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-gray-400 ml-1">이동 수단</label>
                <input type="text" placeholder="예: 자차" className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-5 text-sm font-bold mt-1 outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-gray-400 ml-1">출발지</label>
                <input type="text" placeholder="예: 안산 상록구" className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-5 text-sm font-bold mt-1 outline-none" />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-400 ml-1">추가 비고 (메모)</label>
              <textarea rows={3} placeholder="추가로 전달하실 내용을 입력해주세요" className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-5 text-sm font-bold mt-1 outline-none resize-none"></textarea>
            </div>
          </div>
        </section>

        {/* 4. 식사 및 라운드 섹션 (사전/사후 라운드) */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-5">
          <h3 className="text-lg font-bold mb-2">식사 및 라운드 신청</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-gray-400 ml-1">조식 메뉴 선택</label>
              <select className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-4 text-sm font-bold mt-1 outline-none">
                <option>서양식 조식</option>
                <option>황태해장국</option>
                <option>선택 안 함</option>
              </select>
            </div>

            <div className="p-4 bg-[#F9FAFB] rounded-2xl border border-gray-50">
              <p className="text-xs font-bold text-gray-600 mb-3 underline">사전/사후 라운드 (울산cc)</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">숙박 참여 여부</span>
                <input type="checkbox" className="w-6 h-6 rounded-lg accent-green-600" />
              </div>
              <p className="text-[10px] text-gray-400 mt-2 tracking-tighter">라운드 참여 시 숙박 여부를 체크해 주세요.</p>
            </div>
          </div>
        </section>

        {/* 5. 경품 지원 현황 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-5 text-[#191F28]">경품 지원 등록</h3>
          <div className="space-y-4">
            <input type="text" placeholder="경품명 (예: 한우투뿔 세트)" className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none" />
            <input type="text" placeholder="비고 (예: 고기사주기 쿠폰)" className="w-full bg-[#F9FAFB] border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none" />
            <button className="w-full bg-gray-100 text-gray-600 py-3.5 rounded-2xl font-bold text-sm hover:bg-gray-200">경품 등록하기</button>
          </div>
        </section>
      </main>

      {/* 6. 하단 고정 액션 버튼 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 p-5 z-50">
        <div className="max-w-2xl mx-auto flex gap-3">
          <button onClick={onBack} className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-[22px] font-bold text-[16px]">취소</button>
          <button onClick={onComplete} className="flex-[2] bg-[#191F28] text-white py-4 rounded-[22px] font-bold text-[16px] shadow-lg shadow-gray-200 active:scale-95 transition-all">수정 완료하기</button>
        </div>
      </div>
    </div>
  );
};

export default TournamentEditPage;