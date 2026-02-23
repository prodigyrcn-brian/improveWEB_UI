import React, { useState } from 'react';
import AuthPage from './components/AuthPage';
import StartPage from './components/StartPage';
import TournamentListPage from './components/TournamentListPage';
import TournamentDetailPage from './components/TournamentDetailPage';
import TournamentEditPage from './components/TournamentEditPage';
import { ViewState } from './types';

const App = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.AUTH);

  const handleLogin = () => {
    setViewState(ViewState.DASHBOARD);
  };

  const handleLogout = () => {
    setViewState(ViewState.AUTH);
  };

  const handleNavigateToTournaments = () => {
    setViewState(ViewState.TOURNAMENT_LIST);
  };

  const handleBackToDashboard = () => {
    setViewState(ViewState.DASHBOARD);
  };

  const handleNavigateToTournamentDetail = () => {
    setViewState(ViewState.TOURNAMENT_DETAIL);
  };

  const handleBackToTournamentList = () => {
    setViewState(ViewState.TOURNAMENT_LIST);
  };

  const handleNavigateToTournamentEdit = () => {
    setViewState(ViewState.TOURNAMENT_EDIT);
  };

  const handleBackToTournamentDetail = () => {
    setViewState(ViewState.TOURNAMENT_DETAIL);
  };

  return (
    <>
      {viewState === ViewState.AUTH && <AuthPage onLogin={handleLogin} />}
      {viewState === ViewState.DASHBOARD && (
        <StartPage 
          onLogout={handleLogout} 
          onNavigateToTournaments={handleNavigateToTournaments} 
        />
      )}
      {viewState === ViewState.TOURNAMENT_LIST && (
        <TournamentListPage 
          onBack={handleBackToDashboard} 
          onLogout={handleLogout} 
          onNavigateToDetail={handleNavigateToTournamentDetail}
        />
      )}
      {viewState === ViewState.TOURNAMENT_DETAIL && (
        <TournamentDetailPage
          onBack={handleBackToTournamentList}
          onLogout={handleLogout}
          onEdit={handleNavigateToTournamentEdit}
        />
      )}
      {viewState === ViewState.TOURNAMENT_EDIT && (
        <TournamentEditPage
          onBack={handleBackToTournamentDetail}
          onComplete={handleBackToTournamentDetail}
        />
      )}
    </>
  );
};

export default App;