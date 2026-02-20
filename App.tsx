
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Handshake, 
  GraduationCap, 
  MapPin, 
  Mail, 
  Instagram, 
  Linkedin, 
  Menu, 
  X, 
  CheckCircle2, 
  ArrowRight,
  ChevronDown,
  Trophy,
  GlassWater,
  Waves,
  Calendar,
  Dumbbell,
  Target,
  Zap,
  Activity,
  Award,
  FileText,
  Calculator
} from 'lucide-react';

// --- Reusable UI Components ---

const SectionTitle = ({ subtitle, title, light = false }: { subtitle: string, title: string, light?: boolean }) => (
  <div className="mb-12">
    <span className={`inline-block font-bold uppercase tracking-[0.4em] text-[10px] mb-3 ${light ? 'text-szGold' : 'text-szSky'}`}>
      {subtitle}
    </span>
    <h2 className={`text-4xl md:text-5xl font-bold leading-[1.2] ${light ? 'text-white' : 'text-szTeal'}`}>
      {title}
    </h2>
  </div>
);

const Button = ({ 
  children, 
  variant = 'primary', 
  href, 
  className = '',
  onClick
}: { 
  children?: React.ReactNode, 
  variant?: 'primary' | 'secondary' | 'outline' | 'gold', 
  href?: string, 
  className?: string,
  onClick?: (e: React.MouseEvent) => void
}) => {
  const baseClasses = "inline-flex items-center justify-center px-10 py-4 rounded-full font-bold text-[11px] uppercase tracking-[0.2em] transition-all duration-500 transform hover:-translate-y-1 active:scale-95";
  const variants = {
    primary: "bg-szTeal text-white shadow-xl hover:bg-szSky",
    secondary: "bg-szSky text-white shadow-xl hover:bg-szTeal",
    outline: "border-2 border-szTeal text-szTeal hover:bg-szTeal hover:text-white",
    gold: "bg-szGold text-szTeal shadow-xl hover:shadow-szGold/20",
  };

  const combinedClassName = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} onClick={onClick}>
      {children}
    </button>
  );
};

