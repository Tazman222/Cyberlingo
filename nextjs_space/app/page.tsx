
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { LoginForm } from "@/components/auth/login-form";
import { SignupForm } from "@/components/auth/signup-form";
import Image from "next/image";
import { Shield, Lock, Award, Zap, Users, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default async function HomePage() {
  const session = await getServerSession();
  
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-cyber-grid opacity-20" />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding & Features */}
          <div className="text-center md:text-left space-y-8">
            {/* Logo and Header - Featuring Cyber Mascot */}
            <div className="space-y-4">
              <div className="flex justify-center md:justify-start mb-6">
                <div className="relative h-24 w-24 float animate-bounce-slow">
                  <Image
                    src="/avatar-cyber.png"
                    alt="Cyber - Your Cybersecurity Learning Companion"
                    fill
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-cyber-gradient mb-4">
                Cyberlingo
              </h1>
              <p className="text-xl text-white/80 leading-relaxed">
                Master CISSP Certification through 
                <span className="text-cyan-400 font-semibold"> gamified learning</span>
              </p>
              <p className="text-white/60">
                Join <span className="text-cyan-400 font-semibold">Cyber</span> and our team of AI mentors. Practice with real scenarios and level up your cybersecurity expertise.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card rounded-xl p-4 card-hover">
                <Shield className="h-8 w-8 text-cyan-400 mb-2" />
                <div className="text-2xl font-bold text-white mb-1">8</div>
                <div className="text-sm text-white/60">CISSP Domains</div>
              </div>
              <div className="glass-card rounded-xl p-4 card-hover">
                <Users className="h-8 w-8 text-purple-400 mb-2" />
                <div className="text-2xl font-bold text-white mb-1">5</div>
                <div className="text-sm text-white/60">AI Mentors</div>
              </div>
              <div className="glass-card rounded-xl p-4 card-hover">
                <Award className="h-8 w-8 text-green-400 mb-2" />
                <div className="text-2xl font-bold text-white mb-1">100+</div>
                <div className="text-sm text-white/60">Achievements</div>
              </div>
              <div className="glass-card rounded-xl p-4 card-hover">
                <Zap className="h-8 w-8 text-yellow-400 mb-2" />
                <div className="text-2xl font-bold text-white mb-1">∞</div>
                <div className="text-sm text-white/60">Practice Qs</div>
              </div>
            </div>

            {/* Learning Principles */}
            <div className="glass rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-cyan-400" />
                Science-Backed Learning
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2 text-white/70">
                  <div className="h-2 w-2 rounded-full bg-cyan-400" />
                  Active Recall
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <div className="h-2 w-2 rounded-full bg-purple-400" />
                  Spaced Repetition
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <div className="h-2 w-2 rounded-full bg-green-400" />
                  Interleaving
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <div className="h-2 w-2 rounded-full bg-yellow-400" />
                  Gamification
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Auth Forms */}
          <div className="w-full max-w-md mx-auto">
            <div className="glass-strong rounded-2xl border border-white/10 p-8 shadow-2xl slide-up">
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6 glass-button">
                  <TabsTrigger value="login" className="data-[state=active]:bg-white/10">
                    Sign In
                  </TabsTrigger>
                  <TabsTrigger value="signup" className="data-[state=active]:bg-white/10">
                    Sign Up
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="login">
                  <LoginForm />
                </TabsContent>
                
                <TabsContent value="signup">
                  <SignupForm />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

