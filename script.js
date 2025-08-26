// متغيرات عامة
let currentCategory = 'currency';
let conversionHistory = JSON.parse(localStorage.getItem('conversionHistory')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// متغيرات الآلة الحاسبة
let calculatorDisplay = '0';
let calculatorHistory = '';
let calculatorMode = 'basic';
let angleMode = 'deg'; // deg أو rad
let calculatorHistoryList = JSON.parse(localStorage.getItem('calculatorHistory')) || [];

// بيانات الوحدات
const unitsData = {
    currency: {
        title: 'تحويل العملات',
        units: {
            'USD': 'دولار أمريكي',
            'EUR': 'يورو',
            'EGP': 'جنيه مصري',
            'SAR': 'ريال سعودي',
            'AED': 'درهم إماراتي',
            'GBP': 'جنيه إسترليني',
            'JPY': 'ين ياباني',
            'CNY': 'يوان صيني',
            'CAD': 'دولار كندي',
            'AUD': 'دولار أسترالي',
            'CHF': 'فرنك سويسري',
            'INR': 'روبية هندية',
            'KWD': 'دينار كويتي',
            'QAR': 'ريال قطري',
            'BHD': 'دينار بحريني',
            'OMR': 'ريال عماني',
            'JOD': 'دينار أردني',
            'LBP': 'ليرة لبنانية',
            'TRY': 'ليرة تركية',
            'RUB': 'روبل روسي',
            'BRL': 'ريال برازيلي',
            'MXN': 'بيزو مكسيكي',
            'ZAR': 'راند جنوب أفريقي',
            'KRW': 'وون كوري جنوبي',
            'SGD': 'دولار سنغافوري',
            'HKD': 'دولار هونغ كونغ',
            'NOK': 'كرونة نرويجية',
            'SEK': 'كرونة سويدية',
            'DKK': 'كرونة دنماركية',
            'PLN': 'زلوتي بولندي',
            'CZK': 'كرونة تشيكية',
            'MAD': 'درهم مغربي',
            'TND': 'دينار تونسي',
            'DZD': 'دينار جزائري'
        }
    },
    length: {
        title: 'تحويل الأطوال',
        units: {
            'm': 'متر',
            'km': 'كيلومتر',
            'cm': 'سنتيمتر',
            'mm': 'مليمتر',
            'ft': 'قدم',
            'in': 'بوصة',
            'yd': 'ياردة',
            'mi': 'ميل'
        },
        conversions: {
            'm': 1,
            'km': 0.001,
            'cm': 100,
            'mm': 1000,
            'ft': 3.28084,
            'in': 39.3701,
            'yd': 1.09361,
            'mi': 0.000621371
        }
    },
    weight: {
        title: 'تحويل الأوزان',
        units: {
            'kg': 'كيلوجرام',
            'g': 'جرام',
            'lb': 'رطل',
            'oz': 'أونصة',
            't': 'طن',
            'st': 'ستون'
        },
        conversions: {
            'kg': 1,
            'g': 1000,
            'lb': 2.20462,
            'oz': 35.274,
            't': 0.001,
            'st': 0.157473
        }
    },
    temperature: {
        title: 'تحويل درجات الحرارة',
        units: {
            'c': 'مئوية',
            'f': 'فهرنهايت',
            'k': 'كلفن'
        }
    },
    area: {
        title: 'تحويل المساحة',
        units: {
            'm2': 'متر مربع',
            'km2': 'كيلومتر مربع',
            'cm2': 'سنتيمتر مربع',
            'mm2': 'مليمتر مربع',
            'ft2': 'قدم مربع',
            'in2': 'بوصة مربعة',
            'yd2': 'ياردة مربعة',
            'acre': 'فدان',
            'ha': 'هكتار',
            'mi2': 'ميل مربع',
            'feddan': 'فدان مصري',
            'qirat': 'قيراط',
            'sahm': 'سهم'
        },
        conversions: {
            'm2': 1,
            'km2': 0.000001,
            'cm2': 10000,
            'mm2': 1000000,
            'ft2': 10.7639,
            'in2': 1550,
            'yd2': 1.19599,
            'acre': 0.000247105,
            'ha': 0.0001,
            'mi2': 3.861e-7,
            'feddan': 0.000238095,
            'qirat': 0.00571429,
            'sahm': 0.137143
        }
    },
    
    // إضافة فئة جديدة للتحويل من الأبعاد إلى المساحة
    dimensions: {
        title: 'تحويل الأبعاد إلى مساحة',
        units: {
            'length_width': 'طول × عرض',
            'square': 'مربع (ضلع واحد)',
            'rectangle': 'مستطيل',
            'circle': 'دائرة (نصف القطر)',
            'triangle': 'مثلث (القاعدة × الارتفاع)'
        },
        isSpecial: true // علامة للتعامل الخاص مع هذه الفئة
    },
    volume: {
        title: 'تحويل الحجم',
        units: {
            'l': 'لتر',
            'ml': 'مليلتر',
            'm3': 'متر مكعب',
            'cm3': 'سنتيمتر مكعب',
            'mm3': 'مليمتر مكعب',
            'gal': 'جالون أمريكي',
            'gal_uk': 'جالون بريطاني',
            'qt': 'كوارت',
            'pt': 'باينت',
            'cup': 'كوب',
            'fl_oz': 'أونصة سائلة',
            'tbsp': 'ملعقة كبيرة',
            'tsp': 'ملعقة صغيرة',
            'barrel': 'برميل'
        },
        conversions: {
            'l': 1,
            'ml': 1000,
            'm3': 0.001,
            'cm3': 1000,
            'mm3': 1000000,
            'gal': 0.264172,
            'gal_uk': 0.219969,
            'qt': 1.05669,
            'pt': 2.11338,
            'cup': 4.22675,
            'fl_oz': 33.814,
            'tbsp': 67.628,
            'tsp': 202.884,
            'barrel': 0.00628981
        }
    },
    speed: {
        title: 'تحويل السرعة',
        units: {
            'kmh': 'كم/ساعة',
            'mph': 'ميل/ساعة',
            'ms': 'متر/ثانية',
            'kn': 'عقدة',
            'fts': 'قدم/ثانية',
            'mach': 'ماخ',
            'c': 'سرعة الضوء'
        },
        conversions: {
            'kmh': 1,
            'mph': 0.621371,
            'ms': 0.277778,
            'kn': 0.539957,
            'fts': 0.911344,
            'mach': 0.000816997,
            'c': 9.266e-10
        }
    },
    energy: {
        title: 'تحويل الطاقة',
        units: {
            'j': 'جول',
            'kj': 'كيلوجول',
            'mj': 'ميجاجول',
            'cal': 'كالوري',
            'kcal': 'كيلوكالوري',
            'wh': 'واط ساعة',
            'kwh': 'كيلوواط ساعة',
            'mwh': 'ميجاواط ساعة',
            'btu': 'وحدة حرارية بريطانية',
            'therm': 'ثيرم',
            'erg': 'إرج',
            'ev': 'إلكترون فولت'
        },
        conversions: {
            'j': 1,
            'kj': 0.001,
            'mj': 0.000001,
            'cal': 0.239006,
            'kcal': 0.000239006,
            'wh': 0.000277778,
            'kwh': 0.000000277778,
            'mwh': 2.77778e-10,
            'btu': 0.000947817,
            'therm': 9.4804e-9,
            'erg': 10000000,
            'ev': 6.242e+18
        }
    },
    pressure: {
        title: 'تحويل الضغط',
        units: {
            'pa': 'باسكال',
            'kpa': 'كيلوباسكال',
            'bar': 'بار',
            'atm': 'ضغط جوي',
            'psi': 'رطل/بوصة مربعة',
            'mmhg': 'مليمتر زئبق'
        },
        conversions: {
            'pa': 1,
            'kpa': 0.001,
            'bar': 0.00001,
            'atm': 0.00000986923,
            'psi': 0.000145038,
            'mmhg': 0.00750062
        }
    },
    time: {
        title: 'تحويل الوقت',
        units: {
            's': 'ثانية',
            'min': 'دقيقة',
            'h': 'ساعة',
            'd': 'يوم',
            'w': 'أسبوع',
            'mo': 'شهر',
            'y': 'سنة'
        },
        conversions: {
            's': 1,
            'min': 0.0166667,
            'h': 0.000277778,
            'd': 0.0000115741,
            'w': 0.00000165344,
            'mo': 3.8052e-7,
            'y': 3.171e-8
        }
    },
    data: {
        title: 'تحويل البيانات الرقمية',
        units: {
            'b': 'بايت',
            'kb': 'كيلوبايت',
            'mb': 'ميجابايت',
            'gb': 'جيجابايت',
            'tb': 'تيرابايت',
            'pb': 'بيتابايت'
        },
        conversions: {
            'b': 1,
            'kb': 0.001,
            'mb': 0.000001,
            'gb': 0.000000001,
            'tb': 0.000000000001,
            'pb': 0.000000000000001
        }
    },
    force: {
        title: 'تحويل القوة',
        units: {
            'n': 'نيوتن',
            'kn': 'كيلونيوتن',
            'kgf': 'كيلوجرام قوة',
            'lbf': 'رطل قوة',
            'dyn': 'داين'
        },
        conversions: {
            'n': 1,
            'kn': 0.001,
            'kgf': 0.101972,
            'lbf': 0.224809,
            'dyn': 100000
        }
    }
};

// تهيئة الموقع عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeConverters();
    initializeCalculator();
    loadHistory();
    loadFavorites();
    
    // إضافة مستمعي الأحداث
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            if (category === 'calculator') {
                showCalculator();
            } else {
                switchCategory(category);
            }
        });
    });
});

