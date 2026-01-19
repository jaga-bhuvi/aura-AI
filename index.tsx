import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  BookOpen, 
  BrainCircuit, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X,
  Github,
  Twitter,
  Instagram,
  GraduationCap
} from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-md' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="gradient-bg p-2 rounded-lg">
                <BrainCircuit className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-slate-900">Aura<span className="gradient-text">AI</span></span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How it works</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Subjects</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <button className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
                Login
              </button>
              <button className="px-6 py-2.5 rounded-full text-sm font-bold text-white gradient-bg hover:opacity-90 transition-all shadow-lg hover:shadow-indigo-200">
                Sign Up Free
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600">
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 p-4 shadow-xl flex flex-col space-y-4">
            <a href="#" className="text-lg font-medium text-slate-700">How it works</a>
            <a href="#" className="text-lg font-medium text-slate-700">Subjects</a>
            <a href="#" className="text-lg font-medium text-slate-700">Pricing</a>
            <hr className="border-slate-100" />
            <button className="w-full py-3 text-center font-semibold text-slate-700 border border-slate-200 rounded-xl">Login</button>
            <button className="w-full py-3 text-center font-bold text-white gradient-bg rounded-xl">Sign Up Free</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-1/2 bg-indigo-100 rounded-full blur-3xl opacity-50 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-1/2 h-1/2 bg-pink-100 rounded-full blur-3xl opacity-50 -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Next-Gen Learning Experience</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
                Unlock Your Potential with <span className="gradient-text">Aura AI</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                The world's most advanced AI tutor designed to adapt to your unique learning style. Learn faster, retain more, and master any subject effortlessly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="w-full sm:w-auto px-8 py-4 rounded-2xl text-lg font-bold text-white gradient-bg hover:scale-105 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center group">
                  Start Learning Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full sm:w-auto px-8 py-4 rounded-2xl text-lg font-bold text-slate-700 bg-white border-2 border-slate-100 hover:border-indigo-100 hover:bg-slate-50 transition-all flex items-center justify-center">
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-4 text-sm text-slate-500 font-medium">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/150?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-white" alt="User" />
                  ))}
                </div>
                <span>Join 50k+ students already learning</span>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
                  alt="Student studying with AI" 
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent"></div>
              </div>
              {/* Floating cards */}
              <div className="absolute -bottom-6 -left-6 z-20 glass p-4 rounded-2xl shadow-xl hidden md:flex items-center space-x-3 max-w-xs border border-white/50 animate-bounce-slow">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle2 className="text-green-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500">Mastered</p>
                  <p className="text-sm font-bold text-slate-800">Quantum Physics Basic</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 z-20 glass p-4 rounded-2xl shadow-xl hidden md:flex items-center space-x-3 max-w-xs border border-white/50">
                <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500">Goal Tracking</p>
                  <p className="text-sm font-bold text-slate-800">Top 5% Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Logos */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by students at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            <span className="text-2xl font-black text-slate-800 tracking-tighter">STANFORD</span>
            <span className="text-2xl font-black text-slate-800 tracking-tighter">MIT</span>
            <span className="text-2xl font-black text-slate-800 tracking-tighter">OXFORD</span>
            <span className="text-2xl font-black text-slate-800 tracking-tighter">BERKELEY</span>
            <span className="text-2xl font-black text-slate-800 tracking-tighter">HARVARD</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-base font-bold text-indigo-600 uppercase tracking-widest mb-4">Core Features</h2>
            <p className="text-4xl font-extrabold text-slate-900 mb-6">Built for the future of education</p>
            <p className="text-lg text-slate-600">Aura AI provides tools that make studying feel less like a chore and more like a superpower.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<BrainCircuit className="w-8 h-8 text-white" />}
              title="Adaptive Learning"
              description="Our AI analyzes your weaknesses in real-time and adjusts your learning path for maximum efficiency."
              gradient="from-indigo-500 to-indigo-600"
            />
            <FeatureCard 
              icon={<Clock className="w-8 h-8 text-white" />}
              title="24/7 Availability"
              description="Stuck on a problem at 3 AM? Your tutor is always awake and ready to help you solve it step-by-step."
              gradient="from-purple-500 to-purple-600"
            />
            <FeatureCard 
              icon={<BookOpen className="w-8 h-8 text-white" />}
              title="Global Curriculum"
              description="From elementary math to PhD-level research, Aura covers every major subject in 50+ languages."
              gradient="from-pink-500 to-pink-600"
            />
          </div>
        </div>
      </section>

      {/* Secondary CTA / Image Feature */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" 
                  alt="Students collaborating" 
                  className="rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-10 -right-10 bg-indigo-600 text-white p-8 rounded-3xl hidden md:block">
                  <p className="text-4xl font-bold mb-1">98%</p>
                  <p className="text-sm font-medium text-indigo-100">Grade Improvement</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">Better results in half the time.</h2>
              <div className="space-y-6">
                <BenefitItem text="Smart Flashcards generated from your notes" />
                <BenefitItem text="Instant Essay Grading & Feedback" />
                <BenefitItem text="Personalized Exam Predictions" />
                <BenefitItem text="Voice interaction for hands-free learning" />
              </div>
              <button className="px-8 py-4 rounded-2xl text-lg font-bold text-white gradient-bg hover:scale-105 transition-all shadow-xl">
                Create Your Account
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="gradient-bg p-2 rounded-lg">
                  <BrainCircuit className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-extrabold tracking-tight">Aura<span className="text-indigo-400">AI</span></span>
              </div>
              <p className="text-slate-400 max-w-sm">
                Empowering students worldwide through accessible, personalized, and advanced artificial intelligence tutoring.
              </p>
              <div className="flex space-x-4">
                <SocialIcon icon={<Twitter className="w-5 h-5" />} />
                <SocialIcon icon={<Instagram className="w-5 h-5" />} />
                <SocialIcon icon={<Github className="w-5 h-5" />} />
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Product</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mobile App</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:row justify-between items-center text-slate-500 text-sm">
            <p>&copy; 2025 Aura AI Inc. All rights reserved.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, gradient }) => (
  <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
    <div className={`bg-gradient-to-br ${gradient} p-4 rounded-2xl w-fit mb-6 shadow-lg shadow-indigo-100`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </div>
);

const BenefitItem = ({ text }) => (
  <div className="flex items-center space-x-3">
    <div className="flex-shrink-0 bg-green-100 p-1 rounded-full">
      <CheckCircle2 className="w-5 h-5 text-green-600" />
    </div>
    <p className="text-lg font-medium text-slate-700">{text}</p>
  </div>
);

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
    {icon}
  </a>
);

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
