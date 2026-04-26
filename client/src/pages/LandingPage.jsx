import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import { motion } from 'framer-motion';
import { CheckCircle2, Quote, Sparkles, Target, Compass, BookOpen, Lightbulb, ArrowRight, Star } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-green/20">
      <Navbar />
      <Hero />
      
      {/* Why You Need Mentoring */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-green/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="h-[2px] w-12 bg-brand-green" />
                <span className="text-brand-green font-black tracking-widest text-sm uppercase">The Mentorship Edge</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-display font-black mb-8 text-slate-900 leading-[1.1]">
                Why You Need <br /><span className="gradient-text">Mentoring.</span>
              </h2>
              <p className="text-slate-500 mb-10 text-xl leading-relaxed font-medium">
                Choosing a college is one of life's biggest pivots. Don't rely on generic rankings—get the raw, unfiltered truth from people who've lived it.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Insider campus reality",
                  "Verified placement stats",
                  "Application strategy",
                  "Career roadmaps"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-green-50 text-brand-green flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-all duration-300">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="text-slate-700 font-bold text-lg">{text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                  <Quote size={80} fill="currentColor" />
                </div>
                <p className="text-xl font-medium leading-relaxed italic relative z-10">
                  "A mentor doesn't just show you the next step; they redefine your perspective on what's possible in college and beyond."
                </p>

              </div>
            </motion.div>
            
            <div className="relative lg:ml-10">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
                viewport={{ once: true }}
                className="aspect-square bg-slate-100 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] relative z-10"
              >
                 <img 
                   src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" 
                   alt="Students" 
                   className="w-full h-full object-cover"
                 />
              </motion.div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-green/20 rounded-full blur-3xl animate-pulse" />

            </div>
          </div>
        </div>
      </section>

      {/* What we can guide? */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
            >
              <span className="text-brand-green font-black tracking-widest text-sm uppercase mb-4 block">Our Expertise</span>
              <h2 className="text-5xl md:text-6xl font-display font-black mb-6 text-slate-900 tracking-tight">What we can <span className="gradient-text">guide?</span></h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-xl font-medium">From the first application to the final placement, we're with you every step of the way.</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Compass size={32} className="text-blue-500" />, title: "College Selection", desc: "Data-driven insights to find the best fit for your profile." },
              { icon: <Target size={32} className="text-red-500" />, title: "Career Pathing", desc: "Expert roadmaps tailored to current industry demands." },
              { icon: <BookOpen size={32} className="text-emerald-500" />, title: "Application Review", desc: "Polishing your essays and resume to perfection." },
              { icon: <Lightbulb size={32} className="text-yellow-500" />, title: "Skill Building", desc: "Identify critical skills needed for your dream career." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="premium-card group"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-lg font-medium">{item.desc}</p>
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center text-brand-green font-bold text-sm opacity-0 group-hover:opacity-100 transition-all">
                  Learn More <ArrowRight className="ml-2" size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display font-black mb-6 text-slate-900 leading-tight">Frequently Asked <br /><span className="gradient-text">Questions.</span></h2>
          </div>
          
          <div className="space-y-4">
            {[
              { 
                q: "What is CollegeConnect?", 
                a: "CollegeConnect is a premium mentorship platform that bridges the gap between aspiring students and experienced seniors at top-tier institutions worldwide." 
              },
              { 
                q: "How do I get started?", 
                a: "Simply create an account, complete your profile, and you can immediately start exploring colleges or connecting with verified mentors who match your interests." 
              },
              { 
                q: "What help can I get on CollegeConnect?", 
                a: "From picking the right major and college to mock interviews, resume reviews, and understanding the 'ground reality' of campus life, our mentors cover it all." 
              },
              { 
                q: "Is CollegeConnect paid?", 
                a: "Joining the platform and browsing is free. We offer a transparent system where specific 1-on-1 personalized sessions can be booked with mentors for a nominal fee." 
              }
            ].map((item, i) => (
              <motion.details 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group bg-slate-50 rounded-[2rem] border border-transparent overflow-hidden transition-all hover:bg-white hover:border-slate-200 hover:shadow-xl"
              >
                <summary className="p-8 cursor-pointer font-bold flex justify-between items-center list-none text-xl text-slate-900">
                  {item.q}
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center transition-transform group-open:rotate-180 shadow-sm">
                    <span className="text-brand-green">▼</span>
                  </div>
                </summary>
                <div className="px-8 pb-8 text-slate-500 text-lg leading-relaxed font-medium">
                  {item.a}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-24 pb-12 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-green/10 blur-[100px] rounded-full" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 lg:col-span-2">
              <Link to="/" className="text-3xl font-display font-black text-brand-green mb-8 block">
                CollegeConnect
              </Link>
              <p className="text-slate-400 max-w-sm text-lg leading-relaxed mb-10">
                Revolutionizing how students choose their future. Empowered by real data and real people.
              </p>

            </div>
            <div>
              <h4 className="text-xl font-bold mb-8">Platform</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li><Link to="/colleges" className="hover:text-brand-green transition-colors">Explore Colleges</Link></li>
                <li><Link to="/mentors" className="hover:text-brand-green transition-colors">Find Mentors</Link></li>
                <li><Link to="/register" className="hover:text-brand-green transition-colors">Join the Community</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-8">Company</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li><a href="#" className="hover:text-brand-green transition-colors">About Our Mission</a></li>
                <li><a href="#" className="hover:text-brand-green transition-colors">Privacy & Terms</a></li>
                <li><a href="#" className="hover:text-brand-green transition-colors">Contact Expert</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 font-bold text-sm uppercase tracking-widest">
            <span>© 2026 CollegeConnect. Built for the future.</span>

          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