// إنشاء الجسيمات المتحركة
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}

// تهيئة المحولات
function initializeConverters() {
    switchCategory('currency');
}

// تبديل الفئة
function switchCategory(category) {
    currentCategory = category;
    
    // تحديث الفئة النشطة
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // إخفاء الآلة الحاسبة وإظهار المحول
    document.getElementById('calculatorSection').style.display = 'none';
    document.querySelector('.converter-section').style.display = 'grid';
    
    // تحديث عنوان المحول
    document.getElementById('converter-title').textContent = unitsData[category].title;
    
    // تحديث قوائم الوحدات
    updateUnitSelects(category);
    
    // مسح القيم
    document.getElementById('fromValue').value = '';
    document.getElementById('toValue').value = '';
    document.getElementById('resultDisplay').innerHTML = '<div class="result-text">أدخل قيمة للتحويل</div>';
    
    // التمرير التلقائي إلى منطقة الإدخال
    setTimeout(() => {
        const converterSection = document.querySelector('.converter-section');
        if (converterSection) {
            converterSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
            
            // التركيز على حقل الإدخال
            setTimeout(() => {
                const fromValueInput = document.getElementById('fromValue');
                if (fromValueInput) {
                    fromValueInput.focus();
                }
            }, 500);
        }
    }, 100);
}

