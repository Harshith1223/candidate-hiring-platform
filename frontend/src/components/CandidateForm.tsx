import React, { useState, useEffect } from 'react';
import { User, GraduationCap, BookOpen, Save, CheckCircle, Briefcase, FileText, Phone, Mail, MapPin, Award, Users, Plus, Trash2 } from 'lucide-react';

type CandidateFormProps = {
  token: string;
};

export default function CandidateForm({ token }: CandidateFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const [formData, setFormData] = useState({
    post_applied_for: '',
    department: '',
    application_id: '',
    full_name: '',
    parent_name: '',
    dob: '',
    gender: '',
    category: '',
    nationality: '',
    id_proof_type: '',
    id_proof_number: '',
    mobile: '',
    email_id: '',
    correspondence_address: '',
    permanent_address: '',
    linkedin_portfolio: '',
    research_specialization: '',
    phd_thesis_title: '',
    phd_completion_date: '',
    supervisor_details: '',
    journal_papers_count: 0,
    q1_q2_papers_count: 0,
    scopus_id: '',
    conference_papers: '',
    books_chapters: '',
    subjects_taught: '',
    workshops_fdp: '',
    projects_consultancy: '',
    patents: '',
  });

  const [education, setEducation] = useState([{ degree: '', discipline: '', institute: '', year: '', percentage: '', division: '' }]);
  const [experience, setExperience] = useState([{ organization: '', designation: '', type: '', from: '', to: '', responsibilities: '' }]);
  const [references, setReferences] = useState([{ name: '', designation: '', organization: '', contact: '' }]);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch('/api/candidate/details', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setFormData(prev => ({ ...prev, ...data }));
          if (data.education_json) setEducation(JSON.parse(data.education_json));
          if (data.experience_json) setExperience(JSON.parse(data.experience_json));
          if (data.references_json) setReferences(JSON.parse(data.references_json));
        }
      } catch (err) {
        console.error('Failed to fetch details');
      }
    };
    fetchDetails();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const payload = {
      ...formData,
      education_json: JSON.stringify(education),
      experience_json: JSON.stringify(experience),
      references_json: JSON.stringify(references)
    };

    try {
      const res = await fetch('/api/candidate/details', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const updatedData = await res.json();
        setFormData(prev => ({ ...prev, application_id: updatedData.application_id }));
        setMessage('Progress saved successfully!');
      } else {
        setMessage('Failed to save progress.');
      }
    } catch (err) {
      setMessage('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addEducation = () => setEducation([...education, { degree: '', discipline: '', institute: '', year: '', percentage: '', division: '' }]);
  const removeEducation = (index: number) => setEducation(education.filter((_, i) => i !== index));
  const handleEducationChange = (index: number, field: string, value: string) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [field]: value };
    setEducation(updated);
  };

  const addExperience = () => setExperience([...experience, { organization: '', designation: '', type: '', from: '', to: '', responsibilities: '' }]);
  const removeExperience = (index: number) => setExperience(experience.filter((_, i) => i !== index));
  const handleExperienceChange = (index: number, field: string, value: string) => {
    const updated = [...experience];
    updated[index] = { ...updated[index], [field]: value };
    setExperience(updated);
  };

  const addReference = () => setReferences([...references, { name: '', designation: '', organization: '', contact: '' }]);
  const removeReference = (index: number) => setReferences(references.filter((_, i) => i !== index));
  const handleReferenceChange = (index: number, field: string, value: string) => {
    const updated = [...references];
    updated[index] = { ...updated[index], [field]: value };
    setReferences(updated);
  };

  const steps = [
    { title: 'Basic Info', icon: <FileText size={18} /> },
    { title: 'Personal', icon: <User size={18} /> },
    { title: 'Contact', icon: <Phone size={18} /> },
    { title: 'Education', icon: <GraduationCap size={18} /> },
    { title: 'Research', icon: <Award size={18} /> },
    { title: 'Experience', icon: <Briefcase size={18} /> },
    { title: 'Publications', icon: <BookOpen size={18} /> },
    { title: 'Contributions', icon: <Plus size={18} /> },
    { title: 'References', icon: <Users size={18} /> },
  ];

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Recruitment Portal</h1>
          <p className="text-text-secondary">Faculty Application Form - Institute of Technology</p>
          {formData.application_id && (
            <span className="inline-block mt-2 px-3 py-1 bg-accent-blue/10 text-accent-blue text-[10px] font-bold rounded border border-accent-blue/20">
              APP ID: {formData.application_id}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {steps.map((s, i) => (
            <button 
              key={i}
              onClick={() => setStep(i + 1)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${step === i + 1 ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/20' : 'bg-card border border-border text-text-secondary hover:bg-white/5'}`}
              title={s.title}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Basic Application Details */}
        {step === 1 && (
          <div className="bento-card animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="card-title">
              <span className="flex items-center gap-2"><FileText size={14} /> 1. Basic Application Details</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Post Applied For</label>
                <select 
                  name="post_applied_for" value={formData.post_applied_for} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                >
                  <option value="">Select Post</option>
                  <option value="Professor">Professor</option>
                  <option value="Associate Professor">Associate Professor</option>
                  <option value="Assistant Professor">Assistant Professor</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Department</label>
                <input 
                  type="text" name="department" value={formData.department} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                  placeholder="e.g. Computer Science"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Personal Information */}
        {step === 2 && (
          <div className="bento-card animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="card-title">
              <span className="flex items-center gap-2"><User size={14} /> 2. Personal Information</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" name="full_name" value={formData.full_name} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Parent's Name</label>
                <input 
                  type="text" name="parent_name" value={formData.parent_name} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Date of Birth</label>
                <input 
                  type="date" name="dob" value={formData.dob} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Gender</label>
                <select 
                  name="gender" value={formData.gender} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Category</label>
                <select 
                  name="category" value={formData.category} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                >
                  <option value="">Select Category</option>
                  <option value="General">General</option>
                  <option value="OBC">OBC</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="PWD">PWD</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Nationality</label>
                <input 
                  type="text" name="nationality" value={formData.nationality} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">ID Proof Type</label>
                <select 
                  name="id_proof_type" value={formData.id_proof_type} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                >
                  <option value="">Select ID Type</option>
                  <option value="Aadhar">Aadhar</option>
                  <option value="Passport">Passport</option>
                  <option value="PAN">PAN</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">ID Proof Number</label>
                <input 
                  type="text" name="id_proof_number" value={formData.id_proof_number} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Contact Details */}
        {step === 3 && (
          <div className="bento-card animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="card-title">
              <span className="flex items-center gap-2"><Phone size={14} /> 3. Contact Details</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Mobile Number</label>
                <input 
                  type="text" name="mobile" value={formData.mobile} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Email ID</label>
                <input 
                  type="email" name="email_id" value={formData.email_id} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Correspondence Address</label>
                <textarea 
                  name="correspondence_address" value={formData.correspondence_address} onChange={handleChange} rows={3}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Permanent Address</label>
                <textarea 
                  name="permanent_address" value={formData.permanent_address} onChange={handleChange} rows={3}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">LinkedIn / Portfolio URL</label>
                <input 
                  type="text" name="linkedin_portfolio" value={formData.linkedin_portfolio} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Educational Qualifications */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2"><GraduationCap size={20} /> 4. Educational Qualifications</h2>
              <button 
                type="button" onClick={addEducation}
                className="flex items-center gap-2 px-4 py-2 bg-accent-blue/10 text-accent-blue rounded-lg text-xs font-bold hover:bg-accent-blue/20 transition-all"
              >
                <Plus size={14} /> Add Education
              </button>
            </div>
            {education.map((edu, index) => (
              <div key={index} className="bento-card relative group">
                <button 
                  type="button" onClick={() => removeEducation(index)}
                  className="absolute top-4 right-4 p-2 text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/10 rounded-lg"
                >
                  <Trash2 size={16} />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Degree</label>
                    <input 
                      type="text" value={edu.degree} onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                      placeholder="e.g. PhD, M.Tech"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Discipline</label>
                    <input 
                      type="text" value={edu.discipline} onChange={(e) => handleEducationChange(index, 'discipline', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Institute / University</label>
                    <input 
                      type="text" value={edu.institute} onChange={(e) => handleEducationChange(index, 'institute', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Year of Passing</label>
                    <input 
                      type="text" value={edu.year} onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Percentage / CGPA</label>
                    <input 
                      type="text" value={edu.percentage} onChange={(e) => handleEducationChange(index, 'percentage', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Class / Division</label>
                    <input 
                      type="text" value={edu.division} onChange={(e) => handleEducationChange(index, 'division', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 5: Research Details */}
        {step === 5 && (
          <div className="bento-card animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="card-title">
              <span className="flex items-center gap-2"><Award size={14} /> 5. Research Details</span>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Area of Specialization</label>
                <input 
                  type="text" name="research_specialization" value={formData.research_specialization} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">PhD Thesis Title</label>
                <textarea 
                  name="phd_thesis_title" value={formData.phd_thesis_title} onChange={handleChange} rows={2}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">PhD Completion Date</label>
                  <input 
                    type="date" name="phd_completion_date" value={formData.phd_completion_date} onChange={handleChange}
                    className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Supervisor Details</label>
                  <input 
                    type="text" name="supervisor_details" value={formData.supervisor_details} onChange={handleChange}
                    className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 6: Work Experience */}
        {step === 6 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2"><Briefcase size={20} /> 6. Work Experience</h2>
              <button 
                type="button" onClick={addExperience}
                className="flex items-center gap-2 px-4 py-2 bg-accent-blue/10 text-accent-blue rounded-lg text-xs font-bold hover:bg-accent-blue/20 transition-all"
              >
                <Plus size={14} /> Add Experience
              </button>
            </div>
            {experience.map((exp, index) => (
              <div key={index} className="bento-card relative group">
                <button 
                  type="button" onClick={() => removeExperience(index)}
                  className="absolute top-4 right-4 p-2 text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/10 rounded-lg"
                >
                  <Trash2 size={16} />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Organization Name</label>
                    <input 
                      type="text" value={exp.organization} onChange={(e) => handleExperienceChange(index, 'organization', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Designation</label>
                    <input 
                      type="text" value={exp.designation} onChange={(e) => handleExperienceChange(index, 'designation', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Type</label>
                    <select 
                      value={exp.type} onChange={(e) => handleExperienceChange(index, 'type', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    >
                      <option value="">Select Type</option>
                      <option value="Regular">Regular</option>
                      <option value="Contract">Contract</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">From</label>
                      <input 
                        type="date" value={exp.from} onChange={(e) => handleExperienceChange(index, 'from', e.target.value)}
                        className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">To</label>
                      <input 
                        type="date" value={exp.to} onChange={(e) => handleExperienceChange(index, 'to', e.target.value)}
                        className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Responsibilities</label>
                    <textarea 
                      value={exp.responsibilities} onChange={(e) => handleExperienceChange(index, 'responsibilities', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 7: Publications & Research */}
        {step === 7 && (
          <div className="bento-card animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="card-title">
              <span className="flex items-center gap-2"><BookOpen size={14} /> 7. Publications & Research</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Total Journal Papers</label>
                <input 
                  type="number" name="journal_papers_count" value={formData.journal_papers_count} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Papers in Q1/Q2</label>
                <input 
                  type="number" name="q1_q2_papers_count" value={formData.q1_q2_papers_count} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Scopus ID</label>
                <input 
                  type="text" name="scopus_id" value={formData.scopus_id} onChange={handleChange}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2 md:col-span-3">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Conference Papers (Title, Authors, Year, Indexing)</label>
                <textarea 
                  name="conference_papers" value={formData.conference_papers} onChange={handleChange} rows={3}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2 md:col-span-3">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Books / Chapters</label>
                <textarea 
                  name="books_chapters" value={formData.books_chapters} onChange={handleChange} rows={3}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 8: Academic Contributions */}
        {step === 8 && (
          <div className="bento-card animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="card-title">
              <span className="flex items-center gap-2"><Award size={14} /> 8. Academic Contributions</span>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Subjects Taught</label>
                <textarea 
                  name="subjects_taught" value={formData.subjects_taught} onChange={handleChange} rows={2}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Workshops / FDP Organized</label>
                <textarea 
                  name="workshops_fdp" value={formData.workshops_fdp} onChange={handleChange} rows={2}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Projects / Consultancy</label>
                <textarea 
                  name="projects_consultancy" value={formData.projects_consultancy} onChange={handleChange} rows={2}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Patents</label>
                <textarea 
                  name="patents" value={formData.patents} onChange={handleChange} rows={2}
                  className="w-full bg-black/40 border border-border rounded-xl p-3 focus:border-accent-blue/50 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 9: References */}
        {step === 9 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2"><Users size={20} /> 9. References</h2>
              <button 
                type="button" onClick={addReference}
                className="flex items-center gap-2 px-4 py-2 bg-accent-blue/10 text-accent-blue rounded-lg text-xs font-bold hover:bg-accent-blue/20 transition-all"
              >
                <Plus size={14} /> Add Reference
              </button>
            </div>
            {references.map((ref, index) => (
              <div key={index} className="bento-card relative group">
                <button 
                  type="button" onClick={() => removeReference(index)}
                  className="absolute top-4 right-4 p-2 text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/10 rounded-lg"
                >
                  <Trash2 size={16} />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Name</label>
                    <input 
                      type="text" value={ref.name} onChange={(e) => handleReferenceChange(index, 'name', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Designation</label>
                    <input 
                      type="text" value={ref.designation} onChange={(e) => handleReferenceChange(index, 'designation', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Organization</label>
                    <input 
                      type="text" value={ref.organization} onChange={(e) => handleReferenceChange(index, 'organization', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Contact Details</label>
                    <input 
                      type="text" value={ref.contact} onChange={(e) => handleReferenceChange(index, 'contact', e.target.value)}
                      className="w-full bg-black/40 border border-border rounded-lg p-2 text-sm outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center pt-8 border-t border-border">
          <button 
            type="button"
            onClick={() => setStep(s => Math.max(1, s - 1))}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'bg-card border border-border hover:bg-white/5'}`}
          >
            Previous
          </button>
          
          <div className="flex gap-4">
            <button 
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-border rounded-xl font-bold hover:bg-white/10 transition-all"
            >
              <Save size={18} />
              {loading ? 'Saving...' : 'Save Draft'}
            </button>
            
            {step < 9 ? (
              <button 
                type="button"
                onClick={() => setStep(s => s + 1)}
                className="px-8 py-3 bg-accent-blue text-white rounded-xl font-bold hover:bg-accent-blue/90 transition-all shadow-lg shadow-accent-blue/20"
              >
                Next Step
              </button>
            ) : (
              <button 
                type="button"
                className="px-8 py-3 bg-accent-green text-white rounded-xl font-bold hover:bg-accent-green/90 transition-all shadow-lg shadow-accent-green/20 flex items-center gap-2"
              >
                <CheckCircle size={18} />
                Submit Application
              </button>
            )}
          </div>
        </div>

        {message && (
          <div className={`p-4 rounded-xl text-center font-bold text-sm animate-in fade-in zoom-in duration-300 ${message.includes('success') ? 'bg-accent-green/10 text-accent-green border border-accent-green/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}
