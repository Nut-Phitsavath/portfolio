'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Lang = 'en' | 'lo';

const translations = {
    en: {
        nav: { about: 'About', projects: 'Projects', skills: 'Skills', contact: 'Contact', resume: 'Resume' },
        hero: {
            eyebrow: 'Junior Software Developer',
            paragraph:
                "I build mobile and web applications with React, Flutter, and modern frontend tooling, and I'm comfortable working with SQL-backed systems and data analysis. Fresh out of a business-to-software transition, looking for a team to learn from.",
            ctaWork: 'View my work',
            ctaContact: 'Get in touch',
            facts: [
                { label: 'Focus', value: 'Web & mobile apps' },
                { label: 'Stack', value: 'React, Flutter, TypeScript' },
                { label: 'Status', value: 'Open to junior roles' },
            ],
        },
        about: {
            eyebrow: 'About',
            lead: 'A fresh graduate moving from business into software development, learning by shipping real, working projects.',
            focusAreas: [
                { title: 'Mobile & web', description: 'Cross-platform apps with Flutter and React / React Native.' },
                { title: 'Data & databases', description: 'SQL database design, data mining, and analysis.' },
                { title: 'Frontend', description: 'Responsive interfaces with React, Next.js, and TypeScript.' },
            ],
        },
        projects: {
            eyebrow: 'Projects',
            heading: 'Featured work',
            subheading: 'Recent work, and where each project stands today.',
            keyFeatures: 'Key features',
            liveDemo: 'Live site',
            viewCode: 'View code',
            groups: [
                { id: 'shipped', title: 'Shipped to real users' },
                { id: 'pending', title: 'Built, next step pending' },
                { id: 'building', title: 'In progress' },
                { id: 'personal', title: 'Personal' },
            ],
            items: [
                {
                    title: 'Savan Logistics Website',
                    group: 'shipped',
                    status: 'Freelance · Live site',
                    description:
                        "Rebuilt the company website for the operator of Laos's first dry port, as a freelance developer working with a staff member there. Replaced WordPress with Next.js.",
                    features: [
                        'Rebuilt all 16 pages, removing the need for a paid theme licence',
                        'The hosting has no Node.js, so the site is built as plain static files',
                        'Local post editor that creates an upload with only the changed files',
                    ],
                },
                {
                    title: 'Bottle-Cap Code Giveaway',
                    group: 'shipped',
                    status: 'Work project · Campaign finished',
                    description:
                        'A giveaway campaign used by real customers: they sign in with OTP, submit codes from bottle caps, and redeem rewards. I built the customer web app and worked on the OCR service that reads codes from cap photos.',
                    features: [
                        'OTP sign-in, including links opened from Messenger',
                        'Code submission, leaderboard, and reward redemption',
                        'Cap-reading pipeline with OpenCV and EasyOCR',
                        "Fixed iOS keyboard and login bugs in Messenger's browser",
                    ],
                },
                {
                    title: 'Bar & VIP Club POS',
                    group: 'pending',
                    status: "Work project · Waiting on the client's next phase",
                    description:
                        "A till for a bar and VIP club, built from the owner's 26 requirements. It started from an existing cafe POS and was reworked around tables, rooms, and shifts. One server on the till machine, with other devices connecting over the local network.",
                    features: [
                        'Floor plan with live table states',
                        'Split bills and several payment methods on one bill',
                        'Bills in baht with a kip line, plus bank or OnePay QR',
                        'Rounds printed to bar and kitchen, Z-report at shift close',
                    ],
                },
                {
                    title: 'Hotel Management System',
                    group: 'building',
                    status: 'Work project · In progress',
                    description:
                        'A management system for small hotels, built as a product each hotel installs: bookings, check-in and check-out, bills, room status and housekeeping. It runs on the front-desk computer, so the desk keeps working when the internet is down. Lao and English.',
                    features: [
                        'Bookings that can never sell the same room twice',
                        'Check-in, check-out and key card records, with bills in kip and other currencies',
                        'Housekeeping on staff phones, with an inspection step',
                        'Guest QR page for services, plus shifts and day close',
                    ],
                },
                {
                    title: 'Typing Practice',
                    group: 'personal',
                    status: 'Public code',
                    description:
                        "A Monkeytype-inspired typing trainer with adaptive difficulty, it tracks which words and characters trip you up and weights practice rounds toward your weak spots. Pure HTML/CSS/JS, no framework or build step.",
                    features: [
                        'Five modes: words, timed, and character/hand drills',
                        'Adaptive weighting repeats your weak words and keys',
                        'Live WPM, accuracy, and consistency stats',
                        'On-screen keyboard with finger-position highlighting',
                    ],
                },
            ],
        },
        skills: {
            eyebrow: 'Skills',
            heading: 'Technologies I work with',
            categories: [
                { title: 'Frontend development' },
                { title: 'Backend & infra' },
                { title: 'Data & analysis' },
                { title: 'Tools & workflow' },
            ],
        },
        contact: {
            eyebrow: 'Contact',
            heading: "Let's talk",
            lead: 'Open to junior developer roles.',
            channels: [{ label: 'Email' }, { label: 'LinkedIn' }, { label: 'GitHub' }, { label: 'Resume' }],
        },
        footer: {
            builtWith: 'Built with Next.js & Tailwind CSS',
        },
    },
    lo: {
        nav: { about: 'ກ່ຽວກັບ', projects: 'ໂຄງການ', skills: 'ທັກສະ', contact: 'ຕິດຕໍ່', resume: 'ຊີວະປະຫວັດ' },
        hero: {
            eyebrow: 'ນັກພັດທະນາຊອບແວລະດັບຈູນິເນຍ',
            paragraph:
                'ຂ້ອຍພັດທະນາແອັບມືຖືແລະເວັບໄຊທ໌ດ້ວຍ React, Flutter, ແລະເຄື່ອງມືພັດທະນາ frontend ທີ່ທັນສະໄໝ, ພ້ອມທັງມີຄວາມຖະນັດໃນລະບົບຖານຂໍ້ມູນ SQL ແລະການວິເຄາະຂໍ້ມູນ. ຫາກໍ່ປ່ຽນສາຍຈາກທຸລະກິດມາສູ່ການພັດທະນາຊອບແວ, ກຳລັງຊອກຫາທີມທີ່ຈະໄດ້ຮຽນຮູ້ນຳ.',
            ctaWork: 'ເບິ່ງຜົນງານຂອງຂ້ອຍ',
            ctaContact: 'ຕິດຕໍ່ຂ້ອຍ',
            facts: [
                { label: 'ຈຸດສຸມ', value: 'ແອັບເວັບ ແລະ ມືຖື' },
                { label: 'ເທັກໂນໂລຢີ', value: 'React, Flutter, TypeScript' },
                { label: 'ສະຖານະ', value: 'ເປີດຮັບຕຳແໜ່ງລະດັບຈູນິເນຍ' },
            ],
        },
        about: {
            eyebrow: 'ກ່ຽວກັບ',
            lead: 'ນັກສຶກສາຈົບໃໝ່ທີ່ກຳລັງປ່ຽນສາຍຈາກທຸລະກິດມາສູ່ການພັດທະນາຊອບແວ, ຮຽນຮູ້ໂດຍການສ້າງໂຄງການທີ່ໃຊ້ງານໄດ້ຈິງ.',
            focusAreas: [
                { title: 'ມືຖື ແລະ ເວັບ', description: 'ແອັບຂ້າມແພລດຟອມດ້ວຍ Flutter ແລະ React / React Native.' },
                { title: 'ຂໍ້ມູນ ແລະ ຖານຂໍ້ມູນ', description: 'ການອອກແບບຖານຂໍ້ມູນ SQL, ການຂຸດຄົ້ນຂໍ້ມູນ, ແລະການວິເຄາະ.' },
                { title: 'Frontend', description: 'ອິນເຕີເຟດທີ່ຕອບສະໜອງດ້ວຍ React, Next.js, ແລະ TypeScript.' },
            ],
        },
        projects: {
            eyebrow: 'ໂຄງການ',
            heading: 'ຜົນງານເດັ່ນ',
            subheading: 'ຜົນງານທີ່ຜ່ານມາ ພ້ອມສະຖານະປັດຈຸບັນຂອງແຕ່ລະໂຄງການ.',
            keyFeatures: 'ຄຸນສົມບັດຫຼັກ',
            liveDemo: 'ເບິ່ງເວັບໄຊທ໌',
            viewCode: 'ເບິ່ງໂຄ້ດ',
            groups: [
                { id: 'shipped', title: 'ສົ່ງມອບໃຫ້ຜູ້ໃຊ້ຈິງແລ້ວ' },
                { id: 'pending', title: 'ສ້າງແລ້ວ, ລໍຖ້າຂັ້ນຕອນຕໍ່ໄປ' },
                { id: 'building', title: 'ກຳລັງພັດທະນາ' },
                { id: 'personal', title: 'ສ່ວນຕົວ' },
            ],
            items: [
                {
                    title: 'ເວັບໄຊທ໌ Savan Logistics',
                    group: 'shipped',
                    status: 'ຟຣີແລນຊ໌ · ເວັບໄຊທ໌ໃຊ້ງານຢູ່',
                    description:
                        'ສ້າງເວັບໄຊທ໌ບໍລິສັດຂຶ້ນໃໝ່ໃຫ້ຜູ້ດຳເນີນງານທ່າບົກແຫ່ງທຳອິດຂອງລາວ ໃນຖານະນັກພັດທະນາຟຣີແລນຊ໌ ຮ່ວມກັບພະນັກງານຂອງບໍລິສັດ. ປ່ຽນຈາກ WordPress ມາເປັນ Next.js.',
                    features: [
                        'ສ້າງຄືນທັງ 16 ໜ້າ ໂດຍບໍ່ຕ້ອງເສຍຄ່າໃບອະນຸຍາດ theme',
                        'ໂຮສຕິງບໍ່ມີ Node.js ຈຶ່ງສ້າງເວັບໄຊທ໌ເປັນໄຟລ໌ static ທັງໝົດ',
                        'ຕົວແກ້ໄຂບົດຄວາມໃນເຄື່ອງ ທີ່ສ້າງໄຟລ໌ອັບໂຫຼດສະເພາະສ່ວນທີ່ປ່ຽນ',
                    ],
                },
                {
                    title: 'ແຈກລາງວັນດ້ວຍລະຫັດຝາຂວດ',
                    group: 'shipped',
                    status: 'ໂຄງການຈາກບ່ອນເຮັດວຽກ · ແຄມເປນສິ້ນສຸດແລ້ວ',
                    description:
                        'ແຄມເປນແຈກລາງວັນທີ່ລູກຄ້າໃຊ້ງານຈິງ: ເຂົ້າລະບົບດ້ວຍ OTP, ສົ່ງລະຫັດຈາກຝາຂວດ ແລະແລກລາງວັນ. ຂ້ອຍສ້າງເວັບແອັບຝັ່ງລູກຄ້າ ແລະຮ່ວມພັດທະນາບໍລິການ OCR ທີ່ອ່ານລະຫັດຈາກຮູບຝາຂວດ.',
                    features: [
                        'ເຂົ້າລະບົບດ້ວຍ OTP ລວມທັງລິ້ງທີ່ເປີດຈາກ Messenger',
                        'ສົ່ງລະຫັດ, ຕາຕະລາງຄະແນນ ແລະການແລກລາງວັນ',
                        'ຂັ້ນຕອນອ່ານຝາຂວດດ້ວຍ OpenCV ແລະ EasyOCR',
                        'ແກ້ບັນຫາແປ້ນພິມ iOS ແລະການເຂົ້າລະບົບໃນບຣາວເຊີຂອງ Messenger',
                    ],
                },
                {
                    title: 'ລະບົບ POS ສຳລັບບາ ແລະ VIP ຄລັບ',
                    group: 'pending',
                    status: 'ໂຄງການຈາກບ່ອນເຮັດວຽກ · ລໍຖ້າວຽກໄລຍະຕໍ່ໄປຈາກລູກຄ້າ',
                    description:
                        'ລະບົບ POS ສຳລັບບາ ແລະ VIP ຄລັບ ສ້າງຕາມຄວາມຕ້ອງການ 26 ຂໍ້ຂອງເຈົ້າຂອງຮ້ານ. ເລີ່ມຈາກລະບົບ POS ຮ້ານກາເຟທີ່ມີຢູ່ ແລ້ວປັບໃໝ່ໃຫ້ເໝາະກັບໂຕະ, ຫ້ອງ ແລະກະການເຮັດວຽກ. ເຊີບເວີດຽວຢູ່ເຄື່ອງແຄັດເຊຍ ແລະອຸປະກອນອື່ນເຊື່ອມຕໍ່ຜ່ານເຄືອຂ່າຍພາຍໃນ.',
                    features: [
                        'ແຜນຜັງໂຕະທີ່ສະແດງສະຖານະແບບສົດ',
                        'ແຍກບິນ ແລະຊຳລະຫຼາຍຊ່ອງທາງໃນບິນດຽວ',
                        'ບິນເປັນເງິນບາດພ້ອມແຖວເງິນກີບ ແລະ QR ຂອງທະນາຄານ ຫຼື OnePay',
                        'ພິມອໍເດີໄປບາ ແລະຄົວ, ລາຍງານ Z ຕອນປິດກະ',
                    ],
                },
                {
                    title: 'ລະບົບຈັດການໂຮງແຮມ',
                    group: 'building',
                    status: 'ໂຄງການຈາກບ່ອນເຮັດວຽກ · ກຳລັງພັດທະນາ',
                    description:
                        'ລະບົບຈັດການສຳລັບໂຮງແຮມຂະໜາດນ້ອຍ ສ້າງເປັນຜະລິດຕະພັນທີ່ແຕ່ລະໂຮງແຮມຕິດຕັ້ງໄດ້: ການຈອງ, ເຊັກອິນ ແລະເຊັກເອົາ, ບິນ, ສະຖານະຫ້ອງ ແລະວຽກແມ່ບ້ານ. ເຮັດວຽກຢູ່ຄອມພິວເຕີເຄົາເຕີຕ້ອນຮັບ ຈຶ່ງໃຊ້ງານໄດ້ເຖິງວ່າອິນເຕີເນັດຈະຂາດ. ມີພາສາລາວ ແລະອັງກິດ.',
                    features: [
                        'ການຈອງທີ່ບໍ່ສາມາດຂາຍຫ້ອງດຽວກັນຊ້ຳສອງເທື່ອ',
                        'ເຊັກອິນ, ເຊັກເອົາ ແລະບັນທຶກບັດກະແຈ, ບິນເປັນເງິນກີບ ແລະສະກຸນເງິນອື່ນ',
                        'ວຽກແມ່ບ້ານຜ່ານມືຖືພະນັກງານ ພ້ອມຂັ້ນຕອນກວດຫ້ອງ',
                        'ໜ້າ QR ສຳລັບແຂກສັ່ງບໍລິການ, ພ້ອມກະການເຮັດວຽກ ແລະການປິດວັນ',
                    ],
                },
                {
                    title: 'ຝຶກພິມ',
                    group: 'personal',
                    status: 'ໂຄ້ດເປີດເຜີຍ',
                    description:
                        'ໂປຣແກຣມຝຶກພິມທີ່ໄດ້ແຮງບັນດານໃຈຈາກ Monkeytype ພ້ອມລະດັບຄວາມຍາກແບບປັບຕົວໄດ້, ມັນຕິດຕາມຄຳແລະຕົວອັກສອນທີ່ເຮັດໃຫ້ທ່ານພິມຜິດ ແລະປັບນ້ຳໜັກຮອບການຝຶກໄປສູ່ຈຸດອ່ອນຂອງທ່ານ. ໃຊ້ພຽງແຕ່ HTML/CSS/JS ລ້ວນໆ, ບໍ່ມີເຟຣມເວີກຫຼືຂັ້ນຕອນການ build.',
                    features: [
                        '5 ໂໝດ: ຄຳສັບ, ຈັບເວລາ, ແລະຝຶກຕົວອັກສອນ/ນິ້ວມື',
                        'ການປັບນ້ຳໜັກອັດຕະໂນມັດເພື່ອຝຶກຊ້ຳຄຳ ແລະປຸ່ມທີ່ທ່ານອ່ອນ',
                        'ສະຖິຕິ WPM, ຄວາມແມ່ນຍຳ, ແລະຄວາມສະໝ່ຳສະເໝີແບບສົດ',
                        'ແປ້ນພິມເທິງໜ້າຈໍພ້ອມການເນັ້ນຕຳແໜ່ງນິ້ວມື',
                    ],
                },
            ],
        },
        skills: {
            eyebrow: 'ທັກສະ',
            heading: 'ເທັກໂນໂລຢີທີ່ຂ້ອຍໃຊ້ເຮັດວຽກ',
            categories: [
                { title: 'ການພັດທະນາ Frontend' },
                { title: 'Backend ແລະ ໂຄງລ່າງພື້ນຖານ' },
                { title: 'ຂໍ້ມູນ ແລະ ການວິເຄາະ' },
                { title: 'ເຄື່ອງມື ແລະ ຂັ້ນຕອນການເຮັດວຽກ' },
            ],
        },
        contact: {
            eyebrow: 'ຕິດຕໍ່',
            heading: 'ມາລົມກັນ',
            lead: 'ເປີດຮັບຕຳແໜ່ງນັກພັດທະນາລະດັບຈູນິເນຍ.',
            channels: [{ label: 'ອີເມວ' }, { label: 'LinkedIn' }, { label: 'GitHub' }, { label: 'ຊີວະປະຫວັດ' }],
        },
        footer: {
            builtWith: 'ສ້າງດ້ວຍ Next.js ແລະ Tailwind CSS',
        },
    },
};

type Translations = typeof translations.en;

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Translations } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLangState] = useState<Lang>('en');

    useEffect(() => {
        const stored = localStorage.getItem('lang');
        if (stored === 'en' || stored === 'lo') setLangState(stored);
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const setLang = (l: Lang) => {
        setLangState(l);
        localStorage.setItem('lang', l);
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
    return ctx;
}
