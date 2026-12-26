import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { FAQ_ITEMS, Language, SERVICES } from '../data/portfolioData';

const WHATSAPP = 'https://wa.me/201013308014';

interface AssistantBotProps {
  lang: Language;
}

interface Reply {
  text: string;
  cta?: 'whatsapp' | 'booking';
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const TOPICS: { id: string; keywords: string[] }[] = [
  { id: 'services', keywords: ['خدمات', 'بتعملي', 'بتعمل', 'ايه الخدمات', 'service', 'services', 'offer', 'what do you do'] },
  { id: 'menu', keywords: ['منيو', 'menu', 'qr', 'كيو ار', 'كافيه', 'مطعم'] },
  { id: 'turnaround-time', keywords: ['مده', 'وقت', 'تسليم', 'امتي', 'كام يوم', 'delivery', 'how long', 'turnaround', 'time'] },
  { id: 'payment-methods', keywords: ['دفع', 'فلوس', 'سعر', 'تكلفه', 'مقدم', 'حجز', 'price', 'cost', 'pay', 'deposit', 'budget'] },
  { id: 'how-to-start', keywords: ['ابدا', 'محتاج', 'البريف', 'بيانات', 'start', 'brief', 'begin'] },
  { id: 'deliverable-formats', keywords: ['صيغه', 'فورمات', 'مقاس', 'format', 'resolution', 'files'] },
];

const AssistantBot: React.FC<AssistantBotProps> = ({ lang }) => {
  const isRtl = lang === 'ar';
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ from: 'bot' | 'me'; text: string; cta?: 'whatsapp' | 'booking' }[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  const faq = (id: string) => FAQ_ITEMS.find((item) => item.id === id);

  const greeting: Reply = {
    text: isRtl
      ? 'أهلاً! أنا مساعدة Fatma Omar. اسأليني عن الخدمات، مدة التسليم، الدفع، أو المنيو الإلكتروني.'
      : 'Hi! I am Fatma Omar\'s assistant. Ask me about services, turnaround, payment, or the digital menu.',
  };

  const chips: string[] = isRtl
    ? ['إيه الخدمات؟', 'التسليم بياخد قد إيه؟', 'الدفع إزاي؟', 'المنيو الإلكتروني إيه؟', 'أبدأ إزاي؟']
    : ['What services?', 'How long is delivery?', 'How do I pay?', 'What is the QR menu?', 'How do I start?'];

  const answer = (raw: string): Reply => {
    const q = normalize(raw);
    const topic = TOPICS.find((entry) => entry.keywords.some((word) => q.includes(normalize(word))));

    if (topic?.id === 'services') {
      const list = SERVICES.slice(0, 3)
        .map((service) => `• ${service.title[lang]}`)
        .join('\n');
      return {
        text: isRtl
          ? `أهم اللي بعمله:\n${list}\nوفيه كمان منيو QR، صفحات هبوط، وتصميم بروفايلات.`
          : `What I do most:\n${list}\nPlus QR menus, landing pages and profile design.`,
        cta: 'booking',
      };
    }

    if (topic?.id === 'menu') {
      const menu = SERVICES.find((service) => service.id === 'digital-menu');
      return {
        text: menu
          ? `${menu.summary[lang]}\n\n${isRtl ? 'المشروع فيه نموذج تجريبي تقدر تجربه من قسم المنيو.' : 'There is a live demo in the menu section.'}`
          : isRtl
            ? 'منيو إلكتروني بمسح كود، صور وأسعار، وطلب على واتساب.'
            : 'A QR digital menu with photos, prices and WhatsApp ordering.',
        cta: 'booking',
      };
    }

    const item = topic ? faq(topic.id) : undefined;
    if (item) {
      return { text: item.answer[lang], cta: 'booking' };
    }

    return {
      text: isRtl
        ? 'مش متأكدة إني فهمت السؤال ده. ابعتيلي على واتساب وأنا أرد عليك بنفسي.'
        : 'I am not sure I got that one. Send it on WhatsApp and I will answer myself.',
      cta: 'whatsapp',
    };
  };

  const send = (value: string) => {
    const text = value.trim();
    if (!text) return;
    const reply = answer(text);
    setMessages((prev) => [...prev, { from: 'me', text }, { from: 'bot', text: reply.text, cta: reply.cta }]);
    setInput('');
  };

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ from: 'bot', text: greeting.text }]);
    }
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={isRtl ? 'مساعدة Fatma Omar' : 'Ask about the work'}
        className="fixed bottom-5 start-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#C5A048] bg-[#121211] px-4 py-3 text-xs font-bold text-[#F3E3B6] shadow-[0_14px_30px_-12px_rgba(18,18,17,.6)] transition-colors hover:bg-[#1F1E1B] sm:text-sm"
      >
        {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
        {isRtl ? 'مساعدة Fatma Omar' : 'Ask about the work'}
      </button>

      {open ? (
        <div className="fixed bottom-20 start-4 z-40 flex h-[420px] w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[#E6E1D6] bg-white shadow-[0_26px_60px_-24px_rgba(18,18,17,.5)]">
          <div className="flex items-center justify-between border-b border-[#E6E1D6] bg-[#FAF8F4] px-4 py-3">
            <div>
              <p className="text-[13px] font-bold text-[#121211]">
                {isRtl ? 'مساعدة Fatma Omar' : 'Fatma Omar assistant'}
              </p>
              <p className="text-[10.5px] text-[#7A5B14]">
                {isRtl ? 'أسئلة سريعة عن الشغل' : 'Quick answers about the work'}
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="close" className="text-[#6E695E]">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-2.5 overflow-y-auto bg-white px-3 py-3">
            {messages.map((message, index) => (
              <div key={index} className={message.from === 'me' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={`max-w-[86%] whitespace-pre-line rounded-xl px-3 py-2 text-[12px] leading-relaxed ${
                    message.from === 'me'
                      ? 'bg-[#121211] text-[#F8F3E7]'
                      : 'border border-[#E6E1D6] bg-[#FAF8F4] text-[#2A2A28]'
                  }`}
                >
                  {message.text}
                  {message.cta === 'whatsapp' ? (
                    <a
                      href={WHATSAPP}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block rounded-md bg-[#121211] px-3 py-2 text-center text-[11px] font-bold text-[#F3E3B6]"
                    >
                      {isRtl ? 'واتساب فاطمة' : "Fatma's WhatsApp"}
                    </a>
                  ) : null}
                  {message.cta === 'booking' ? (
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className="mt-2 block rounded-md border border-[#C5A048] px-3 py-2 text-center text-[11px] font-bold text-[#7A5B14]"
                    >
                      {isRtl ? 'احجزي مشروعك' : 'Book a project'}
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#E6E1D6] bg-[#FAF8F4] px-3 py-2">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => send(chip)}
                  className="rounded-full border border-[#E6E1D6] bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#52504B] hover:border-[#C5A048] hover:text-[#7A5B14]"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={isRtl ? 'اكتبي سؤالك…' : 'Type your question…'}
                className="w-full rounded-md border border-[#D6CFC2] bg-white px-3 py-2 text-[12px] text-[#121211] placeholder:text-[#8C877B] focus:border-[#121211] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="send"
                className="rounded-md bg-[#121211] px-3 py-2 text-[#F3E3B6]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default AssistantBot;
