/**
 * THEE CARS - Dynamic Internationalization & Localization Engine
 * Supports seamless translation toggling between Thai (TH) and English (EN).
 */

const i18nData = {
  th: {
    // Navigation Links
    "nav_home": "หน้าแรก",
    "nav_catalog": "แคตตาล็อกรถ",
    "nav_checkout": "ชำระเงิน",
    "nav_scheduler": "ตารางงานเตรียมรถ",
    "nav_dashboard": "แดชบอร์ดบัญชี",
    "nav_profile": "ข้อมูลโปรไฟล์",
    "nav_support": "ฝ่ายบริการลูกค้า",

    // Home / Landing Page
    "hero_badge": "ยานยนต์ระดับพรีเมียม",
    "hero_title": "สัมผัสประสบการณ์ความหรูหราที่แท้จริงกับ THEE CARS",
    "hero_desc": "สัมผัสประสบการณ์การขับขี่ที่เหนือระดับกับ THEE CARS ยนตรกรรมระดับพรีเมียมที่เราคัดสรรมาเพื่อคุณโดยเฉพาะ ความหรูหราที่มาพร้อมกับความแม่นยำและการบริการที่ไร้ที่ติ",
    "btn_explore": "สำรวจยานพาหนะ",
    "btn_services": "บริการของเรา",
    "benefit_title": "บริการผู้ช่วยส่วนตัวระดับพรีเมียม",
    "benefit_desc": "ยกระดับทุกการเดินทางด้วยบริการส่วนตัวแบบครบวงจรจาก THEE CARS",
    "benefit_card1_title": "พนักงานขับรถมืออาชีพ",
    "benefit_card1_desc": "บริการพนักงานขับรถมืออาชีพที่ผ่านการฝึกอบรมระดับสากล พร้อมดูแลคุณตลอดการเดินทางด้วยความสุภาพและปลอดภัย",
    "benefit_card2_title": "จัดส่งแบบ Door-to-Door",
    "benefit_card2_desc": "เราจัดส่งและรับรถคืนถึงหน้าบ้านหรือสำนักงานของคุณในเวลาที่กำหนด เพื่อความสะดวกสบายสูงสุดโดยที่คุณไม่ต้องเดินทาง",
    "benefit_card3_title": "ฝ่ายดูแลตลอด 24 ชั่วโมง",
    "benefit_card3_desc": "ทีมงานบริการลูกค้าส่วนตัวพร้อมให้ความช่วยเหลือคุณตลอด 24 ชั่วโมง ไม่ว่าจะเป็นการปรับเปลี่ยนแผนหรือความช่วยเหลือฉุกเฉิน",

    // Fleet Scheduler (Todo List)
    "sched_title": "ระบบควบคุมการเตรียมรถ",
    "sched_desc": "ระบบควบคุมและสั่งการเตรียมความพร้อมยานพาหนะระดับลักชัวรี",
    "sched_initiate_title": "เพิ่มรายการเตรียมรถ",
    "sched_task_desc": "รายละเอียดงานเตรียมรถ / Task Description",
    "sched_priority": "ระดับความสำคัญ / Priority Tier",
    "sched_dept": "แผนกดำเนินงาน / Department",
    "sched_deploy_btn": "DEPLOY งานเตรียมรถเข้าระบบ",
    "sched_summary_title": "สรุปตารางเตรียมรถ",
    "sched_total_tasks": "งานทั้งหมดในระบบ",
    "sched_pending": "รายการค้างดำเนินการ",
    "sched_completed": "รายการที่เสร็จสิ้น",
    "sched_efficiency": "ระดับประสิทธิภาพการเตรียมรถ",
    "sched_clear_btn": "ล้างงานที่เสร็จแล้ว",
    "sched_new_btn": "เพิ่มคิวเตรียมรถใหม่",
    "sched_disposal_title": "ประวัติงานเตรียมรถที่ลบ / กู้คืน",
    "sched_empty_title": "ตารางเตรียมรถเสร็จสิ้นทั้งหมด",
    "sched_empty_desc": "ตารางงานพร้อมแล้ว ยานพาหนะไม่มีคิวที่รอดำเนินการ",
    
    // Dynamic Badges (for app.js tasks)
    "priority_elite": "Elite (โกลด์)",
    "priority_vip": "VIP (เนวี่)",
    "priority_standard": "มาตรฐาน",
    "category_logistics": "โลจิสติกส์",
    "category_maintenance": "ซ่อมบำรุง",
    "category_concierge": "บริการพิเศษ",
    "category_admin": "ธุรการ",

    // Dashboard
    "dash_ready_cars": "รถที่พร้อมให้บริการ",
    "dash_active_bookings": "รายการจองปัจจุบัน",
    "dash_pending_conf": "รอการยืนยัน",
    "dash_book_title": "จองรถยนต์พรีเมียม",
    "dash_history_title": "ประวัติการเช่าและสถานะ",
    "dash_brand_model": "แบรนด์ / รุ่น",
    "dash_period": "ช่วงเวลา",
    "dash_member": "สมาชิก",
    "dash_status": "สถานะ",
    "dash_actions": "ตัวเลือก",
    "dash_btn_book": "ยืนยันการเช่ารถ"
  },
  en: {
    // Navigation Links
    "nav_home": "Home",
    "nav_catalog": "Catalog",
    "nav_checkout": "Checkout",
    "nav_scheduler": "Scheduler (Todo)",
    "nav_dashboard": "Dashboard",
    "nav_profile": "Profile",
    "nav_support": "Support",

    // Home / Landing Page
    "hero_badge": "Prestige Mobility",
    "hero_title": "EXPERIENCE PURE PRESTIGE WITH THEE CARS",
    "hero_desc": "Experience premium driving with THEE CARS, featuring curated luxury vehicles selected exclusively for you. Prestige combined with precision and impeccable service.",
    "btn_explore": "Explore Fleet",
    "btn_services": "Our Services",
    "benefit_title": "EXCLUSIVE CONCIERGE",
    "benefit_desc": "Elevate every journey with comprehensive premium service from THEE CARS.",
    "benefit_card1_title": "Chauffeur Service",
    "benefit_card1_desc": "Professional chauffeur service trained internationally, ensuring safe and polite transit throughout your journey.",
    "benefit_card2_title": "Door-to-Door Delivery",
    "benefit_card2_desc": "We deliver and retrieve vehicles to your home or office on schedule for maximum convenience without travel.",
    "benefit_card3_title": "24/7 Concierge",
    "benefit_card3_desc": "Personal service support desk available 24/7 for scheduler changes or urgent assistance.",

    // Fleet Scheduler (Todo List)
    "sched_title": "FLEET SERVICE SCHEDULER",
    "sched_desc": "Luxury Fleet Service Control & Execution System",
    "sched_initiate_title": "Initiate Service Task",
    "sched_task_desc": "Task Description",
    "sched_priority": "Priority Tier",
    "sched_dept": "Department",
    "sched_deploy_btn": "DEPLOY TASK TO FLEET",
    "sched_summary_title": "Scheduler Summary",
    "sched_total_tasks": "Total Active Tasks",
    "sched_pending": "Pending Runs",
    "sched_completed": "Completed Sequence",
    "sched_efficiency": "Efficiency Rate",
    "sched_clear_btn": "CLEAR COMPLETED TASKS",
    "sched_new_btn": "INITIATE NEW SERVICE",
    "sched_disposal_title": "Disposal Queue & recovery log",
    "sched_empty_title": "All Tasks Ready",
    "sched_empty_desc": "All tasks ready. No pending runs queued.",

    // Dynamic Badges (for app.js tasks)
    "priority_elite": "ELITE (GOLD)",
    "priority_vip": "VIP (NAVY)",
    "priority_standard": "STANDARD",
    "category_logistics": "LOGISTICS",
    "category_maintenance": "MAINTENANCE",
    "category_concierge": "CONCIERGE",
    "category_admin": "ADMIN",

    // Dashboard
    "dash_ready_cars": "Ready Fleet",
    "dash_active_bookings": "Active Bookings",
    "dash_pending_conf": "Pending Confirmation",
    "dash_book_title": "Reserve Premium Car",
    "dash_history_title": "Rental History & Status",
    "dash_brand_model": "Brand / Model",
    "dash_period": "Period",
    "dash_member": "Member",
    "dash_status": "Status",
    "dash_actions": "Options",
    "dash_btn_book": "Confirm Booking"
  }
};

// Apply translations across all tagged elements
function applyTranslations(lang) {
    // Text translation
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18nData[lang] && i18nData[lang][key]) {
            el.textContent = i18nData[lang][key];
        }
    });

    // Placeholders translation
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (i18nData[lang] && i18nData[lang][key]) {
            el.setAttribute('placeholder', i18nData[lang][key]);
        }
    });

    // Update the button text to show the language that clicking will switch TO
    const btn = document.getElementById('lang-toggle-btn');
    if (btn) {
        btn.textContent = lang === 'th' ? '🌐 EN' : '🌐 TH';
    }
}

// Make globally accessible
window.applyTranslations = applyTranslations;
window.i18nData = i18nData;

document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('thee_cars_lang') || 'th';
    applyTranslations(currentLang);

    // Event listener for the language toggle button in navbar
    const btn = document.getElementById('lang-toggle-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            currentLang = currentLang === 'th' ? 'en' : 'th';
            localStorage.setItem('thee_cars_lang', currentLang);
            applyTranslations(currentLang);

            // Notify dynamic JS modules (like app.js) that language state changed
            const event = new CustomEvent('languageChanged', { detail: { lang: currentLang } });
            document.dispatchEvent(event);
        });
    }
});
