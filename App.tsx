
import React, { useState, useCallback } from 'react';
// Added TrendingUp to the lucide-react imports
import { Search, Info, AlertCircle, Loader2, BarChart3, Building2, Calendar, Wallet, TrendingUp } from 'lucide-react';
import { fetchFiiData } from './services/brapiService';
import { BrapiResult } from './types';
import StatCard from './components/StatCard';

const App: React.FC = () => {
  const [ticker, setTicker] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BrapiResult | null>(null);

  const handleSearch = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!ticker) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await fetchFiiData(ticker);
      if (data.results && data.results.length > 0) {
        setResult(data.results[0]);
      } else {
        setError('Ticker não encontrado ou sem dados disponíveis.');
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao buscar dados do fundo.');
    } finally {
      setIsLoading(false);
    }
  }, [ticker]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-xl tracking-tight text-slate-800">FII Explorer <span className="text-emerald-600">BR</span></h1>
          </div>
          <div className="hidden sm:block text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1.5 rounded-full uppercase tracking-widest">
            Dados via BRAPI
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-12">
        {/* Search Section */}
        <section className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4 sm:text-4xl">
            Cotações de Fundos Imobiliários
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto mb-8">
            Acompanhe o mercado em tempo real. Digite o ticker do seu FII preferido.
          </p>

          <form onSubmit={handleSearch} className="relative max-w-lg mx-auto">
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              placeholder="Ex: HGLG11"
              className="w-full pl-12 pr-32 py-4 bg-white border-2 border-slate-200 rounded-2xl shadow-xl shadow-emerald-900/5 focus:border-emerald-500 focus:outline-none transition-all text-lg font-medium"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
            <button
              disabled={isLoading}
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-6 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Pesquisar'}
            </button>
          </form>
        </section>

        {/* Error State */}
        {error && (
          <div className="max-w-lg mx-auto bg-rose-50 border border-rose-200 p-4 rounded-xl flex items-center gap-3 text-rose-700 mb-8 animate-in fade-in slide-in-from-top-2 duration-300">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="font-medium text-sm">{error}</p>
          </div>
        )}

        {/* Results Section */}
        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Main Info Card */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-50 rounded-full -mr-24 -mt-24 opacity-50"></div>
                
                <div className="flex items-start justify-between mb-8 relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 rounded-2xl border border-slate-100 flex items-center justify-center bg-white overflow-hidden shadow-sm">
                      {result.logourl ? (
                        <img src={result.logourl} alt={result.symbol} className="w-14 h-14 object-contain" />
                      ) : (
                        <Building2 className="w-10 h-10 text-slate-300" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-3xl font-black text-slate-900 leading-none">{result.symbol}</h2>
                        <span className="text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-500 rounded uppercase tracking-wider">{result.currency}</span>
                      </div>
                      <p className="text-slate-500 font-medium text-lg">{result.longName}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                  <StatCard 
                    label="Preço Atual" 
                    value={result.regularMarketPrice} 
                    trend={result.regularMarketChangePercent}
                    isCurrency
                  />
                  <StatCard 
                    label="Máxima Dia" 
                    value={result.regularMarketDayHigh} 
                    isCurrency
                  />
                  <StatCard 
                    label="Mínima Dia" 
                    value={result.regularMarketDayLow} 
                    isCurrency
                  />
                  <StatCard 
                    label="Volume" 
                    value={result.regularMarketVolume.toLocaleString('pt-BR')} 
                  />
                </div>
              </div>

              {/* Detail List Card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-emerald-600" />
                  Indicadores de Mercado
                </h3>
                <div className="grid sm:grid-cols-2 gap-y-6 gap-x-12">
                  <div className="flex items-center justify-between py-3 border-b border-slate-50">
                    <div className="flex items-center gap-3">
                      <Wallet className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600 font-medium">Market Cap</span>
                    </div>
                    <span className="font-bold text-slate-900">R$ {(result.marketCap / 1e9).toFixed(2)}B</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-50">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600 font-medium">Variação Bruta</span>
                    </div>
                    <span className={`font-bold ${result.regularMarketChange >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      R$ {result.regularMarketChange > 0 ? '+' : ''}{result.regularMarketChange.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-50">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600 font-medium">Última Atualização</span>
                    </div>
                    <span className="font-bold text-slate-900">{new Date(result.regularMarketTime).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-slate-50">
                    <div className="flex items-center gap-3">
                      <Info className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-600 font-medium">Ticker Oficial</span>
                    </div>
                    <span className="font-bold text-slate-900">{result.symbol}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar / Additional Context */}
            <div className="space-y-6">
              <div className="bg-emerald-600 text-white p-8 rounded-3xl shadow-xl shadow-emerald-900/10 relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full -mb-16 -mr-16"></div>
                <h3 className="font-bold text-xl mb-4 leading-tight">Mantenha-se informado</h3>
                <p className="text-emerald-100 text-sm mb-6 leading-relaxed">
                  Os dados apresentados são obtidos diretamente da API BRAPI e refletem as cotações oficiais da B3.
                </p>
                <div className="bg-emerald-500/30 p-4 rounded-2xl backdrop-blur-sm border border-emerald-400/20">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-70">Hora Local do Mercado</p>
                  <p className="text-lg font-mono font-bold">
                    {new Date(result.regularMarketTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>

              <div className="bg-slate-100 border border-slate-200 p-6 rounded-3xl">
                <h4 className="font-bold text-slate-700 mb-2 text-sm uppercase tracking-wide">Aviso Legal</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Esta ferramenta é meramente informativa. Cotações podem apresentar atrasos. Invista com consciência.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* Empty State */}
        {!result && !isLoading && !error && (
          <div className="flex flex-col items-center justify-center py-20 opacity-20">
            <Building2 className="w-24 h-24 mb-4 text-slate-400" />
            <p className="font-bold text-xl text-slate-400">Pesquise por um ticker para começar</p>
          </div>
        )}

        {/* Loading Spinner only (when searching for first time) */}
        {isLoading && !result && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 animate-in fade-in duration-300">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-slate-200 border-t-emerald-600 rounded-full animate-spin"></div>
              <Building2 className="w-6 h-6 text-emerald-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <p className="font-medium text-slate-400">Acessando mercado...</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
