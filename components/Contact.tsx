import React from 'react'
import { LinearGradient } from 'react-text-gradients'

const Contact = () => {
  return (
    <section
        id="work"
        className="w-full bg-neutral-800 py-20 px-6 "
      >
      <div className='max-w-5xl mx-auto items-center'>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        <LinearGradient gradient={['to left', '#17acff ,#ff68f0']}>
          Contact Me
        </LinearGradient>
      </h2>
      </div>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden rounded-3xl">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4 animate-pulse">
              Contact Me
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Mari berkolaborasi dan wujudkan ide-ide luar biasa bersama. Saya siap membantu proyek Anda!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-12 mx-auto "> 
            {/* Bagian Atas Costum */}
            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-500 group shadow-2xl hover:shadow-blue-500/20">
              <h2 className="text-3xl font-bold text-white mb-6 group-hover:text-blue-300 transition-colors">
                Kirim Pesan
              </h2>
              
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300" htmlFor="name">
                      Nama
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      // value={formData.name}
                      // onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/10"
                      placeholder="Nama Anda"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300" htmlFor="email">
                      Email
                    </label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      // value={formData.email}
                      // onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/10"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300" htmlFor="subject">
                    Subjek
                  </label>
                  <input 
                    type="text" 
                    id="subject"
                    name="subject"
                    // value={formData.subject}
                    // onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/10"
                    placeholder="Topik pembahasan"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300" htmlFor="message">
                    Pesan
                  </label>
                  <textarea 
                    id="message"
                    name="message"
                    // value={formData.message}
                    // onChange={handleInputChange}
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/10 resize-none"
                    placeholder="Ceritakan tentang proyek atau ide Anda..."
                  />
                </div>
                
                <button 
                  // onClick={handleSubmit}
                  // disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold py-4 px-8 rounded-xl hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 group disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                >
                  <span className="flex items-center justify-center gap-2">
                    {/* {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    )}
                    {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'} */}
                  </span>
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Contact Cards */}
              {/* <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div 
                      key={index}
                      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-500 group cursor-pointer hover:scale-105 shadow-lg hover:shadow-xl"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${info.gradient} rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className={`text-lg font-semibold text-white ${info.hoverColor} transition-colors`}>
                            {info.title}
                          </h3>
                          <p className="text-gray-300">{info.value}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div> */}

              {/* Social Media */}
              {/* <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-lg">
                <h3 className="text-xl font-semibold text-white mb-4">Ikuti Saya</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <a 
                        key={index}
                        href={social.href}
                        className={`w-12 h-12 bg-gradient-to-r ${social.gradient} rounded-xl flex items-center justify-center hover:scale-110 transition-transform group shadow-lg hover:shadow-xl`}
                      >
                        <IconComponent className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
                      </a>
                    );
                  })}
                </div>
              </div> */}
            </div>
          </div>

          {/* Success Modal */}
          {/* {showSuccess && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 max-w-md mx-4 text-center shadow-2xl animate-in zoom-in duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Pesan Terkirim!</h3>
                <p className="text-gray-300 mb-6">Terima kasih atas pesan Anda. Saya akan membalas segera.</p>
                <button 
                  onClick={closeSuccess}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-105 shadow-lg"
                >
                  OK
                </button>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  </section>
  )
}

export default Contact
