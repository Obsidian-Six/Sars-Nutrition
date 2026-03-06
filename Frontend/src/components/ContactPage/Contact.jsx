import React, { useState } from 'react';
import { ChevronDown, Send, Loader2, Phone, Mail, MessageCircle, Globe, CheckCircle } from 'lucide-react';

const ContactPage = () => {

  const initialForm = {
    firstName: '', lastName: '', company: '', email: '',
    country: '', department: '', inquiryType: '', industry: '',
    application: '', brand: '', message: '', agreed: false, subscribe: 'yes'
  };

  const [formData, setFormData] = useState(initialForm);

  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);


  
  const countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
    "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic",
    "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
    "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
    "Haiti", "Honduras", "Hungary",
    "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy",
    "Jamaica", "Japan", "Jordan",
    "Kazakhstan", "Kenya", "Kiribati", "Korea, North", "Korea, South", "Kosovo", "Kuwait", "Kyrgyzstan",
    "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
    "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
    "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway",
    "Oman",
    "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar",
    "Romania", "Russia", "Rwanda",
    "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
    "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States of America", "Uruguay", "Uzbekistan",
    "Vanuatu", "Vatican City", "Venezuela", "Vietnam",
    "Yemen",
    "Zambia", "Zimbabwe"
  ];
  // Data Integrated from your screenshots
  const departments = [
    "Administration", "R&D (Research & Development)", "Marketing",
    "Purchasing / Procurement", "Product Development", "Regulatory / Legal",
    "Sales", "Operations", "IT", "Finance & Accounting",
    "Manufacturing", "Quality Control / Quality Assurance", "HR", "Student", "Others"
  ];

  const applications = [
    "Seasoning & spices", "Soups & stock", "Spreads dips & pastes", "Confectionery",
    "Baking & Grains", "Beverages", "Dairy", "Alternative fish/meat",
    "Canned goods", "Dry mix", "Instant food (instant noodles, etc.)",
    "Meat and processed meat", "Other savory flavors", "Pastes",
    "Ready meals (HMR incl.)", "Sauces & dressings", "Savory snacks (chips, snacks, etc.)",
    "Seafood and processed seafood", "Desserts"
  ];

  const inquiryTypes = ["General", "IR", "Media", "Product Information", "Product Procurement", "Sample Request"];
  const industries = ["Human Taste & Nutrition", "Animal Nutrition & Health", "Plant Nutrition & Health", "Biomaterials"];
  const brands = [
    "TasteNrich SOLUTION", "TasteNrich HYBIND", "TasteNrich INNO",
    "FlavorNrich", "MIPOONG", "CJ TIDE", "AMINATURE", "BiomeNrich", "Others"
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setSubmissionError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.agreed) {
      setSubmissionError('Please agree to the privacy policy.');
      return;
    }
    setIsSending(true);
    setSubmissionError(null);

    try {
      const res = await fetch("https://sheetdb.io/api/v1/vuc5nkqtxy05q", {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ data: [formData] })
      });

      if (res.ok) {
        setFormData(initialForm);
        setIsSubmitted(true);
        setSubmissionError(null);
      } else {
        const txt = await res.text();
        console.error('SheetDB error', res.status, txt);
        setSubmissionError('Failed to submit. Please try again later.');
      }
    } catch (err) {
      console.error(err);
      setSubmissionError('Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  // CLEAN DESIGN TOKENS (No Serifs, No Italics)
  const inputClass = "w-full border-b border-stone-300 py-3 outline-none focus:border-green-800 transition-all text-sm text-stone-800 placeholder:text-transparent peer bg-transparent font-sans";
  const labelClass = "absolute left-0 -top-3.5 text-stone-500 text-[10px] font-bold uppercase tracking-[0.15em] peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-green-800 transition-all pointer-events-none font-sans";

  return (
<div className="bg-[#FCFAF7] font-sans selection:bg-green-100 text-stone-900">

      {/* --- HERO SECTION (Natural Image, No Green Effect) --- */}
      <div className="relative h-[450px] flex items-center justify-center bg-stone-900">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          alt="Office environment"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-white text-3xl md:text-5xl font-bold tracking-[0.2em] uppercase mb-6">
            Connect With Us
          </h1>
          <p className="text-white text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-medium uppercase tracking-wider opacity-90">
            We appreciate your interest in Sars Nutrition . <br />
            Our global team is ready to support your business growth.
          </p>
        </div>
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#FCFAF7] to-transparent"></div>
      </div>

      {/* --- FORM SECTION --- */}
      <div className="max-w-6xl mx-auto px-6 -mt-20 relative z-20 pb-12 font-sans">
        <div className="bg-white shadow-xl rounded-none p-8 md:p-20 border border-stone-100">
          <div className="mb-16 text-center">
            <div className="w-12 h-[2px] bg-green-800 mx-auto mb-4"></div>
            <h2 className="uppercase tracking-[0.4em] text-xs font-bold text-stone-400">Request Information</h2>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-14">
              {submissionError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded">
                  {submissionError}
                </div>
              )}
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">

              <div className="relative">
                <input name="firstName" value={formData.firstName} onChange={handleChange} type="text" placeholder=" " className={inputClass} required />
                <label className={labelClass}>First Name <span className="text-green-700">*</span></label>
              </div>
              <div className="relative">
                <input name="lastName" value={formData.lastName} onChange={handleChange} type="text" placeholder=" " className={inputClass} required />
                <label className={labelClass}>Last Name <span className="text-green-700">*</span></label>
              </div>

              <div className="relative">
                <input name="company" value={formData.company} onChange={handleChange} type="text" placeholder=" " className={inputClass} required />
                <label className={labelClass}>Company <span className="text-green-700">*</span></label>
              </div>
              <div className="relative">
                <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder=" " className={inputClass} required />
                <label className={labelClass}>Work E-mail <span className="text-green-700">*</span></label>
              </div>

              <div className="relative">
                <select name="country" value={formData.country} onChange={handleChange} className={`appearance-none ${inputClass}`} required>
                  <option value=""></option>
                  {countries.map((country)=>(
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
                <label className={labelClass}>Region / Country <span className="text-green-700">*</span></label>
                <ChevronDown className="absolute right-0 bottom-3 text-green-800" size={16} />
              </div>
              <div className="relative">
                <select name="department" value={formData.department} onChange={handleChange} className={`appearance-none ${inputClass}`} required>
                  <option value=""></option>
                  {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                </select>
                <label className={labelClass}>Department <span className="text-green-700">*</span></label>
                <ChevronDown className="absolute right-0 bottom-3 text-green-800" size={16} />
              </div>

              <div className="relative">
                <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} className={`appearance-none ${inputClass}`} required>
                  <option value=""></option>
                  {inquiryTypes.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
                <label className={labelClass}>Inquiry Type <span className="text-green-700">*</span></label>
                <ChevronDown className="absolute right-0 bottom-3 text-green-800" size={16} />
              </div>
              <div className="relative">
                <select name="industry" value={formData.industry} onChange={handleChange} className={`appearance-none ${inputClass}`} required>
                  <option value=""></option>
                  {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                </select>
                <label className={labelClass}>Industry Segment <span className="text-green-700">*</span></label>
                <ChevronDown className="absolute right-0 bottom-3 text-green-800" size={16} />
              </div>

              <div className="relative">
                <select name="application" value={formData.application} onChange={handleChange} className={`appearance-none ${inputClass}`} required>
                  <option value=""></option>
                  {applications.map(app => <option key={app} value={app}>{app}</option>)}
                </select>
                <label className={labelClass}>Application <span className="text-green-700">*</span></label>
                <ChevronDown className="absolute right-0 bottom-3 text-green-800" size={16} />
              </div>
              <div className="relative">
                <select name="brand" value={formData.brand} onChange={handleChange} className={`appearance-none ${inputClass}`} required>
                  <option value=""></option>
                  {brands.map(brand => <option key={brand} value={brand}>{brand}</option>)}
                </select>
                <label className={labelClass}>Brand <span className="text-green-700">*</span></label>
                <ChevronDown className="absolute right-0 bottom-3 text-green-800" size={16} />
              </div>
            </div>

            <div className="relative pt-4">
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder=" " className={`${inputClass} min-h-[100px] resize-none`} />
              <label className={labelClass}>Message / Requirements</label>
            </div>

            <div className="p-8 bg-stone-50 border-l-4 border-green-800">
              <div className="flex items-start gap-4 mb-4">
                <input
                  type="checkbox"
                  id="agreed"
                  name="agreed"
                  checked={formData.agreed}
                  onChange={handleChange}
                  className="mt-1 w-5 h-5 accent-green-800 cursor-pointer"
                  required
                />
                <label htmlFor="agreed" className="text-[12px] text-stone-600 leading-relaxed uppercase tracking-wider font-bold">
                  I agree to the Privacy Policy and consent to the collection of my information.
                </label>
              </div>
            </div>

            <div className="flex justify-center pt-6">
              <button
                type="submit"
                disabled={isSending}
                className="bg-green-950 text-white px-20 py-5 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-green-800 transition-all flex items-center gap-4 shadow-lg"
              >
                {isSending ? <Loader2 className="animate-spin" size={16} /> : "Submit Inquiry"}
                {!isSending && <Send size={14} />}
              </button>
            </div>
            </form>
          ) : (
            <div className="text-center py-14">
              <CheckCircle size={72} className="mx-auto mb-6 text-green-700" />
              <h3 className="text-3xl font-bold mb-2">Message Sent!</h3>
              <p className="text-stone-600 mb-6">Thank you — our team will get back to you shortly.</p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-green-800 font-bold border-b-2 border-green-800"
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>
      {/* --- CONTACT CARDS (Updated with functional href links) --- */}
      <div className="max-w-6xl mx-auto px-6 py-24 border-t border-stone-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Phone size={24} />,
              title: '+91 9876543210',
              sub: 'Call Support',
              label: 'Contact Us',
              link: 'tel:+919876543210'
            },
            {
              icon: <MessageCircle size={24} />,
              title: 'Chat With Us',
              sub: 'Instant Help',
              label: 'Chat',
              link: 'https://wa.me/+919876543210' // Replace with actual chat URL
            },
            {
              icon: <Mail size={24} />,
              title: 'info@sarsnutritionindia.com',
              sub: 'Email Inquiry',
              label: 'Email',
              link: 'mailto:info@sarsnutritionindia.com'
            },
            
            {
              icon: <Globe size={24} />,
              title: 'Reach out on WhatsApp',
              sub: 'Global Link',
              label: 'WhatsApp',
              link: 'https://wa.me/+919876543210'
            }
          ].map((card, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 bg-white border border-stone-100 group hover:border-green-800 transition-all">
              <div className="text-green-700 mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h4 className="text-stone-900 font-bold text-[11px] uppercase tracking-widest mb-2 truncate w-full px-2">
                {card.title}
              </h4>
              <p className="text-stone-400 text-[9px] uppercase tracking-[0.2em] mb-6">
                {card.sub}
              </p>
              <a
                href={card.link}
                target={card.link.startsWith('http') ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="text-[10px] font-bold uppercase tracking-widest px-6 py-2 border border-green-800 text-green-800 hover:bg-green-800 hover:text-white transition-all inline-block"
              >
                {card.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;