// تحديث قوائم الوحدات
function updateUnitSelects(category) {
    const fromSelect = document.getElementById('fromUnit');
    const toSelect = document.getElementById('toUnit');
    const units = unitsData[category].units;
    
    // مسح الخيارات الحالية
    fromSelect.innerHTML = '';
    toSelect.innerHTML = '';
    
    // إضافة الوحدات الجديدة
    Object.keys(units).forEach(unit => {
        const option1 = new Option(units[unit], unit);
        const option2 = new Option(units[unit], unit);
        fromSelect.add(option1);
        toSelect.add(option2);
    });
    
    // تعيين قيم افتراضية
    if (fromSelect.options.length > 1) {
        toSelect.selectedIndex = 1;
    }
    
    // إضافة مستمعي الأحداث
    document.getElementById('fromValue').addEventListener('input', performConversion);
    fromSelect.addEventListener('change', performConversion);
    toSelect.addEventListener('change', performConversion);
}

// تنفيذ التحويل
async function performConversion() {
    const fromValue = parseFloat(document.getElementById('fromValue').value);
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    const resultDisplay = document.getElementById('resultDisplay');
    
    if (isNaN(fromValue) || fromValue === '') {
        document.getElementById('toValue').value = '';
        resultDisplay.innerHTML = '<div class="result-text">أدخل قيمة للتحويل</div>';
        return;
    }
    
    let result;
    
    if (currentCategory === 'currency') {
        result = await convertCurrency(fromValue, fromUnit, toUnit);
    } else if (currentCategory === 'temperature') {
        result = convertTemperature(fromValue, fromUnit, toUnit);
    } else {
        result = convertUnit(fromValue, fromUnit, toUnit, currentCategory);
    }
    
    if (result !== null) {
        document.getElementById('toValue').value = result;
        
        // تحديث عرض النتيجة مع تأثير بصري
        resultDisplay.classList.add('animate');
        resultDisplay.innerHTML = `
            <div class="result-text">
                ${formatNumber(fromValue)} ${unitsData[currentCategory].units[fromUnit]} = 
                <br><strong>${formatNumber(result)} ${unitsData[currentCategory].units[toUnit]}</strong>
            </div>
        `;
        
        // إضافة إلى التاريخ
        addToHistory(fromValue, fromUnit, result, toUnit, currentCategory);
        
        setTimeout(() => {
            resultDisplay.classList.remove('animate');
        }, 500);
    }
}

// تحويل العملات باستخدام Frankfurter API
async function convertCurrency(amount, from, to) {
    if (from === to) return amount;
    
    try {
        // استخدام Frankfurter API للحصول على أسعار الصرف الحقيقية
        const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
        
        if (!response.ok) {
            throw new Error('فشل في الحصول على أسعار الصرف');
        }
        
        const data = await response.json();
        
        if (!data.rates || !data.rates[to]) {
            throw new Error('عملة غير مدعومة');
        }
        
        const rate = data.rates[to];
        const result = amount * rate;
        
        // عرض معلومات إضافية عن سعر الصرف
        displayExchangeRateInfo(from, to, rate, data.date);
        
        return parseFloat(result.toFixed(6));
        
    } catch (error) {
        console.error('خطأ في تحويل العملة:', error);
        
        // في حالة فشل API، استخدم الأسعار الثابتة كبديل
        return convertCurrencyFallback(amount, from, to);
    }
}

