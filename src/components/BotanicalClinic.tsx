import React, { useState } from 'react';
import { 
  ShieldAlert, 
  CheckCircle, 
  Search, 
  Stethoscope,
  Scissors
} from 'lucide-react';
import { CLINIC_DIAGNOSES } from '../data/initialData';
import { ClinicDiagnosis } from '../types';

export const BotanicalClinic: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<'all' | 'plant' | 'flower' | 'terrarium'>('all');
  const [search, setSearch] = useState('');
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<ClinicDiagnosis | null>(CLINIC_DIAGNOSES[0]);

  const filteredDiagnoses = CLINIC_DIAGNOSES.filter(diag => {
    if (selectedCat !== 'all' && diag.targetCategory !== 'all' && diag.targetCategory !== selectedCat) {
      return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchSymptom = diag.symptom.toLowerCase().includes(q);
      const matchTag = diag.tag.toLowerCase().includes(q);
      const matchCause = diag.cause.toLowerCase().includes(q);
      if (!matchSymptom && !matchTag && !matchCause) return false;
    }
    return true;
  });

  const getUrgencyBadge = (urgency: '주의' | '경고' | '위급') => {
    switch (urgency) {
      case '위급':
        return 'border-[#2c3e2d] bg-[#2c3e2d] text-[#ffffff]';
      case '경고':
        return 'border-[#e5e2da] bg-[#faf9f6] text-[#243026]';
      case '주의':
        return 'border-[#e5e2da] bg-[#ffffff] text-[#556057]';
    }
  };

  return (
    <div className="space-y-8 font-serif">
      {/* Clinic Header Banner */}
      <div className="bg-[#ffffff] text-[#243026] p-6 md:p-8 border border-[#e5e2da] shadow-xs">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#e5e2da] bg-[#faf9f6] text-[#556057] text-xs mb-3 uppercase tracking-widest rounded-xs">
            <Stethoscope className="w-3.5 h-3.5 text-[#2c3e2d]" />
            <span>Botanical Clinic & Prescription Ledger</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light tracking-tight text-[#243026] mb-2">
            Apothecary Clinic (식물 처방전 클리닉)
          </h2>
          <p className="text-sm text-[#68736a] leading-relaxed">
            잎이 노래지거나 타들어 갈 때, 테라리움에 곰팡이가 생겼을 때, 절화 꽃봉오리가 시들 때 당황하지 마세요. 도서관 사서들의 임상 데이터로 처방된 단계별 회복 가이드를 제공합니다.
          </p>
        </div>
      </div>

      {/* Main Clinic Layout: Symptom Finder (Left 5 cols) & Prescription Sheet (Right 7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Symptom Selector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#ffffff] p-4 border border-[#e5e2da] space-y-3 shadow-xs">
            
            {/* Category Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setSelectedCat('all')}
                className={`px-3 py-1 border rounded-full text-xs transition-all ${
                  selectedCat === 'all'
                    ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                    : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
                }`}
              >
                전체
              </button>
              <button
                onClick={() => setSelectedCat('plant')}
                className={`px-3 py-1 border rounded-full text-xs transition-all ${
                  selectedCat === 'plant'
                    ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                    : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
                }`}
              >
                관엽식물
              </button>
              <button
                onClick={() => setSelectedCat('flower')}
                className={`px-3 py-1 border rounded-full text-xs transition-all ${
                  selectedCat === 'flower'
                    ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                    : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
                }`}
              >
                꽃·절화
              </button>
              <button
                onClick={() => setSelectedCat('terrarium')}
                className={`px-3 py-1 border rounded-full text-xs transition-all ${
                  selectedCat === 'terrarium'
                    ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                    : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
                }`}
              >
                테라리움
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="증상 키워드 검색 (예: 곰팡이, 노란 잎, 과습)"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#ffffff] border border-[#e5e2da] text-[#243026] placeholder-[#909891] focus:outline-none focus:border-[#2c3e2d]"
              />
              <Search className="w-3.5 h-3.5 text-[#788279] absolute left-2.5 top-2" />
            </div>
          </div>

          {/* List of Symptoms */}
          <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
            {filteredDiagnoses.map(diag => {
              const isSelected = selectedDiagnosis?.id === diag.id;
              return (
                <div
                  key={diag.id}
                  onClick={() => setSelectedDiagnosis(diag)}
                  className={`p-4 border transition-all cursor-pointer shadow-xs ${
                    isSelected
                      ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                      : 'bg-[#ffffff] text-[#243026] border-[#e5e2da] hover:border-[#2c3e2d]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold">
                      {diag.tag}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 border font-mono ${
                      isSelected ? 'border-[#ffffff]/40 text-[#ffffff]' : getUrgencyBadge(diag.urgency)
                    }`}>
                      {diag.urgency} 단계
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed line-clamp-2 ${isSelected ? 'text-[#ffffff]/90' : 'text-[#68736a]'}`}>
                    {diag.symptom}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Prescription Sheet */}
        <div className="lg:col-span-7">
          {selectedDiagnosis ? (
            <div className="bg-[#ffffff] border border-[#e5e2da] p-6 sm:p-8 shadow-xs space-y-6 relative overflow-hidden text-[#243026]">
              {/* Top Archival Plaque */}
              <div className="border-b border-[#e5e2da] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono px-2 py-0.5 bg-[#faf9f6] border border-[#e5e2da] text-[#243026]">
                      RX-CLINIC-{selectedDiagnosis.id.toUpperCase()}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 border ${getUrgencyBadge(selectedDiagnosis.urgency)}`}>
                      긴급도: {selectedDiagnosis.urgency}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mt-2 text-[#243026]">
                    {selectedDiagnosis.tag} 처방전
                  </h3>
                </div>
                <span className="text-xs text-[#788279] uppercase tracking-widest">
                  Botanical Cure Protocol
                </span>
              </div>

              {/* Symptom & Cause */}
              <div className="space-y-4">
                <div className="bg-[#faf9f6] p-4 border border-[#e5e2da] space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider block text-[#243026]">
                    발생 증상 (Symptom)
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#556057]">
                    {selectedDiagnosis.symptom}
                  </p>
                </div>

                <div className="bg-[#faf9f6] p-4 border border-[#e5e2da] space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider block text-[#243026]">
                    근본 원인 (Root Cause)
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#556057]">
                    {selectedDiagnosis.cause}
                  </p>
                </div>
              </div>

              {/* Step-by-Step Treatment Protocol */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-[#243026]">
                  <Scissors className="w-4 h-4 text-[#2c3e2d]" />
                  <span>단계별 치료 프로토콜 (Treatment Steps)</span>
                </h4>
                <div className="space-y-2.5">
                  {selectedDiagnosis.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="bg-[#faf9f6] p-3.5 border border-[#e5e2da] text-xs leading-relaxed flex items-start gap-2.5"
                    >
                      <CheckCircle className="w-4 h-4 text-[#2c3e2d] shrink-0 mt-0.5" />
                      <span className="text-[#556057]">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preventive Rule */}
              <div className="bg-[#faf9f6] p-4 border border-[#e5e2da] space-y-1 text-xs">
                <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#243026]">
                  <ShieldAlert className="w-4 h-4 text-[#2c3e2d]" />
                  <span>재발 방지 및 일상 관리 수칙</span>
                </div>
                <p className="leading-relaxed pl-5 text-[#556057]">
                  {selectedDiagnosis.prevention}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-[#ffffff] p-12 text-center border border-[#e5e2da] text-xs text-[#788279]">
              좌측 목록에서 진단하고자 하는 식물 증상을 선택해 주세요.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
