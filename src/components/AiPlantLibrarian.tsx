import React, { useState } from 'react';
import { Send, X, Bot, Sprout } from 'lucide-react';

interface AiPlantLibrarianProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

const PRESET_QUESTIONS = [
  '테라리움 유리에 습기가 너무 찰 때 어떻게 조절하나요?',
  '작약 꽃봉오리가 안 피고 말라버리는데 이유가 뭘까요?',
  '몬스테라 잎에 찢어짐(구멍)이 안 생겨요.',
  '서재 책상 위 어두운 곳에서도 잘 자라는 식물 추천해줘'
];

export const AiPlantLibrarian: React.FC<AiPlantLibrarianProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: '안녕하세요, 그린 라이브러리(Green Library) 수석 사서입니다. 🌿\n식물, 꽃, 테라리움의 관리법, 이상 증상 처방, 또는 서재 공간에 어울리는 추천 수종에 대해 무엇이든 편안하게 물어보세요.',
      time: '서재 개관 시간'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: query.trim(),
      time: '방금'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const q = query.toLowerCase();

      if (q.includes('테라리움') && (q.includes('습기') || q.includes('물방울') || q.includes('곰팡이'))) {
        reply = '테라리움은 자가 순환 생태계이지만, 유리벽에 물방울이 하루 종일 과도하게 맺혀 있다면 과습 신호입니다. 뚜껑을 30분~1시간가량 열어 환기해 주시고, 곰팡이가 보인다면 핀셋으로 걷어낸 후 과산화수소 1:4 희석액을 면봉으로 톡톡 찍어 소독해 주세요. 직사광선은 절대 피하고 은은한 산란광이나 서재 스탠드 조명 아래 두시길 권장합니다.';
      } else if (q.includes('작약') || q.includes('꽃봉오리') || q.includes('절화')) {
        reply = '작약은 몽우리 표면에 달콤하고 끈적한 당분(꿀샘)이 굳어 꽃잎이 서로 붙어서 개화하지 못하는 경우가 많습니다. 미온수에 손을 적셔 꽃봉오리 겉면을 살짝 헹구듯 닦아내 주시고, 줄기 끝을 물속에서 사선 45도로 잘라 시원한 얼음물에 꽂아두면 힘차게 피어납니다. 화병 물 500ml에 락스 1방울을 타서 박테리아를 억제해 주세요.';
      } else if (q.includes('몬스테라') || q.includes('구멍') || q.includes('찢잎')) {
        reply = '몬스테라의 아름다운 찢잎(Fenestration)은 충분한 광량과 식물의 성숙도가 핵심입니다. 빛이 너무 부족한 어두운 방에 있으면 에너지를 아끼기 위해 찢어지지 않은 민무늬 잎만 냅니다. 커튼을 통과한 밝은 간접광 위치로 옮겨주시고, 완효성 고체 비료를 흙 위에 3~4알 올려 영양을 보충해 주시면 다음 새 잎에서 멋진 폼폼 구멍을 보실 수 있습니다.';
      } else if (q.includes('어두운') || q.includes('추천') || q.includes('책상') || q.includes('스탠드')) {
        reply = '빛이 적은 서재 책상이나 책장에는 [스킨답서스(형광/엔젤)], [보스턴 고사리], [테이블야자], 또는 [밀폐형 비단이끼 보틀 테라리움]을 강력히 추천합니다! 이들은 일반 LED 독서 스탠드 불빛(300~500 lux)만으로도 생명력을 유지하며, 책상의 목재 톤과 완벽한 시각적 조화를 이룹니다.';
      } else {
        reply = `‘${query}’에 대해 사서의 서가 기록을 조회했습니다. 실내 식물과 테라리움 관리의 가장 중요한 3대 원칙은 1) 흙/이끼의 상태를 눈으로 확인하고 관수하기, 2) 부드러운 환기와 통풍, 3) 직사광선 대신 창가 투과광을 제공하는 것입니다. 상세한 도감 항목은 상단 [도서관 식물 서가] 탭에서도 언제든 열람하실 수 있습니다.`;
      }

      const aiMsg: Message = {
        sender: 'ai',
        text: reply,
        time: '방금'
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-[#243026]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 font-serif"
      onClick={onClose}
    >
      <div 
        className="bg-[#ffffff] w-full max-w-2xl border border-[#e5e2da] shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#2c3e2d] text-[#ffffff] px-5 py-3.5 flex items-center justify-between border-b border-[#2c3e2d]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#3d553e] border border-[#ffffff]/30 flex items-center justify-center text-[#ffffff] rounded-xs">
              <Sprout className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-light tracking-tight text-[#ffffff]">
                Librarian Consultation Desk (도서관 식물 사서 상담실)
              </h3>
              <p className="text-[11px] text-[#ffffff]/80 uppercase tracking-widest">
                Green Library AI Botanical Advisor
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-[#ffffff]/80 hover:text-[#ffffff] hover:bg-[#3d553e] rounded-xs">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#faf9f6] text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-7 h-7 bg-[#2c3e2d] text-[#ffffff] flex items-center justify-center shrink-0 mt-0.5 border border-[#2c3e2d] rounded-xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`p-3.5 max-w-[82%] leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[#2c3e2d] text-[#ffffff] border border-[#2c3e2d]'
                    : 'bg-[#ffffff] text-[#243026] border border-[#e5e2da] whitespace-pre-line shadow-xs'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-[#788279] text-xs pl-9">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2c3e2d] animate-ping"></span>
              <span>사서가 서가 기록을 열람하며 답변을 작성 중입니다...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-2.5 bg-[#ffffff] border-t border-[#e5e2da] overflow-x-auto no-scrollbar flex gap-2">
          {PRESET_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-2.5 py-1 bg-[#faf9f6] border border-[#e5e2da] text-[11px] text-[#556057] hover:border-[#2c3e2d] hover:text-[#243026] transition-colors whitespace-nowrap rounded-xs"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-[#ffffff] border-t border-[#e5e2da] flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="식물, 꽃, 테라리움 관리법에 대해 사서에게 질문하세요..."
            className="flex-1 px-3.5 py-2 text-xs bg-[#ffffff] border border-[#e5e2da] focus:outline-none focus:border-[#2c3e2d] text-[#243026] placeholder-[#909891]"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="px-4 py-2 bg-[#2c3e2d] hover:bg-[#3d553e] disabled:opacity-50 text-[#ffffff] border border-[#2c3e2d] text-xs font-bold flex items-center gap-1 transition-all rounded-xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>질문</span>
          </button>
        </form>
      </div>
    </div>
  );
};
