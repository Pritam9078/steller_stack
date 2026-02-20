import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { StakePanel } from './components/StakePanel';

function App() {

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-blue-500/30">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">StellarStake Dashboard</h2>
          <p className="text-slate-400">Stake your tokens and earn SST rewards instantly on the Stellar network.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Dashboard Area */}
          <div className="lg:col-span-2 space-y-8">
            <Dashboard />

            {/* Event Log or Info Section */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700/50 shadow-xl">
              <h3 className="text-lg font-semibold mb-4">Live Activity</h3>
              <div className="flex flex-col gap-3">
                {/* Example events - to be hooked to real data stream */}
                <div className="text-sm text-slate-400 p-3 bg-slate-900/50 rounded-lg flex items-center justify-between border border-slate-700/30">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    Listening for smart contract events...
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Panel */}
          <div className="lg:col-span-1">
            <StakePanel />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
