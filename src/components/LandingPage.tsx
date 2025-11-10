import { ArrowRight, Clock, Heart, Leaf, Plane } from 'lucide-react';

interface LandingPageProps {
  onEnterDashboard: () => void;
  onLearnMore: () => void;
}

export default function LandingPage({ onEnterDashboard, onLearnMore }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0F14] via-[#0f1419] to-[#0B0F14]">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_50%)]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFEA00]/10 rounded-full blur-3xl animate-pulse delay-700" />

        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
            <div className="mb-8 flex items-center gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <Plane className="w-10 h-10 text-[#0B0F14]" />
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent leading-tight">
              AeroAid
            </h1>

            <div className="text-xl md:text-2xl text-cyan-400 font-semibold mb-4">
              Urban Emergency Drone Network
            </div>

            <p className="text-2xl md:text-3xl text-gray-300 mb-12 max-w-3xl leading-relaxed">
              When every second counts, let the sky deliver hope.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-20">
              <button
                onClick={onEnterDashboard}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-[#0B0F14] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                Launch Dashboard
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onLearnMore}
                className="px-8 py-4 bg-white/5 backdrop-blur-sm text-white border-2 border-cyan-500/30 rounded-xl font-bold text-lg hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300 flex items-center gap-2"
              >
                Learn More
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
              <div className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/40 transition-all duration-300 hover:scale-105">
                <div className="w-14 h-14 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Clock className="w-8 h-8 text-cyan-400" />
                </div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">4 min/km</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Avg Delivery Time</div>
              </div>

              <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent backdrop-blur-sm border border-[#FFEA00]/20 rounded-2xl p-8 hover:border-[#FFEA00]/40 transition-all duration-300 hover:scale-105">
                <div className="w-14 h-14 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Heart className="w-8 h-8 text-[#FFEA00]" />
                </div>
                <div className="text-4xl font-bold text-[#FFEA00] mb-2">+40%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Golden Hour Response</div>
              </div>

              <div className="bg-gradient-to-br from-green-500/10 to-transparent backdrop-blur-sm border border-green-500/20 rounded-2xl p-8 hover:border-green-500/40 transition-all duration-300 hover:scale-105">
                <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Leaf className="w-8 h-8 text-green-400" />
                </div>
                <div className="text-4xl font-bold text-green-400 mb-2">100%</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">Zero Emission</div>
              </div>
            </div>

            <div className="mt-20 text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-[#FFEA00]/10 backdrop-blur-sm border border-cyan-500/30 rounded-full">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 font-semibold">SDG 3: Good Health & Well-Being</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 py-16 border-t border-cyan-500/10">
          <div className="container mx-auto px-6">
            <div className="text-center text-gray-500 text-sm">
              <div className="mb-2 text-cyan-400 font-semibold">Powered by TitanEdge</div>
              <div>Saving lives through innovation • Delivering hope from above</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
