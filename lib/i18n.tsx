'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Lang = 'en' | 'lo';

const translations = {
    en: {
        nav: { about: 'About', projects: 'Projects', skills: 'Skills', contact: 'Contact', resume: 'Resume' },
        hero: {
            eyebrow: 'Junior Software Developer',
            paragraph:
                "A junior software developer with an interest in business and technology. I build web and mobile apps with React, Next.js and Flutter, and I'm eager to keep learning in a collaborative team.",
            ctaWork: 'View my work',
            ctaContact: 'Get in touch',
            facts: [
                { label: 'Focus', value: 'Web & mobile apps' },
                { label: 'Stack', value: 'React, Flutter, TypeScript' },
                { label: 'Status', value: 'Open to new opportunities' },
            ],
        },
        about: {
            eyebrow: 'About',
            lead: 'A business graduate turned developer, eager to apply problem-solving skills and open to opportunities that offer personal and professional growth.',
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
                { id: 'building', title: 'In progress' },
                { id: 'personal', title: 'Personal' },
            ],
            items: [
                {
                    title: 'Bottle-Cap Code Giveaway',
                    group: 'shipped',
                    status: 'Work project · Campaign finished',
                    description:
                        'A giveaway campaign used by real customers: they sign in with OTP, submit codes from bottle caps, and redeem rewards. I led the customer-facing web app and improved the OCR that reads codes from cap photos.',
                    features: [
                        'OTP sign-in, including links opened from Messenger',
                        'Code submission, leaderboard, and reward redemption',
                        'OCR picks the sharpest frames from a scan and votes on each character',
                        "Fixed iOS keyboard and login bugs in Messenger's browser",
                    ],
                },
                {
                    title: 'Cafe POS',
                    group: 'shipped',
                    status: 'Freelance · Improvements to a system in use',
                    description:
                        'Improvements to a cafe till system that is already in use. I fixed how it handles money and made updates safe for the live till.',
                    features: [
                        'The server recomputes prices, promotions, points and tax',
                        'Orders linked to shifts, with no cancelling from a closed shift',
                        "Backups, and updates that can't overwrite the real data",
                        'Removed an unprotected data-wipe endpoint',
                    ],
                },
                {
                    title: 'Logistics Company Website',
                    group: 'shipped',
                    status: 'Freelance · Live site',
                    description:
                        "Rebuilt a logistics company's website as a freelance developer, replacing WordPress with Next.js, then handed it over for the company to run.",
                    features: [
                        'Rebuilt all 16 pages, removing the need for a paid theme licence',
                        'The hosting has no Node.js, so the site is built as plain static files',
                        'Local post editor that creates an upload with only the changed files',
                    ],
                },
                {
                    title: 'Bar & VIP Club POS',
                    group: 'shipped',
                    status: 'Work project · In use',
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
                    title: 'Vendieforyou',
                    group: 'personal',
                    status: 'Built for a real client · Live',
                    description:
                        'A one-page portfolio I built for a freelance video creator who shoots and edits short videos for TikTok, Reels and Facebook. She uses it to find side work, and clients have contacted and hired her through it. It shows her service packages, past work and a way to get in touch.',
                    features: [
                        'Service packages laid out as cards',
                        'Work samples with video, swipeable on phones',
                        'Separate phone, tablet and desktop layouts',
                        'Phone number opens a WhatsApp chat',
                    ],
                },
                {
                    title: 'Heart Bead',
                    group: 'personal',
                    status: 'Concept demo · Live',
                    description:
                        'A 3D bracelet and necklace designer for a handmade bead shop. You pick beads, thread them on a sunny table and see the piece before it is made. It is a remake of an earlier Flutter app and now runs entirely in the browser.',
                    features: [
                        '12 bead shapes in pearl, clear and solid finishes, modelled in Blender',
                        'Tap a bead to change it, drag it to a new spot, turn and zoom the table',
                        'PDF order sheet that tells the shop which beads to pick and what order to thread them in',
                        'English, Lao, Thai and Chinese',
                    ],
                },
                {
                    title: 'Gachapon',
                    group: 'personal',
                    status: 'Personal project · Live',
                    description:
                        'An old capsule machine, forgotten in a ruin, in 3D. Put in a coin, turn the handle and open the capsule to see which figure you got. The figures are fan art of game and manga weapons that I modelled in Blender.',
                    features: [
                        'No buttons on the main screen: tap the coin, drag the handle, tap the capsule',
                        'A tin box keeps the figures you find, to turn and zoom in 3D',
                        "Weather follows the month in Vientiane, and the light follows the city's sunrise and sunset",
                        'One command bakes a Blender model and adds it to the machine',
                    ],
                },
                {
                    title: 'Touchup',
                    group: 'personal',
                    status: 'Personal project · On the VS Code Marketplace',
                    description:
                        "A VS Code and Cursor extension for fixing a web page on the page itself. Click an element on your running localhost site, change its words, a CSS value or a Tailwind class, and save it to your code. For anything bigger, type a note and Claude Code gets the exact source lines behind the element.",
                    features: [
                        'Drag spacing and size on the page, then save the new value to the CSS or Tailwind class it came from',
                        'Lists every saved change with its file and line, so you can undo one and keep the rest',
                        "Maps a clicked element to its JSX line through React's debug data and source maps, including Next.js Server Components",
                        'A local proxy adds the picker to any dev server with no project changes, and blocks requests from other websites',
                        '198 unit tests, plus end-to-end tests in headless Chrome on Vite, Next.js and plain HTML pages',
                    ],
                },
                {
                    title: 'Typing Practice',
                    group: 'personal',
                    status: 'Public code',
                    description:
                        "A typing trainer that looks and works like a retro typewriter. It tracks your speed and mistakes on every key, then builds practice around your weak spots. Pure HTML/CSS/JS, no framework or build step.",
                    features: [
                        'Eleven modes, including timed rounds, famous quotes, your own text, numbers and symbols',
                        'Lessons built around your three weakest keys',
                        'Race a marker that moves at your best speed',
                        'Speed chart and key map, with progress you can save to a file and load back',
                    ],
                },
                {
                    title: 'Sketch Wall',
                    group: 'personal',
                    status: 'Personal project · Live',
                    description:
                        'A personal site that hangs every sketch I draw on a 3D gallery wall, in the order I drew them. I upload a photo to Google Drive and it shows up on the wall within a few minutes. Hosted free on Cloudflare Pages.',
                    features: [
                        'Photos uploaded to Google Drive (iPhone HEIC works) reach the wall through a Google Apps Script and a GitHub Action',
                        'Month view with a calendar of drawing days',
                        'Full-size viewer with zoom',
                        'GitHub-style activity chart',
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
            eyebrow: 'ນັກພັດທະນາຊອບແວລະດັບຈູເນຍ',
            paragraph:
                'ນັກພັດທະນາຊອບແວລະດັບຈູເນຍ ທີ່ມີຄວາມສົນໃຈດ້ານທຸລະກິດ ແລະເທັກໂນໂລຢີ. ຂ້ອຍພັດທະນາແອັບເວັບ ແລະມືຖືດ້ວຍ React, Next.js ແລະ Flutter, ແລະພ້ອມຮຽນຮູ້ຕໍ່ໄປໃນທີມທີ່ເຮັດວຽກຮ່ວມກັນ.',
            ctaWork: 'ເບິ່ງຜົນງານຂອງຂ້ອຍ',
            ctaContact: 'ຕິດຕໍ່ຂ້ອຍ',
            facts: [
                { label: 'ຈຸດສຸມ', value: 'ແອັບເວັບ ແລະ ມືຖື' },
                { label: 'ເທັກໂນໂລຢີ', value: 'React, Flutter, TypeScript' },
                { label: 'ສະຖານະ', value: 'ເປີດຮັບໂອກາດໃໝ່' },
            ],
        },
        about: {
            eyebrow: 'ກ່ຽວກັບ',
            lead: 'ຈົບການສຶກສາດ້ານທຸລະກິດ ແລະປ່ຽນມາເປັນນັກພັດທະນາ, ພ້ອມນຳໃຊ້ທັກສະການແກ້ໄຂບັນຫາ ແລະເປີດຮັບໂອກາດທີ່ຊ່ວຍໃຫ້ເຕີບໂຕທັງດ້ານສ່ວນຕົວ ແລະວິຊາຊີບ.',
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
                { id: 'building', title: 'ກຳລັງພັດທະນາ' },
                { id: 'personal', title: 'ສ່ວນຕົວ' },
            ],
            items: [
                {
                    title: 'ແຈກລາງວັນດ້ວຍລະຫັດຝາຂວດ',
                    group: 'shipped',
                    status: 'ໂຄງການຈາກບ່ອນເຮັດວຽກ · ແຄມເປນສິ້ນສຸດແລ້ວ',
                    description:
                        'ແຄມເປນແຈກລາງວັນທີ່ລູກຄ້າໃຊ້ງານຈິງ: ເຂົ້າລະບົບດ້ວຍ OTP, ສົ່ງລະຫັດຈາກຝາຂວດ ແລະແລກລາງວັນ. ຂ້ອຍນຳພາການພັດທະນາເວັບແອັບຝັ່ງລູກຄ້າ ແລະປັບປຸງ OCR ທີ່ອ່ານລະຫັດຈາກຮູບຝາຂວດ.',
                    features: [
                        'ເຂົ້າລະບົບດ້ວຍ OTP ລວມທັງລິ້ງທີ່ເປີດຈາກ Messenger',
                        'ສົ່ງລະຫັດ, ຕາຕະລາງຄະແນນ ແລະການແລກລາງວັນ',
                        'OCR ເລືອກພາບທີ່ຄົມຊັດທີ່ສຸດຈາກການສະແກນ ແລະໂຫວດຕົວອັກສອນແຕ່ລະໂຕ',
                        'ແກ້ບັນຫາແປ້ນພິມ iOS ແລະການເຂົ້າລະບົບໃນບຣາວເຊີຂອງ Messenger',
                    ],
                },
                {
                    title: 'ລະບົບ POS ຮ້ານກາເຟ',
                    group: 'shipped',
                    status: 'ຟຣີແລນຊ໌ · ປັບປຸງລະບົບທີ່ໃຊ້ງານຢູ່',
                    description:
                        'ປັບປຸງລະບົບ POS ຮ້ານກາເຟທີ່ມີການໃຊ້ງານຢູ່ແລ້ວ. ຂ້ອຍແກ້ໄຂວິທີຈັດການເງິນ ແລະເຮັດໃຫ້ການອັບເດດປອດໄພສຳລັບເຄື່ອງທີ່ໃຊ້ງານຈິງ.',
                    features: [
                        'ເຊີບເວີຄິດໄລ່ລາຄາ, ໂປຣໂມຊັນ, ຄະແນນ ແລະພາສີຄືນໃໝ່',
                        'ອໍເດີຜູກກັບກະການເຮັດວຽກ ແລະຍົກເລີກອໍເດີຈາກກະທີ່ປິດແລ້ວບໍ່ໄດ້',
                        'ສຳຮອງຂໍ້ມູນ ແລະການອັບເດດທີ່ບໍ່ທັບຂໍ້ມູນຈິງ',
                        'ປິດຊ່ອງທາງລຶບຂໍ້ມູນທີ່ບໍ່ມີການປ້ອງກັນ',
                    ],
                },
                {
                    title: 'ເວັບໄຊທ໌ບໍລິສັດໂລຈິສຕິກ',
                    group: 'shipped',
                    status: 'ຟຣີແລນຊ໌ · ເວັບໄຊທ໌ໃຊ້ງານຢູ່',
                    description:
                        'ສ້າງເວັບໄຊທ໌ຂອງບໍລິສັດໂລຈິສຕິກຂຶ້ນໃໝ່ ໃນຖານະນັກພັດທະນາຟຣີແລນຊ໌. ປ່ຽນຈາກ WordPress ມາເປັນ Next.js ແລ້ວສົ່ງມອບໃຫ້ບໍລິສັດດູແລເອງ.',
                    features: [
                        'ສ້າງຄືນທັງ 16 ໜ້າ ໂດຍບໍ່ຕ້ອງເສຍຄ່າໃບອະນຸຍາດ theme',
                        'ໂຮສຕິງບໍ່ມີ Node.js ຈຶ່ງສ້າງເວັບໄຊທ໌ເປັນໄຟລ໌ static ທັງໝົດ',
                        'ຕົວແກ້ໄຂບົດຄວາມໃນເຄື່ອງ ທີ່ສ້າງໄຟລ໌ອັບໂຫຼດສະເພາະສ່ວນທີ່ປ່ຽນ',
                    ],
                },
                {
                    title: 'ລະບົບ POS ສຳລັບບາ ແລະ VIP ຄລັບ',
                    group: 'shipped',
                    status: 'ໂຄງການຈາກບ່ອນເຮັດວຽກ · ໃຊ້ງານຢູ່',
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
                    title: 'Vendieforyou',
                    group: 'personal',
                    status: 'ສ້າງໃຫ້ລູກຄ້າຕົວຈິງ · ເປີດໃຊ້ແລ້ວ',
                    description:
                        'ເວັບໄຊທ໌ໜ້າດຽວທີ່ຂ້ອຍສ້າງໃຫ້ຜູ້ສ້າງວິດີໂອອິດສະຫຼະ ທີ່ຖ່າຍ ແລະຕັດຕໍ່ວິດີໂອສັ້ນສຳລັບ TikTok, Reels ແລະ Facebook. ລາວໃຊ້ເວັບນີ້ຫາວຽກເສີມ ແລະມີລູກຄ້າຕິດຕໍ່ ແລະຈ້າງວຽກຜ່ານເວັບນີ້ແລ້ວ. ສະແດງແພັກເກັດບໍລິການ, ຜົນງານທີ່ຜ່ານມາ ແລະຊ່ອງທາງຕິດຕໍ່.',
                    features: [
                        'ແພັກເກັດບໍລິການຈັດເປັນບັດ',
                        'ຜົນງານພ້ອມວິດີໂອ ປັດເບິ່ງໄດ້ໃນໂທລະສັບ',
                        'ໜ້າຈໍແຍກສຳລັບໂທລະສັບ, ແທັບເລັດ ແລະຄອມພິວເຕີ',
                        'ກົດເບີໂທແລ້ວເປີດແຊັດ WhatsApp',
                    ],
                },
                {
                    title: 'Heart Bead',
                    group: 'personal',
                    status: 'ແບບທົດລອງ · ເປີດໃຊ້ແລ້ວ',
                    description:
                        'ເວັບອອກແບບສາຍແຂນ ແລະສາຍຄໍແບບ 3D ສຳລັບຮ້ານລູກປັດເຮັດມື. ເລືອກລູກປັດ, ຮ້ອຍເທິງໂຕະ ແລະເບິ່ງຊິ້ນງານກ່ອນເຮັດຈິງ. ສ້າງຄືນໃໝ່ຈາກແອັບ Flutter ໂຕເກົ່າ ແລະດຽວນີ້ເຮັດວຽກໃນບຣາວເຊີທັງໝົດ.',
                    features: [
                        'ລູກປັດ 12 ຮູບຊົງ ແບບໄຂ່ມຸກ, ໃສ ແລະທຶບ ສ້າງດ້ວຍ Blender',
                        'ແຕະລູກປັດເພື່ອປ່ຽນ, ລາກໄປບ່ອນໃໝ່, ໝຸນ ແລະຊູມໂຕະໄດ້',
                        'ໃບສັ່ງເຮັດແບບ PDF ບອກຮ້ານວ່າຕ້ອງຢິບລູກປັດໃດ ແລະຮ້ອຍຕາມລຳດັບໃດ',
                        'ພາສາອັງກິດ, ລາວ, ໄທ ແລະຈີນ',
                    ],
                },
                {
                    title: 'Gachapon',
                    group: 'personal',
                    status: 'ໂຄງການສ່ວນຕົວ · ເປີດໃຊ້ແລ້ວ',
                    description:
                        'ຕູ້ໝຸນແຄັບຊູນເກົ່າແບບ 3D ທີ່ຖືກລືມໄວ້ໃນຊາກຕຶກ. ຢອດຫຼຽນ, ໝຸນມືຈັບ ແລະເປີດແຄັບຊູນເບິ່ງວ່າໄດ້ໂມເດວໃດ. ໂມເດວເປັນອາວຸດຈາກເກມ ແລະມັງງະ ທີ່ຂ້ອຍສ້າງເອງດ້ວຍ Blender ແບບແຟນອາດ.',
                    features: [
                        'ບໍ່ມີປຸ່ມໃນໜ້າຫຼັກ: ແຕະຫຼຽນ, ລາກມືຈັບ, ແຕະແຄັບຊູນ',
                        'ກ່ອງເຫຼັກເກັບໂມເດວທີ່ພົບແລ້ວ ໝຸນ ແລະຊູມເບິ່ງແບບ 3D ໄດ້',
                        'ອາກາດປ່ຽນຕາມເດືອນຂອງວຽງຈັນ ແລະແສງປ່ຽນຕາມເວລາຕາເວັນຂຶ້ນ ແລະຕົກ',
                        'ໃຊ້ຄຳສັ່ງດຽວເພື່ອເພີ່ມໂມເດວຈາກ Blender ເຂົ້າໃນຕູ້',
                    ],
                },
                {
                    title: 'Touchup',
                    group: 'personal',
                    status: 'ໂຄງການສ່ວນຕົວ · ຢູ່ໃນ VS Code Marketplace',
                    description:
                        'ສ່ວນເສີມສຳລັບ VS Code ແລະ Cursor ເພື່ອແກ້ໄຂໜ້າເວັບຢູ່ໃນໜ້າເວັບນັ້ນເລີຍ. ຄລິກອົງປະກອບໃນໜ້າເວັບ localhost ທີ່ກຳລັງແລ່ນຢູ່, ແກ້ຂໍ້ຄວາມ, ຄ່າ CSS ຫຼື Tailwind class ຂອງມັນ ແລ້ວບັນທຶກລົງໃນໂຄ້ດ. ຖ້າເປັນການແກ້ໄຂທີ່ໃຫຍ່ກວ່ານັ້ນ ໃຫ້ພິມບັນທຶກໄວ້ ແລ້ວ Claude Code ຈະໄດ້ຮັບແຖວໂຄ້ດທີ່ແນ່ນອນຂອງອົງປະກອບນັ້ນ.',
                    features: [
                        'ລາກປັບໄລຍະຫ່າງ ແລະຂະໜາດໃນໜ້າເວັບ ແລ້ວບັນທຶກຄ່າໃໝ່ລົງໃນ CSS ຫຼື Tailwind class ເດີມຂອງມັນ',
                        'ສະແດງທຸກການແກ້ໄຂທີ່ບັນທຶກແລ້ວ ພ້ອມໄຟລ໌ ແລະແຖວ ເພື່ອຍົກເລີກສະເພາະອັນໃດອັນໜຶ່ງ ໂດຍອັນອື່ນຍັງຢູ່ຄືເກົ່າ',
                        'ຊອກຫາແຖວ JSX ຂອງອົງປະກອບທີ່ຄລິກ ຜ່ານຂໍ້ມູນ debug ຂອງ React ແລະ source map ລວມທັງ Next.js Server Components',
                        'Proxy ໃນເຄື່ອງໃສ່ຕົວເລືອກໃຫ້ dev server ໃດກໍໄດ້ ໂດຍບໍ່ຕ້ອງແກ້ໂຄງການ ແລະບລັອກຄຳຂໍຈາກເວັບໄຊທ໌ອື່ນ',
                        'Unit test 198 ອັນ ແລະ end-to-end test ໃນ Chrome ແບບ headless ກັບ Vite, Next.js ແລະໜ້າ HTML ທຳມະດາ',
                    ],
                },
                {
                    title: 'ຝຶກພິມ',
                    group: 'personal',
                    status: 'ໂຄ້ດເປີດເຜີຍ',
                    description:
                        'ໂປຣແກຣມຝຶກພິມທີ່ມີໜ້າຕາ ແລະການໃຊ້ງານຄືກັບເຄື່ອງພິມດີດແບບເກົ່າ. ມັນຕິດຕາມຄວາມໄວ ແລະການພິມຜິດຂອງທຸກປຸ່ມ ແລ້ວສ້າງແບບຝຶກຕາມຈຸດອ່ອນຂອງທ່ານ. ໃຊ້ພຽງແຕ່ HTML/CSS/JS ລ້ວນໆ, ບໍ່ມີເຟຣມເວີກຫຼືຂັ້ນຕອນການ build.',
                    features: [
                        '11 ໂໝດ ລວມທັງຈັບເວລາ, ຄຳຄົມທີ່ມີຊື່ສຽງ, ຂໍ້ຄວາມຂອງທ່ານເອງ, ຕົວເລກ ແລະສັນຍາລັກ',
                        'ບົດຝຶກທີ່ສ້າງຈາກ 3 ປຸ່ມທີ່ທ່ານອ່ອນທີ່ສຸດ',
                        'ແຂ່ງກັບຕົວຊີ້ທີ່ແລ່ນຕາມຄວາມໄວດີທີ່ສຸດຂອງທ່ານ',
                        'ແຜນພູມຄວາມໄວ ແລະແຜນທີ່ປຸ່ມ ພ້ອມບັນທຶກຄວາມຄືບໜ້າເປັນໄຟລ໌ ແລະໂຫຼດກັບຄືນໄດ້',
                    ],
                },
                {
                    title: 'Sketch Wall',
                    group: 'personal',
                    status: 'ໂຄງການສ່ວນຕົວ · ເປີດໃຊ້ແລ້ວ',
                    description:
                        'ເວັບໄຊທ໌ສ່ວນຕົວທີ່ແຂວນທຸກຮູບແຕ້ມຂອງຂ້ອຍໄວ້ເທິງຝາຫ້ອງສະແດງ 3D ຕາມລຳດັບທີ່ແຕ້ມ. ອັບໂຫຼດຮູບໃສ່ Google Drive ແລ້ວມັນຈະຂຶ້ນເທິງຝາພາຍໃນບໍ່ເທົ່າໃດນາທີ. ໂຮສຟຣີຢູ່ Cloudflare Pages.',
                    features: [
                        'ຮູບທີ່ອັບໂຫຼດໃສ່ Google Drive (ຮອງຮັບ HEIC ຈາກ iPhone) ຂຶ້ນເທິງຝາຜ່ານ Google Apps Script ແລະ GitHub Action',
                        'ມຸມມອງລາຍເດືອນ ພ້ອມປະຕິທິນວັນທີ່ໄດ້ແຕ້ມ',
                        'ເບິ່ງຮູບຂະໜາດເຕັມ ແລະຊູມໄດ້',
                        'ແຜນພູມກິດຈະກຳແບບ GitHub',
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
            lead: 'ເປີດຮັບຕຳແໜ່ງນັກພັດທະນາລະດັບຈູເນຍ.',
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