// دالة احتياطية للعملات في حالة فشل API
function convertCurrencyFallback(amount, from, to) {
    // أسعار صرف محدثة (يناير 2025)
    const rates = {
        'USD': 1.0000,      // الدولار الأمريكي (العملة الأساسية)
        'EUR': 0.8500,     // اليورو
        'EGP': 49.50,      // الجنيه المصري
        'SAR': 3.7500,     // الريال السعودي
        'AED': 3.6725,     // الدرهم الإماراتي
        'GBP': 0.7850,     // الجنيه الإسترليني
        'JPY': 155.20,     // الين الياباني
        'CAD': 1.4350,     // الدولار الكندي
        'AUD': 1.6200,     // الدولار الأسترالي
        'CHF': 0.9100,     // الفرنك السويسري
        'CNY': 7.2800,     // اليوان الصيني
        'INR': 85.50,      // الروبية الهندية
        'KWD': 0.3070,     // الدينار الكويتي
        'QAR': 3.6400,     // الريال القطري
        'BHD': 0.3760,     // الدينار البحريني
        'OMR': 0.3845,     // الريال العماني
        'JOD': 0.7090,     // الدينار الأردني
        'LBP': 89500,      // الليرة اللبنانية
        'TRY': 34.20,      // الليرة التركية
        'ILS': 3.6500,     // الشيكل الإسرائيلي
        'RUB': 97.50,      // الروبل الروسي
        'BRL': 6.1500,     // الريال البرازيلي
        'MXN': 20.80,      // البيزو المكسيكي
        'ZAR': 18.50,      // الراند الجنوب أفريقي
        'KRW': 1450.00,    // الوون الكوري الجنوبي
        'SGD': 1.3600,     // الدولار السنغافوري
        'HKD': 7.7800,     // دولار هونغ كونغ
        'NOK': 11.20,      // الكرونة النرويجية
        'SEK': 11.00,      // الكرونة السويدية
        'DKK': 7.1500,     // الكرونة الدنماركية
        'PLN': 4.1200,     // الزلوتي البولندي
        'CZK': 24.50,      // الكرونة التشيكية
        'HUF': 395.00,     // الفورنت المجري
        'RON': 5.0200,     // الليو الروماني
        'BGN': 1.8600,     // الليف البلغاري
        'HRK': 7.5300,     // الكونا الكرواتية
        'RSD': 111.50,     // الدينار الصربي
        'UAH': 41.20,      // الهريفنيا الأوكرانية
        'BYN': 3.2800,     // الروبل البيلاروسي
        'MDL': 18.50,      // الليو المولدوفي
        'GEL': 2.7500,     // اللاري الجورجي
        'AMD': 410.00,     // الدرام الأرمني
        'AZN': 1.7000,     // المانات الأذربيجاني
        'KZT': 525.00,     // التنغة الكازاخستانية
        'UZS': 12800.00,   // السوم الأوزبكستاني
        'KGS': 87.50,      // السوم القيرغيزستاني
        'TJS': 11.20,      // السوموني الطاجيكستاني
        'TMT': 3.5000,     // المانات التركمانستاني
        'AFN': 68.50,      // الأفغاني الأفغانستاني
        'PKR': 278.50,     // الروبية الباكستانية
        'BDT': 120.00,     // التاكا البنغلاديشية
        'LKR': 295.00,     // الروبية السريلانكية
        'NPR': 136.80,     // الروبية النيبالية
        'BTN': 85.50,      // النغولتروم البوتانية
        'MVR': 15.40,      // الروفيا المالديفية
        'THB': 34.20,      // الباهت التايلاندي
        'MYR': 4.4800,     // الرينغيت الماليزي
        'IDR': 16200.00,   // الروبية الإندونيسية
        'PHP': 58.50,      // البيزو الفلبيني
        'VND': 25400.00,   // الدونغ الفيتنامي
        'LAK': 22000.00,   // الكيب اللاوسي
        'KHR': 4080.00,    // الريال الكمبودي
        'MMK': 2100.00,    // الكيات الميانماري
        'BND': 1.3600,     // الدولار البرونايي
        'TWD': 32.50,      // الدولار التايواني
        'MOP': 8.0200,     // الباتاكا الماكاوية
        'MNT': 3420.00,    // التوغريك المنغولي
        'KPW': 900.00,     // الوون الكوري الشمالي
        'FJD': 2.2800,     // الدولار الفيجي
        'PGK': 4.0200,     // الكينا البابوا غينيا الجديدة
        'SBD': 8.5000,     // دولار جزر سليمان
        'TOP': 2.3500,     // البانغا التونغية
        'VUV': 120.00,     // الفاتو الفانواتوية
        'WST': 2.7200,     // التالا الساموية
        'XPF': 113.50,     // فرنك المحيط الهاد��
        'NCL': 113.50,     // فرنك كاليدونيا الجديدة
        'PYG': 7800.00,    // الغواراني الباراغوياني
        'UYU': 43.50,      // البيزو الأوروغوياني
        'BOB': 6.9200,     // البوليفيانو البوليفي
        'CLP': 980.00,     // البيزو التشيلي
        'COP': 4250.00,    // البيزو الكولومبي
        'PEN': 3.7800,     // السول البيروفي
        'VES': 50.00,      // البوليفار الفنزويلي
        'GYD': 209.50,     // الدولار الغياني
        'SRD': 35.50,      // الدولار السورينامي
        'TTD': 6.7800,     // دولار ترينيداد وتوباغو
        'JMD': 157.50,     // الدولار الجامايكي
        'BBD': 2.0000,     // الدولار البربادوسي
        'BSD': 1.0000,     // الدولار الباهامي
        'BZD': 2.0200,     // الدولار البليزي
        'GTQ': 7.7500,     // الكتزال الغواتيمالي
        'HNL': 25.20,      // الليمبيرا الهندوراسية
        'NIO': 36.80,      // الكوردوبا النيكاراغوية
        'CRC': 510.00,     // الكولون الكوستاريكي
        'PAB': 1.0000,     // البالبوا البنمية
        'DOP': 60.50,      // البيزو الدومينيكاني
        'HTG': 132.00,     // الغورد الهايتية
        'CUP': 24.00,      // البيزو الكوبي
        'XCD': 2.7000,     // دولار شرق الكاريبي
        'AWG': 1.8000,     // الفلورين الأروبي
        'ANG': 1.8000,     // غيلدر الأنتيل الهولندية
        'SVC': 8.7500,     // الكولون السلفادوري
        'MAD': 10.20,      // الدرهم المغربي
        'TND': 3.1500,     // الدينار التونسي
        'DZD': 135.00,     // الدينار الجزائري
        'LYD': 4.8500,     // الدينار الليبي
        'SDG': 602.00,     // الجنيه السوداني
        'ETB': 125.00,     // البير الإثيوبي
        'ERN': 15.00,      // الناكفا الإريترية
        'DJF': 178.00,     // الفرنك الجيبوتي
        'SOS': 571.00,     // الشلن الصومالي
        'KES': 129.00,     // الشلن الكيني
        'UGX': 3700.00,    // الشلن الأوغندي
        'TZS': 2500.00,    // الشلن التنزاني
        'RWF': 1380.00,    // الفرنك الرواندي
        'BIF': 2950.00,    // الفرنك البوروندي
        'MGA': 4650.00,    // الأرياري المدغشقري
        'KMF': 465.00,     // الفرنك القمري
        'SCR': 13.50,      // الروبية السيشيلية
        'MUR': 46.20,      // الروبية الموريشيوسية
        'MWK': 1730.00,    // الكواشا المالاوية
        'ZMW': 27.50,      // الكواشا الزامبية
        'BWP': 13.80,      // البولا البوتسوانية
        'SZL': 18.50,      // الليلانغيني السوازيلاندية
        'LSL': 18.50,      // اللوتي الليسوتوية
        'NAD': 18.50,      // الدولار الناميبي
        'AOA': 925.00,     // الكوانزا الأنغولية
        'MZN': 63.80,      // الميتيكال الموزمبيقية
        'ZWL': 322.00,     // الدولار الزيمبابوي
        'GMD': 71.50,      // الدالاسي الغامبية
        'GNF': 8600.00,    // الفرنك الغيني
        'SLL': 22000.00,   // الليون السيراليوني
        'LRD': 195.00,     // الدولار الليبيري
        'GHS': 15.80,      // السيدي الغاني
        'NGN': 1650.00,    // النايرا النيجيرية
        'XOF': 620.00,     // فرنك غرب أفريقيا
        'XAF': 620.00,     // فرنك وسط أفريقيا
        'CVE': 104.00,     // الإسكودو الرأس الأخضر
        'STN': 24.50,      // الدوبرا الساو تومية
        'CDF': 2800.00,    // الفرنك الكونغولي
        'CFA': 620.00      // الفرنك الأفريقي
    };
    
    if (from === to) return amount;
    
    // التحقق من وجود العملات
    if (!rates[from] || !rates[to]) {
        console.error('عملة غير مدعومة:', from, to);
        return null;
    }
    
    // تحويل إلى دولار أولاً ثم إلى العملة المطلوبة
    const usdAmount = amount / rates[from];
    const result = usdAmount * rates[to];
    
    return parseFloat(result.toFixed(6));
}