// --- Page Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Vision', href: '#vision' },
    { name: 'Partnership', href: '#partnership' },
    { name: 'Sport Dpt', href: '#sport' },
    { name: 'Accademia', href: '#accademia' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white/98 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-7'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex flex-col group">
          <span className={`text-2xl font-bold tracking-tighter leading-none transition-colors duration-300 ${scrolled ? 'text-szTeal' : 'text-white'}`}>SZ VILLAGGI</span>
          <span className={`text-[9px] uppercase tracking-[0.4em] font-black transition-colors duration-300 ${scrolled ? 'text-szSky' : 'text-szGold'}`}>Animazione & Academy</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-12 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[10px] uppercase tracking-[0.25em] font-bold transition-all hover:tracking-[0.35em] ${scrolled ? 'text-slate-500 hover:text-szTeal' : 'text-white/80 hover:text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <Button variant={scrolled ? 'primary' : 'gold'} href="#recruit" className="py-3 px-8 text-[9px]">
            Candidati
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
          {isOpen ? <X className={scrolled ? 'text-szTeal' : 'text-white'} /> : <Menu className={scrolled ? 'text-szTeal' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-szTeal z-40 flex flex-col items-center justify-center space-y-10 transition-all duration-700 md:hidden ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            onClick={() => setIsOpen(false)}
            className="text-white text-3xl font-serif font-bold hover:text-szGold transition-transform hover:scale-110"
          >
            {link.name}
          </a>
        ))}
        <Button variant="gold" href="#recruit" onClick={() => setIsOpen(false)}>
          Candidati Ora
        </Button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      <img 
        src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=2000" 
        className="absolute inset-0 w-full h-full object-cover animate-slow-zoom opacity-80"
        alt="Resort Pool SZ"
      />
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-szGold font-bold uppercase tracking-[0.6em] text-[10px] mb-8 animate-fade-in-up">The Future of Resort Entertainment</span>
          <h1 className="text-5xl md:text-8xl font-bold mb-10 leading-[1] text-white animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Non reclutiamo animatori. <br/>
            <span className="text-szGold italic">Creiamo team d'élite.</span>
          </h1>
          <p className="text-lg md:text-xl font-light mb-14 text-white/90 leading-relaxed max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Partner strategico per villaggi di lusso. <br className="hidden md:block" /> Trasformiamo l'intrattenimento in un valore aggiunto per la tua struttura.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Button variant="gold" href="#recruit">
              Entra nel Team <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button variant="outline" href="#partnership" className="border-white text-white hover:bg-white hover:text-szTeal">
              Soluzioni Business
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

const SportSection = () => {
  const sports = [
    { icon: Trophy, name: 'Tornei Federali', desc: 'Gestione professionale di Beach Volley e Beach Soccer.' },
    { icon: Target, name: 'Padel & Tennis', desc: 'Istruttori dedicati per lezioni e match organizzati.' },
    { icon: Dumbbell, name: 'Fitness & Gym', desc: 'Yoga al tramonto, Pilates e percorsi Functional Training.' },
    { icon: Activity, name: 'Water Sports', desc: 'Acquagym, Stand Up Paddle e giochi in piscina.' },
    { icon: Award, name: 'Elite Coaching', desc: 'Programmi di allenamento personalizzati per gli ospiti.' },
    { icon: Zap, name: 'Energy Mix', desc: 'Attività ad alto impatto per il coinvolgimento totale.' },
  ];

  return (
    <section id="sport" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <div>
            <SectionTitle subtitle="Dipartimento Sportivo" title="Lo Sport come pilastro dell'Eccellenza." />
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              In SZ Villaggi, lo sport non è un semplice passatempo, ma una componente tecnica fondamentale. I nostri Sport Expert non solo animano, ma gestiscono con competenza ogni infrastruttura, garantendo sicurezza e divertimento d'alto livello. 
            </p>
            <Button variant="outline" href="#recruit">Specializzati con noi</Button>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-szSky/5 rounded-[3rem] -z-10 rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&q=80&w=1200" 
              className="rounded-[2.5rem] shadow-2xl h-[500px] w-full object-cover" 
              alt="SZ Sport High Energy"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sports.map((s, i) => (
            <div key={i} className="group p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500">
              <div className="w-14 h-14 bg-szGold/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-szGold transition-colors">
                <s.icon className="w-6 h-6 text-szTeal group-hover:text-white" />
              </div>
              <h4 className="text-xl font-bold text-szTeal mb-4">{s.name}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PartnershipSection = () => {
  return (
    <section id="partnership" className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="relative group lg:sticky lg:top-32">
            <div className="absolute -inset-4 bg-szTeal/10 rounded-[3rem] -z-10 group-hover:scale-105 transition-transform duration-700"></div>
            {/* Immagine della piscina del resort richiesta dall'utente */}
            <img 
              src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=2000" 
              className="rounded-[2.5rem] shadow-3xl object-cover aspect-[4/3] w-full" 
              alt="Elite Resort Pool"
            />
            <div className="absolute bottom-8 left-8 right-8 p-8 bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20">
              <h4 className="text-szTeal font-bold text-lg mb-2">Luxury Standards</h4>
              <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Collaboriamo con le migliori strutture</p>
            </div>
          </div>

          <div>
            <SectionTitle subtitle="Business & Partnership" title="Il Partner Strategico che cercavi." />
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              La tua struttura merita un'anima vibrante. Gestiamo l'intero reparto intrattenimento con un approccio manageriale, liberando la direzione dagli oneri operativi e garantendo un feedback ospite senza precedenti.
            </p>
            
            <div className="space-y-6 mb-12">
              {[
                "Management completo dello staff",
                "Certificazione Sportiva SZ Expert",
                "Format serali d'alto impatto visivo",
                "Consulenza strategica per il Brand"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm transition-transform hover:scale-[1.02]">
                  <div className="p-2 bg-szSky/10 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-szSky" />
                  </div>
                  <span className="font-bold text-szTeal text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* NUOVA SCHEDA PREVENTIVO ANIMAZIONE */}
            <div className="bg-szTeal p-8 md:p-10 rounded-[3rem] text-white shadow-2xl border border-white/10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-szGold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
               <div className="relative z-10">
                 <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-szGold rounded-xl flex items-center justify-center">
                      <Calculator className="text-szTeal w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold">Preventivo Animazione 2025</h4>
                 </div>
                 <p className="text-white/70 text-sm mb-8 leading-relaxed">
                   Hai bisogno di un team pronto per la prossima stagione? Ricevi una quotazione personalizzata basata sulla grandezza della tua struttura e sui servizi richiesti.
                 </p>
                 <Button variant="gold" href="#contatto-form" className="w-full">
                   Richiedi Quotazione <FileText className="ml-2 w-4 h-4" />
                 </Button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const DualCore = () => {
  return (
    <section id="accademia" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <SectionTitle 
            subtitle="SZ Training Academy" 
            title="Non reclutiamo, formiamo eccellenze." 
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Card Academy */}
          <div className="relative group overflow-hidden rounded-[3rem] aspect-[4/5] bg-slate-900 shadow-xl">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" alt="Training" />
            <div className="absolute inset-0 bg-gradient-to-t from-szTeal via-szTeal/20 to-transparent" />
            <div className="absolute inset-0 p-12 flex flex-col justify-end">
              <div className="w-14 h-14 bg-szGold rounded-2xl flex items-center justify-center mb-8">
                <GraduationCap className="text-szTeal w-7 h-7" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-6">Academy Animatori</h3>
              <p className="text-white/80 text-sm mb-10 leading-relaxed max-w-sm">Dalla conduzione microfonica alla gestione della scena. Il percorso per chi vuole fare dell'animazione una professione.</p>
              <Button variant="gold" className="w-full">Scopri il Percorso</Button>
            </div>
          </div>

          {/* Card Sport Academy */}
          <div className="relative group overflow-hidden rounded-[3rem] aspect-[4/5] bg-slate-900 shadow-xl">
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" alt="Sport Expert" />
            <div className="absolute inset-0 bg-gradient-to-t from-szSky via-szSky/20 to-transparent" />
            <div className="absolute inset-0 p-12 flex flex-col justify-end">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8">
                <Trophy className="text-szSky w-7 h-7" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-6">Sport Expert Academy</h3>
              <p className="text-white/80 text-sm mb-10 leading-relaxed max-w-sm">Formazione tecnica intensiva per istruttori fitness e responsabili tornei federali. Diventa un riferimento tecnico.</p>
              <Button variant="secondary" className="w-full bg-white text-szSky hover:bg-szGold hover:text-white">Specializzati</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <section id="contatto-form" className="py-32 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-szTeal rounded-[4rem] p-12 md:p-20 text-white shadow-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-szSky/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <SectionTitle subtitle="Richiedi Informazioni" title="Inizia la tua collaborazione." light />
            <form className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <input type="text" placeholder="Nome completo / Nome Struttura" className="w-full bg-white/10 border-none px-8 py-5 rounded-2xl text-white placeholder:text-white/30 outline-none focus:bg-white/20 transition-all" />
                <input type="email" placeholder="Email aziendale" className="w-full bg-white/10 border-none px-8 py-5 rounded-2xl text-white placeholder:text-white/30 outline-none focus:bg-white/20 transition-all" />
                <select className="w-full bg-white/10 border-none px-8 py-5 rounded-2xl text-white outline-none focus:bg-white/20 transition-all appearance-none cursor-pointer">
                  <option value="" className="text-slate-900">Tipo di richiesta</option>
                  <option value="preventivo" className="text-slate-900">Richiesta Preventivo Animazione 2025</option>
                  <option value="business" className="text-slate-900">Partnership Strategica</option>
                  <option value="academy" className="text-slate-900">Candidatura Academy (B2C)</option>
                </select>
              </div>
              <div className="space-y-6">
                <textarea rows={5} placeholder="Descrivi le tue necessità (es. numero ospiti, periodo, tipologia sport richiesti)..." className="w-full bg-white/10 border-none px-8 py-5 rounded-2xl text-white placeholder:text-white/30 outline-none focus:bg-white/20 transition-all resize-none"></textarea>
                <Button variant="gold" className="w-full py-5 text-sm">Invia la tua richiesta</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col mb-10">
              <span className="text-4xl font-bold tracking-tighter text-white">SZ VILLAGGI</span>
              <span className="text-[10px] uppercase tracking-[0.5em] font-black text-szGold">Animazione & Academy</span>
            </div>
            <p className="text-slate-500 max-w-sm mb-10 leading-relaxed">
              Il Partner Strategico che rivoluziona l'intrattenimento turistico con metodo, professionalità e un focus unico sullo sport d'eccellenza.
            </p>
            <div className="flex space-x-6">
              {[Instagram, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-szSky hover:border-szSky transition-all duration-500">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-10 text-szGold uppercase text-[10px] tracking-[0.3em]">Esplora</h4>
            <ul className="space-y-5 text-slate-500 text-[11px] font-bold uppercase tracking-widest">
              <li><a href="#vision" className="hover:text-white transition-colors">La Vision</a></li>
              <li><a href="#partnership" className="hover:text-white transition-colors">B2B Partner</a></li>
              <li><a href="#sport" className="hover:text-white transition-colors">Sport Dpt</a></li>
              <li><a href="#accademia" className="hover:text-white transition-colors">Accademia</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-10 text-szGold uppercase text-[10px] tracking-[0.3em]">Contatti</h4>
            <ul className="space-y-6 text-slate-500 text-xs leading-relaxed">
              <li className="flex items-start space-x-4">
                <MapPin size={20} className="text-szSky flex-shrink-0" />
                <span>Via Roma 24, <br/>Calabria, Italia</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail size={20} className="text-szSky flex-shrink-0" />
                <a href="mailto:rachelemauto@gmail.com" className="hover:text-white transition-colors">rachelemauto@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] uppercase tracking-[0.2em] font-black">
          <p>© {new Date().getFullYear()} SZ Villaggi Animazione.</p>
          <div className="mt-6 md:mt-0 flex space-x-10">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">Credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-szGold selection:text-szTeal scroll-smooth overflow-x-hidden bg-white">
      <Navbar />
      <Hero />
      
      {/* Vision Mini Section */}
      <section id="vision" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-szGold/5 rounded-[3rem] -z-10 transform -rotate-2"></div>
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" className="rounded-[2.5rem] shadow-2xl h-[600px] w-full object-cover" alt="SZ Team" />
              <div className="absolute -bottom-10 -right-10 bg-szTeal p-12 rounded-[2rem] hidden md:block shadow-2xl">
                 <p className="text-white font-serif italic text-4xl mb-2">10+</p>
                 <p className="text-szGold text-[10px] uppercase tracking-widest font-black">Anni di Successi</p>
              </div>
            </div>
            <div>
              <SectionTitle subtitle="Il Nostro Metodo" title="L'intrattenimento come scienza dell'Ospitalità." />
              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                SZ Villaggi nasce per colmare il gap tra animazione tradizionale e servizio d'élite. Creiamo protocolli operativi che garantiscono coinvolgimento, ordine e risultati misurabili per le strutture partner.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                  <h4 className="font-bold text-szTeal mb-3 uppercase text-[10px] tracking-widest">Team Hub</h4>
                  <p className="text-slate-500 text-xs">Accademia interna per un controllo totale sulla qualità.</p>
                </div>
                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                  <h4 className="font-bold text-szTeal mb-3 uppercase text-[10px] tracking-widest">ROI Focused</h4>
                  <p className="text-slate-500 text-xs">Miglioriamo la reputazione online del tuo villaggio.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SportSection />
      <PartnershipSection />
      <DualCore />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default App;
