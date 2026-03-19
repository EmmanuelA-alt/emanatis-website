import { useState } from 'react'
import './App.css'

// Language toggle
type Language = 'en' | 'el'

function App() {
  const [lang, setLang] = useState<Language>('en')
  const [activeSection, setActiveSection] = useState('home')

  const t = {
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        listings: 'Listings',
        goldenVisa: 'Golden Visa',
        contact: 'Contact',
      },
      hero: {
        title: 'Enriching lives through timeless elegance',
        subtitle: 'and enduring quality in real estate',
        tagline: '— EMANATIS LUXURY LIVING',
      },
      about: {
        title: 'About Emanatis Group',
        p1: 'Emanatis Luxury Living is a premier real estate development company based in Athens, Greece. We specialize in creating exceptional residential properties that combine timeless elegance with modern sustainability.',
        p2: 'Our flagship development in Galatsi represents our commitment to LEED Platinum certification — setting new standards for luxury sustainable living in Greece.',
      },
      listings: {
        title: 'Featured Properties',
        galatsi: {
          name: 'Galatsi Development',
          location: 'Ipirou 22, Athens',
          units: '10 Exclusive Residences',
          status: 'LEED Platinum Target',
          cta: 'View Details',
        },
      },
      goldenVisa: {
        title: 'Golden Visa Program',
        p1: 'Invest in Greek real estate and secure European residency for you and your family.',
        p2: 'Minimum investment: €250,000',
        p3: 'Benefits include Schengen Area access, path to EU citizenship, and quality of life in one of Europe\'s most beautiful countries.',
        cta: 'Learn More',
      },
      contact: {
        title: 'Contact Us',
        address: 'Plataion 55, Athens 10435',
        phone: '+30 698 014 6442',
        email: 'info@emanatis.com',
        hours: 'Mon-Fri: 9am-5pm | Sat: 10am-4pm',
        form: {
          name: 'Your Name',
          email: 'Email Address',
          phone: 'Phone Number',
          message: 'Message',
          submit: 'Send Message',
        },
      },
      footer: {
        copyright: '© 2024-2026 Emanatis Luxury Living. All rights reserved.',
      },
    },
    el: {
      nav: {
        home: 'Αρχική',
        about: 'Σχετικά',
        listings: 'Ακίνητα',
        goldenVisa: 'Golden Visa',
        contact: 'Επικοινωνία',
      },
      hero: {
        title: 'Εμπλουτίζοντας ζωές με διαχρονική κομψότητα',
        subtitle: 'και διαρκή ποιότητα στα ακίνητα',
        tagline: '— EMANATIS LUXURY LIVING',
      },
      about: {
        title: 'Σχετικά με τον Όμιλο Emanatis',
        p1: 'Η Emanatis Luxury Living είναι μια εταιρεία ανάπτυξης ακινήτων κορυφαίας ποιότητας με έδρα την Αθήνα. Εξειδικευόμαστε στη δημιουργία εξαιρετικών κατοικιών που συνδυάζουν τη διαχρονική κομψότητα με τη σύγχρονη βιωσιμότητα.',
        p2: 'Η ναυαρχίδα μας στη Γαλάτσια αντιπροσωπεύει τη δέσμευσή μας για πιστοποίηση LEED Platinum — θέτοντας νέα πρότυπα για τη βιώσιμη πολυτελή διαβίωση στην Ελλάδα.',
      },
      listings: {
        title: 'Επιλεγμένα Ακίνητα',
        galatsi: {
          name: 'Ανάπτυξη Γαλάτσια',
          location: 'Ηπείρου 22, Αθήνα',
          units: '10 Αποκλειστικές Κατοικίες',
          status: 'Στόχος LEED Platinum',
          cta: 'Προβολή Λεπτομερειών',
        },
      },
      goldenVisa: {
        title: 'Πρόγραμμα Golden Visa',
        p1: 'Επενδύστε σε ελληνικά ακίνητα και εξασφαλίστε την ευρωπαϊκή διαμονή για εσάς και την οικογένειά σας.',
        p2: 'Ελάχιστη επένδυση: €250.000',
        p3: 'Τα οφέλη περιλαμβάνουν πρόσβαση στη Ζώνη Schengen, πορεία προς την ιθαγένεια της ΕΕ και ποιότητα ζωής σε μία από τις πιο όμορφες χώρες της Ευρώπης.',
        cta: 'Μάθετε Περισσότερα',
      },
      contact: {
        title: 'Επικοινωνία',
        address: 'Πλαταιών 55, Αθήνα 10435',
        phone: '+30 698 014 6442',
        email: 'info@emanatis.com',
        hours: 'Δευ-Παρ: 9πμ-5μμ | Σαβ: 10πμ-4μμ',
        form: {
          name: 'Το Όνομά Σας',
          email: 'Διεύθυνση Email',
          phone: 'Τηλέφωνο',
          message: 'Μήνυμα',
          submit: 'Αποστολή Μηνύματος',
        },
      },
      footer: {
        copyright: '© 2024-2026 Emanatis Luxury Living. Με επιφύλαξη παντός δικαιώματος.',
      },
    },
  }

  const content = t[lang]

  return (
    <div className="min-h-screen bg-emanatis-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold text-emanatis-navy">Emanatis</span>
            <span className="text-sm text-emanatis-gold font-medium">LUXURY LIVING</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {Object.entries(content.nav).map(([key, label]) => (
              <a
                key={key}
                href={`#${key}`}
                className="text-emanatis-charcoal hover:text-emanatis-gold transition-colors font-medium"
                onClick={() => setActiveSection(key)}
              >
                {label}
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded ${lang === 'en' ? 'bg-emanatis-navy text-white' : 'text-emanatis-charcoal'}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('el')}
              className={`px-3 py-1 rounded ${lang === 'el' ? 'bg-emanatis-navy text-white' : 'text-emanatis-charcoal'}`}
            >
              ΕΛ
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emanatis-navy via-emanatis-navy to-emanatis-charcoal text-white pt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-6">
            "{content.hero.title}
            <br />
            <span className="text-emanatis-gold">{content.hero.subtitle}</span>"
          </h1>
          <p className="text-xl text-emanatis-gold font-medium tracking-wider">
            {content.hero.tagline}
          </p>
          <div className="mt-12">
            <a
              href="#listings"
              className="inline-block px-8 py-4 bg-emanatis-gold text-emanatis-navy font-semibold rounded hover:bg-white transition-colors"
            >
              {content.listings.galatsi.cta}
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-emanatis-navy mb-8 text-center">
            {content.about.title}
          </h2>
          <p className="text-lg text-emanatis-charcoal leading-relaxed mb-6">
            {content.about.p1}
          </p>
          <p className="text-lg text-emanatis-charcoal leading-relaxed">
            {content.about.p2}
          </p>
        </div>
      </section>

      {/* Listings Section */}
      <section id="listings" className="py-24 bg-emanatis-cream">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-emanatis-navy mb-12 text-center">
            {content.listings.title}
          </h2>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-64 bg-gradient-to-br from-emanatis-navy to-emanatis-charcoal flex items-center justify-center">
              <span className="text-6xl text-emanatis-gold font-serif">22</span>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif text-emanatis-navy mb-2">
                {content.listings.galatsi.name}
              </h3>
              <p className="text-emanatis-charcoal mb-4">{content.listings.galatsi.location}</p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="px-4 py-2 bg-emanatis-cream rounded text-emanatis-charcoal">
                  {content.listings.galatsi.units}
                </span>
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded">
                  {content.listings.galatsi.status}
                </span>
              </div>
              <button className="px-6 py-3 bg-emanatis-gold text-emanatis-navy font-semibold rounded hover:bg-emanatis-navy hover:text-white transition-colors">
                {content.listings.galatsi.cta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Golden Visa Section */}
      <section id="goldenVisa" className="py-24 bg-emanatis-navy text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif mb-8">
            {content.goldenVisa.title}
          </h2>
          <p className="text-xl mb-4">{content.goldenVisa.p1}</p>
          <p className="text-3xl text-emanatis-gold font-semibold mb-4">{content.goldenVisa.p2}</p>
          <p className="text-lg opacity-80 mb-8">{content.goldenVisa.p3}</p>
          <button className="px-8 py-4 bg-emanatis-gold text-emanatis-navy font-semibold rounded hover:bg-white transition-colors">
            {content.goldenVisa.cta}
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-emanatis-navy mb-12 text-center">
            {content.contact.title}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-emanatis-navy mb-2">Address</h4>
                <p className="text-emanatis-charcoal">{content.contact.address}</p>
              </div>
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-emanatis-navy mb-2">Phone</h4>
                <a href={`tel:${content.contact.phone}`} className="text-emanatis-gold hover:underline">
                  {content.contact.phone}
                </a>
              </div>
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-emanatis-navy mb-2">Email</h4>
                <a href={`mailto:${content.contact.email}`} className="text-emanatis-gold hover:underline">
                  {content.contact.email}
                </a>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-emanatis-navy mb-2">Hours</h4>
                <p className="text-emanatis-charcoal">{content.contact.hours}</p>
              </div>
            </div>
            
            <form className="space-y-6">
              <input
                type="text"
                placeholder={content.contact.form.name}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-emanatis-gold"
              />
              <input
                type="email"
                placeholder={content.contact.form.email}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-emanatis-gold"
              />
              <input
                type="tel"
                placeholder={content.contact.form.phone}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-emanatis-gold"
              />
              <textarea
                placeholder={content.contact.form.message}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-emanatis-gold"
              />
              <button
                type="submit"
                className="w-full py-4 bg-emanatis-gold text-emanatis-navy font-semibold rounded hover:bg-emanatis-navy hover:text-white transition-colors"
              >
                {content.contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-emanatis-charcoal text-white text-center">
        <p className="text-sm opacity-70">{content.footer.copyright}</p>
        <div className="mt-4 flex justify-center gap-6">
          <a href="https://www.instagram.com/emanatisluxuryliving/" target="_blank" rel="noopener noreferrer" className="hover:text-emanatis-gold">
            Instagram
          </a>
          <a href="https://www.linkedin.com/company/emanatis-luxury-living/about/" target="_blank" rel="noopener noreferrer" className="hover:text-emanatis-gold">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