// تحويل درجات الحرارة
function convertTemperature(value, from, to) {
    if (from === to) return value;
    
    let celsius;
    
    // تحويل إلى مئوية أولاً
    switch (from) {
        case 'c':
            celsius = value;
            break;
        case 'f':
            celsius = (value - 32) * 5/9;
            break;
        case 'k':
            celsius = value - 273.15;
            break;
    }
    
    // تحويل من مئوية إلى الوحدة المطلوبة
    switch (to) {
        case 'c':
            return parseFloat(celsius.toFixed(4));
        case 'f':
            return parseFloat(((celsius * 9/5) + 32).toFixed(4));
        case 'k':
            return parseFloat((celsius + 273.15).toFixed(4));
    }
}

// تحويل الوحدات العامة
function convertUnit(value, from, to, category) {
    if (from === to) return value;
    
    const conversions = unitsData[category].conversions;
    if (!conversions) return null;
    
    // تحويل إلى الوحدة الأساسية ثم إلى الوحدة المطلوبة
    const baseValue = value / conversions[from];
    const result = baseValue * conversions[to];
    
    return parseFloat(result.toFixed(8));
}

// تبديل الوحدات
function swapUnits() {
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const fromValue = document.getElementById('fromValue');
    const toValue = document.getElementById('toValue');
    
    // تبديل الوحدات
    const tempUnit = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = tempUnit;
    
    // تبديل القيم
    const tempValue = fromValue.value;
    fromValue.value = toValue.value;
    toValue.value = tempValue;
    
    // إعادة التحويل
    performConversion();
}

