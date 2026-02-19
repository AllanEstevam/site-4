import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { 
  Wallet, BookOpen, Settings, LogOut, 
  Cpu, TrendingUp, ArrowUpCircle, ArrowDownCircle, Smartphone
} from "lucide-react";

const fontElite = { fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', letterSpacing: '-0.02em' };

const Dashboard = () => {
  const [iaAtiva, setIaAtiva] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState("dashboard");

  const ativos = [
    { nome: "NVIDIA Corp.", ticker: "NVDA", qtd: "15.0", valor: "R$ 3.840", total: "R$ 57.600,00" },
    { nome: "Tesla Inc.", ticker: "TSLA", qtd: "20.0", valor: "R$ 1.050", total: "R$ 21.000,00" },
    { nome: "Apple Inc.", ticker: "AAPL", qtd: "35.0", valor: "R$ 980", total: "R$ 34.300,00" },
    { nome: "Bitcoin", ticker: "BTC", qtd: "0.042", valor: "R$ 225.410", total: "R$ 9.467,22" },
    { nome: "Ethereum", ticker: "ETH", qtd: "1.25", valor: "R$ 13.120", total: "R$ 16.400,00" },
    { nome: "Solana", ticker: "SOL", qtd: "45.0", valor: "R$ 540", total: "R$ 24.300,00" },
  ];

  return (
    <div className="dash-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { background: #050505; color: white; font-family: 'Inter', sans-serif; margin: 0; overflow-x: hidden; }
        .dash-container { display: flex; min-height: 100vh; }

        .logo-box { font-size: 20px; margin-bottom: 60px; text-align: left; padding-left: 15px; cursor: pointer; }
        .logo-gradient { 
          background: linear-gradient(90deg, #00FF95, #8B5CF6, #FFFFFF);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: 900;
        }

        .sidebar { width: 260px; background: rgba(255,255,255,0.02); border-right: 1px solid rgba(255,255,255,0.05); padding: 40px 15px; display: flex; flex-direction: column; }
        .nav-link { display: flex; align-items: center; gap: 12px; padding: 16px; border-radius: 15px; cursor: pointer; transition: 0.3s; opacity: 0.5; font-weight: 700; font-size: 13px; margin-bottom: 5px; }
        .nav-link:hover { opacity: 1; background: rgba(255,255,255,0.05); }
        .nav-link.active { opacity: 1; background: rgba(0, 255, 149, 0.1); color: #00FF95; }

        .main-content { flex: 1; padding: 50px; position: relative; }
        
        .status-ia { 
          display: flex; align-items: center; gap: 12px; cursor: pointer; padding: 12px 25px; 
          border-radius: 100px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05);
        }
        .dot { width: 10px; height: 10px; border-radius: 50%; }
        .blink { animation: blinker 1.5s linear infinite; }
        @keyframes blinker { 50% { opacity: 0.1; } }

        .metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 40px; }
        .metric-card { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 25px; border-radius: 20px; }
        .metric-label { font-size: 10px; font-weight: 900; opacity: 0.4; letter-spacing: 1.5px; margin-bottom: 10px; }
        
        .card-container { background: rgba(255,255,255,0.02); padding: 35px; border-radius: 35px; border: 1px solid rgba(255,255,255,0.05); }
        
        .assets-table { width: 100%; border-collapse: collapse; }
        .assets-table th { text-align: left; padding: 20px; font-size: 11px; opacity: 0.4; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .assets-table td { padding: 20px; font-size: 14px; border-bottom: 1px solid rgba(255,255,255,0.02); }

        .wallet-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
        .wallet-btn { 
          display: flex; align-items: center; justify-content: center; gap: 10px; 
          padding: 20px; border-radius: 15px; border: 1px solid rgba(255,255,255,0.1); 
          background: rgba(255,255,255,0.03); cursor: pointer; transition: 0.3s; font-weight: 900; font-size: 12px;
        }
        .wallet-btn:hover { border-color: #00FF95; background: rgba(0, 255, 149, 0.05); }
        
        .history-item { 
          display: flex; justify-content: space-between; padding: 18px 0; 
          border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 13px; 
        }

        .text-green-light { color: #00FF95; text-shadow: 0 0 15px rgba(0, 255, 149, 0.4); }
        .text-purple { color: #8B5CF6; }
      `}</style>

      <aside className="sidebar">
        <div className="logo-box" onClick={() => setAbaAtiva('dashboard')}>
          <h2 style={{ ...fontElite, margin: 0, fontSize: '20px' }}>
            <span style={{color: 'white'}}>AI</span> <span className="logo-gradient">INVESTMENT</span>
          </h2>
        </div>
        
        <div className={`nav-link ${abaAtiva === 'dashboard' ? 'active' : ''}`} onClick={() => setAbaAtiva('dashboard')}>
          <TrendingUp size={18}/> Dashboard
        </div>
        <div className={`nav-link ${abaAtiva === 'carteira' ? 'active' : ''}`} onClick={() => setAbaAtiva('carteira')}>
          <Wallet size={18}/> Minha Carteira
        </div>
        <div className="nav-link"><BookOpen size={18}/> Cursos</div>
        <div className="nav-link"><Settings size={18}/> Configuração</div>
        
        <div className="nav-link" style={{ marginTop: 'auto', color: '#ff4444' }}><LogOut size={18}/> Sair</div>
      </aside>

      <main className="main-content">
        <header style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
          <h1 style={{ ...fontElite, fontSize: '26px', margin: 0 }}>
            {abaAtiva === 'dashboard' ? <>Painel de <span style={{color: '#00FF95'}}>Controle</span></> : <>Minha <span style={{color: '#8B5CF6'}}>Carteira</span></>}
          </h1>
          
          <div className="status-ia" onClick={() => setIaAtiva(!iaAtiva)}>
            <div className={`dot ${iaAtiva ? 'blink' : ''}`} style={{ backgroundColor: iaAtiva ? '#00FF95' : '#FF4444' }} />
            <span style={{ fontSize: '11px', fontWeight: '900', color: iaAtiva ? '#00FF95' : '#FF4444' }}>
              {iaAtiva ? (
                <span className="text-green-light" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                   OPERANDO IA INVESTIMENTOS <TrendingUp size={16} />
                </span>
              ) : "IA DESLIGADA"}
            </span>
          </div>
        </header>

        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">TOTAL INVESTIDO</div>
            <div style={{fontSize: '26px', fontWeight: '900'}}>R$ 143.067,22</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">TOTAL EM SALDO</div>
            <div style={{fontSize: '26px', fontWeight: '900'}}>R$ 14.220,00</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">LUCRO (24H)</div>
            <div style={{fontSize: '26px', fontWeight: '900', color: '#00FF95'}}>+ R$ 2.450,12</div>
          </div>
        </div>

        {abaAtiva === 'dashboard' && (
          <div className="card-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
               <h3 style={{ ...fontElite, fontSize: '15px', margin: 0, opacity: 0.8 }}>Meus Ativos em Custódia</h3>
            </div>
            <table className="assets-table">
              <thead>
                <tr><th>ATIVO</th><th>QUANTIDADE</th><th>VALOR ATUAL</th><th>TOTAL</th></tr>
              </thead>
              <tbody>
                {ativos.map((a, i) => (
                  <tr key={i}>
                    <td style={{fontWeight: '700'}}>{a.nome} <span style={{opacity: 0.3, fontSize: '10px'}}>{a.ticker}</span></td>
                    <td>{a.qtd}</td><td>{a.valor}</td><td style={{color: '#00FF95', fontWeight: '900'}}>{a.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {abaAtiva === 'carteira' && (
          <div className="card-container">
            <div className="wallet-actions">
              <div className="wallet-btn" onClick={() => alert("Gerando chave PIX...")}>
                <ArrowUpCircle className="text-green-light" size={20} /> DEPOSITAR VIA PIX
              </div>
              <div className="wallet-btn" onClick={() => alert("Solicitação de saque enviada!")}>
                <ArrowDownCircle className="text-purple" size={20} /> SACAR PARA CONTA
              </div>
            </div>

            <h3 style={{ ...fontElite, fontSize: '14px', marginBottom: '20px', opacity: 0.7 }}>EXTRATO DE OPERAÇÕES</h3>
            
            <div className="history-item">
              <div><div style={{fontWeight: 'bold'}}>Pix Depositado</div><div style={{fontSize: '11px', opacity: 0.4}}>Hoje - 14:20</div></div>
              <span className="text-green-light" style={{fontWeight: '900'}}>+ R$ 5.000,00</span>
            </div>

            <div className="history-item">
              <div><div style={{fontWeight: 'bold'}}>Lucro Dividendos - NVIDIA Corp.</div><div style={{fontSize: '11px', opacity: 0.4}}>Hoje - 12:05</div></div>
              <span className="text-green-light" style={{fontWeight: '900'}}>+ R$ 100,00</span>
            </div>

            <div className="history-item">
              <div><div style={{fontWeight: 'bold'}}>Pix Sacado</div><div style={{fontSize: '11px', opacity: 0.4}}>Ontem - 09:15</div></div>
              <span style={{fontWeight: '900', opacity: 0.6}}>- R$ 1.200,00</span>
            </div>

            <div className="history-item">
              <div><div style={{fontWeight: 'bold'}}>Pix Depositado</div><div style={{fontSize: '11px', opacity: 0.4}}>15 Fev - 22:40</div></div>
              <span className="text-green-light" style={{fontWeight: '900'}}>+ R$ 500,00</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const root = createRoot(document.getElementById("root"));
root.render(<Dashboard />);