/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Book, Briefcase, Cpu, Camera, Download } from 'lucide-react';

export default function App() {
  const [photo, setPhoto] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhoto(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 flex flex-col items-center font-sans">
      
      {/* Print Button (Hidden on print) */}
      <button 
        onClick={() => window.print()}
        className="mb-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-colors shadow-md print:hidden"
      >
        <Download className="w-4 h-4" />
        Save as PDF
      </button>

      {/* Resume Container */}
      <div className="bg-white shadow-2xl w-full max-w-[850px] flex flex-col md:flex-row overflow-hidden print:shadow-none print:max-w-none print:w-full">
        
        {/* Left Column */}
        <div className="bg-slate-800 text-white w-full md:w-[35%] p-8 flex flex-col items-center md:items-start print:bg-slate-800 print:text-white">
          
          {/* Photo */}
          <div className="relative w-40 h-40 bg-slate-300 rounded-2xl mb-8 overflow-hidden border-4 border-slate-600 flex-shrink-0 group shadow-lg">
            <img 
              src={photo || "https://image2url.com/r2/default/images/1773313174835-27778ee0-e783-43be-a26e-65097135b978.jpg"} 
              alt="Rovic M. Umagtam" 
              className="w-full h-full object-cover"
            />
            <label className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity print:hidden">
              <Camera className="w-8 h-8 mb-2" />
              <span className="text-xs font-medium text-center px-2">Click to upload your 1x1 photo</span>
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            </label>
          </div>

          {/* Contact Info */}
          <div className="w-full mb-10">
            <h2 className="text-lg font-bold border-b-2 border-slate-600 pb-2 mb-4 uppercase tracking-widest text-slate-200">Contact</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <div className="bg-slate-700 p-2 rounded-lg">
                  <Phone className="w-4 h-4 text-blue-400" />
                </div>
                <span>09480410894</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-slate-700 p-2 rounded-lg">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <span className="break-all">umagtamrovic876<br/>@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-slate-700 p-2 rounded-lg">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
                <span>125 Gabon Calasiao<br/>Pangasinan</span>
              </div>
            </div>
          </div>

          {/* Personal Info */}
          <div className="w-full">
            <h2 className="text-lg font-bold border-b-2 border-slate-600 pb-2 mb-4 uppercase tracking-widest text-slate-200">Personal Info</h2>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex justify-between border-b border-slate-700 pb-1">
                <span className="text-slate-400">Age</span>
                <span className="font-medium text-white">20</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1">
                <span className="text-slate-400">Date of Birth</span>
                <span className="font-medium text-white">05-02-2005</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1">
                <span className="text-slate-400">Gender</span>
                <span className="font-medium text-white">Male</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1">
                <span className="text-slate-400">Civil Status</span>
                <span className="font-medium text-white">Single</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1">
                <span className="text-slate-400">Height</span>
                <span className="font-medium text-white">170cm</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1">
                <span className="text-slate-400">Weight</span>
                <span className="font-medium text-white">60kg</span>
              </div>
              <div className="flex justify-between border-b border-slate-700 pb-1">
                <span className="text-slate-400">Nationality</span>
                <span className="font-medium text-white">Filipino</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Religion</span>
                <span className="font-medium text-white">Roman Catholic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-[65%] p-8 md:p-12 bg-white">
          
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-black text-slate-800 uppercase tracking-tight mb-2 leading-none">
              Rovic M. <br /> <span className="text-blue-600">Umagtam</span>
            </h1>
            <div className="h-1.5 w-20 bg-slate-800 mb-5 mt-6"></div>
            <p className="text-xl text-slate-500 font-medium tracking-wide uppercase">Computer Engineering Student</p>
          </div>

          {/* Education */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3 uppercase tracking-wider">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Book className="w-5 h-5 text-blue-600" />
              </div>
              Education
            </h2>
            <div className="relative pl-6 border-l-2 border-slate-200 ml-3">
              <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
              <h3 className="text-lg font-bold text-slate-800">Bachelor of Science in Computer Engineering</h3>
              <p className="text-slate-500 font-medium mt-1">Currently Pursuing</p>
            </div>
          </div>

          {/* Experience */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3 uppercase tracking-wider">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Briefcase className="w-5 h-5 text-blue-600" />
              </div>
              Experience
            </h2>
            <div className="relative pl-6 border-l-2 border-slate-200 ml-3">
              <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
              <h3 className="text-lg font-bold text-slate-800">Freelancer</h3>
              <p className="text-slate-500 font-medium mt-1">Independent Professional</p>
              <p className="text-slate-600 mt-2 text-sm leading-relaxed">
                Working on various independent projects, applying engineering and technical skills to deliver solutions.
              </p>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3 uppercase tracking-wider">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Cpu className="w-5 h-5 text-blue-600" />
              </div>
              Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 ml-3">
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform"></div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">Soccer Bot</h3>
                <p className="text-sm text-slate-500 font-medium mb-3">Robotics Project</p>
                <p className="text-sm text-slate-600">
                  Designed and developed a robotic system capable of playing soccer, demonstrating skills in automation and control systems.
                </p>
              </div>
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform"></div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">Light Follower</h3>
                <p className="text-sm text-slate-500 font-medium mb-3">Robotics Project</p>
                <p className="text-sm text-slate-600">
                  Engineered an autonomous robot that detects and navigates towards light sources using sensors and microcontrollers.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