// مسح جميع القيم
function clearAll() {
    document.getElementById('fromValue').value = '';
    document.getElementById('toValue').value = '';
    document.getElementById('resultDisplay').innerHTML = '<div class="result-text">أدخل قيمة للتحويل</div>';
}

// تنسيق الأرقام
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2) + 'K';
    } else if (num < 0.001 && num > 0) {
        return num.toExponential(3);
    } else {
        return parseFloat(num.toFixed(6)).toString();
    }
}

// إضافة إلى التاريخ
function addToHistory(fromValue, fromUnit, toValue, toUnit, category) {
    const historyItem = {
        from: `${formatNumber(fromValue)} ${unitsData[category].units[fromUnit]}`,
        to: `${formatNumber(toValue)} ${unitsData[category].units[toUnit]}`,
        category: unitsData[category].title,
        timestamp: new Date().toLocaleString('ar-EG')
    };
    
    conversionHistory.unshift(historyItem);
    if (conversionHistory.length > 10) {
        conversionHistory.pop();
    }
    
    localStorage.setItem('conversionHistory', JSON.stringify(conversionHistory));
    updateHistoryDisplay();
}

// تحديث عرض التاريخ
function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    
    if (conversionHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-state">لا توجد تحويلات سابقة</div>';
        return;
    }
    
    historyList.innerHTML = conversionHistory.map(item => `
        <div class="history-item" style="padding: 10px; border-bottom: 1px solid var(--accent-black); cursor: pointer;">
            <div style="color: var(--primary-gold); font-weight: 600;">${item.category}</div>
            <div style="font-size: 0.9rem; margin: 5px 0;">${item.from} → ${item.to}</div>
            <div style="font-size: 0.8rem; color: var(--gray);">${item.timestamp}</div>
        </div>
    `).join('');
}

// تحميل التاريخ
function loadHistory() {
    updateHistoryDisplay();
}

// تحميل المفضلة
function loadFavorites() {
    const favoritesList = document.getElementById('favoritesList');
    
    if (favorites.length === 0) {
        favoritesList.innerHTML = '<div class="empty-state">لا توجد مفضلات</div>';
        return;
    }
    
    favoritesList.innerHTML = favorites.map(item => `
        <div class="favorite-item" style="padding: 10px; border-bottom: 1px solid var(--accent-black);">
            <div style="color: var(--primary-gold);">${item.name}</div>
            <div style="font-size: 0.9rem;">${item.conversion}</div>
        </div>
    `).join('');
}

// فتح الواتساب
function openWhatsApp() {
    const phoneNumber = '201092376753';
    const message = 'مرحباً، أريد الاستفسار عن Master Converter';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// === وظائف الآلة الحاسبة ===

// تهيئة الآلة الحاسبة
function initializeCalculator() {
    // إضافة مستمعي الأحداث لأزرار الوضع
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchCalculatorMode(this.dataset.mode);
        });
    });
    
    // إضافة مستمعي الأحداث لأزرار الحاسبة
    document.querySelectorAll('.calc-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            handleCalculatorInput(this);
        });
    });
    
    // دعم لوحة المفاتيح
    document.addEventListener('keydown', handleKeyboardInput);
    
    updateCalculatorDisplay();
    loadCalculatorHistory();
}

