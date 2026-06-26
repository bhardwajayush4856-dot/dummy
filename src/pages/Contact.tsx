import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export function Contact() {
  useSEO(
    'Contact Us | Urban Ladder',
    'Have questions? Our team is ready to help. Contact Urban Ladder for support, inquiries, and more.'
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-stone-50 py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4">Contact Urban Ladder</h1>
          <p className="text-lg text-stone-600">Have questions? Our team is ready to help.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-2xl font-serif font-bold mb-8 text-stone-900">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-stone-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-1">Address</h3>
                  <p className="text-stone-600">45 Design Avenue<br />New Delhi, India</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-stone-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-1">Phone</h3>
                  <p className="text-stone-600">+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-stone-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-1">Email</h3>
                  <p className="text-stone-600">support@urbanladder.com</p>
                </div>
              </div>

              <div className="pt-8 border-t border-stone-200">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-stone-100 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-stone-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-2">Customer Support Hours</h3>
                    <div className="space-y-1 text-stone-600">
                      <p><span className="font-medium">Monday - Saturday:</span> 10:00 AM - 8:00 PM</p>
                      <p><span className="font-medium">Sunday:</span> 11:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-stone-50 p-8">
            <h2 className="text-2xl font-serif font-bold mb-6 text-stone-900">Send us a Message</h2>
            
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow"
                  placeholder="Your Email"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full px-4 py-3 bg-white border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow"
                  placeholder="Your Phone Number"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-shadow resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-stone-900 text-white font-medium py-3 hover:bg-stone-800 transition-colors mt-2"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
