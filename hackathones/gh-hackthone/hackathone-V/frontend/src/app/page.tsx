"use client";

import { MessageCircle, ShieldCheck, Globe, ArrowRight, CheckCircle2, Bot, Zap, Clock } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="space-y-20 pb-20 bg-white min-h-screen font-sans selection:bg-orange-500/30 selection:text-orange-900">
      {/* 1. Hero Section - Orange theme emphasized here */}
      <section className="relative pt-24 pb-20 text-center overflow-hidden bg-white">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto px-4"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-sm font-bold text-orange-600 uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-600"></span>
            </span>
            Introducing HezziNexus
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
            Your 24/7 AI Workforce,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
              Ready to Scale.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            HezziNexus is the world's first truly omnichannel Digital FTE. We handle 
            customer success, technical troubleshooting, and complex ticket management 24/7 across every channel your business uses.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/support"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold rounded-3xl shadow-[0_10px_30px_rgba(249,115,22,0.3)] flex items-center justify-center gap-2 transition-all hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(249,115,22,0.4)]"
            >
              Access Support Portal <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="#whatsapp-integration"
              className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-200 hover:border-orange-500 hover:bg-orange-50 font-semibold text-slate-800 rounded-3xl flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <MessageCircle className="w-5 h-5 text-green-500" /> WhatsApp Demo
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 2. Features Grid */}
      <section className="max-w-6xl mx-auto px-4 relative">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Enterprise-Grade Infrastructure</h2>
          <p className="text-slate-600 text-lg">Seamless integration across all your critical communication channels.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {/* Feature 1 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1 transition-all group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full blur-[40px] group-hover:bg-orange-100/50 transition-colors" />
            <div className="relative z-10 w-14 h-14 rounded-2xl bg-orange-100 border border-orange-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="relative z-10 text-xl font-bold text-slate-900 mb-3">WhatsApp Native</h3>
            <p className="relative z-10 text-slate-600 leading-relaxed text-sm">
              Connect directly with customers where they already are. Complete end-to-end support ticket lifecycle managed directly inside WhatsApp.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all group overflow-hidden relative">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-50 rounded-full blur-[40px] group-hover:bg-orange-100/50 transition-colors" />
            <div className="relative z-10 w-14 h-14 rounded-2xl bg-orange-100 border border-orange-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Globe className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="relative z-10 text-xl font-bold text-slate-900 mb-3">Web Portal Hub</h3>
            <p className="relative z-10 text-slate-600 leading-relaxed text-sm">
              A dedicated, secure workspace for complex technical inquiries. Includes real-time tracking, payload analysis, and instant AI triage.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1 transition-all group overflow-hidden relative">
             <div className="absolute top-0 left-0 w-32 h-32 bg-orange-50 rounded-full blur-[40px] group-hover:bg-orange-100/50 transition-colors" />
            <div className="relative z-10 w-14 h-14 rounded-2xl bg-orange-100 border border-orange-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="relative z-10 text-xl font-bold text-slate-900 mb-3">Omnichannel Memory</h3>
            <p className="relative z-10 text-slate-600 leading-relaxed text-sm">
              Cross-platform identity resolution. Start a conversation on the Web Form and seamlessly continue it on WhatsApp without losing context.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WhatsApp CTA Section */}
      <section id="whatsapp-integration" className="max-w-6xl mx-auto px-4 pt-10">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10">
            <div className="p-10 lg:p-14 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-800/50">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-[10px] font-bold text-green-400 uppercase tracking-widest mb-6 w-fit">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live Now
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Your Support Team,<br />Just a Text Away.
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Connect your business WhatsApp and let our Digital FTE handle the heavy lifting. We instantly triage, troubleshoot, and escalate critical issues.
              </p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-slate-200 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                  <span>Instant knowledge base retrieval and response</span>
                </li>
                <li className="flex items-center gap-3 text-slate-200 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                  <span>Automated sentiment analysis & crisis escalation</span>
                </li>
                <li className="flex items-center gap-3 text-slate-200 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                  <span>Automatic unified CRM ticket creation</span>
                </li>
              </ul>
              
              <Link 
                href="/support"
                className="w-fit px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-3xl shadow-lg shadow-orange-500/20 flex items-center gap-2 transition-all hover:-translate-y-1"
              >
                Get Started Today <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="bg-slate-950 p-8 lg:p-14 flex items-center justify-center relative overflow-hidden backdrop-blur-xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[80px]" />
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px]" />
               
               <div className="w-full max-w-sm rounded-3xl bg-[#ece5dd] shadow-2xl overflow-hidden relative z-10 border border-slate-700">
                  {/* WhatsApp mock header */}
                  <div className="bg-[#075e54] px-4 py-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <div className="font-bold text-sm text-white">HezziNexus Support</div>
                        <div className="text-[10px] text-white/80 font-medium">Online</div>
                    </div>
                  </div>
                  {/* WhatsApp mock chat */}
                  <div className="p-4 space-y-4 bg-opacity-90 min-h-[300px] flex flex-col justify-end bg-[url('https://web.whatsapp.com/img/bg-chat-tile-light_686b98c9fdffbc36ce1532febb1b87b7.png')] bg-cover relative">
                    <div className="absolute inset-0 bg-[#efeae2]/90 z-0"/>
                    <div className="bg-white text-slate-800 rounded-2xl rounded-tr-sm p-3 shadow-sm self-end max-w-[85%] text-sm relative z-10">
                        can you guys book my appointment?
                        <div className="text-[9px] text-slate-400 text-right mt-1">10:41 AM</div>
                    </div>
                    <div className="bg-[#dcf8c6] text-slate-800 rounded-2xl rounded-tl-sm p-3 shadow-sm self-start max-w-[85%] text-sm relative z-10">
                        Sure! We have 3 slots available today: 2:00 PM, 3:30 PM, and 5:00 PM. Which one would you choose?
                        <div className="text-[9px] text-slate-500 text-right mt-1">10:41 AM</div>
                    </div>
                    <div className="bg-white text-slate-800 rounded-2xl rounded-tr-sm p-3 shadow-sm self-end max-w-[85%] text-sm relative z-10">
                        3:30 PM please
                        <div className="text-[9px] text-slate-400 text-right mt-1">10:42 AM</div>
                    </div>
                    <div className="bg-[#dcf8c6] text-slate-800 rounded-2xl rounded-tl-sm p-3 shadow-sm self-start max-w-[85%] text-sm relative z-10">
                        Perfect! Your appointment is booked for 3:30 PM today. Let me know if you need anything else! ✅
                        <div className="text-[9px] text-slate-500 text-right mt-1">10:42 AM</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="max-w-6xl mx-auto px-4 pt-20 pb-10 border-t border-slate-200 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-md">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">HezziNexus</span>
          </div>
          
          <div className="flex gap-6 text-sm text-slate-600 font-medium">
            <Link href="/" className="hover:text-orange-600 transition-colors">Platform</Link>
            <Link href="/support" className="hover:text-orange-600 transition-colors">Support Portal</Link>
            <Link href="#" className="hover:text-orange-600 transition-colors">Documentation</Link>
            <Link href="#" className="hover:text-orange-600 transition-colors">Status</Link>
          </div>
        </div>
        <div className="text-center md:text-left text-slate-500 text-[13px] mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center">
            <p>© 2026 HezziCode AI Infrastructure. All rights reserved.</p>
            <p className="mt-2 md:mt-0 flex items-center gap-1 font-mono"><Clock className="w-3.5 h-3.5"/> Hackathon 5 Build</p>
        </div>
      </footer>
    </div>
  );
}