// إظهار الآلة الحاسبة
function showCalculator() {
    // تحديث الفئة النشطة
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector('[data-category="calculator"]').classList.add('active');
    
    // إخفاء المحول وإظهار الآلة الحاسبة
    document.querySelector('.converter-section').style.display = 'none';
    document.getElementById('calculatorSection').style.display = 'block';
    
    // التمرير التلقائي إلى الآلة الحاسبة
    setTimeout(() => {
        const calculatorSection = document.getElementById('calculatorSection');
        if (calculatorSection) {
            calculatorSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    }, 100);
}

// تبديل وضع الآلة الحاسبة
function switchCalculatorMode(mode) {
    calculatorMode = mode;
    
    // تحديث الأزرار النشطة
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
    
    // إظهار/إخفاء الأزرار العلمية
    const scientificButtons = document.getElementById('scientificButtons');
    if (mode === 'scientific') {
        scientificButtons.style.display = 'block';
    } else {
        scientificButtons.style.display = 'none';
    }
}

// معالجة إدخال الآلة الحاسبة
function handleCalculatorInput(button) {
    const action = button.dataset.action;
    const number = button.dataset.number;
    
    if (number !== undefined) {
        inputNumber(number);
    } else if (action) {
        handleCalculatorAction(action);
    }
    
    updateCalculatorDisplay();
}

// إدخال رقم
function inputNumber(num) {
    if (calculatorDisplay === '0' || calculatorDisplay === 'خطأ') {
        calculatorDisplay = num;
    } else {
        calculatorDisplay += num;
    }
}

// معالجة العمليات
function handleCalculatorAction(action) {
    try {
        switch (action) {
            case 'clear':
                calculatorDisplay = '0';
                calculatorHistory = '';
                break;
                
            case 'clearEntry':
                calculatorDisplay = '0';
                break;
                
            case 'backspace':
                if (calculatorDisplay.length > 1) {
                    calculatorDisplay = calculatorDisplay.slice(0, -1);
                } else {
                    calculatorDisplay = '0';
                }
                break;
                
            case 'decimal':
                if (!calculatorDisplay.includes('.')) {
                    calculatorDisplay += '.';
                }
                break;
                
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                handleOperator(action);
                break;
                
            case 'equals':
                calculateResult();
                break;
                
            // العمليات العلمية
            case 'sin':
                calculatorDisplay = Math.sin(toRadians(parseFloat(calculatorDisplay))).toString();
                break;
                
            case 'cos':
                calculatorDisplay = Math.cos(toRadians(parseFloat(calculatorDisplay))).toString();
                break;
                
            case 'tan':
                calculatorDisplay = Math.tan(toRadians(parseFloat(calculatorDisplay))).toString();
                break;
                
            case 'ln':
                calculatorDisplay = Math.log(parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'log':
                calculatorDisplay = Math.log10(parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'sqrt':
                calculatorDisplay = Math.sqrt(parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'power':
                calculatorDisplay = Math.pow(parseFloat(calculatorDisplay), 2).toString();
                break;
                
            case 'power3':
                calculatorDisplay = Math.pow(parseFloat(calculatorDisplay), 3).toString();
                break;
                
            case 'powerN':
                // سيتم التعامل معها كعملية ثنائية
                handleOperator('powerN');
                break;
                
            case 'nthRoot':
                // الجذر النوني - سيتم التعامل معها كعملية ثنائية
                handleOperator('nthRoot');
                break;
                
            case 'cbrt':
                calculatorDisplay = Math.cbrt(parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'percent':
                calculatorDisplay = (parseFloat(calculatorDisplay) / 100).toString();
                break;
                
            case 'reciprocal':
                calculatorDisplay = (1 / parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'factorial':
                calculatorDisplay = factorial(parseInt(calculatorDisplay)).toString();
                break;
                
            case 'pi':
                calculatorDisplay = Math.PI.toString();
                break;
                
            case 'e':
                calculatorDisplay = Math.E.toString();
                break;
                
            case 'exp':
                calculatorDisplay = Math.exp(parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'abs':
                calculatorDisplay = Math.abs(parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'inverse':
                calculatorDisplay = (1 / parseFloat(calculatorDisplay)).toString();
                break;
                
            case 'deg':
                angleMode = 'deg';
                break;
                
            case 'rad':
                angleMode = 'rad';
                break;
        }
    } catch (error) {
        calculatorDisplay = 'خطأ';
    }
}

// معالجة العمليات الحسابية
function handleOperator(operator) {
    if (calculatorHistory && !calculatorHistory.endsWith(' ')) {
        calculateResult();
    }
    
    const operators = {
        'add': ' + ',
        'subtract': ' - ',
        'multiply': ' × ',
        'divide': ' ÷ ',
        'powerN': ' ^ ',
        'nthRoot': ' √ '
    };
    
    calculatorHistory = calculatorDisplay + operators[operator];
    calculatorDisplay = '0';
}

// حساب النتيجة
function calculateResult() {
    try {
        if (!calculatorHistory) return;
        
        const expression = calculatorHistory + calculatorDisplay;
        
        // معالجة العمليات الخاصة أولاً
        let processedExpression = expression;
        
        // معالجة الأسس (^)
        while (processedExpression.includes(' ^ ')) {
            processedExpression = processedExpression.replace(/(\d+(?:\.\d+)?)\s\^\s(\d+(?:\.\d+)?)/g, 
                (match, base, exponent) => Math.pow(parseFloat(base), parseFloat(exponent)));
        }
        
        // معالجة الجذر النوني (√)
        while (processedExpression.includes(' √ ')) {
            processedExpression = processedExpression.replace(/(\d+(?:\.\d+)?)\s√\s(\d+(?:\.\d+)?)/g, 
                (match, index, radicand) => Math.pow(parseFloat(radicand), 1/parseFloat(index)));
        }
        
        // تحويل الرموز للحساب
        const mathExpression = processedExpression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/\s/g, '');
        
        const result = eval(mathExpression);
        
        // إضافة إلى تاريخ الحاسبة
        addToCalculatorHistory(expression + ' = ' + result);
        
        calculatorDisplay = result.toString();
        calculatorHistory = '';
        
    } catch (error) {
        calculatorDisplay = 'خطأ';
        calculatorHistory = '';
    }
}

// تحويل إلى راديان
function toRadians(degrees) {
    return angleMode === 'deg' ? degrees * (Math.PI / 180) : degrees;
}

// حساب المضروب
function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// تحديث عرض الحاسبة
function updateCalculatorDisplay() {
    document.getElementById('displayCurrent').textContent = calculatorDisplay;
    document.getElementById('displayHistory').textContent = calculatorHistory;
}

// معالجة إدخال لوحة المفاتيح
function handleKeyboardInput(event) {
    if (document.getElementById('calculatorSection').style.display === 'none') return;
    
    const key = event.key;
    
    if ('0123456789'.includes(key)) {
        inputNumber(key);
    } else if (key === '.') {
        handleCalculatorAction('decimal');
    } else if (key === '+') {
        handleCalculatorAction('add');
    } else if (key === '-') {
        handleCalculatorAction('subtract');
    } else if (key === '*') {
        handleCalculatorAction('multiply');
    } else if (key === '/') {
        event.preventDefault();
        handleCalculatorAction('divide');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleCalculatorAction('equals');
    } else if (key === 'Escape') {
        handleCalculatorAction('clear');
    } else if (key === 'Backspace') {
        handleCalculatorAction('backspace');
    }
    
    updateCalculatorDisplay();
}

// إضافة إلى تاريخ الحاسبة
function addToCalculatorHistory(calculation) {
    const historyItem = {
        calculation: calculation,
        timestamp: new Date().toLocaleString('ar-EG')
    };
    
    calculatorHistoryList.unshift(historyItem);
    if (calculatorHistoryList.length > 20) {
        calculatorHistoryList.pop();
    }
    
    localStorage.setItem('calculatorHistory', JSON.stringify(calculatorHistoryList));
    updateCalculatorHistoryDisplay();
}

// تحديث عرض تاريخ الحاسبة
function updateCalculatorHistoryDisplay() {
    const historyContainer = document.getElementById('calculatorHistory');
    
    if (calculatorHistoryList.length === 0) {
        historyContainer.innerHTML = '<div class="empty-state">لا توجد عمليات سابقة</div>';
        return;
    }
    
    historyContainer.innerHTML = calculatorHistoryList.map(item => `
        <div class="history-item" style="padding: 8px; border-bottom: 1px solid var(--accent-black); cursor: pointer;" onclick="useCalculatorHistory('${item.calculation}')">
            <div style="color: var(--primary-gold); font-size: 0.9rem;">${item.calculation}</div>
            <div style="font-size: 0.7rem; color: var(--gray);">${item.timestamp}</div>
        </div>
    `).join('');
}

// استخدام عملية من التاريخ
function useCalculatorHistory(calculation) {
    const result = calculation.split(' = ')[1];
    if (result) {
        calculatorDisplay = result;
        calculatorHistory = '';
        updateCalculatorDisplay();
    }
}

// تحميل تاريخ الحاسبة
function loadCalculatorHistory() {
    updateCalculatorHistoryDisplay();
}

// مسح تاريخ الحاسبة
function clearCalculatorHistory() {
    calculatorHistoryList = [];
    localStorage.removeItem('calculatorHistory');
    updateCalculatorHistoryDisplay();
}



// عرض معلومات سعر الصرف
function displayExchangeRateInfo(from, to, rate, date) {
    const resultDisplay = document.getElementById('resultDisplay');
    if (resultDisplay) {
        const infoHTML = `
            <div class="exchange-rate-info">
                <div class="rate-info">
                    <i class="fas fa-info-circle"></i>
                    <span>سعر الصرف: 1 ${from} = ${rate.toFixed(4)} ${to}</span>
                    <small>آخر تحديث: ${date}</small>
                </div>
            </div>
        `;
        
        // إضافة معلومات سعر الصرف إلى النتيجة
        const existingContent = resultDisplay.innerHTML;
        if (!existingContent.includes('exchange-rate-info')) {
            resultDisplay.innerHTML = existingContent + infoHTML;
        }
    }
}

