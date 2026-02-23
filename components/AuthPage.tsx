import React, { useState } from 'react';

interface AuthPageProps {
  onLogin: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would validate credentials here
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-6">
      <div className="max-w-md w-full mx-auto bg-white rounded-3xl shadow-sm p-10">
        
        {/* 로고 영역 */}
        <div className="flex items-center justify-center mb-10">
          <span className="text-2xl font-bold tracking-tight text-gray-900">⛳️ Just Golf</span>
        </div>

        {/* 탭 전환 (토스 스타일) */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${isLogin ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
          >
            로그인
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${!isLogin ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
          >
            회원가입
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-8 whitespace-pre-line">
          {isLogin ? '반가워요!\n다시 오셨네요' : '처음이신가요?\n함께 시작해봐요'}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              placeholder="이메일 주소"
              className="w-full px-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500 focus:bg-white transition-all outline-none text-gray-900"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="비밀번호"
              className="w-full px-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500 focus:bg-white transition-all outline-none text-gray-900"
            />
          </div>
          {!isLogin && (
            <div className="animate-fade-in">
              <input
                type="text"
                placeholder="닉네임"
                className="w-full px-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500 focus:bg-white transition-all outline-none text-gray-900"
              />
            </div>
          )}

          <button className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl hover:bg-green-700 transition-colors mt-4">
            {isLogin ? '로그인' : '회원가입 완료'}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-400">또는</span></div>
        </div>

        {/* 카카오 로그인 (깔끔한 버전) */}
        <button 
          onClick={() => onLogin()}
          className="w-full bg-[#FEE500] text-gray-900 font-medium py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 3.134-9 7 0 2.44 1.62 4.58 4.09 5.82l-.93 3.42c-.04.16.06.32.22.32.08 0 .15-.03.21-.09l4-2.65c.46.06.94.1 1.41.1 4.97 0 9-3.134 9-7s-4.03-7-9-7z"/></svg>
          카카오로 시작하기
        </button>
      </div>
    </div>
  );
};

export default AuthPage;