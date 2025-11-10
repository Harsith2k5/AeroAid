import { Heart, Target, Zap, Users, Linkedin, Globe } from 'lucide-react';

export default function AboutPage() {
  const team = [
    { name: 'Arjun Sharma', role: 'Project Lead & AI Systems', linkedin: '#' },
    { name: 'Priya Patel', role: 'Drone Engineering', linkedin: '#' },
    { name: 'Rohit Kumar', role: 'IoT & Hardware', linkedin: '#' },
    { name: 'Sneha Reddy', role: 'Software Architecture', linkedin: '#' },
    { name: 'Vikram Singh', role: 'Data Analytics', linkedin: '#' },
    { name: 'Ananya Desai', role: 'UX Design', linkedin: '#' },
  ];

  return (
    <div className="p-6 space-y-12">
      <div className="text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-[#FFEA00]/10 backdrop-blur-sm border border-cyan-500/30 rounded-full mb-8">
          <Heart className="w-5 h-5 text-[#FFEA00]" />
          <span className="text-cyan-400 font-semibold">SDG 3: Good Health & Well-Being</span>
        </div>

        <h1 className="text-5xl font-bold text-white mb-6">
          Delivering Hope from the Sky
        </h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          AeroAid is revolutionizing urban emergency medical response through AI-driven drone technology,
          ensuring critical supplies reach those in need within the Golden Hour.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-red-500/10 to-transparent backdrop-blur-sm border border-red-500/20 rounded-2xl p-8">
          <div className="w-14 h-14 bg-red-500/20 rounded-xl flex items-center justify-center mb-6">
            <Target className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">The Problem</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              Urban traffic congestion causes critical delays in emergency medical response, reducing survival rates
              during the crucial Golden Hour when immediate intervention can save lives.
            </p>
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
              <div className="text-3xl font-bold text-red-400 mb-2">18.5 min</div>
              <div className="text-sm text-gray-400">Average ambulance delay in congested areas</div>
            </div>
            <p className="text-sm text-gray-400">
              Traditional ambulances face unpredictable traffic, road conditions, and accessibility issues,
              leading to preventable casualties in emergency situations.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8">
          <div className="w-14 h-14 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-6">
            <Zap className="w-8 h-8 text-cyan-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Our Solution</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              AeroAid deploys autonomous drones that bypass traffic entirely, delivering critical medical supplies
              directly to emergency sites with precision and speed.
            </p>
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4">
              <div className="text-3xl font-bold text-cyan-400 mb-2">4 min/km</div>
              <div className="text-sm text-gray-400">Average AeroAid drone delivery time</div>
            </div>
            <p className="text-sm text-gray-400">
              Our AI-powered network predicts accident hotspots, optimizes flight paths, and ensures
              temperature-controlled medical supplies arrive when they matter most.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">How AeroAid Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/50">
              <div className="text-2xl font-bold text-[#0B0F14]">1</div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Emergency Detection</h3>
            <p className="text-gray-400">
              AI algorithms analyze real-time data from 108 services and traffic patterns to identify
              emergency situations requiring immediate medical intervention.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/50">
              <div className="text-2xl font-bold text-[#0B0F14]">2</div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Automated Dispatch</h3>
            <p className="text-gray-400">
              The nearest drone is automatically deployed with the required medical supplies, optimizing
              flight paths to avoid obstacles and minimize delivery time.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/50">
              <div className="text-2xl font-bold text-[#0B0F14]">3</div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Secure Delivery</h3>
            <p className="text-gray-400">
              Temperature-controlled pods are delivered via tether or parachute, with OTP verification
              ensuring supplies reach authorized medical personnel only.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent backdrop-blur-sm border border-[#FFEA00]/20 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Key Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6 text-[#FFEA00]" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-2">AI-Powered Prediction</h3>
              <p className="text-sm text-gray-400">
                Machine learning models analyze traffic patterns, accident history, and real-time data
                to predict high-risk zones and pre-position drones strategically.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Globe className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-2">Autonomous Navigation</h3>
              <p className="text-sm text-gray-400">
                Advanced GPS and obstacle avoidance systems enable drones to navigate complex urban
                environments safely and efficiently in all weather conditions.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-2">Temperature Control</h3>
              <p className="text-sm text-gray-400">
                Peltier cooling technology maintains optimal temperatures for blood, insulin, and other
                temperature-sensitive medical supplies during flight.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-2">Zero Emissions</h3>
              <p className="text-sm text-gray-400">
                100% electric fleet powered by renewable energy, contributing to cleaner urban air
                quality while saving lives.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="w-8 h-8 text-cyan-400" />
            <h2 className="text-3xl font-bold text-white">Meet Team TitanEdge</h2>
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A dedicated team of innovators committed to leveraging technology for social impact
            and saving lives through intelligent emergency response systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/40 transition-all text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-[#0B0F14]">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{member.name}</h3>
              <p className="text-sm text-gray-400 mb-4">{member.role}</p>
              <a
                href={member.linkedin}
                className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all text-sm"
              >
                <Linkedin className="w-4 h-4" />
                Connect
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center max-w-3xl mx-auto bg-gradient-to-r from-cyan-500/10 to-[#FFEA00]/10 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          To create a future where no life is lost due to delayed emergency medical response.
          Through innovation, technology, and determination, TitanEdge is building the infrastructure
          for smarter, faster, and more reliable urban healthcare delivery.
        </p>
      </div>
    </div>
  );
}
