import React from 'react';
import CopyButton from './CopyButton';
import CountdownTimer from './CountdownTimer';

const Invoice: React.FC = () => {
  const products = [
    { name: 'التمويل العقاري', remaining: '1,222,136.34 ريال', feeRate: '7.5%', feeAmount: '91,660.23 ريال' },
    { name: 'التمويل الشخصي', remaining: '103,200.75 ريال', feeRate: '7.5%', feeAmount: '7,740.06 ريال' },
  ];

  return (
    <div className="invoice-container bg-white shadow-lg rounded-lg w-full max-w-[900px] flex flex-col relative p-4 md:p-8 text-right overflow-hidden border border-gray-100">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-8 md:mb-12 gap-6 md:gap-0">
        {/* Right side: Logo & Title */}
        <div className="flex flex-col items-center md:items-start">
           <div className="w-12 h-12 md:w-16 md:h-16 bg-[#3d3d3d] flex items-center justify-center rounded-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full border-2 border-[#b59a5a] opacity-50"></div>
              <span className="text-[#b59a5a] text-2xl md:text-3xl font-extrabold tracking-tighter">RF</span>
           </div>
           <h1 className="text-2xl md:text-4xl font-black mt-2 text-[#3d3d3d]">الفاتورة</h1>
           <h2 className="text-sm md:text-xl font-bold text-[#b59a5a]">ريفانس المالية</h2>
        </div>

        {/* Left side: Countdown Timer */}
        <div className="flex items-center justify-center md:justify-end">
          <CountdownTimer />
        </div>
      </div>

      {/* Info Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-8">
        {/* Customer Data */}
        <div className="bg-[#f9fafb] p-4 md:p-6 rounded-2xl border border-gray-100 flex flex-col items-start relative overflow-hidden text-right">
          <div className="absolute top-0 right-0 w-1 h-full bg-[#b59a5a]"></div>
          <h3 className="text-[#b59a5a] font-bold text-base md:text-lg mb-4 w-full text-center">بيانات العميل</h3>
          <div className="w-full flex justify-start gap-2 border-b border-gray-200 pb-2 mb-2">
            <span className="text-gray-500 text-xs md:text-sm whitespace-nowrap">الاسم :</span>
            <span className="font-bold text-[#333] text-sm md:text-base">محمد بن مسفر بن ذيب آل عبدان</span>
          </div>
          <div className="w-full flex justify-start gap-2">
            <span className="text-gray-500 text-xs md:text-sm whitespace-nowrap">رقم الهوية :</span>
            <span className="font-bold text-[#333] text-sm md:text-base">1102926704</span>
          </div>
        </div>

        {/* Invoice Data */}
        <div className="bg-[#f9fafb] p-4 md:p-6 rounded-2xl border border-gray-100 flex flex-col items-start relative overflow-hidden text-right">
          <div className="absolute top-0 right-0 w-1 h-full bg-[#b59a5a]"></div>
          <h3 className="text-[#b59a5a] font-bold text-base md:text-lg mb-4 w-full text-center">بيانات الفاتورة</h3>
          <div className="w-full flex justify-start gap-2 border-b border-gray-200 pb-2 mb-2">
            <span className="text-gray-500 text-xs md:text-sm whitespace-nowrap">تاريخ الإصدار :</span>
            <span className="font-bold text-[#333] text-sm md:text-base">06 / 01 / 2026 م</span>
          </div>
          <div className="w-full flex justify-start gap-2">
            <span className="text-gray-500 text-xs md:text-sm whitespace-nowrap">رقم المرجع :</span>
            <span className="font-bold text-[#333] text-sm md:text-base">000252199</span>
          </div>
        </div>
      </div>

      {/* Products Display */}
      <div className="mb-8">
        {/* Mobile: Card Layout */}
        <div className="flex flex-col gap-4 md:hidden">
          {products.map((p, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-[#1a1124] text-white p-3 font-bold text-sm">
                {p.name}
              </div>
              <div className="p-3 space-y-2 text-xs">
                <div className="flex justify-between items-center py-1 border-b border-gray-50">
                  <span className="text-gray-500">المبلغ المتبقي:</span>
                  <span className="font-bold text-[#333]">{p.remaining}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-gray-50">
                  <span className="text-gray-500">نسبة الأتعاب:</span>
                  <span className="font-bold text-[#333]">{p.feeRate}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600 font-medium">مبلغ الأتعاب:</span>
                  <span className="font-black text-[#1a1124]">{p.feeAmount}</span>
                </div>
              </div>
            </div>
          ))}
          <div className="bg-gray-100 p-4 rounded-xl border border-gray-200 flex justify-between items-center">
            <span className="font-bold text-[#333] text-sm">المجموع الكلي للمديونية</span>
            <span className="font-black text-[#333] text-sm">1,325,337.09 ريال</span>
          </div>
        </div>

        {/* Desktop: Table Layout */}
        <div className="hidden md:block overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#1a1124] text-white">
                <th className="py-4 px-4 text-right border-l border-gray-700 text-sm w-[40%]">الوصف (المنتج التمويلي)</th>
                <th className="py-4 px-4 text-center border-l border-gray-700 text-sm w-[20%]">المبلغ المتبقي</th>
                <th className="py-4 px-4 text-center border-l border-gray-700 text-sm w-[20%]">نسبة الأتعاب</th>
                <th className="py-4 px-4 text-center text-sm w-[20%]">مبلغ الأتعاب (7.5%)</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {products.map((p, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-5 px-4 text-right font-bold text-[#333] text-sm border-l border-gray-100">{p.name}</td>
                  <td className="py-5 px-4 text-center font-bold text-[#333] text-sm border-l border-gray-100">{p.remaining}</td>
                  <td className="py-5 px-4 text-center font-bold text-[#333] text-sm border-l border-gray-100">{p.feeRate}</td>
                  <td className="py-5 px-4 text-center font-bold text-[#333] text-sm">{p.feeAmount}</td>
                </tr>
              ))}
              <tr className="bg-gray-50">
                <td className="py-5 px-4 text-right font-extrabold text-[#333] text-sm">المجموع الكلي للمديونية</td>
                <td className="py-5 px-4 text-center font-extrabold text-[#333] border-t border-gray-200 text-sm">1,325,337.09 ريال</td>
                <td className="py-5 px-4"></td>
                <td className="py-5 px-4"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Total Section Highlight */}
      <div className="bg-[#fdf9f0] py-4 px-4 md:py-6 md:px-8 rounded-xl flex flex-col md:flex-row justify-between items-center mb-10 border-r-4 border-[#b59a5a] gap-2">
        <div className="text-base md:text-xl font-bold text-[#333] text-right">إجمالي أتعاب ريفانس المالية المستحقة</div>
        <div className="text-xl md:text-2xl font-black text-[#333]">99,400.28 ريال</div>
      </div>

      {/* Legal Notes */}
      <div className="bg-[#f8f9fa] border border-dashed border-gray-300 rounded-2xl p-4 md:p-6 mb-8">
        <div className="flex items-center gap-2 mb-3 self-start">
            <svg className="w-5 h-5 text-[#b59a5a]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clipRule="evenodd" />
            </svg>
            <h4 className="font-bold text-gray-700 text-base md:text-lg">ملاحظات قانونية هامة:</h4>
        </div>
        <ul className="list-disc list-inside text-gray-600 space-y-3 pr-4 md:pr-6 leading-relaxed text-xs md:text-sm text-right">
          <li>هذه الفاتورة نهائية والأرقام المدخلة بناءً على:</li>
          <li className="list-none pr-4 font-medium">
            خطاب إثبات المديونية للتمويل العقاري
            <div className="break-all text-[10px] md:text-xs text-gray-500 mt-1">الرقم التسلسلي: DC41746013851767111066048</div>
          </li>
          <li className="list-none pr-4 font-medium">
            خطاب إثبات المديونية للتمويل الشخصي
            <div className="break-all text-[10px] md:text-xs text-gray-500 mt-1">الرقم التسلسلي: DC41746013851767111030443</div>
          </li>
          <li>الأتعاب المشار إليها (7.5%) أصبحت مستحقة بعد اتمام قبول طلب الإعفاء من الجهة التمويلية.</li>
          <li className="text-red-600 font-bold list-none">تنويه : فور سدادكم الفاتوره سيتم البدا في استكمال اجراءات الافراغ العقاري</li>
        </ul>
      </div>

      {/* Payment Section */}
      <div className="bg-[#fffbeb] border-2 border-[#b59a5a] rounded-2xl p-4 md:p-6 mb-8 shadow-sm">
        <h3 className="text-[#b59a5a] font-black text-lg md:text-xl mb-5 pb-2 border-b border-[#b59a5a]/20">طريقة السداد</h3>
        <p className="font-bold text-gray-800 mb-6 text-sm md:text-lg">يتم السداد عن طريق : التحويل إلى الحساب التالي :</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex flex-col bg-white p-3 md:p-4 rounded-xl border border-[#b59a5a]/30">
            <span className="text-gray-500 font-medium text-xs md:text-sm mb-2">رقم الايبان (IBAN) :</span>
            <div className="flex items-center justify-start gap-2">
              <span className="text-sm md:text-base font-black text-[#1a1124] select-all font-mono break-all">SA8280205279830222121017</span>
              <CopyButton text="SA8280205279830222121017" />
            </div>
          </div>

          <div className="flex flex-col bg-white p-3 md:p-4 rounded-xl border border-[#b59a5a]/30">
            <span className="text-gray-500 font-medium text-xs md:text-sm mb-2">اسم المستفيد :</span>
            <div className="flex items-center justify-start gap-2">
              <span className="text-sm md:text-base font-black text-[#1a1124] select-all">Rifanis Establishment Finance</span>
              <CopyButton text="Rifanis Establishment Finance" />
            </div>
          </div>
        </div>

        <div className="bg-white/50 p-3 md:p-4 rounded-xl mb-6 text-gray-700 leading-relaxed text-xs md:text-sm">
            <p className="font-bold text-black mb-2 underline decoration-[#b59a5a]">تعليمات التحويل:</p>
            <p className="mb-2">- في حال التحويل عن طريق <span className="font-bold text-blue-800">مصرف الراجحي</span> يتم اختيار التحويل الى <span className="font-bold text-purple-700">urpay</span> واضافة الحساب كمستفيد.</p>
            <p className="mb-2">- في حال التحويل من بنوك اخرى يتم التحويل عن طريق اضافة <span className="font-bold text-black">مستفيد بنك محلي</span>.</p>
            <p>- الغرض: <span className="font-bold text-red-700">تجاري - شراء بضاعه</span></p>
        </div>

        {/* Note Card - Two lines inside the same card */}
        <div className="bg-[#1a1124] p-4 rounded-xl mb-6 text-white border-r-4 border-[#b59a5a]">
            <div className="font-bold text-[#b59a5a] text-xs md:text-sm mb-2">في خانة ملاحظات ( اختياري ) يتم كتابة :</div>
            <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] md:text-base font-black select-all tracking-wide">رسوم اتعاب بموجب العقد رقم 000252199</span>
                <CopyButton text="رسوم اتعاب بموجب العقد رقم 000252199" />
            </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 bg-green-50 p-4 rounded-xl border border-green-200 text-center">
            <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 448 512">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.5-11.3 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.5-9.3 1.8-3.7.9-6.5-.5-9.3-1.4-2.8-12.5-30.1-17.1-41.3-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.3 5.7 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
            </svg>
            <p className="text-green-800 font-bold text-xs md:text-sm">وبعد السداد ارسال نسخة من ايصال السداد على الواتساب رقم: 966125911227</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 border-t border-gray-200 pt-6">
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-[#333] font-bold text-[10px] md:text-xs">
          <div className="flex items-center gap-1">
            <span>966125911227</span>
            <svg className="w-3 h-3 text-[#b59a5a]" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
          </div>
          <div className="flex items-center gap-1">
            <span>info@rifans.net</span>
            <svg className="w-3 h-3 text-[#b59a5a]" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
          </div>
          <div className="flex items-center gap-1">
            <span>www.rifanss.com</span>
            <svg className="w-3 h-3 text-[#b59a5a]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"></path></svg>
          </div>
        </div>
        <div className="text-center text-[8px] md:text-[10px] text-gray-400 mt-4 uppercase tracking-widest leading-tight">
            Rifanis Financial Company Limited Liability Company - CR : 7038821125 مجموعة ريفانس المالية
        </div>
      </div>

      {/* Floating Print Button */}
      <button 
        onClick={() => window.print()}
        className="no-print fixed bottom-4 left-4 bg-[#b59a5a] text-white p-3 rounded-full shadow-lg hover:bg-[#a38a50] transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 z-50"
      >
        <span className="hidden md:inline">طباعة الفاتورة</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
        </svg>
      </button>
    </div>
  );
};

export default Invoice;