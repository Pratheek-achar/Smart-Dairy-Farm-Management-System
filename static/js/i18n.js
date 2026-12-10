/**
 * i18n.js — Multilingual Support for Smart Dairy Management System
 * Languages: English (en), Hindi (hi), Kannada (kn), Telugu (te)
 */

const TRANSLATIONS = {

  /* ════════════════════════════════════
     ENGLISH
  ════════════════════════════════════ */
  en: {
    // Navbar
    nav_dashboard:      'Dashboard',
    nav_predict:        'Predict Health',
    nav_animals:        'Animals',
    nav_scheduler:      'Scheduler',
    nav_about:          'About',
    nav_tracking:       'Live Tracking',
    nav_run_prediction: 'Run Prediction',
    nav_language:       'Language',

    // Brand
    brand_title: 'SmartDairy',
    brand_sub:   'AI Livestock Monitor',

    // Footer
    footer_title:      'SmartDairy AI Monitor',
    footer_desc:       'AI-Powered Dairy Livestock Health Monitoring & Decision Support System',
    footer_built_with: 'Built with Flask · Scikit-learn · Bootstrap',
    footer_copy:       'Major Project © 2025 | Computer Science Department',

    // Home / Dashboard
    hero_badge:          'AI-Powered Dairy Farm Intelligence',
    hero_title_line1:    'Smart Dairy',
    hero_title_line2:    'Livestock Monitoring',
    hero_title_line3:    'Decision Support System',
    hero_desc:           'Real-time AI surveillance, predictive health analytics, animal profile management, and vaccination scheduling — all in one system.',
    btn_run_prediction:  'Run Health Prediction',
    btn_view_animals:    'View Animal Profiles',

    // KPI Labels
    kpi_active_animals:   'Active Animals',
    kpi_total_registered: 'Total Registered',
    kpi_upcoming_vax:     'Upcoming Vaccines',
    kpi_overdue_vax:      'Overdue Vaccines',
    kpi_model_accuracy:   'Model Accuracy',
    kpi_best_model:       'Best ML Model',

    // Section Labels
    section_modules:          'System Modules',
    section_ml_performance:   'ML Model Performance',
    section_recent_checks:    'Recent Health Checks',
    section_upcoming_vax:     'Upcoming Vaccinations',
    section_quick_actions:    'Quick Actions',

    // Module Cards
    mod_health_title:   'Health Prediction',
    mod_health_desc:    'ML-based prediction using Random Forest, Decision Tree & Logistic Regression on 6 physiological parameters.',
    mod_tracking_title: 'Live Behaviour Tracking',
    mod_tracking_desc:  'YOLOv8 + DeepSORT real-time surveillance — detects Resting, Feeding, Stress, Aggressive and more.',
    mod_animals_title:  'Animal Profile Manager',
    mod_animals_desc:   'CRUD profiles with unique IDs (SDMS-YYYY-NNNN), health history, weight trends, and behaviour logs.',
    mod_scheduler_title:'Vaccination Scheduler',
    mod_scheduler_desc: 'Schedule vaccinations & log treatments with a full FullCalendar view, overdue alerts, and Mark Done workflow.',

    btn_run_prediction_sm:  'Run Prediction',
    btn_open_tracker:       'Open Tracker',
    btn_view_profiles:      'View Profiles',
    btn_open_scheduler:     'Open Scheduler',

    // ML Performance
    ml_best_algorithm: 'Best Algorithm',
    ml_accuracy:       'Accuracy',
    ml_precision:      'Precision',
    ml_recall:         'Recall',
    ml_f1:             'F1 Score',
    ml_algorithm_col:  'Algorithm',
    ml_best_badge:     '✓ Best',

    // Dashboard right panel
    lbl_new_health_check:   'New Health Check',
    lbl_no_health_checks:   'No health checks yet.',
    lbl_run_first_pred:     'Run first prediction →',
    lbl_view_full_schedule: 'View Full Schedule',
    lbl_no_upcoming_vax:    'No upcoming vaccinations.',
    lbl_schedule_now:       'Schedule now →',
    lbl_confidence:         'confidence',
    lbl_overdue:            'OVERDUE',

    // Quick Actions
    qa_register_animal:    'Register New Animal',
    qa_schedule_vax:       'Schedule Vaccination',
    qa_start_tracking:     'Start Live Tracking',
    qa_run_health_pred:    'Run Health Prediction',

    // CTA
    cta_title: 'Complete Dairy Farm Intelligence Platform',
    cta_desc:  'Health prediction · Live AI tracking · Animal profiles · Vaccination scheduling',
    btn_start_health_pred: 'Start Health Prediction',
    btn_manage_animals:    'Manage Animals',
    btn_open_scheduler2:   'Open Scheduler',

    // Predict Page
    predict_page_title:    'Livestock Health Prediction',
    predict_breadcrumb:    'Health Prediction',
    predict_subtitle:      "Enter the animal's physiological and environmental parameters below",
    form_card_title:       'Animal Health Parameters',
    form_card_sub:         'Fill in all fields to get accurate predictions',

    lbl_temperature:       'Body Temperature',
    lbl_humidity:          'Relative Humidity',
    lbl_milk_yield:        'Milk Yield',
    lbl_body_weight:       'Body Weight',
    lbl_heart_rate:        'Heart Rate',
    lbl_activity_level:    'Activity Level',

    hint_temperature:      'Normal range: 38.0 – 39.0°C',
    hint_humidity:         'Optimal: 40 – 75%',
    hint_milk_yield:       'Target: ≥ 15 L/day',
    hint_weight:           'Healthy range: 420 – 600 kg',
    hint_heart_rate:       'Normal: 55 – 80 bpm',
    hint_activity:         'Active animals: ≥ 50%',

    err_temperature:       'Please enter a temperature value',
    err_humidity:          'Please enter a humidity value',
    err_milk_yield:        'Please enter a milk yield value',
    err_weight:            'Please enter a weight value',
    err_heart_rate:        'Please enter a heart rate value',
    err_activity:          'Please enter an activity level value',

    btn_predict:           'Predict Health Status',
    btn_analyzing:         'Analyzing…',
    btn_sample_healthy:    'Use Sample (Healthy)',
    btn_sample_sick:       'Use Sample (Sick)',
    btn_reset:             'Reset',

    // Sidebar
    sidebar_param_ref:     'Parameter Reference',
    param_body_temp:       'Body Temperature',
    param_humidity:        'Humidity',
    param_milk_yield:      'Milk Yield',
    param_body_weight:     'Body Weight',
    param_heart_rate:      'Heart Rate',
    param_activity:        'Activity Level',
    range_normal_temp:     '38.0–39.0°C Normal',
    range_high_temp:       '>39.2°C High',
    range_optimal_hum:     '40–75% Optimal',
    range_high_hum:        '>75% High',
    range_good_milk:       '≥15 L/day Good',
    range_low_milk:        '<15 L/day Low',
    range_healthy_weight:  '≥420 kg Healthy',
    range_low_weight:      '<420 kg Low',
    range_normal_hr:       '55–80 bpm Normal',
    range_high_hr:         '>80 bpm High',
    range_active:          '≥50% Active',
    range_low_act:         '<50% Low',

    sidebar_ml_model:      'Active ML Model',
    ml_algorithm_lbl:      'Algorithm',
    ml_features_lbl:       'Features',
    ml_training_lbl:       'Training Samples',
    ml_output_lbl:         'Output Classes',
    ml_speed_lbl:          'Prediction Speed',
    ml_features_val:       '6 Parameters',
    ml_training_val:       '1600 records',
    ml_output_val:         'Healthy / Sick',

    // Result Page
    result_page_title:     'Prediction Results',
    result_subtitle:       'AI analysis complete — see health status and recommendations below',
    result_breadcrumb:     'Results',
    lbl_health_status:     'Health Status',
    lbl_powered_by:        'Powered by',
    lbl_classifier:        'classifier',
    lbl_confidence_meter:  'Confidence Meter',
    lbl_confidence_pct:    'Confidence',
    lbl_risk_level:        'Risk Level',
    lbl_input_parameters:  'Input Parameters',
    lbl_temperature:       'Temperature',
    lbl_humidity:          'Humidity',
    lbl_milk_yield:        'Milk Yield',
    lbl_weight:            'Weight',
    lbl_heart_rate:        'Heart Rate',
    lbl_activity:          'Activity',
    lbl_smart_recs:        'Smart Recommendations',
    sev_critical:          'Critical',
    sev_warning:           'Warning',
    sev_normal:            'Normal',
    sev_info:              'Info',
    btn_new_prediction:    'New Prediction',
    btn_back_dashboard:    'Back to Dashboard',
    btn_print_report:      'Print Report',
    lbl_save_to_profile:   'Save Result to Animal Profile',
    lbl_save_sub:          'Link this prediction to an existing animal record for tracking history.',
    lbl_select_animal:     'Select animal…',
    btn_save:              'Save',
    lbl_saved:             'Saved!',
    lbl_view_profile:      'View Profile →',
  },

  /* ════════════════════════════════════
     HINDI (हिन्दी)
  ════════════════════════════════════ */
  hi: {
    // Navbar
    nav_dashboard:      'डैशबोर्ड',
    nav_predict:        'स्वास्थ्य पूर्वानुमान',
    nav_animals:        'पशु',
    nav_scheduler:      'अनुसूचक',
    nav_about:          'हमारे बारे में',
    nav_tracking:       'लाइव ट्रैकिंग',
    nav_run_prediction: 'पूर्वानुमान चलाएं',
    nav_language:       'भाषा',

    // Brand
    brand_title: 'स्मार्टडेयरी',
    brand_sub:   'AI पशुधन मॉनिटर',

    // Footer
    footer_title:      'स्मार्टडेयरी AI मॉनिटर',
    footer_desc:       'AI-संचालित डेयरी पशुधन स्वास्थ्य निगरानी और निर्णय समर्थन प्रणाली',
    footer_built_with: 'Flask · Scikit-learn · Bootstrap से निर्मित',
    footer_copy:       'प्रमुख परियोजना © 2025 | कंप्यूटर विज्ञान विभाग',

    // Home / Dashboard
    hero_badge:         'AI-संचालित डेयरी फार्म इंटेलिजेंस',
    hero_title_line1:   'स्मार्ट डेयरी',
    hero_title_line2:   'पशुधन निगरानी',
    hero_title_line3:   'निर्णय समर्थन प्रणाली',
    hero_desc:          'रियल-टाइम AI निगरानी, भविष्यवाणी स्वास्थ्य विश्लेषण, पशु प्रोफ़ाइल प्रबंधन, और टीकाकरण शेड्यूलिंग — एक ही प्रणाली में।',
    btn_run_prediction: 'स्वास्थ्य पूर्वानुमान चलाएं',
    btn_view_animals:   'पशु प्रोफ़ाइल देखें',

    // KPI Labels
    kpi_active_animals:   'सक्रिय पशु',
    kpi_total_registered: 'कुल पंजीकृत',
    kpi_upcoming_vax:     'आगामी टीके',
    kpi_overdue_vax:      'अतिदेय टीके',
    kpi_model_accuracy:   'मॉडल सटीकता',
    kpi_best_model:       'सर्वश्रेष्ठ ML मॉडल',

    // Section Labels
    section_modules:        'सिस्टम मॉड्यूल',
    section_ml_performance: 'ML मॉडल प्रदर्शन',
    section_recent_checks:  'हाल के स्वास्थ्य जांच',
    section_upcoming_vax:   'आगामी टीकाकरण',
    section_quick_actions:  'त्वरित क्रियाएं',

    // Module Cards
    mod_health_title:    'स्वास्थ्य पूर्वानुमान',
    mod_health_desc:     '6 शारीरिक मापदंडों पर Random Forest, Decision Tree और Logistic Regression का उपयोग करके ML-आधारित पूर्वानुमान।',
    mod_tracking_title:  'लाइव व्यवहार ट्रैकिंग',
    mod_tracking_desc:   'YOLOv8 + DeepSORT रियल-टाइम निगरानी — आराम, खाना, तनाव, आक्रामक और अधिक का पता लगाता है।',
    mod_animals_title:   'पशु प्रोफ़ाइल प्रबंधक',
    mod_animals_desc:    'अद्वितीय IDs (SDMS-YYYY-NNNN), स्वास्थ्य इतिहास, वजन रुझान और व्यवहार लॉग के साथ CRUD प्रोफ़ाइल।',
    mod_scheduler_title: 'टीकाकरण अनुसूचक',
    mod_scheduler_desc:  'पूर्ण FullCalendar दृश्य, अतिदेय अलर्ट और Mark Done वर्कफ़्लो के साथ टीकाकरण शेड्यूल करें।',

    btn_run_prediction_sm: 'पूर्वानुमान चलाएं',
    btn_open_tracker:      'ट्रैकर खोलें',
    btn_view_profiles:     'प्रोफ़ाइल देखें',
    btn_open_scheduler:    'अनुसूचक खोलें',

    // ML Performance
    ml_best_algorithm: 'सर्वश्रेष्ठ एल्गोरिदम',
    ml_accuracy:       'सटीकता',
    ml_precision:      'परिशुद्धता',
    ml_recall:         'रिकॉल',
    ml_f1:             'F1 स्कोर',
    ml_algorithm_col:  'एल्गोरिदम',
    ml_best_badge:     '✓ सर्वश्रेष्ठ',

    // Dashboard right panel
    lbl_new_health_check:   'नई स्वास्थ्य जांच',
    lbl_no_health_checks:   'अभी तक कोई स्वास्थ्य जांच नहीं।',
    lbl_run_first_pred:     'पहला पूर्वानुमान चलाएं →',
    lbl_view_full_schedule: 'पूरा शेड्यूल देखें',
    lbl_no_upcoming_vax:    'कोई आगामी टीकाकरण नहीं।',
    lbl_schedule_now:       'अभी शेड्यूल करें →',
    lbl_confidence:         'विश्वास',
    lbl_overdue:            'अतिदेय',

    // Quick Actions
    qa_register_animal: 'नया पशु पंजीकृत करें',
    qa_schedule_vax:    'टीकाकरण शेड्यूल करें',
    qa_start_tracking:  'लाइव ट्रैकिंग शुरू करें',
    qa_run_health_pred: 'स्वास्थ्य पूर्वानुमान चलाएं',

    // CTA
    cta_title:           'संपूर्ण डेयरी फार्म इंटेलिजेंस प्लेटफ़ॉर्म',
    cta_desc:            'स्वास्थ्य पूर्वानुमान · लाइव AI ट्रैकिंग · पशु प्रोफ़ाइल · टीकाकरण शेड्यूलिंग',
    btn_start_health_pred: 'स्वास्थ्य पूर्वानुमान शुरू करें',
    btn_manage_animals:    'पशु प्रबंधन',
    btn_open_scheduler2:   'अनुसूचक खोलें',

    // Predict Page
    predict_page_title:  'पशुधन स्वास्थ्य पूर्वानुमान',
    predict_breadcrumb:  'स्वास्थ्य पूर्वानुमान',
    predict_subtitle:    'नीचे पशु के शारीरिक और पर्यावरणीय मापदंड दर्ज करें',
    form_card_title:     'पशु स्वास्थ्य मापदंड',
    form_card_sub:       'सटीक पूर्वानुमान के लिए सभी फ़ील्ड भरें',

    lbl_temperature:     'शरीर का तापमान',
    lbl_humidity:        'सापेक्ष आर्द्रता',
    lbl_milk_yield:      'दूध उत्पादन',
    lbl_body_weight:     'शरीर का वजन',
    lbl_heart_rate:      'हृदय गति',
    lbl_activity_level:  'गतिविधि स्तर',

    hint_temperature:    'सामान्य श्रेणी: 38.0 – 39.0°C',
    hint_humidity:       'इष्टतम: 40 – 75%',
    hint_milk_yield:     'लक्ष्य: ≥ 15 L/दिन',
    hint_weight:         'स्वस्थ श्रेणी: 420 – 600 kg',
    hint_heart_rate:     'सामान्य: 55 – 80 bpm',
    hint_activity:       'सक्रिय पशु: ≥ 50%',

    err_temperature:     'कृपया तापमान मान दर्ज करें',
    err_humidity:        'कृपया आर्द्रता मान दर्ज करें',
    err_milk_yield:      'कृपया दूध उत्पादन मान दर्ज करें',
    err_weight:          'कृपया वजन मान दर्ज करें',
    err_heart_rate:      'कृपया हृदय गति मान दर्ज करें',
    err_activity:        'कृपया गतिविधि स्तर मान दर्ज करें',

    btn_predict:         'स्वास्थ्य स्थिति का पूर्वानुमान करें',
    btn_analyzing:       'विश्लेषण हो रहा है…',
    btn_sample_healthy:  'नमूना उपयोग करें (स्वस्थ)',
    btn_sample_sick:     'नमूना उपयोग करें (बीमार)',
    btn_reset:           'रीसेट',

    // Sidebar
    sidebar_param_ref:   'मापदंड संदर्भ',
    param_body_temp:     'शरीर का तापमान',
    param_humidity:      'आर्द्रता',
    param_milk_yield:    'दूध उत्पादन',
    param_body_weight:   'शरीर का वजन',
    param_heart_rate:    'हृदय गति',
    param_activity:      'गतिविधि स्तर',
    range_normal_temp:   '38.0–39.0°C सामान्य',
    range_high_temp:     '>39.2°C उच्च',
    range_optimal_hum:   '40–75% इष्टतम',
    range_high_hum:      '>75% उच्च',
    range_good_milk:     '≥15 L/दिन अच्छा',
    range_low_milk:      '<15 L/दिन कम',
    range_healthy_weight:'≥420 kg स्वस्थ',
    range_low_weight:    '<420 kg कम',
    range_normal_hr:     '55–80 bpm सामान्य',
    range_high_hr:       '>80 bpm उच्च',
    range_active:        '≥50% सक्रिय',
    range_low_act:       '<50% कम',

    sidebar_ml_model:    'सक्रिय ML मॉडल',
    ml_algorithm_lbl:    'एल्गोरिदम',
    ml_features_lbl:     'विशेषताएं',
    ml_training_lbl:     'प्रशिक्षण नमूने',
    ml_output_lbl:       'आउटपुट वर्ग',
    ml_speed_lbl:        'पूर्वानुमान गति',
    ml_features_val:     '6 मापदंड',
    ml_training_val:     '1600 रिकॉर्ड',
    ml_output_val:       'स्वस्थ / बीमार',

    // Result Page
    result_page_title:   'पूर्वानुमान परिणाम',
    result_subtitle:     'AI विश्लेषण पूर्ण — नीचे स्वास्थ्य स्थिति और सिफारिशें देखें',
    result_breadcrumb:   'परिणाम',
    lbl_health_status:   'स्वास्थ्य स्थिति',
    lbl_powered_by:      'द्वारा संचालित',
    lbl_classifier:      'वर्गीकरणकर्ता',
    lbl_confidence_meter:'विश्वास मीटर',
    lbl_confidence_pct:  'विश्वास',
    lbl_risk_level:      'जोखिम स्तर',
    lbl_input_parameters:'इनपुट मापदंड',
    lbl_temperature:     'तापमान',
    lbl_humidity:        'आर्द्रता',
    lbl_milk_yield:      'दूध उत्पादन',
    lbl_weight:          'वजन',
    lbl_heart_rate:      'हृदय गति',
    lbl_activity:        'गतिविधि',
    lbl_smart_recs:      'स्मार्ट सिफारिशें',
    sev_critical:        'गंभीर',
    sev_warning:         'चेतावनी',
    sev_normal:          'सामान्य',
    sev_info:            'जानकारी',
    btn_new_prediction:  'नया पूर्वानुमान',
    btn_back_dashboard:  'डैशबोर्ड पर वापस',
    btn_print_report:    'रिपोर्ट प्रिंट करें',
    lbl_save_to_profile: 'परिणाम पशु प्रोफ़ाइल में सहेजें',
    lbl_save_sub:        'ट्रैकिंग इतिहास के लिए इस पूर्वानुमान को मौजूदा पशु रिकॉर्ड से लिंक करें।',
    lbl_select_animal:   'पशु चुनें…',
    btn_save:            'सहेजें',
    lbl_saved:           'सहेजा गया!',
    lbl_view_profile:    'प्रोफ़ाइल देखें →',
  },

  /* ════════════════════════════════════
     KANNADA (ಕನ್ನಡ)
  ════════════════════════════════════ */
  kn: {
    // Navbar
    nav_dashboard:      'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    nav_predict:        'ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ',
    nav_animals:        'ಪ್ರಾಣಿಗಳು',
    nav_scheduler:      'ವೇಳಾಪಟ್ಟಿ',
    nav_about:          'ನಮ್ಮ ಬಗ್ಗೆ',
    nav_tracking:       'ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್',
    nav_run_prediction: 'ಮುನ್ಸೂಚನೆ ರನ್ ಮಾಡಿ',
    nav_language:       'ಭಾಷೆ',

    // Brand
    brand_title: 'ಸ್ಮಾರ್ಟ್ ಡೇರಿ',
    brand_sub:   'AI ಪಶು ಮಾನಿಟರ್',

    // Footer
    footer_title:      'ಸ್ಮಾರ್ಟ್ ಡೇರಿ AI ಮಾನಿಟರ್',
    footer_desc:       'AI-ಚಾಲಿತ ಡೇರಿ ಪಶು ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ನಿರ್ಧಾರ ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ',
    footer_built_with: 'Flask · Scikit-learn · Bootstrap ನಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ',
    footer_copy:       'ಮೇಜರ್ ಪ್ರಾಜೆಕ್ಟ್ © 2025 | ಕಂಪ್ಯೂಟರ್ ವಿಜ್ಞಾನ ವಿಭಾಗ',

    // Home / Dashboard
    hero_badge:         'AI-ಚಾಲಿತ ಡೇರಿ ಫಾರ್ಮ್ ಬುದ್ಧಿಮತ್ತೆ',
    hero_title_line1:   'ಸ್ಮಾರ್ಟ್ ಡೇರಿ',
    hero_title_line2:   'ಪಶು ಮೇಲ್ವಿಚಾರಣೆ',
    hero_title_line3:   'ನಿರ್ಧಾರ ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ',
    hero_desc:          'ರಿಯಲ್-ಟೈಮ್ AI ನಿಗಾ, ಭವಿಷ್ಯಸೂಚಕ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ, ಪ್ರಾಣಿ ಪ್ರೊಫೈಲ್ ನಿರ್ವಹಣೆ ಮತ್ತು ಲಸಿಕೆ ಶೆಡ್ಯೂಲಿಂಗ್ — ಒಂದೇ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ.',
    btn_run_prediction: 'ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ ರನ್ ಮಾಡಿ',
    btn_view_animals:   'ಪ್ರಾಣಿ ಪ್ರೊಫೈಲ್ ನೋಡಿ',

    // KPI Labels
    kpi_active_animals:   'ಸಕ್ರಿಯ ಪ್ರಾಣಿಗಳು',
    kpi_total_registered: 'ಒಟ್ಟು ನೋಂದಾಯಿತ',
    kpi_upcoming_vax:     'ಮುಂಬರುವ ಲಸಿಕೆಗಳು',
    kpi_overdue_vax:      'ಮೀರಿದ ಲಸಿಕೆಗಳು',
    kpi_model_accuracy:   'ಮಾದರಿ ನಿಖರತೆ',
    kpi_best_model:       'ಅತ್ಯುತ್ತಮ ML ಮಾದರಿ',

    // Section Labels
    section_modules:        'ಸಿಸ್ಟಮ್ ಮಾಡ್ಯೂಲ್‌ಗಳು',
    section_ml_performance: 'ML ಮಾದರಿ ಪ್ರದರ್ಶನ',
    section_recent_checks:  'ಇತ್ತೀಚಿನ ಆರೋಗ್ಯ ತಪಾಸಣೆಗಳು',
    section_upcoming_vax:   'ಮುಂಬರುವ ಲಸಿಕೆಗಳು',
    section_quick_actions:  'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',

    // Module Cards
    mod_health_title:    'ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ',
    mod_health_desc:     '6 ಶಾರೀರಿಕ ಮಾಪಕಗಳ ಮೇಲೆ Random Forest, Decision Tree ಮತ್ತು Logistic Regression ಬಳಸಿ ML-ಆಧಾರಿತ ಮುನ್ಸೂಚನೆ.',
    mod_tracking_title:  'ಲೈವ್ ನಡವಳಿಕೆ ಟ್ರ್ಯಾಕಿಂಗ್',
    mod_tracking_desc:   'YOLOv8 + DeepSORT ರಿಯಲ್-ಟೈಮ್ ನಿಗಾ — ವಿಶ್ರಾಂತಿ, ಆಹಾರ, ಒತ್ತಡ, ಆಕ್ರಮಣಕಾರಿ ಮತ್ತು ಹೆಚ್ಚಿನದನ್ನು ಪತ್ತೆ ಮಾಡುತ್ತದೆ.',
    mod_animals_title:   'ಪ್ರಾಣಿ ಪ್ರೊಫೈಲ್ ನಿರ್ವಾಹಕ',
    mod_animals_desc:    'ಅನನ್ಯ IDs (SDMS-YYYY-NNNN), ಆರೋಗ್ಯ ಇತಿಹಾಸ, ತೂಕ ಪ್ರವೃತ್ತಿಗಳು ಮತ್ತು ನಡವಳಿಕೆ ಲಾಗ್‌ಗಳೊಂದಿಗೆ CRUD ಪ್ರೊಫೈಲ್‌ಗಳು.',
    mod_scheduler_title: 'ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿ',
    mod_scheduler_desc:  'ಸಂಪೂರ್ಣ FullCalendar ವೀಕ್ಷಣೆ, ಮೀರಿದ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು Mark Done ವರ್ಕ್‌ಫ್ಲೋದೊಂದಿಗೆ ಲಸಿಕೆಗಳನ್ನು ನಿಗದಿಪಡಿಸಿ.',

    btn_run_prediction_sm: 'ಮುನ್ಸೂಚನೆ ರನ್ ಮಾಡಿ',
    btn_open_tracker:      'ಟ್ರ್ಯಾಕರ್ ತೆರೆಯಿರಿ',
    btn_view_profiles:     'ಪ್ರೊಫೈಲ್‌ಗಳು ನೋಡಿ',
    btn_open_scheduler:    'ವೇಳಾಪಟ್ಟಿ ತೆರೆಯಿರಿ',

    // ML Performance
    ml_best_algorithm: 'ಅತ್ಯುತ್ತಮ ಅಲ್ಗಾರಿದಮ್',
    ml_accuracy:       'ನಿಖರತೆ',
    ml_precision:      'ಪ್ರಿಸಿಷನ್',
    ml_recall:         'ರಿಕಾಲ್',
    ml_f1:             'F1 ಸ್ಕೋರ್',
    ml_algorithm_col:  'ಅಲ್ಗಾರಿದಮ್',
    ml_best_badge:     '✓ ಅತ್ಯುತ್ತಮ',

    // Dashboard right panel
    lbl_new_health_check:   'ಹೊಸ ಆರೋಗ್ಯ ತಪಾಸಣೆ',
    lbl_no_health_checks:   'ಇನ್ನೂ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಇಲ್ಲ.',
    lbl_run_first_pred:     'ಮೊದಲ ಮುನ್ಸೂಚನೆ ರನ್ ಮಾಡಿ →',
    lbl_view_full_schedule: 'ಸಂಪೂರ್ಣ ವೇಳಾಪಟ್ಟಿ ನೋಡಿ',
    lbl_no_upcoming_vax:    'ಮುಂಬರುವ ಲಸಿಕೆಗಳಿಲ್ಲ.',
    lbl_schedule_now:       'ಈಗ ನಿಗದಿಪಡಿಸಿ →',
    lbl_confidence:         'ವಿಶ್ವಾಸ',
    lbl_overdue:            'ಮೀರಿದ',

    // Quick Actions
    qa_register_animal: 'ಹೊಸ ಪ್ರಾಣಿ ನೋಂದಾಯಿಸಿ',
    qa_schedule_vax:    'ಲಸಿಕೆ ನಿಗದಿಪಡಿಸಿ',
    qa_start_tracking:  'ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ',
    qa_run_health_pred: 'ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ ರನ್ ಮಾಡಿ',

    // CTA
    cta_title:           'ಸಂಪೂರ್ಣ ಡೇರಿ ಫಾರ್ಮ್ ಇಂಟೆಲಿಜೆನ್ಸ್ ಪ್ಲ್ಯಾಟ್‌ಫಾರ್ಮ್',
    cta_desc:            'ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ · ಲೈವ್ AI ಟ್ರ್ಯಾಕಿಂಗ್ · ಪ್ರಾಣಿ ಪ್ರೊಫೈಲ್ · ಲಸಿಕೆ ನಿಗದಿ',
    btn_start_health_pred: 'ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ ಪ್ರಾರಂಭಿಸಿ',
    btn_manage_animals:    'ಪ್ರಾಣಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
    btn_open_scheduler2:   'ವೇಳಾಪಟ್ಟಿ ತೆರೆಯಿರಿ',

    // Predict Page
    predict_page_title:  'ಪಶು ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ',
    predict_breadcrumb:  'ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ',
    predict_subtitle:    'ಕೆಳಗೆ ಪ್ರಾಣಿಯ ಶಾರೀರಿಕ ಮತ್ತು ಪರಿಸರ ಮಾಪಕಗಳನ್ನು ನಮೂದಿಸಿ',
    form_card_title:     'ಪ್ರಾಣಿ ಆರೋಗ್ಯ ಮಾಪಕಗಳು',
    form_card_sub:       'ನಿಖರ ಮುನ್ಸೂಚನೆಗಾಗಿ ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳನ್ನು ತುಂಬಿಸಿ',

    lbl_temperature:     'ದೇಹ ತಾಪಮಾನ',
    lbl_humidity:        'ಸಾಪೇಕ್ಷ ಆರ್ದ್ರತೆ',
    lbl_milk_yield:      'ಹಾಲಿನ ಇಳುವರಿ',
    lbl_body_weight:     'ದೇಹ ತೂಕ',
    lbl_heart_rate:      'ಹೃದಯ ಬಡಿತ',
    lbl_activity_level:  'ಚಟುವಟಿಕೆ ಮಟ್ಟ',

    hint_temperature:    'ಸಾಮಾನ್ಯ ಶ್ರೇಣಿ: 38.0 – 39.0°C',
    hint_humidity:       'ಸೂಕ್ತ: 40 – 75%',
    hint_milk_yield:     'ಗುರಿ: ≥ 15 L/ದಿನ',
    hint_weight:         'ಆರೋಗ್ಯಕರ ಶ್ರೇಣಿ: 420 – 600 kg',
    hint_heart_rate:     'ಸಾಮಾನ್ಯ: 55 – 80 bpm',
    hint_activity:       'ಸಕ್ರಿಯ ಪ್ರಾಣಿಗಳು: ≥ 50%',

    err_temperature:     'ದಯವಿಟ್ಟು ತಾಪಮಾನ ಮೌಲ್ಯ ನಮೂದಿಸಿ',
    err_humidity:        'ದಯವಿಟ್ಟು ಆರ್ದ್ರತೆ ಮೌಲ್ಯ ನಮೂದಿಸಿ',
    err_milk_yield:      'ದಯವಿಟ್ಟು ಹಾಲಿನ ಇಳುವರಿ ಮೌಲ್ಯ ನಮೂದಿಸಿ',
    err_weight:          'ದಯವಿಟ್ಟು ತೂಕ ಮೌಲ್ಯ ನಮೂದಿಸಿ',
    err_heart_rate:      'ದಯವಿಟ್ಟು ಹೃದಯ ಬಡಿತ ಮೌಲ್ಯ ನಮೂದಿಸಿ',
    err_activity:        'ದಯವಿಟ್ಟು ಚಟುವಟಿಕೆ ಮಟ್ಟ ಮೌಲ್ಯ ನಮೂದಿಸಿ',

    btn_predict:         'ಆರೋಗ್ಯ ಸ್ಥಿತಿ ಮುನ್ಸೂಚಿಸಿ',
    btn_analyzing:       'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…',
    btn_sample_healthy:  'ಮಾದರಿ ಬಳಸಿ (ಆರೋಗ್ಯಕರ)',
    btn_sample_sick:     'ಮಾದರಿ ಬಳಸಿ (ಅನಾರೋಗ್ಯ)',
    btn_reset:           'ಮರುಹೊಂದಿಸಿ',

    // Sidebar
    sidebar_param_ref:   'ಮಾಪಕ ಉಲ್ಲೇಖ',
    param_body_temp:     'ದೇಹ ತಾಪಮಾನ',
    param_humidity:      'ಆರ್ದ್ರತೆ',
    param_milk_yield:    'ಹಾಲಿನ ಇಳುವರಿ',
    param_body_weight:   'ದೇಹ ತೂಕ',
    param_heart_rate:    'ಹೃದಯ ಬಡಿತ',
    param_activity:      'ಚಟುವಟಿಕೆ ಮಟ್ಟ',
    range_normal_temp:   '38.0–39.0°C ಸಾಮಾನ್ಯ',
    range_high_temp:     '>39.2°C ಹೆಚ್ಚು',
    range_optimal_hum:   '40–75% ಸೂಕ್ತ',
    range_high_hum:      '>75% ಹೆಚ್ಚು',
    range_good_milk:     '≥15 L/ದಿನ ಉತ್ತಮ',
    range_low_milk:      '<15 L/ದಿನ ಕಡಿಮೆ',
    range_healthy_weight:'≥420 kg ಆರೋಗ್ಯಕರ',
    range_low_weight:    '<420 kg ಕಡಿಮೆ',
    range_normal_hr:     '55–80 bpm ಸಾಮಾನ್ಯ',
    range_high_hr:       '>80 bpm ಹೆಚ್ಚು',
    range_active:        '≥50% ಸಕ್ರಿಯ',
    range_low_act:       '<50% ಕಡಿಮೆ',

    sidebar_ml_model:    'ಸಕ್ರಿಯ ML ಮಾದರಿ',
    ml_algorithm_lbl:    'ಅಲ್ಗಾರಿದಮ್',
    ml_features_lbl:     'ವೈಶಿಷ್ಟ್ಯಗಳು',
    ml_training_lbl:     'ತರಬೇತಿ ಮಾದರಿಗಳು',
    ml_output_lbl:       'ಔಟ್‌ಪುಟ್ ವರ್ಗಗಳು',
    ml_speed_lbl:        'ಮುನ್ಸೂಚನೆ ವೇಗ',
    ml_features_val:     '6 ಮಾಪಕಗಳು',
    ml_training_val:     '1600 ದಾಖಲೆಗಳು',
    ml_output_val:       'ಆರೋಗ್ಯಕರ / ಅನಾರೋಗ್ಯ',

    // Result Page
    result_page_title:   'ಮುನ್ಸೂಚನೆ ಫಲಿತಾಂಶಗಳು',
    result_subtitle:     'AI ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣ — ಕೆಳಗೆ ಆರೋಗ್ಯ ಸ್ಥಿತಿ ಮತ್ತು ಶಿಫಾರಸುಗಳನ್ನು ನೋಡಿ',
    result_breadcrumb:   'ಫಲಿತಾಂಶಗಳು',
    lbl_health_status:   'ಆರೋಗ್ಯ ಸ್ಥಿತಿ',
    lbl_powered_by:      'ಇದರಿಂದ ಚಾಲಿತ',
    lbl_classifier:      'ವರ್ಗೀಕರಣಕಾರ',
    lbl_confidence_meter:'ವಿಶ್ವಾಸ ಮೀಟರ್',
    lbl_confidence_pct:  'ವಿಶ್ವಾಸ',
    lbl_risk_level:      'ಅಪಾಯ ಮಟ್ಟ',
    lbl_input_parameters:'ಇನ್‌ಪುಟ್ ಮಾಪಕಗಳು',
    lbl_temperature:     'ತಾಪಮಾನ',
    lbl_humidity:        'ಆರ್ದ್ರತೆ',
    lbl_milk_yield:      'ಹಾಲಿನ ಇಳುವರಿ',
    lbl_weight:          'ತೂಕ',
    lbl_heart_rate:      'ಹೃದಯ ಬಡಿತ',
    lbl_activity:        'ಚಟುವಟಿಕೆ',
    lbl_smart_recs:      'ಸ್ಮಾರ್ಟ್ ಶಿಫಾರಸುಗಳು',
    sev_critical:        'ಗಂಭೀರ',
    sev_warning:         'ಎಚ್ಚರಿಕೆ',
    sev_normal:          'ಸಾಮಾನ್ಯ',
    sev_info:            'ಮಾಹಿತಿ',
    btn_new_prediction:  'ಹೊಸ ಮುನ್ಸೂಚನೆ',
    btn_back_dashboard:  'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ',
    btn_print_report:    'ವರದಿ ಮುದ್ರಿಸಿ',
    lbl_save_to_profile: 'ಫಲಿತಾಂಶವನ್ನು ಪ್ರಾಣಿ ಪ್ರೊಫೈಲ್‌ಗೆ ಉಳಿಸಿ',
    lbl_save_sub:        'ಟ್ರ್ಯಾಕಿಂಗ್ ಇತಿಹಾಸಕ್ಕಾಗಿ ಈ ಮುನ್ಸೂಚನೆಯನ್ನು ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಪ್ರಾಣಿ ದಾಖಲೆಗೆ ಲಿಂಕ್ ಮಾಡಿ.',
    lbl_select_animal:   'ಪ್ರಾಣಿ ಆಯ್ಕೆಮಾಡಿ…',
    btn_save:            'ಉಳಿಸಿ',
    lbl_saved:           'ಉಳಿಸಲಾಗಿದೆ!',
    lbl_view_profile:    'ಪ್ರೊಫೈಲ್ ನೋಡಿ →',
  },

  /* ════════════════════════════════════
     TELUGU (తెలుగు)
  ════════════════════════════════════ */
  te: {
    // Navbar
    nav_dashboard:      'డాష్‌బోర్డ్',
    nav_predict:        'ఆరోగ్య అంచనా',
    nav_animals:        'జంతువులు',
    nav_scheduler:      'షెడ్యూలర్',
    nav_about:          'మా గురించి',
    nav_tracking:       'లైవ్ ట్రాకింగ్',
    nav_run_prediction: 'అంచనా అమలు చేయండి',
    nav_language:       'భాష',

    // Brand
    brand_title: 'స్మార్ట్ డెయిరీ',
    brand_sub:   'AI పశు మానిటర్',

    // Footer
    footer_title:      'స్మార్ట్ డెయిరీ AI మానిటర్',
    footer_desc:       'AI-ఆధారిత డెయిరీ పశు ఆరోగ్య పర్యవేక్షణ మరియు నిర్ణయ సహాయ వ్యవస్థ',
    footer_built_with: 'Flask · Scikit-learn · Bootstrap తో నిర్మించబడింది',
    footer_copy:       'మేజర్ ప్రాజెక్ట్ © 2025 | కంప్యూటర్ సైన్స్ డిపార్ట్‌మెంట్',

    // Home / Dashboard
    hero_badge:         'AI-ఆధారిత డెయిరీ ఫామ్ ఇంటెలిజెన్స్',
    hero_title_line1:   'స్మార్ట్ డెయిరీ',
    hero_title_line2:   'పశు పర్యవేక్షణ',
    hero_title_line3:   'నిర్ణయ సహాయ వ్యవస్థ',
    hero_desc:          'రియల్-టైమ్ AI నిఘా, అంచనా ఆరోగ్య విశ్లేషణ, జంతువు ప్రొఫైల్ నిర్వహణ మరియు టీకా షెడ్యూలింగ్ — అన్నీ ఒకే వ్యవస్థలో.',
    btn_run_prediction: 'ఆరోగ్య అంచనా అమలు చేయండి',
    btn_view_animals:   'జంతు ప్రొఫైల్‌లు చూడండి',

    // KPI Labels
    kpi_active_animals:   'క్రియాశీల జంతువులు',
    kpi_total_registered: 'మొత్తం నమోదు',
    kpi_upcoming_vax:     'రాబోయే టీకాలు',
    kpi_overdue_vax:      'గడువు మించిన టీకాలు',
    kpi_model_accuracy:   'మోడల్ ఖచ్చితత్వం',
    kpi_best_model:       'అత్యుత్తమ ML మోడల్',

    // Section Labels
    section_modules:        'సిస్టమ్ మాడ్యూల్‌లు',
    section_ml_performance: 'ML మోడల్ పనితీరు',
    section_recent_checks:  'ఇటీవలి ఆరోగ్య తనిఖీలు',
    section_upcoming_vax:   'రాబోయే టీకాలు',
    section_quick_actions:  'త్వరిత చర్యలు',

    // Module Cards
    mod_health_title:    'ఆరోగ్య అంచనా',
    mod_health_desc:     '6 శారీరక పారామీటర్లపై Random Forest, Decision Tree మరియు Logistic Regression ఉపయోగించి ML-ఆధారిత అంచనా.',
    mod_tracking_title:  'లైవ్ ప్రవర్తన ట్రాకింగ్',
    mod_tracking_desc:   'YOLOv8 + DeepSORT రియల్-టైమ్ నిఘా — విశ్రాంతి, తినడం, ఒత్తిడి, దూకుడు మరియు మరిన్నింటిని గుర్తిస్తుంది.',
    mod_animals_title:   'జంతువు ప్రొఫైల్ మేనేజర్',
    mod_animals_desc:    'ప్రత్యేక IDs (SDMS-YYYY-NNNN), ఆరోగ్య చరిత్ర, బరువు ధోరణులు మరియు ప్రవర్తన లాగ్‌లతో CRUD ప్రొఫైల్‌లు.',
    mod_scheduler_title: 'టీకా షెడ్యూలర్',
    mod_scheduler_desc:  'పూర్తి FullCalendar వీక్షణ, గడువు మించిన హెచ్చరికలు మరియు Mark Done వర్క్‌ఫ్లోతో టీకాలు నిర్ణయించండి.',

    btn_run_prediction_sm: 'అంచనా అమలు చేయండి',
    btn_open_tracker:      'ట్రాకర్ తెరవండి',
    btn_view_profiles:     'ప్రొఫైల్‌లు చూడండి',
    btn_open_scheduler:    'షెడ్యూలర్ తెరవండి',

    // ML Performance
    ml_best_algorithm: 'అత్యుత్తమ అల్గారిథమ్',
    ml_accuracy:       'ఖచ్చితత్వం',
    ml_precision:      'ప్రెసిషన్',
    ml_recall:         'రీకాల్',
    ml_f1:             'F1 స్కోర్',
    ml_algorithm_col:  'అల్గారిథమ్',
    ml_best_badge:     '✓ అత్యుత్తమ',

    // Dashboard right panel
    lbl_new_health_check:   'కొత్త ఆరోగ్య తనిఖీ',
    lbl_no_health_checks:   'ఇంకా ఆరోగ్య తనిఖీలు లేవు.',
    lbl_run_first_pred:     'మొదటి అంచనా అమలు చేయండి →',
    lbl_view_full_schedule: 'పూర్తి షెడ్యూల్ చూడండి',
    lbl_no_upcoming_vax:    'రాబోయే టీకాలు లేవు.',
    lbl_schedule_now:       'ఇప్పుడే నిర్ణయించండి →',
    lbl_confidence:         'విశ్వాసం',
    lbl_overdue:            'గడువు మించింది',

    // Quick Actions
    qa_register_animal: 'కొత్త జంతువును నమోదు చేయండి',
    qa_schedule_vax:    'టీకా నిర్ణయించండి',
    qa_start_tracking:  'లైవ్ ట్రాకింగ్ ప్రారంభించండి',
    qa_run_health_pred: 'ఆరోగ్య అంచనా అమలు చేయండి',

    // CTA
    cta_title:           'సంపూర్ణ డెయిరీ ఫామ్ ఇంటెలిజెన్స్ ప్లాట్‌ఫాం',
    cta_desc:            'ఆరోగ్య అంచనా · లైవ్ AI ట్రాకింగ్ · జంతు ప్రొఫైల్‌లు · టీకా షెడ్యూలింగ్',
    btn_start_health_pred: 'ఆరోగ్య అంచనా ప్రారంభించండి',
    btn_manage_animals:    'జంతువులను నిర్వహించండి',
    btn_open_scheduler2:   'షెడ్యూలర్ తెరవండి',

    // Predict Page
    predict_page_title:  'పశు ఆరోగ్య అంచనా',
    predict_breadcrumb:  'ఆరోగ్య అంచనా',
    predict_subtitle:    'క్రింద జంతువు యొక్క శారీరక మరియు పర్యావరణ పారామీటర్లను నమోదు చేయండి',
    form_card_title:     'జంతు ఆరోగ్య పారామీటర్లు',
    form_card_sub:       'ఖచ్చితమైన అంచనా కోసం అన్ని ఫీల్డ్‌లు పూరించండి',

    lbl_temperature:     'శరీర ఉష్ణోగ్రత',
    lbl_humidity:        'సాపేక్ష తేమ',
    lbl_milk_yield:      'పాల దిగుబడి',
    lbl_body_weight:     'శరీర బరువు',
    lbl_heart_rate:      'హృదయ స్పందన',
    lbl_activity_level:  'చర్య స్థాయి',

    hint_temperature:    'సాధారణ పరిధి: 38.0 – 39.0°C',
    hint_humidity:       'అనువైనది: 40 – 75%',
    hint_milk_yield:     'లక్ష్యం: ≥ 15 L/రోజు',
    hint_weight:         'ఆరోగ్యకరమైన పరిధి: 420 – 600 kg',
    hint_heart_rate:     'సాధారణం: 55 – 80 bpm',
    hint_activity:       'క్రియాశీల జంతువులు: ≥ 50%',

    err_temperature:     'దయచేసి ఉష్ణోగ్రత విలువ నమోదు చేయండి',
    err_humidity:        'దయచేసి తేమ విలువ నమోదు చేయండి',
    err_milk_yield:      'దయచేసి పాల దిగుబడి విలువ నమోదు చేయండి',
    err_weight:          'దయచేసి బరువు విలువ నమోదు చేయండి',
    err_heart_rate:      'దయచేసి హృదయ స్పందన విలువ నమోదు చేయండి',
    err_activity:        'దయచేసి చర్య స్థాయి విలువ నమోదు చేయండి',

    btn_predict:         'ఆరోగ్య స్థితిని అంచనా వేయండి',
    btn_analyzing:       'విశ్లేషిస్తోంది…',
    btn_sample_healthy:  'నమూనా ఉపయోగించండి (ఆరోగ్యకరం)',
    btn_sample_sick:     'నమూనా ఉపయోగించండి (అనారోగ్యం)',
    btn_reset:           'రీసెట్',

    // Sidebar
    sidebar_param_ref:   'పారామీటర్ రిఫరెన్స్',
    param_body_temp:     'శరీర ఉష్ణోగ్రత',
    param_humidity:      'తేమ',
    param_milk_yield:    'పాల దిగుబడి',
    param_body_weight:   'శరీర బరువు',
    param_heart_rate:    'హృదయ స్పందన',
    param_activity:      'చర్య స్థాయి',
    range_normal_temp:   '38.0–39.0°C సాధారణ',
    range_high_temp:     '>39.2°C అధికం',
    range_optimal_hum:   '40–75% అనువైనది',
    range_high_hum:      '>75% అధికం',
    range_good_milk:     '≥15 L/రోజు మంచిది',
    range_low_milk:      '<15 L/రోజు తక్కువ',
    range_healthy_weight:'≥420 kg ఆరోగ్యకరం',
    range_low_weight:    '<420 kg తక్కువ',
    range_normal_hr:     '55–80 bpm సాధారణ',
    range_high_hr:       '>80 bpm అధికం',
    range_active:        '≥50% క్రియాశీల',
    range_low_act:       '<50% తక్కువ',

    sidebar_ml_model:    'క్రియాశీల ML మోడల్',
    ml_algorithm_lbl:    'అల్గారిథమ్',
    ml_features_lbl:     'లక్షణాలు',
    ml_training_lbl:     'శిక్షణ నమూనాలు',
    ml_output_lbl:       'అవుట్‌పుట్ వర్గాలు',
    ml_speed_lbl:        'అంచనా వేగం',
    ml_features_val:     '6 పారామీటర్లు',
    ml_training_val:     '1600 రికార్డులు',
    ml_output_val:       'ఆరోగ్యకరం / అనారోగ్యం',

    // Result Page
    result_page_title:   'అంచనా ఫలితాలు',
    result_subtitle:     'AI విశ్లేషణ పూర్తయింది — క్రింద ఆరోగ్య స్థితి మరియు సిఫార్సులు చూడండి',
    result_breadcrumb:   'ఫలితాలు',
    lbl_health_status:   'ఆరోగ్య స్థితి',
    lbl_powered_by:      'ద్వారా నడపబడింది',
    lbl_classifier:      'వర్గీకరణకర్త',
    lbl_confidence_meter:'విశ్వాస మీటర్',
    lbl_confidence_pct:  'విశ్వాసం',
    lbl_risk_level:      'ప్రమాద స్థాయి',
    lbl_input_parameters:'ఇన్‌పుట్ పారామీటర్లు',
    lbl_temperature:     'ఉష్ణోగ్రత',
    lbl_humidity:        'తేమ',
    lbl_milk_yield:      'పాల దిగుబడి',
    lbl_weight:          'బరువు',
    lbl_heart_rate:      'హృదయ స్పందన',
    lbl_activity:        'చర్య',
    lbl_smart_recs:      'స్మార్ట్ సిఫార్సులు',
    sev_critical:        'క్రిటికల్',
    sev_warning:         'హెచ్చరిక',
    sev_normal:          'సాధారణ',
    sev_info:            'సమాచారం',
    btn_new_prediction:  'కొత్త అంచనా',
    btn_back_dashboard:  'డాష్‌బోర్డ్‌కు తిరిగి',
    btn_print_report:    'నివేదిక ముద్రించండి',
    lbl_save_to_profile: 'ఫలితాన్ని జంతు ప్రొఫైల్‌కు సేవ్ చేయండి',
    lbl_save_sub:        'ట్రాకింగ్ చరిత్ర కోసం ఈ అంచనాను ఇప్పటికే ఉన్న జంతు రికార్డ్‌కు లింక్ చేయండి.',
    lbl_select_animal:   'జంతువును ఎంచుకోండి…',
    btn_save:            'సేవ్ చేయండి',
    lbl_saved:           'సేవ్ చేయబడింది!',
    lbl_view_profile:    'ప్రొఫైల్ చూడండి →',
  }
};

