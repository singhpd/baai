import React from 'react';
import { motion } from 'framer-motion';
import { Zap, UtensilsCrossed, Mouse as House, Heart, Star, Check, ArrowRight, Phone, Mail, MapPin, Shield, Clock, Users } from 'lucide-react';

const services = [
  {
    icon: House,
    title: "House Cleaning",
    description: "Professional deep cleaning for your entire home with premium eco-friendly products and meticulous attention to detail",
    features: ["Deep cleaning", "Eco-friendly products", "Flexible scheduling"],
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Zap,
    title: "Floor Mopping",
    description: "Specialized floor care for all surfaces using premium cleaning solutions and advanced techniques",
    features: ["All floor types", "Premium solutions", "Streak-free finish"],
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: UtensilsCrossed,
    title: "Home Cooking",
    description: "Delicious, healthy meals prepared fresh in your own kitchen by experienced culinary professionals",
    features: ["Custom menus", "Fresh ingredients", "Dietary accommodations"],
    color: "from-green-500 to-green-600"
  },
  {
    icon: Heart,
    title: "Babysitting",
    description: "Trusted, experienced caregivers who provide loving, attentive care for your precious little ones",
    features: ["Background verified", "Experienced caregivers", "Flexible scheduling"],
    color: "from-pink-500 to-pink-600"
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Working Mother",
    content: "Baai has been a lifesaver! Their cleaning service is thorough and the staff is incredibly professional. I finally have my weekends back.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Business Executive",
    content: "The home cooking service is amazing. Fresh, healthy meals prepared exactly how I like them. Worth every penny.",
    rating: 5
  },
  {
    name: "Emma Davis",
    role: "New Parent",
    content: "Their babysitters are wonderful with our daughter. We feel completely comfortable and our little one loves them.",
    rating: 5
  }
];

