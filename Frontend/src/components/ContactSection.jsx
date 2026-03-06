import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Loader2, ChevronDown } from 'lucide-react';

const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionButton = motion.button;

const ContactSection = () => {
  const initialForm = {
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    country: '',
    department: '',
    inquiryType: '',
    application: '',
    brand: '',
    message: '',
    department_alt: ''
  };

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submissionError, setSubmissionError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(p => ({
      ...p,
      [name]: type === 'checkbox' ? checked : value
    }));
    setSubmissionError(null);
  };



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

  const inquiryTypes = [
    "General",
    "IR",
    "Media",
    "Product Information",
    "Product Procurement",
    "Sample Request"
  ];

  const industryOptions = [
    "Human Taste & Nutrition",
    "Animal Nutrition & Health",
    "Plant Nutrition & Health",
    "Biomaterials"
  ];

  const departments = [
    "Administration",
    "R&D (Research & Development)",
    "Marketing",
    "Purchasing / Procurement",
    "Product Development",
    "Regulatory / Legal",
    "Sales",
    "Operations",
    "IT",
    "Finance & Accounting",
    "Manufacturing",
    "Quality Control / Quality Assurance",
    "HR",
    "Student",
    "Others"
  ];
  const brands = [
    "TasteNrich SOLUTION", "TasteNrich HYBIND", "TasteNrich INNO",
    "FlavorNrich", "MIPOONG", "CJ TIDE", "AMINATURE", "BiomeNrich", "Others"
  ];

  const applications = [
    "Seasoning & spices", "Soups & stock", "Spreads dips & pastes", "Confectionery",
    "Baking & Grains", "Beverages", "Dairy", "Alternative fish/meat",
    "Canned goods", "Dry mix", "Instant food (instant noodles, etc.)",
    "Meat and processed meat", "Other savory flavors", "Pastes",
    "Ready meals (HMR incl.)", "Sauces & dressings", "Savory snacks (chips, snacks, etc.)",
    "Seafood and processed seafood", "Desserts"
  ];
  
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setIsSending(true);
    setSubmissionError(null);

    try {
      const response = await fetch("https://sheetdb.io/api/v1/vuc5nkqtxy05q", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: [formData] }),
      });

      const respText = await response.text();
      // try to parse JSON for better logs
      let respBody = respText;
      try { respBody = JSON.parse(respText); } catch (e) { console.log(e); }

      if (response.ok) {
        console.log('SheetDB response:', respBody);
        setIsSubmitted(true);
        setFormData(initialForm);
      } else {
        console.error('SheetDB error:', response.status, respBody);
        setSubmissionError('Failed to submit. See console for details.');
      }
    } catch (err) {
      console.error('Network error when posting to SheetDB', err);
      setSubmissionError('Network error. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  // UI Components to match the site typography
  const Label = ({ text, required }) => (
    <label className="block text-[11px] text-stone-500 uppercase tracking-wider mb-1 font-semibold">
      {text}{required && <span className="text-orange-600 ml-0.5">*</span>}
    </label>
  );

  const inputClass = "w-full border-b border-gray-300 py-2 outline-none focus:border-orange-500 transition-colors text-sm text-stone-700 placeholder:text-transparent";

  return (
    <MotionSection
      id="contact"
      /* Removed full-screen min height and large bottom padding so section scrolls normally */
        className="relative bg-white pt-32 pb-20 font-['Inter']"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Scientific Header Section */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-12 bg-orange-600"></span>
            <span className="text-orange-600 font-black text-[11px] uppercase tracking-[0.5em]">
              Inquiry Protocol
            </span>
          </div>
          <h2 className="text-6xl font-black text-slate-900 uppercase tracking-tighter leading-[0.9]">
            Contact Us <br />
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <MotionDiv
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <form onSubmit={handleSubmit} className="space-y-10">
                {submissionError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded">
                    {submissionError}
                  </div>
                )}
                {/* 2-Column Grid */}
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">

                  {/* Row 1 */}
                  <div>
                    <Label text="First Name" required />
                    <input name="firstName" value={formData.firstName} onChange={handleChange} required className={inputClass} />
                  </div>
                  <div>
                    <Label text="Last Name" required />
                    <input name="lastName" value={formData.lastName} onChange={handleChange} required className={inputClass} />
                  </div>

                  {/* Row 2 */}
                  <div>
                    <Label text="Company" required />
                    <input name="company" value={formData.company} onChange={handleChange} required className={inputClass} />
                  </div>
                  <div>
                    <Label text="E-mail" required />
                    <input name="email" type="email" value={formData.email} onChange={handleChange} required className={inputClass} />
                  </div>

                  <div className="relative">
                    <Label text="Country" required />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className={`appearance-none ${inputClass}`}
                    >
                      <option value="">Select Country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-0 bottom-3 text-orange-500 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <Label text="Department" required />
                    <select name="department" value={formData.department} onChange={handleChange} required className={`appearance-none ${inputClass}`}>
                      <option value="">Select Department</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}> {dept}</option>
                      ))
                      }
                    </select>
                    <ChevronDown size={16} className="absolute right-0 bottom-3 text-orange-500 pointer-events-none" />
                  </div>

                  {/* Row 4 */}
                  <div className="relative">
                    <Label text="Inquiry Type" required />
                    <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} required className={`appearance-none ${inputClass}`}>
                      <option value="">Select Inquiry Type</option>
                      {inquiryTypes.map((inq) => (
                        <option key={inq} value={inq} > {inq}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-0 bottom-3 text-orange-500 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <Label text="Human Taste & Nutrition" />
                    <select name="department_alt" value={formData.department_alt} onChange={handleChange} className={`appearance-none ${inputClass}`}>
                      <option value="">Select Option</option>
                      {industryOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-0 bottom-3 text-orange-500 pointer-events-none" />
                  </div>

                  {/* Row 5 */}
                  <div className="relative">
                    <Label text="Application" required />
                    <select name="application" value={formData.application} onChange={handleChange} required className={`appearance-none ${inputClass}`}>
                      <option value="">Select Application</option>
                      {applications.map((app) => (
                        <option key={app} value={app}>{app}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-0 bottom-3 text-orange-500 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <Label text="Brand" required />
                    <select name="brand" value={formData.brand} onChange={handleChange} required className={`appearance-none ${inputClass}`}>
                      <option value="">Select Brand</option>
                      {brands.map((app) => (
                        <option key={app} value={app}>{app}</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-0 bottom-3 text-orange-500 pointer-events-none" />
                  </div>
                </div>

                {/* Message Box */}
                <div className="w-full">
                  <label className="text-[11px] text-gray-500 uppercase tracking-wider mb-1 block">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="1"
                    className="w-full border-b border-gray-300 py-2 outline-none focus:border-orange-500 transition-colors text-sm resize-none"
                  />
                </div>


                {/* Submit Button */}
                <div className="flex justify-center pt-6">
                  <MotionButton
                    type="submit"
                    disabled={isSending}
                    aria-busy={isSending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-black text-white px-12 py-3.5 font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-lg"
                  >
                    {isSending ? <Loader2 className="animate-spin" size={16} /> : <>Submit Inquiry <Send size={14} /></>}
                  </MotionButton>
                </div>
              </form>
            </MotionDiv>
          ) : (
            <MotionDiv
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <CheckCircle size={60} className="mx-auto mb-4 text-orange-600" />
              <h3 className="text-3xl font-black text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-600 mb-8">Our team will get back to you shortly.</p>
              <button onClick={() => setIsSubmitted(false)} className="text-orange-600 font-bold border-b-2 border-orange-600">
                Send another message
              </button>
            </MotionDiv>
          )}
        </AnimatePresence>
      </div>
    </MotionSection>
  );
};

export default ContactSection;