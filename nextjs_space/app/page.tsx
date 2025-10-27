
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { LoginForm } from "@/components/auth/login-form";
import { SignupForm } from "@/components/auth/signup-form";
import { Shield } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default async function HomePage() {
  const session = await getServerSession();
  
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Shield className="h-16 w-16 text-cyan-400" />
          </div>
          <h1 className="text-4xl font-bold text-cyber-gradient mb-2">
            Cyberlingo
          </h1>
          <p className="text-white/70 text-lg">
            Master cybersecurity certifications through gamified learning
          </p>
        </div>

        {/* Auth Forms */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-white/10 p-6">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <LoginForm />
            </TabsContent>
            
            <TabsContent value="signup">
              <SignupForm />
            </TabsContent>
          </Tabs>
        </div>

        {/* Features Preview */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="bg-slate-800/30 rounded-lg p-4">
            <div className="text-cyan-400 text-2xl font-bold mb-1">8</div>
            <div className="text-xs text-white/60">CISSP Domains</div>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4">
            <div className="text-green-400 text-2xl font-bold mb-1">5</div>
            <div className="text-xs text-white/60">AI Mentors</div>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4">
            <div className="text-purple-400 text-2xl font-bold mb-1">∞</div>
            <div className="text-xs text-white/60">Practice Questions</div>
          </div>
        </div>
      </div>
    </div>
  );
}