const pricingPlans = [
  {
    name: "Essential",
    price: "29",
    period: "per visit",
    description: "Perfect for occasional cleaning needs",
    features: [
      "Basic house cleaning",
      "2-3 hour service",
      "Eco-friendly products",
      "Flexible scheduling"
    ],
    popular: false
  },
  {
    name: "Premium",
    price: "199",
    period: "per month",
    description: "Comprehensive home care package",
    features: [
      "Weekly cleaning service",
      "Floor mopping included",
      "Kitchen deep clean",
      "Priority scheduling",
      "Quality guarantee"
    ],
    popular: true
  },
  {
    name: "Luxury",
    price: "399",
    period: "per month",
    description: "Complete household management",
    features: [
      "All Premium features",
      "Cooking service (3x/week)",
      "Babysitting (10 hours)",
      "24/7 support",
      "Dedicated team"
    ],
    popular: false
  }
];

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="text-2xl font-display font-bold text-gray-900 tracking-tight"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              Baai
            </motion.div>
            <nav className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Services</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Pricing</a>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Reviews</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Contact</a>
            </nav>
            <motion.button 
              className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 leading-tight mb-6 text-balance">
                Premium Home
                <span className="text-gray-700 block">Services</span>
                Made Simple
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed font-medium">
                Experience the luxury of a perfectly maintained home with our professional cleaning, cooking, and childcare services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  className="bg-gray-900 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-gray-800 transition-all duration-200 flex items-center justify-center group shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button 
                  className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-2xl text-lg font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl text-center group hover:scale-105 transition-transform duration-200">
                    <House className="h-8 w-8 text-blue-600 mx-auto mb-3" strokeWidth={1.5} />
                    <p className="text-sm font-semibold text-gray-800">Cleaning</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl text-center group hover:scale-105 transition-transform duration-200">
                    <UtensilsCrossed className="h-8 w-8 text-green-600 mx-auto mb-3" strokeWidth={1.5} />
                    <p className="text-sm font-semibold text-gray-800">Cooking</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl text-center group hover:scale-105 transition-transform duration-200">
                    <Zap className="h-8 w-8 text-purple-600 mx-auto mb-3" strokeWidth={1.5} />
                    <p className="text-sm font-semibold text-gray-800">Mopping</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-2xl text-center group hover:scale-105 transition-transform duration-200">
                    <Heart className="h-8 w-8 text-pink-600 mx-auto mb-3" strokeWidth={1.5} />
                    <p className="text-sm font-semibold text-gray-800">Babysitting</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-6 mb-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900 mb-1">500+</p>
                      <p className="text-sm text-gray-600 font-medium">Happy Families</p>
                    </div>
                    <div className="w-px h-12 bg-gray-200"></div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Shield className="h-5 w-5 text-green-600 mr-1" strokeWidth={1.5} />
                        <p className="text-2xl font-bold text-gray-900">100%</p>
                      </div>
                      <p className="text-sm text-gray-600 font-medium">Verified</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6 text-balance">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              Professional home services tailored to your lifestyle, delivered with care and precision.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:border-gray-200"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className={`bg-gradient-to-br ${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="h-8 w-8 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed font-medium">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600 font-medium">
                      <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" strokeWidth={2} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6 text-balance">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 font-medium">
              Real experiences from families who trust Baai with their home care.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" strokeWidth={1} />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed font-medium">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900 font-display">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm font-medium">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6 text-balance">Choose Your Plan</h2>
            <p className="text-xl text-gray-600 font-medium">
              Flexible pricing options to fit your needs and budget.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                className={`rounded-2xl p-8 relative ${
                  plan.popular 
                    ? 'bg-gray-900 text-white shadow-2xl scale-105 border border-gray-800' 
                    : 'bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className={`text-2xl font-display font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                      ${plan.price}
                    </span>
                    <span className={`text-lg font-medium ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                      /{plan.period}
                    </span>
                  </div>
                  <p className={`font-medium ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check className={`h-5 w-5 mr-3 flex-shrink-0 ${
                        plan.popular ? 'text-gray-300' : 'text-green-500'
                      }`} />
                      <span className={`font-medium ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-white text-gray-900 hover:bg-gray-100 shadow-lg'
                      : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Choose {plan.name}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6 text-balance">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-600 mb-8 font-medium">
                Book your first service today and experience the Baai difference.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-gray-100 p-3 rounded-2xl mr-4">
                    <Phone className="h-6 w-6 text-gray-700" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 font-display">Call Us</p>
                    <p className="text-gray-600 font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-gray-100 p-3 rounded-2xl mr-4">
                    <Mail className="h-6 w-6 text-gray-700" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 font-display">Email</p>
                    <p className="text-gray-600 font-medium">hello@baai.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-gray-100 p-3 rounded-2xl mr-4">
                    <MapPin className="h-6 w-6 text-gray-700" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 font-display">Service Areas</p>
                    <p className="text-gray-600 font-medium">New York, LA, Chicago</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 font-medium"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 font-medium"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 font-medium"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 font-medium"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Needed
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 font-medium">
                    <option>House Cleaning</option>
                    <option>Floor Mopping</option>
                    <option>Home Cooking</option>
                    <option>Babysitting</option>
                    <option>Multiple Services</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 font-medium resize-none"
                    placeholder="Tell us about your needs..."
                  />
                </div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-gray-900 text-white py-4 px-6 rounded-2xl font-semibold hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-display font-bold mb-4">Baai</h3>
              <p className="text-gray-400 font-medium">
                Premium home services that give you more time for what matters most.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 font-display">Services</h4>
              <ul className="space-y-2 text-gray-400 font-medium">
                <li>House Cleaning</li>
                <li>Floor Mopping</li>
                <li>Home Cooking</li>
                <li>Babysitting</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 font-display">Company</h4>
              <ul className="space-y-2 text-gray-400 font-medium">
                <li>About Us</li>
                <li>Careers</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 font-display">Contact</h4>
              <ul className="space-y-2 text-gray-400 font-medium">
                <li>+1 (555) 123-4567</li>
                <li>hello@baai.com</li>
                <li>New York, LA, Chicago</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p className="font-medium">&copy; 2025 Baai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;