// ═══════════════════════════════════════════════════════════
//  Language Manager
// ═══════════════════════════════════════════════════════════
const I18n = {
  currentLang: 'en',

  LANG_NAMES: {
    en: 'English',
    hi: 'हिन्दी',
    kn: 'ಕನ್ನಡ',
    te: 'తెలుగు'
  },

  LANG_FLAGS: {
    en: '🇬🇧',
    hi: '🇮🇳',
    kn: '🇮🇳',
    te: '🇮🇳'
  },

  /**
   * Get a translated string for the current language,
   * falling back to English if the key is missing.
   */
  t(key) {
    const lang = TRANSLATIONS[this.currentLang];
    if (lang && lang[key] !== undefined) return lang[key];
    const en = TRANSLATIONS['en'];
    return en && en[key] !== undefined ? en[key] : key;
  },

  /**
   * Apply translations to every element that has a data-i18n attribute.
   * Also updates elements with data-i18n-placeholder and data-i18n-title.
   */
  apply() {
    // Text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });
    // Title / tooltip
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      el.title = this.t(key);
    });
    // Update html lang attribute
    document.documentElement.lang = this.currentLang;
    // Update the active button in the dropdown
    document.querySelectorAll('.lang-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
    });
  },

  /**
   * Switch to a language, persist in localStorage, and re-render.
   */
  setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('sdms_lang', lang);
    this.apply();
  },

  /**
   * Load persisted language preference on boot.
   */
  init() {
    const saved = localStorage.getItem('sdms_lang');
    if (saved && TRANSLATIONS[saved]) {
      this.currentLang = saved;
    }
    this.apply();
  }
};

// Auto-initialise once DOM is ready
document.addEventListener('DOMContentLoaded', () => I18n.init());
