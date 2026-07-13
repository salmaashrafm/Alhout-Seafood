/**
 * Alhout for Seafood - Core Application Script
 * Features: Translation Engine, Interactive Digital Menu, Form Validation (Saudi Mask),
 * Honeypot anti-spam, 60s rate limiter, Supabase API client setup, Leaflet Map.
 */

// Global App namespace
window.App = {
    currentLang: 'ar', // default
    db: null,
    menuItems: [],
    lastSubmissionTime: 0,
    
    // Translation Dictionary
    translations: {
        ar: {
            metaTitle: "مطعم الحوت للمأكولات البحرية | أفضل مطعم سمك في السعودية",
            logoTitle: "مطعم الحوت",
            logoSubtitle: "ALHOUT SEAFOOD",
            navHome: "الرئيسية",
            navServices: "خدماتنا",
            navMenu: "القائمة",
            navGallery: "المعرض",
            navAbout: "من نحن",
            navContact: "احجز طاولتك",
            heroBadge: "مذاق البحر الأصيل في المملكة",
            heroTitle: "عراقة المأكولات البحرية الشرقية بنكهة الخليج العربي الفاخرة",
            heroSubtitle: "نستقبل يومياً أشهى الأسماك الطازجة لنطهوها بشغف وتوابل تقليدية تعكس أصالة الضيافة السعودية والخليجية الفاخرة.",
            heroCTA1: "احجز طاولتك الآن",
            heroCTA2: "عرض القائمة",
            heroScroll: "اسحب للأسفل",
            servicesBadge: "خدماتنا المتميزة",
            servicesTitle: "بوابتك لتجربة بحرية ملكية",
            servicesSubtitle: "نحن نقدم باقة من الخدمات الراقية لنجعل من زيارتك تجربة لا تُنسى في كل مناسبة.",
            srvTitle1: "صيد اليوم الطازج",
            srvDesc1: "نستقبل يومياً تشكيلة من ثمار البحر والأسماك الطازجة من شباك الصيادين مباشرة لتختارها بنفسك وتحدد طريقة طهيها.",
            srvTitle2: "أطباقنا المشوية والمقلية المميزة",
            srvDesc2: "وصفات حصرية وتوابل سرية نتبل بها الهامور، الكنعد، والروبيان الفاخر لتشوى على الفحم أو تقلى حتى القرمشة الذهبية.",
            srvTitle3: "ضيافة الحفلات والولائم العائلية",
            srvDesc3: "نصنع ولائم بحرية ضخمة تليق بضيوفك ومناسباتك الخاصة بتقديم استثنائي يُبهر الحاضرين ويسعد العائلة.",
            srvTitle4: "جلسات كبار الشخصيات والخصوصية",
            srvDesc4: "استمتع بتناول طعامك في غرف خاصة مجهزة بالكامل ومصممة بأناقة لتوفير أقصى درجات الخصوصية والرفاهية لعائلتك وأصدقائك.",
            srvTitle5: "العروض والخصومات اليومية",
            srvDesc5: "اكتشف عروضنا الحصرية ووجبات الغداء المميزة خلال أيام الأسبوع المصممة بعناية لتجربة غداء فاخرة وبأسعار خاصة.",
            menuBadge: "قائمتنا الفاخرة",
            menuTitle: "استكشف روائع المطبخ البحري",
            tabCatch: "صيد اليوم / Fresh Catch",
            tabSignature: "أطباق مميزة / Signatures",
            tabSoups: "الشوربات والسلطات / Soups",
            tabDesserts: "الحلويات والمشروبات / Desserts",
            galleryBadge: "معرض الصور",
            galleryTitle: "أجواء وتفاصيل مفعمة بالفخامة",
            galCap1: "غرف الخصوصية لكبار الشخصيات",
            galCap2: "الشواء على الطريقة التقليدية",
            galCap3: "المجولب والرز المتبل المميز",
            galCap4: "تشكيلة ثمار البحر الطازجة يومياً",
            galCap5: "صالة الضيافة الرئيسية الفخمة",
            galCap6: "روبيان جامبو مع التوابل الشرقية",
            aboutBadge: "قصتنا وعراقتنا",
            aboutTitle: "قصة شغف بالبحر وتراث الخليج الأصيل",
            aboutExp: "عاماً من التميز والريادة",
            aboutText1: "تأسس مطعم الحوت ليكون الوجهة الأولى والمنارة الفاخرة لعشاق المأكولات البحرية في المملكة العربية السعودية. نبدأ فجر كل يوم باختيار صيد الخليج العربي والبحر الأحمر، لننقله مباشرة إلى مطابخنا في الرياض وجدة، حيث يجتمع خبراء الطهي لتحويل الصيد إلى لوحات فنية بمذاق ساحر لا ينسى.",
            aboutText2: "نحن نلتزم بالمعايير الفائقة للجودة والاستدامة، لنقدم لضيوفنا تجارب طعام استثنائية، تجمع بين الجلسات العربية والخليجية الفخمة وبين دفء الضيافة والخصوصية التامة.",
            feat1: "أسماك طازجة 100% يومياً",
            feat2: "خصوصية كاملة للعائلات والمناسبات",
            feat3: "طهاة محترفون بخبرة عالمية",
            feat4: "فروع متعددة تخدم الرياض وجدة",
            bookPanelTitle: "احجز طاولتك الفاخرة اليوم",
            bookPanelDesc: "نسعد باستقبال حجوزاتكم لتقديم تجربة طعام استثنائية. يرجى ملء استمارة الحجز وسيتواصل معكم مسؤول الحجوزات لتأكيد الموعد فوراً.",
            detPhone: "رقم الحجز الموحد",
            detEmail: "البريد الإلكتروني الرسمي",
            detHours: "ساعات العمل الرسمية",
            detHoursVal: "من 12:00 ظهراً حتى 12:00 منتصف الليل",
            followUs: "تابعونا على منصاتنا",
            formName: "الاسم الكامل *",
            formPhone: "رقم الجوال * (+966)",
            formEmail: "البريد الإلكتروني (اختياري)",
            formBranch: "فرع المطعم المفضل *",
            formSelectBranch: "-- اختر الفرع --",
            brRiyadh: "الرياض - شارع العليا",
            brJeddah: "جدة - الكورنيش",
            formCityArea: "المنطقة / الحي *",
            formDateTime: "تاريخ ووقت الحجز *",
            formMessage: "طلبات خاصة / ملاحظات (اختياري)",
            formSubmitBtn: "احجز طاولتك الآن",
            successTitle: "تم إرسال طلب الحجز بنجاح",
            successDesc: "سيتواصل معك فريق الحجز الهاتفي فوراً لتأكيد الحجز وتثبيته.",
            successWABtn: "تأكيد سريع عبر واتساب",
            getDirections: "احصل على الاتجاهات / Get Directions",
            footLinksTitle: "روابط سريعة",
            footBranchTitle: "فروعنا",
            brRiyadhTitle: "فرع العليا - الرياض",
            brRiyadhDesc: "شارع العليا العام، مقابل برج الفيصلية",
            brJeddahTitle: "فرع الكورنيش - جدة",
            brJeddahDesc: "طريق الكورنيش الشمالي، حي الحمراء",
            copyText: "مطعم الحوت للمأكولات البحرية. جميع الحقوق محفوظة.",
            mbarMenu: "القائمة",
            mbarCall: "اتصل بنا",
            mbarWhatsApp: "واتساب",
            mbarBook: "احجز الآن",
            modalTitle: "حجز طاولة سريع",
            modalSubtitle: "أدخل تفاصيل حجزك وسيقوم موظف الاستقبال لدينا بالتحقق والتثبيت.",
            errNameRequired: "يرجى إدخال الاسم الكامل",
            errPhoneInvalid: "رقم الجوال غير صحيح (صيغة الهاتف السعودي 5xxxxxxxx)",
            errDateRequired: "يرجى تحديد تاريخ ووقت الحجز",
            errBranchRequired: "يرجى تحديد فرع المطعم المفضل",
            errCityRequired: "يرجى تحديد المنطقة أو الحي",
            errRateLimit: "لقد أرسلت طلباً مؤخراً. يرجى الانتظار 60 ثانية قبل المحاولة مجدداً.",
            currency: "ر.س"
        },
        en: {
            metaTitle: "Alhout for Seafood Restaurant | Best Seafood in Saudi Arabia",
            logoTitle: "Alhout Seafood",
            logoSubtitle: "PREMIUM CULINARY",
            navHome: "Home",
            navServices: "Services",
            navMenu: "Menu",
            navGallery: "Gallery",
            navAbout: "About Us",
            navContact: "Book Table",
            heroBadge: "Authentic Seafood in Saudi Arabia",
            heroTitle: "Traditional Arabian Gulf Seafood with Modern Luxury",
            heroSubtitle: "We select the freshest catches daily, cooked with traditional spices reflecting authentic Saudi & Gulf hospitality.",
            heroCTA1: "Book a Table",
            heroCTA2: "View Menu",
            heroScroll: "Scroll Down",
            servicesBadge: "Our Services",
            servicesTitle: "A Royal Seafood Dining Experience",
            servicesSubtitle: "We provide premium culinary services to make your visit unforgettable for every occasion.",
            srvTitle1: "Fresh Daily Catch",
            srvDesc1: "Select from our daily display of fresh fish and shellfish caught locally and cooked to your exact specifications.",
            srvTitle2: "Signature Platters",
            srvDesc2: "Exclusive spices and secret marinades grilled over hot charcoal or fried to crispy golden perfection.",
            srvTitle3: "Catering & Feasts",
            srvDesc3: "Massive seafood banquets and catering displays designed to amaze your family and corporate guests.",
            srvTitle4: "VIP Private Dining",
            srvDesc4: "Enjoy dining in elegant private rooms fully equipped to offer ultimate privacy and luxury for your parties.",
            srvTitle5: "Daily Special Promotions",
            srvDesc5: "Discover special offers and weekday lunch business menus curated to perfection at amazing rates.",
            menuBadge: "Our Digital Menu",
            menuTitle: "Explore the Sea's Culinary Treasures",
            tabCatch: "Fresh Catch",
            tabSignature: "Signatures",
            tabSoups: "Soups & Salads",
            tabDesserts: "Desserts & Drinks",
            galleryBadge: "Atmosphere Gallery",
            galleryTitle: "Elegant Dining Details & Visuals",
            galCap1: "VIP Private Rooms",
            galCap2: "Traditional Charcoal Grilling",
            galCap3: "Spiced Arabian Rice Platter",
            galCap4: "Fresh Seafood on Ice Daily",
            galCap5: "Luxury Main Dining Lounge",
            galCap6: "Jumbo Prawns with Eastern Spices",
            aboutBadge: "Our Sourcing & Tradition",
            aboutTitle: "A Passion for the Gulf's Maritime Heritage",
            aboutExp: "Years of Culinary Excellence",
            aboutText1: "Alhout for Seafood was established as the premier luxury seafood destination in the Kingdom. Every dawn, we select the absolute best catches from the Arabian Gulf and Red Sea, transporting them directly to our kitchens in Riyadh and Jeddah.",
            aboutText2: "We are committed to absolute quality and local sourcing, providing our guests with private family areas and authentic hospitality.",
            feat1: "100% Fresh daily catch",
            feat2: "Total privacy for families & VIPs",
            feat3: "Professional award-winning chefs",
            feat4: "Locations serving Riyadh & Jeddah",
            bookPanelTitle: "Book Your Table Today",
            bookPanelDesc: "We look forward to hosting you. Please fill out the booking request form, and our coordinator will confirm your reservation.",
            detPhone: "Central Booking Line",
            detEmail: "Official Email Address",
            detHours: "Operating Hours",
            detHoursVal: "From 12:00 PM to 12:00 AM",
            followUs: "Follow Our Journey",
            formName: "Full Name *",
            formPhone: "Mobile Number * (+966)",
            formEmail: "Email Address (Optional)",
            formBranch: "Preferred Restaurant Branch *",
            formSelectBranch: "-- Select Branch --",
            brRiyadh: "Riyadh - Olaya District",
            brJeddah: "Jeddah - Corniche",
            formCityArea: "City Area / District *",
            formDateTime: "Preferred Date & Time *",
            formMessage: "Special Requests / Notes (Optional)",
            formSubmitBtn: "Submit Booking Request",
            successTitle: "Booking Request Submitted",
            successDesc: "Our reservation team will contact you shortly to confirm and lock in your table.",
            successWABtn: "Quick WhatsApp Confirmation",
            getDirections: "Get Directions",
            footLinksTitle: "Quick Navigation",
            footBranchTitle: "Our Branches",
            brRiyadhTitle: "Olaya Branch - Riyadh",
            brRiyadhDesc: "Olaya Main Street, opposite Al Faisaliah Tower",
            brJeddahTitle: "Corniche Branch - Jeddah",
            brJeddahDesc: "North Corniche Road, Al Hamra District",
            copyText: "Alhout for Seafood. All Rights Reserved.",
            mbarMenu: "Menu",
            mbarCall: "Call Now",
            mbarWhatsApp: "WhatsApp",
            mbarBook: "Book Table",
            modalTitle: "Quick Table Booking",
            modalSubtitle: "Fill out the details, and our receptionist will confirm your booking immediately.",
            errNameRequired: "Please enter your full name",
            errPhoneInvalid: "Invalid phone number (Saudi format: 5xxxxxxxx)",
            errDateRequired: "Please select date and time",
            errBranchRequired: "Please select preferred branch",
            errCityRequired: "Please enter city area / district",
            errRateLimit: "You have submitted a request recently. Please wait 60s before trying again.",
            currency: "SAR"
        }
    },

    // Initialize Web Application
    init: function() {
        this.setupDatabase();
        this.setupMenuData();
        this.initLanguage();
        this.bindEvents();
        this.renderMenu('catch');
        this.initMap();
    },

    // Configures Supabase Database Client connection details
    setupDatabase: function() {
        const url = localStorage.getItem('supabase_url');
        const key = localStorage.getItem('supabase_key');
        
        if (url && key) {
            try {
                this.db = supabase.createClient(url, key);
                console.log("Supabase Client initialized successfully.");
            } catch (err) {
                console.error("Failed to initialize Supabase:", err);
            }
        } else {
            console.log("No Supabase configuration found. Running in Offline Mock Database Mode.");
        }
    },

    // Mock Digital Menu Database
    setupMenuData: function() {
        this.menuItems = [
            // Category: catch
            {
                id: 1,
                category: 'catch',
                nameAr: 'هامور الخليج الطازج',
                nameEn: 'Fresh Gulf Hammour',
                descAr: 'سمك هامور محلي طازج، يُطهى مشوياً بالفرن أو مقلياً مع تتبيلة البهارات الشرقية الفريدة.',
                descEn: 'Local fresh Hammour fish, grilled or fried with our signature Middle Eastern spice mix.',
                price: 135,
                image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'الأكثر طلباً',
                badgeEn: 'Best Seller'
            },
            {
                id: 2,
                category: 'catch',
                nameAr: 'كنعد بلدي مشوي',
                nameEn: 'Grilled Local Kanaad (Kingfish)',
                descAr: 'شرائح سمك الكنعد الطازج، متبلة بالليمون والكزبرة وتُشوى على شواية الحوت الخاصة.',
                descEn: 'Slices of fresh Kingfish marinated with lemon and coriander, grilled to perfection.',
                price: 95,
                image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'صيد اليوم',
                badgeEn: 'Daily Catch'
            },
            {
                id: 3,
                category: 'catch',
                nameAr: 'روبيان جامبو طازج',
                nameEn: 'Fresh Tiger Jumbo Prawns',
                descAr: 'روبيان جامبو يُشوى بقشره على الفحم للحفاظ على طراوته، يقدم مع زبدة الثوم والبهارات الحارة.',
                descEn: 'Jumbo tiger prawns charcoal grilled, served with premium garlic butter and spices.',
                price: 155,
                image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'فاخر',
                badgeEn: 'Premium'
            },
            {
                id: 4,
                category: 'catch',
                nameAr: 'استاكوزا مشوية بالجبن',
                nameEn: 'Cheese-Baked Lobster',
                descAr: 'استاكوزا كاملة طازجة، محشوة بخلطة الكريمة، الفطر وجبن الموتزاريلا الفاخر وتخبز في الفرن.',
                descEn: 'Whole fresh lobster stuffed with creamy mushroom sauce and baked with premium mozzarella.',
                price: 240,
                image: 'https://images.unsplash.com/photo-1534080391025-09795d197a5b?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'ملك البحار',
                badgeEn: 'Royal Choice'
            },

            // Category: signature
            {
                id: 5,
                category: 'signature',
                nameAr: 'بلاتر شواية الحوت الملكي',
                nameEn: 'Alhout Royal Grills Platter',
                descAr: 'تشكيلة فاخرة من الكنعد، الهامور، الروبيان، والحبار المشوي، تقدم مع أرز الصيادية البني.',
                descEn: 'A luxury assortment of kingfish, hammour, prawns, and squid served with brown Sayadiyah rice.',
                price: 280,
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'توقيع الشيف',
                badgeEn: 'Signature'
            },
            {
                id: 6,
                category: 'signature',
                nameAr: 'مكبوس هامور الحوت التقليدي',
                nameEn: 'Traditional Hammour Machboos',
                descAr: 'أرز متبل بالطريقة النجدية والخليجية الأصيلة، يعلوه قطع سمك الهامور المقلية والمكسرات المحمصة.',
                descEn: 'Fragrant Gulf-spiced rice topped with crispy fried Hammour fillet, raisins, and toasted nuts.',
                price: 110,
                image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'تراثي',
                badgeEn: 'Traditional'
            },
            {
                id: 7,
                category: 'signature',
                nameAr: 'سلة روبيان وحبار مقلي مقرمش',
                nameEn: 'Crispy Calamari & Prawns Basket',
                descAr: 'قطع الحبار والروبيان الطازج المقلي بالخلطة السرية المقرمشة، يقدم مع صلصة الترتار الحامضة.',
                descEn: 'Deep-fried golden prawns and calamari strips served with dynamic home-made tartar sauce.',
                price: 85,
                image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'محبوب الأطفال',
                badgeEn: 'Popular'
            },

            // Category: soups
            {
                id: 8,
                category: 'soups',
                nameAr: 'شوربة الحوت الكريمية المميزة',
                nameEn: 'Alhout Premium Seafood Soup',
                descAr: 'شوربة غنية بالكريمة وثمار البحر المتنوعة من الروبيان، بلح البحر، وسمك الفيليه الطازج.',
                descEn: 'Rich, velvet-creamy seafood soup packed with fresh prawns, mussels, squid, and fish fillet.',
                price: 45,
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'ساخن',
                badgeEn: 'Hot Seller'
            },
            {
                id: 9,
                category: 'soups',
                nameAr: 'سلطة جرجير برية بالروبيان',
                nameEn: 'Wild Arugula & Prawn Salad',
                descAr: 'أوراق الجرجير الطازجة مع الرمان، الجوز، الروبيان المتبل المشوي، وصلصة دبس الرمان الفاخرة.',
                descEn: 'Fresh rocket leaves with pomegranate, walnuts, grilled prawns, and delicious molasses dressing.',
                price: 40,
                image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'صحي',
                badgeEn: 'Healthy'
            },

            // Category: desserts
            {
                id: 10,
                category: 'desserts',
                nameAr: 'لقيمات الحوت بالعسل البري',
                nameEn: 'Alhout Luqaimat with Wild Honey',
                descAr: 'كرات العجين المقرمشة الذهبية بالطريقة التقليدية المحشوة بنكهة الهيل ومسقية بالعسل البري الفاخر.',
                descEn: 'Crispy golden dough balls spiced with cardamom, drizzled with premium wild organic honey.',
                price: 30,
                image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'حلو',
                badgeEn: 'Sweet'
            },
            {
                id: 11,
                category: 'desserts',
                nameAr: 'أم علي بالمكسرات والقشطة',
                nameEn: 'Umm Ali with Baked Cream & Nuts',
                descAr: 'رقائق الخبز والحليب الطازج والمكسرات، مغطاة بالقشطة الطازجة ومخبوزة بالفرن حتى الاحمرار.',
                descEn: 'Traditional puff pastry baked with milk, nuts, and topped with delicious thick fresh cream.',
                price: 35,
                image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'الأكثر مبيعاً',
                badgeEn: 'Best Seller'
            },
            {
                id: 12,
                category: 'desserts',
                nameAr: 'عصير الليمون المنعش بالنعناع',
                nameEn: 'Fresh Lemon Mint Cooler',
                descAr: 'ليمون طازج مع النعناع البارد والثلج المجروش لمذاق منعش بعد وجبة بحرية دسمة.',
                descEn: 'Freshly squeezed lemons blended with cool mint leaves and crushed ice.',
                price: 22,
                image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400',
                badgeAr: 'منعش',
                badgeEn: 'Refreshing'
            }
        ];
    },

    // Handles Translation & Layout Swapping
    initLanguage: function() {
        const savedLang = localStorage.getItem('alhout_lang') || 'ar';
        this.setLanguage(savedLang);
    },

    setLanguage: function(lang) {
        this.currentLang = lang;
        localStorage.setItem('alhout_lang', lang);
        
        const html = document.documentElement;
        html.lang = lang;
        html.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update elements with data-i18n attributes
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (this.translations[lang][key]) {
                // If it is an input/textarea placeholder
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
                    if (el.getAttribute('placeholder')) {
                        el.setAttribute('placeholder', this.translations[lang][key]);
                    }
                } else {
                    // Update inner text/HTML (keeping HTML structure if needed)
                    el.innerHTML = this.translations[lang][key];
                }
            }
        });

        // Update document title
        document.title = this.translations[lang].metaTitle;

        // Change button labels in Language Switcher
        const btn = document.getElementById('lang-toggle-btn');
        if (btn) {
            btn.innerHTML = lang === 'ar' ? '<i class="fa-solid fa-globe"></i> English' : '<i class="fa-solid fa-globe"></i> العربية';
        }

        // Re-render active menu to match translations
        const activeTab = document.querySelector('.menu-tab-btn.active');
        if (activeTab) {
            this.renderMenu(activeTab.getAttribute('data-category'));
        }
    },

    toggleLanguage: function() {
        this.setLanguage(this.currentLang === 'ar' ? 'en' : 'ar');
    },

    // Navigation and Interaction Bindings
    bindEvents: function() {
        const self = this;
        
        // Header Scroll Shadow
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile Burger Menu Toggle
        const burgerBtn = document.getElementById('burger-menu-btn');
        const navMenu = document.getElementById('nav-menu');
        if (burgerBtn && navMenu) {
            burgerBtn.addEventListener('click', () => {
                burgerBtn.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close mobile menu on nav click
            navMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    burgerBtn.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }

        // Digital Menu Tab Swapping
        const tabBtns = document.querySelectorAll('.menu-tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                tabBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                self.renderMenu(this.getAttribute('data-category'));
            });
        });

        // Booking Modal Setup
        const modal = document.getElementById('booking-modal');
        const modalForm = document.getElementById('modal-booking-form');
        const secForm = document.getElementById('section-booking-form');
        const triggerBtns = document.querySelectorAll('.trigger-modal-btn');
        const closeBtn = document.getElementById('close-modal-btn');

        if (modal) {
            // Open modal
            triggerBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden'; // block scroll
                });
            });

            // Close modal
            const closeModal = () => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
                // Reset form fields
                if (modalForm) {
                    modalForm.reset();
                    modalForm.style.display = 'block';
                    document.getElementById('modal-success-box').style.display = 'none';
                    document.getElementById('modal-form-rate-error').style.display = 'none';
                    modalForm.querySelectorAll('.form-control').forEach(el => el.classList.remove('invalid'));
                    modalForm.querySelectorAll('.field-error').forEach(el => el.textContent = '');
                }
            };
            if (closeBtn) closeBtn.addEventListener('click', closeModal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal();
            });
        }

        // Form Submit Listeners
        if (modalForm) {
            modalForm.addEventListener('submit', function(e) {
                e.preventDefault();
                self.processFormSubmission('modal');
            });
        }

        if (secForm) {
            secForm.addEventListener('submit', function(e) {
                e.preventDefault();
                self.processFormSubmission('section');
            });
        }
    },

    // Renders interactive categorized digital menu
    renderMenu: function(category) {
        const container = document.getElementById('menu-items-container');
        if (!container) return;

        const filtered = this.menuItems.filter(item => item.category === category);
        
        container.innerHTML = '';
        
        filtered.forEach(item => {
            const name = this.currentLang === 'ar' ? item.nameAr : item.nameEn;
            const desc = this.currentLang === 'ar' ? item.descAr : item.descEn;
            const badge = this.currentLang === 'ar' ? item.badgeAr : item.badgeEn;
            const currencyStr = this.translations[this.currentLang].currency;
            
            const card = document.createElement('div');
            card.className = 'menu-item-card';
            card.innerHTML = `
                <div class="menu-item-image-wrapper">
                    <img src="${item.image}" alt="${name}" loading="lazy">
                    ${badge ? `<span class="menu-item-badge">${badge}</span>` : ''}
                </div>
                <div class="menu-item-info">
                    <div class="menu-item-header">
                        <h4 class="menu-item-title">${name}</h4>
                        <span class="menu-item-price">${item.price} ${currencyStr}</span>
                    </div>
                    <p class="menu-item-desc">${desc}</p>
                    <div class="menu-item-footer">
                        <span class="menu-item-meta"><i class="fa-solid fa-clock"></i> 15-20 Min</span>
                        <button class="btn btn-accent trigger-modal-btn" style="padding: 8px 16px; font-size: 0.8rem;" onclick="window.App.openQuickBook('${name}')">
                            <i class="fa-solid fa-calendar-check"></i> احجز الآن / Book
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    },

    openQuickBook: function(dishName) {
        const modal = document.getElementById('booking-modal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Set message automatically with dish interest
            const msgAr = `أود الاستفسار عن حجز طاولة لتناول وجبة: ${dishName}`;
            const msgEn = `I would like to book a table to enjoy: ${dishName}`;
            
            const textarea = document.getElementById('modal-message');
            if (textarea) {
                textarea.value = this.currentLang === 'ar' ? msgAr : msgEn;
            }
        }
    },

    // Handles form data capture, anti-spam, validation and cloud submissions
    processFormSubmission: async function(formType) {
        const prefix = formType === 'modal' ? 'modal-' : 'sec-';
        
        const nameInput = document.getElementById(`${prefix}name`);
        const phoneInput = document.getElementById(`${prefix}phone`);
        const emailInput = document.getElementById(`${prefix}email`);
        const branchInput = document.getElementById(`${prefix}branch`);
        const cityInput = document.getElementById(`${prefix}city`);
        const dateInput = document.getElementById(`${prefix}datetime`);
        const msgInput = document.getElementById(`${prefix}message`);
        const honeypotInput = document.getElementById(`${prefix}honeypot`);
        const errorContainer = document.getElementById(`${prefix}form-rate-error`);
        
        // Reset Error Visuals
        errorContainer.style.display = 'none';
        document.querySelectorAll(`#${formType}-booking-form .form-control`).forEach(el => el.classList.remove('invalid'));
        document.querySelectorAll(`#${formType}-booking-form .field-error`).forEach(el => el.textContent = '');

        // 1. Anti-spam Honeypot Check
        if (honeypotInput && honeypotInput.value !== '') {
            console.warn("Spam submission blocked via honeypot.");
            return;
        }

        // 2. 60-Second Submission Rate-Limit
        const now = Date.now();
        const lastSubmit = parseInt(localStorage.getItem('alhout_last_submit') || '0');
        if (now - lastSubmit < 60000) {
            errorContainer.textContent = this.translations[this.currentLang].errRateLimit;
            errorContainer.style.display = 'block';
            return;
        }

        // 3. Validation Logic
        let isValid = true;

        if (!nameInput.value.trim()) {
            this.showFieldError(nameInput, `${prefix}name`, this.translations[this.currentLang].errNameRequired);
            isValid = false;
        }

        // Saudi Phone Validation Regex: matches exactly 9 digits starting with 5 (e.g. 5xxxxxxxx)
        const phoneVal = phoneInput.value.trim();
        const phoneRegex = /^5[0-9]{8}$/;
        if (!phoneVal || !phoneRegex.test(phoneVal)) {
            this.showFieldError(phoneInput, `${prefix}phone`, this.translations[this.currentLang].errPhoneInvalid);
            isValid = false;
        }

        if (!dateInput.value) {
            this.showFieldError(dateInput, `${prefix}datetime`, this.translations[this.currentLang].errDateRequired);
            isValid = false;
        }

        if (branchInput && !branchInput.value) {
            this.showFieldError(branchInput, `${prefix}branch`, this.translations[this.currentLang].errBranchRequired);
            isValid = false;
        }

        if (cityInput && !cityInput.value.trim()) {
            this.showFieldError(cityInput, `${prefix}city`, this.translations[this.currentLang].errCityRequired);
            isValid = false;
        }

        if (!isValid) return;

        // Form Submission Data Object
        const leadData = {
            id: 'lead-' + Date.now() + Math.floor(Math.random() * 1000),
            name: nameInput.value.trim(),
            phone: '+966' + phoneVal,
            email: emailInput.value.trim() || null,
            branch: branchInput.value,
            city_area: cityInput.value.trim(),
            preferred_date: dateInput.value,
            message: msgInput.value.trim() || null,
            status: 'New',
            created_at: new Date().toISOString()
        };

        // Disable submit button
        const submitBtn = document.getElementById(`${prefix}submit-btn`);
        if (submitBtn) submitBtn.disabled = true;

        let syncSuccess = false;

        // Submit to Supabase Cloud if configured
        if (this.db) {
            try {
                const { data, error } = await this.db
                    .from('website_leads')
                    .insert([leadData]);

                if (error) throw error;
                syncSuccess = true;
                console.log("Successfully synced lead to Supabase Cloud Database.");
            } catch (err) {
                console.error("Supabase submission error, saving locally:", err);
            }
        }

        // Fallback: Always save to Offline Database (localStorage) for reliability
        const offlineLeads = JSON.parse(localStorage.getItem('website_leads') || '[]');
        offlineLeads.push(leadData);
        localStorage.setItem('website_leads', JSON.stringify(offlineLeads));

        // Save last submission timestamp to enforce Rate Limit
        localStorage.setItem('alhout_last_submit', Date.now().toString());

        // Simulate WhatsApp API notification & formatted HTML email dispatch
        this.triggerSimulatedNotifications(leadData);

        // Success transition state
        const formEl = document.getElementById(`${formType}-booking-form`);
        const successBox = document.getElementById(`${prefix}success-box`);
        
        if (formEl && successBox) {
            formEl.style.display = 'none';
            successBox.style.display = 'block';
        }

        if (submitBtn) submitBtn.disabled = false;
    },

    showFieldError: function(inputElement, idPrefix, errorMsg) {
        inputElement.classList.add('invalid');
        const errSpan = document.getElementById(`err-${idPrefix}`);
        if (errSpan) {
            errSpan.textContent = errorMsg;
        }
    },

    // Simulate WhatsApp and Email APIs dispatch
    triggerSimulatedNotifications: function(lead) {
        console.log("--- SYSTEM NOTIFICATION TRIGGERS (Simulated APIs) ---");
        console.log(`[WHATSAPP API]: Alerting owner +966 57 007 8236 regarding new reservation from ${lead.name} (${lead.phone}) for branch: ${lead.branch}.`);
        console.log(`[EMAIL DISPATCH]: Dispatching formatted HTML confirmation to guest (${lead.email || 'no-email@provided.com'}):`);
        console.log(`
            <html>
                <body>
                    <h2>Dear ${lead.name},</h2>
                    <p>Thank you for choosing Alhout for Seafood!</p>
                    <p>Your booking request for <strong>${lead.branch}</strong> on <strong>${lead.preferred_date}</strong> has been received.</p>
                    <p>We look forward to offering you the finest Arabian Gulf dining experience.</p>
                </body>
            </html>
        `);
        console.log("-----------------------------------------------------");
    },

    // Initializes Leaflet.js map with custom markers for Alhout branches
    initMap: function() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;

        // Default map focused on Riyadh Center
        const map = L.map('map', { scrollWheelZoom: false }).setView([24.7089, 46.6749], 6);

        // Custom premium styling - Deep Ocean style maps using CartoDB Dark Matter tiles
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        // Branch 1: Riyadh (Olaya)
        const riyadhLoc = [24.7089, 46.6749];
        const rMarker = L.marker(riyadhLoc).addTo(map);
        rMarker.bindPopup(`
            <div style="font-family: 'Cairo', sans-serif; text-align: center; color: #002B5B;">
                <h4 style="margin: 0; font-weight: 800; font-size: 0.95rem;">مطعم الحوت - فرع العليا (الرياض)</h4>
                <p style="margin: 5px 0 0; font-size: 0.75rem;">شارع العليا العام، مقابل الفيصلية</p>
                <a href="https://maps.google.com/?q=24.7089,46.6749" target="_blank" style="display:inline-block; margin-top:8px; padding: 4px 8px; background:#C5A059; color:#002B5B; text-decoration:none; font-size:0.7rem; font-weight:bold; border-radius:4px;">احصل على الاتجاهات</a>
            </div>
        `);

        // Branch 2: Jeddah (Corniche)
        const jeddahLoc = [21.5435, 39.1724];
        const jMarker = L.marker(jeddahLoc).addTo(map);
        jMarker.bindPopup(`
            <div style="font-family: 'Cairo', sans-serif; text-align: center; color: #002B5B;">
                <h4 style="margin: 0; font-weight: 800; font-size: 0.95rem;">مطعم الحوت - فرع الكورنيش (جدة)</h4>
                <p style="margin: 5px 0 0; font-size: 0.75rem;">طريق الكورنيش الشمالي، حي الحمراء</p>
                <a href="https://maps.google.com/?q=21.5435,39.1724" target="_blank" style="display:inline-block; margin-top:8px; padding: 4px 8px; background:#C5A059; color:#002B5B; text-decoration:none; font-size:0.7rem; font-weight:bold; border-radius:4px;">احصل على الاتجاهات</a>
            </div>
        `);

        // Connect button link updates on marker selections or defaults to Riyadh
        map.on('popupopen', function(e) {
            const latlng = e.popup.getLatLng();
            const btnLink = document.getElementById('map-directions-link');
            if (btnLink) {
                btnLink.href = `https://maps.google.com/?q=${latlng.lat},${latlng.lng}`;
            }
        });
    }
};

// Initialize app when DOM content is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    window.App.init();
});
