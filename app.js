const STORAGE_KEYS = {
  language: "yshCustomerLanguage",
  fontSize: "yshCustomerFontSize",
  bookings: "yshCustomerBookings",
  family: "yshCustomerFamily",
  cooperation: "yshCustomerCooperation",
};

const pages = [
  "home",
  "about",
  "services",
  "booking",
  "record",
  "report",
  "reminder",
  "family",
  "cooperation",
  "contact",
];

const navPages = ["home", "about", "services", "booking", "record", "reminder", "family", "cooperation"];
const bottomPages = ["home", "services", "record", "reminder", "about"];

const icons = {
  heart:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 0 1 12 6a5 5 0 0 1 7.5 6.6Z"/><path d="M3 12h4l2-4 3 8 2-4h7"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></svg>',
  calendar:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/></svg>',
  clipboard:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 5h6"/><path d="M9 12h6M9 16h4"/><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 3h6v4H9z"/></svg>',
  chart:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 4-4 3 3 5-7"/></svg>',
  family:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 21a6 6 0 0 1 12 0"/><path d="M14 18a5 5 0 0 1 7 3"/></svg>',
  cross:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v18M3 12h18"/></svg>',
  bell:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
  handshake:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m8 12 3-3 3 3 4-4"/><path d="M3 12 8 7l4 4"/><path d="m14 12 2 2a2 2 0 0 1-3 3l-3-3"/><path d="m18 8 3 4-5 6"/></svg>',
};

const translations = {
  en: {
    langName: "English",
    brand: "Yee So Hong",
    brandSub: "Health Management",
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      booking: "Book Screening",
      record: "Record",
      report: "Report",
      reminder: "Reminder",
      family: "Family Care",
      cooperation: "Cooperation",
      contact: "Contact",
    },
    footer:
      "This platform provides health management records, follow-up reminders, and service coordination only. It does not provide medical diagnosis, treatment, emergency care, or hospitalization services. High-risk cases should be referred to qualified medical institutions.",
    home: {
      kicker: "Customer health management platform",
      title: "Yee So Hong Health Management Limited",
      subtitle:
        "Affordable, understandable and continuous health management for elderly residents and chronic-risk populations in Zhuhai.",
      note: "We complement hospitals. We do not replace formal diagnosis or treatment.",
      actions: ["Book Screening", "View My Health Record", "Service Packages", "Follow-Up Reminder"],
      stats: [
        ["AI", "Assisted records"],
        ["28", "Cycle follow-ups"],
        ["3", "Languages"],
        ["Family", "Care support"],
      ],
      values: [
        ["Prevent", "Early screening and chronic-risk awareness", "shield"],
        ["Record", "AI-assisted health records and visualized reports", "clipboard"],
        ["Explain", "Professional interpretation and understandable guidance", "heart"],
        ["Follow Up", "Continuous reminders and family care support", "bell"],
      ],
    },
    about: {
      title: "About Us",
      subtitle: "A clear customer-facing service identity with a responsible light-medical boundary.",
      identity:
        "Yee So Hong Health Management Limited is an AI-assisted light-medical health management provider in Zhuhai, serving elderly residents and chronic-risk populations.",
      vision:
        "To become a trusted light-medical health management provider in Zhuhai for elderly residents and chronic-risk populations.",
      mission:
        "To provide affordable, understandable, and continuous health management through screening, AI-assisted records, professional guidance, TCM-based support, and follow-up care.",
      labels: ["Company Identity", "Vision", "Mission"],
      values: ["Trust", "Accessibility", "Professionalism", "Continuity", "Responsibility"],
      provide: "We provide",
      notProvide: "We do not provide",
      provideItems: [
        "basic screening",
        "health records",
        "risk explanation",
        "lifestyle support",
        "follow-up reminders",
        "referral suggestions for high-risk indicators",
      ],
      notProvideItems: [
        "formal diagnosis",
        "medical treatment",
        "emergency care",
        "hospitalization",
        "invasive procedures",
        "prescriptions",
      ],
    },
    services: {
      title: "Service Packages",
      subtitle: "Simple customer choices for screening, single sessions, cycle management, and memberships.",
      book: "Book Now",
      learn: "Learn More",
      note: "Final service content may be adjusted according to screening results and professional review.",
    },
    booking: {
      title: "Book Screening",
      subtitle: "Submit basic information and chronic-risk concerns. Our team will contact you for confirmation.",
      fields: {
        name: "Full Name",
        age: "Age",
        gender: "Gender",
        phone: "Phone Number",
        language: "Preferred Language",
        date: "Preferred Appointment Date",
        time: "Preferred Time Slot",
        package: "Selected Service Package",
        concerns: "Chronic-Risk Concerns",
        contact: "Emergency Contact",
        consent:
          "I understand that this platform provides health management and follow-up support only, not medical diagnosis or treatment.",
      },
      genders: ["Female", "Male", "Prefer not to say"],
      times: ["Morning", "Afternoon", "Evening"],
      submit: "Submit Request",
      success: "Your screening request has been recorded. Our team will contact you for confirmation.",
    },
    record: {
      title: "My Health Record",
      subtitle: "A simplified customer view of screening records and follow-up status.",
      latest: "Latest Screening Date",
      package: "Selected Package",
      follow: "Follow-Up Status",
      review: "Professional Review Status",
      family: "Family Care Connection",
      connected: "Connected",
      statuses: {
        stable: "Stable",
        attention: "Attention",
        follow: "Follow-up needed",
        referral: "Referral suggested",
      },
    },
    report: {
      title: "Visualized Report",
      subtitle: "Readable charts and plain-language health management guidance.",
      summary: "Overall Health Management Summary",
      risk: "Risk Indicator Overview",
      lifestyle: "Lifestyle Attention Points",
      review: "Professional Review Note",
      tcm: "TCM-Based Lifestyle Support",
      next: "Next Follow-Up Recommendation",
      text:
        "Your current record suggests that regular follow-up is recommended. This report is for health management reference only and should not be treated as a medical diagnosis.",
      lifestyleItems: ["Diet balance", "Regular sleep", "Gentle exercise", "Seasonal adjustment", "Daily routine"],
    },
    reminder: {
      title: "Follow-Up Reminder",
      subtitle: "Continuous management status, renewal reminders, and family notification.",
      next: "Next Follow-Up Date",
      remain: "Remaining Sessions",
      renewal: "Package Renewal Reminder",
      staff: "Staff Note",
      family: "Family Reminder Status",
      missed: "Missed Follow-Up Alert",
      statuses: ["Upcoming", "Completed", "Missed", "Need professional review", "Referral suggested"],
      actions: ["Confirm Follow-Up", "Reschedule", "Notify Family"],
    },
    family: {
      title: "Family Care Mode",
      subtitle: "Customer consent-based family support for elderly users.",
      flow: "elderly user -> family caregiver -> membership-based long-term management",
      add: "Add Family Member",
      share: "Share Report Summary",
      send: "Send Follow-Up Reminder",
      view: "View Follow-Up Status",
      alert: "Abnormal Indicator Alert",
      name: "Family Member Name",
      relation: "Relationship",
      phone: "Phone Number",
      permission: "Permission Level",
      permissions: ["View summary only", "Receive reminders", "Emergency contact"],
      notice: "Family access requires customer consent.",
      save: "Save Family Contact",
      success: "Family care contact saved.",
    },
    cooperation: {
      title: "Community Cooperation",
      subtitle: "A partnership pathway for communities, pharmacies, elderly-care organizations, and grassroots health institutions.",
      audience: ["Communities", "Pharmacies", "Elderly-care organizations", "Grassroots health institutions", "Possible hospital cooperation contacts"],
      sections: [
        "Community Screening",
        "Chronic-Risk Education",
        "Group Health Assessment",
        "Post-Treatment Follow-Up Support",
        "Lifestyle Intervention",
        "Referral Suggestion for High-Risk Users",
      ],
      org: "Organization Name",
      person: "Contact Person",
      phone: "Phone / Email",
      type: "Cooperation Type",
      message: "Message",
      types: [
        "Community screening",
        "Health education",
        "Elderly-care service support",
        "Pharmacy cooperation",
        "Grassroots health cooperation",
        "Hospital referral support",
      ],
      submit: "Submit Inquiry",
      success: "Cooperation inquiry saved.",
    },
    contact: {
      title: "Contact Us",
      subtitle: "Zhuhai-based light-medical health management provider.",
      company: "Yee So Hong Health Management Limited",
      phone: "Phone: Placeholder",
      email: "Email: Placeholder",
      address: "Address: Placeholder",
      hours: "Service Hours: Placeholder",
      ctas: ["Book a Screening", "Ask About Services", "Community Cooperation Inquiry"],
    },
  },
  zhCN: {
    langName: "简体中文",
    brand: "怡寿康",
    brandSub: "健康管理",
    nav: {
      home: "首页",
      about: "关于我们",
      services: "服务套餐",
      booking: "预约筛查",
      record: "健康记录",
      report: "可视化报告",
      reminder: "跟进提醒",
      family: "家属照护",
      cooperation: "社区合作",
      contact: "联系我们",
    },
    footer:
      "本平台仅提供健康管理记录、跟进提醒及服务协调，不提供医疗诊断、治疗、急救或住院服务。高风险个案应转介至合资格医疗机构。",
    home: {
      kicker: "顾客端健康管理平台",
      title: "Yee So Hong Health Management Limited",
      subtitle: "面向珠海老人及慢性风险人群的可负担、易理解、可持续健康管理服务。",
      note: "我们补充医院服务，不替代正式诊断或治疗。",
      actions: ["预约筛查", "查看健康记录", "服务套餐", "跟进提醒"],
      stats: [
        ["AI", "辅助记录"],
        ["28", "周期跟进"],
        ["3", "语言版本"],
        ["家属", "照护支持"],
      ],
      values: [
        ["预防", "早期筛查与慢性风险认知", "shield"],
        ["记录", "AI辅助健康记录与可视化报告", "clipboard"],
        ["解释", "专业解读与易懂指导", "heart"],
        ["跟进", "持续提醒与家属照护支持", "bell"],
      ],
    },
    about: {
      title: "关于我们",
      subtitle: "清晰展示企业身份、服务可信度与轻医疗服务边界。",
      identity: "Yee So Hong Health Management Limited 是珠海的 AI 辅助轻医疗健康管理服务机构，服务老人及慢性风险人群。",
      vision: "成为珠海老人及慢性风险人群可信赖的轻医疗健康管理服务机构。",
      mission: "通过筛查、AI辅助记录、专业指导、中医生活方式支持及持续跟进，提供可负担、易理解、可持续的健康管理。",
      labels: ["公司身份", "愿景", "使命"],
      values: ["信任", "可及", "专业", "持续", "负责"],
      provide: "我们提供",
      notProvide: "我们不提供",
      provideItems: ["基础筛查", "健康记录", "风险解释", "生活方式支持", "跟进提醒", "高风险指标转介建议"],
      notProvideItems: ["正式诊断", "医疗治疗", "急救服务", "住院服务", "侵入性操作", "处方"],
    },
    services: {
      title: "服务套餐",
      subtitle: "清晰展示筛查、单次服务、周期管理与会员服务选择。",
      book: "立即预约",
      learn: "了解更多",
      note: "最终服务内容可根据筛查结果及专业复核作适当调整。",
    },
    booking: {
      title: "预约筛查",
      subtitle: "提交基础资料及慢性风险关注点，团队将联系您确认安排。",
      fields: {
        name: "姓名",
        age: "年龄",
        gender: "性别",
        phone: "联系电话",
        language: "偏好语言",
        date: "偏好预约日期",
        time: "偏好时段",
        package: "选择服务套餐",
        concerns: "慢性风险关注点",
        contact: "紧急联系人",
        consent: "我理解本平台仅提供健康管理及跟进支持，不提供医疗诊断或治疗。",
      },
      genders: ["女", "男", "不便透露"],
      times: ["上午", "下午", "傍晚"],
      submit: "提交预约",
      success: "您的筛查申请已记录。团队将联系您确认安排。",
    },
    record: {
      title: "我的健康记录",
      subtitle: "以顾客易懂方式查看筛查记录与跟进状态。",
      latest: "最近筛查日期",
      package: "已选套餐",
      follow: "跟进状态",
      review: "专业复核状态",
      family: "家属照护连接",
      connected: "已连接",
      statuses: { stable: "稳定", attention: "需关注", follow: "需跟进", referral: "建议转介" },
    },
    report: {
      title: "可视化报告",
      subtitle: "用简单图表和易懂语言展示健康管理建议。",
      summary: "整体健康管理摘要",
      risk: "风险指标概览",
      lifestyle: "生活方式关注点",
      review: "专业复核说明",
      tcm: "中医生活方式支持",
      next: "下一次跟进建议",
      text: "当前记录提示建议保持规律跟进。本报告仅供健康管理参考，不应视为医疗诊断。",
      lifestyleItems: ["饮食均衡", "规律睡眠", "温和运动", "节气调整", "日常作息"],
    },
    reminder: {
      title: "跟进提醒",
      subtitle: "显示连续管理状态、续费提醒与家属通知。",
      next: "下一次跟进日期",
      remain: "剩余服务次数",
      renewal: "套餐续费提醒",
      staff: "工作人员备注",
      family: "家属提醒状态",
      missed: "错过跟进提示",
      statuses: ["即将进行", "已完成", "已错过", "需专业复核", "建议转介"],
      actions: ["确认跟进", "重新预约", "通知家属"],
    },
    family: {
      title: "家属照护模式",
      subtitle: "基于顾客同意，让家属支持老人长期健康管理。",
      flow: "老人用户 -> 家属照护者 -> 会员制长期管理",
      add: "添加家属",
      share: "分享报告摘要",
      send: "发送跟进提醒",
      view: "查看跟进状态",
      alert: "异常指标提醒",
      name: "家属姓名",
      relation: "关系",
      phone: "联系电话",
      permission: "权限级别",
      permissions: ["仅查看摘要", "接收提醒", "紧急联系人"],
      notice: "家属访问需要顾客同意。",
      save: "保存家属联系人",
      success: "家属照护联系人已保存。",
    },
    cooperation: {
      title: "社区合作",
      subtitle: "面向社区、药房、养老机构、基层健康机构的合作路径。",
      audience: ["社区", "药房", "养老机构", "基层健康机构", "可能的医院合作联系人"],
      sections: ["社区筛查", "慢性风险教育", "群体健康评估", "后续跟进支持", "生活方式干预", "高风险用户转介建议"],
      org: "机构名称",
      person: "联系人",
      phone: "电话 / 邮箱",
      type: "合作类型",
      message: "留言",
      types: ["社区筛查", "健康教育", "养老服务支持", "药房合作", "基层健康合作", "医院转介支持"],
      submit: "提交合作咨询",
      success: "合作咨询已保存。",
    },
    contact: {
      title: "联系我们",
      subtitle: "珠海轻医疗健康管理服务机构。",
      company: "Yee So Hong Health Management Limited",
      phone: "电话：Placeholder",
      email: "邮箱：Placeholder",
      address: "地址：Placeholder",
      hours: "服务时间：Placeholder",
      ctas: ["预约筛查", "咨询服务", "社区合作咨询"],
    },
  },
  zhHK: {
    langName: "繁體中文",
    brand: "怡壽康",
    brandSub: "健康管理",
    nav: {
      home: "首頁",
      about: "關於我們",
      services: "服務套餐",
      booking: "預約篩查",
      record: "健康記錄",
      report: "可視化報告",
      reminder: "跟進提醒",
      family: "家人照護",
      cooperation: "社區合作",
      contact: "聯絡我們",
    },
    footer:
      "本平台僅提供健康管理記錄、跟進提醒及服務協調，不提供醫療診斷、治療、急救或住院服務。高風險個案應轉介至合資格醫療機構。",
    home: {
      kicker: "顧客端健康管理平台",
      title: "Yee So Hong Health Management Limited",
      subtitle: "面向珠海長者及慢性風險人群的可負擔、易理解、可持續健康管理服務。",
      note: "我們補充醫院服務，不取代正式診斷或治療。",
      actions: ["預約篩查", "查看健康記錄", "服務套餐", "跟進提醒"],
      stats: [
        ["AI", "輔助記錄"],
        ["28", "周期跟進"],
        ["3", "語言版本"],
        ["家人", "照護支持"],
      ],
      values: [
        ["預防", "早期篩查與慢性風險認知", "shield"],
        ["記錄", "AI輔助健康記錄與可視化報告", "clipboard"],
        ["解釋", "專業解讀與易懂指引", "heart"],
        ["跟進", "持續提醒與家人照護支持", "bell"],
      ],
    },
    about: {
      title: "關於我們",
      subtitle: "清晰展示企業身份、服務可信度與輕醫療服務邊界。",
      identity: "Yee So Hong Health Management Limited 是珠海的 AI 輔助輕醫療健康管理服務機構，服務長者及慢性風險人群。",
      vision: "成為珠海長者及慢性風險人群可信賴的輕醫療健康管理服務機構。",
      mission: "透過篩查、AI輔助記錄、專業指引、中醫生活方式支持及持續跟進，提供可負擔、易理解、可持續的健康管理。",
      labels: ["公司身份", "願景", "使命"],
      values: ["信任", "可及", "專業", "持續", "負責"],
      provide: "我們提供",
      notProvide: "我們不提供",
      provideItems: ["基礎篩查", "健康記錄", "風險解釋", "生活方式支持", "跟進提醒", "高風險指標轉介建議"],
      notProvideItems: ["正式診斷", "醫療治療", "急救服務", "住院服務", "侵入性操作", "處方"],
    },
    services: {
      title: "服務套餐",
      subtitle: "清晰展示篩查、單次服務、周期管理與會員服務選擇。",
      book: "立即預約",
      learn: "了解更多",
      note: "最終服務內容可根據篩查結果及專業覆核作適當調整。",
    },
    booking: {
      title: "預約篩查",
      subtitle: "提交基本資料及慢性風險關注點，團隊將聯絡您確認安排。",
      fields: {
        name: "姓名",
        age: "年齡",
        gender: "性別",
        phone: "聯絡電話",
        language: "偏好語言",
        date: "偏好預約日期",
        time: "偏好時段",
        package: "選擇服務套餐",
        concerns: "慢性風險關注點",
        contact: "緊急聯絡人",
        consent: "我理解本平台僅提供健康管理及跟進支持，不提供醫療診斷或治療。",
      },
      genders: ["女", "男", "不便透露"],
      times: ["上午", "下午", "傍晚"],
      submit: "提交預約",
      success: "您的篩查申請已記錄。團隊將聯絡您確認安排。",
    },
    record: {
      title: "我的健康記錄",
      subtitle: "以顧客易懂方式查看篩查記錄與跟進狀態。",
      latest: "最近篩查日期",
      package: "已選套餐",
      follow: "跟進狀態",
      review: "專業覆核狀態",
      family: "家人照護連接",
      connected: "已連接",
      statuses: { stable: "穩定", attention: "需關注", follow: "需跟進", referral: "建議轉介" },
    },
    report: {
      title: "可視化報告",
      subtitle: "用簡單圖表和易懂語言展示健康管理建議。",
      summary: "整體健康管理摘要",
      risk: "風險指標概覽",
      lifestyle: "生活方式關注點",
      review: "專業覆核說明",
      tcm: "中醫生活方式支持",
      next: "下一次跟進建議",
      text: "目前記錄提示建議保持規律跟進。本報告僅供健康管理參考，不應視為醫療診斷。",
      lifestyleItems: ["飲食均衡", "規律睡眠", "溫和運動", "節氣調整", "日常作息"],
    },
    reminder: {
      title: "跟進提醒",
      subtitle: "顯示連續管理狀態、續費提醒與家人通知。",
      next: "下一次跟進日期",
      remain: "剩餘服務次數",
      renewal: "套餐續費提醒",
      staff: "工作人員備註",
      family: "家人提醒狀態",
      missed: "錯過跟進提示",
      statuses: ["即將進行", "已完成", "已錯過", "需專業覆核", "建議轉介"],
      actions: ["確認跟進", "重新預約", "通知家人"],
    },
    family: {
      title: "家人照護模式",
      subtitle: "基於顧客同意，讓家人支持長者長期健康管理。",
      flow: "長者用戶 -> 家人照護者 -> 會員制長期管理",
      add: "新增家人",
      share: "分享報告摘要",
      send: "發送跟進提醒",
      view: "查看跟進狀態",
      alert: "異常指標提醒",
      name: "家人姓名",
      relation: "關係",
      phone: "聯絡電話",
      permission: "權限級別",
      permissions: ["僅查看摘要", "接收提醒", "緊急聯絡人"],
      notice: "家人訪問需要顧客同意。",
      save: "保存家人聯絡人",
      success: "家人照護聯絡人已保存。",
    },
    cooperation: {
      title: "社區合作",
      subtitle: "面向社區、藥房、養老機構、基層健康機構的合作路徑。",
      audience: ["社區", "藥房", "養老機構", "基層健康機構", "可能的醫院合作聯絡人"],
      sections: ["社區篩查", "慢性風險教育", "群體健康評估", "後續跟進支持", "生活方式干預", "高風險用戶轉介建議"],
      org: "機構名稱",
      person: "聯絡人",
      phone: "電話 / 電郵",
      type: "合作類型",
      message: "留言",
      types: ["社區篩查", "健康教育", "養老服務支持", "藥房合作", "基層健康合作", "醫院轉介支持"],
      submit: "提交合作諮詢",
      success: "合作諮詢已保存。",
    },
    contact: {
      title: "聯絡我們",
      subtitle: "珠海輕醫療健康管理服務機構。",
      company: "Yee So Hong Health Management Limited",
      phone: "電話：Placeholder",
      email: "電郵：Placeholder",
      address: "地址：Placeholder",
      hours: "服務時間：Placeholder",
      ctas: ["預約篩查", "查詢服務", "社區合作諮詢"],
    },
  },
};

const packages = [
  { id: "new", price: "RMB 49", sessions: "", en: ["New User Offer", "Introductory screening offer"], zhCN: ["新客体验", "入门筛查优惠"], zhHK: ["新客體驗", "入門篩查優惠"] },
  { id: "standard", price: "RMB 99", sessions: "", en: ["Standard Session", "Single-session health management service"], zhCN: ["标准单次服务", "单次健康管理服务"], zhHK: ["標準單次服務", "單次健康管理服務"] },
  { id: "cycle", price: "RMB 1,999", sessions: "/ 28 sessions", en: ["Cycle Plan", "Continuous follow-up and chronic-risk management"], zhCN: ["周期计划", "28次连续跟进与慢性风险管理"], zhHK: ["周期計劃", "28次連續跟進與慢性風險管理"] },
  { id: "silver", price: "RMB 3,999", sessions: "", en: ["Silver Membership", "Basic long-term management"], zhCN: ["银卡会员", "基础长期管理"], zhHK: ["銀卡會員", "基礎長期管理"] },
  { id: "gold", price: "RMB 6,999", sessions: "", en: ["Gold Membership", "Enhanced long-term management"], zhCN: ["金卡会员", "增强长期管理"], zhHK: ["金卡會員", "增強長期管理"] },
  { id: "diamond", price: "RMB 12,999", sessions: "", en: ["Diamond Membership", "Premium long-term management"], zhCN: ["钻石会员", "高端长期管理"], zhHK: ["鑽石會員", "高端長期管理"] },
];

const concerns = [
  { en: "Hypertension", zhCN: "高血压", zhHK: "高血壓" },
  { en: "Diabetes risk", zhCN: "糖尿病风险", zhHK: "糖尿病風險" },
  { en: "Dyslipidaemia", zhCN: "血脂异常", zhHK: "血脂異常" },
  { en: "Weight management", zhCN: "体重管理", zhHK: "體重管理" },
  { en: "Sleep", zhCN: "睡眠", zhHK: "睡眠" },
  { en: "Diet", zhCN: "饮食", zhHK: "飲食" },
  { en: "Exercise", zhCN: "运动", zhHK: "運動" },
  { en: "Other", zhCN: "其他", zhHK: "其他" },
];

const mockCustomer = {
  name: "Mr. Chan",
  age: 68,
  selectedPackage: "Cycle Plan",
  latestScreeningDate: "2026-05-20",
  followUpDate: "2026-06-03",
  reviewStatus: {
    en: "Professional review completed",
    zhCN: "专业复核已完成",
    zhHK: "專業覆核已完成",
  },
  familyCareEnabled: true,
};

const indicators = [
  { key: "Blood Pressure", value: "138/86", status: "attention", scores: [42, 48, 56, 51, 58] },
  { key: "BMI", value: "24.8", status: "stable", scores: [35, 34, 33, 31, 30] },
  { key: "Blood Glucose Risk", value: "Moderate", status: "follow", scores: [48, 50, 55, 58, 61] },
  { key: "Lipid Risk", value: "Moderate", status: "attention", scores: [45, 51, 54, 52, 55] },
  { key: "Sleep Quality", value: "Fair", status: "attention", scores: [52, 49, 47, 45, 43] },
  { key: "Lifestyle Risk", value: "Moderate", status: "follow", scores: [58, 55, 57, 60, 62] },
];

const indicatorNames = {
  en: {
    "Blood Pressure": "Blood Pressure",
    BMI: "BMI",
    "Blood Glucose Risk": "Blood Glucose Risk",
    "Lipid Risk": "Lipid Risk",
    "Sleep Quality": "Sleep Quality",
    "Lifestyle Risk": "Lifestyle Risk",
    Moderate: "Moderate",
    Fair: "Fair",
  },
  zhCN: {
    "Blood Pressure": "血压",
    BMI: "BMI",
    "Blood Glucose Risk": "血糖风险",
    "Lipid Risk": "血脂风险",
    "Sleep Quality": "睡眠质量",
    "Lifestyle Risk": "生活方式风险",
    Moderate: "中等",
    Fair: "一般",
  },
  zhHK: {
    "Blood Pressure": "血壓",
    BMI: "BMI",
    "Blood Glucose Risk": "血糖風險",
    "Lipid Risk": "血脂風險",
    "Sleep Quality": "睡眠質量",
    "Lifestyle Risk": "生活方式風險",
    Moderate: "中等",
    Fair: "一般",
  },
};

let currentLanguage = localStorage.getItem(STORAGE_KEYS.language) || "zhHK";
let fontSize = localStorage.getItem(STORAGE_KEYS.fontSize) || "normal";
let activePage = window.location.hash.replace("#", "") || "home";
if (!pages.includes(activePage)) activePage = "home";

const $ = (selector) => document.querySelector(selector);

function t() {
  return translations[currentLanguage];
}

function localPackage(pkg) {
  const [name, description] = pkg[currentLanguage];
  return { name, description };
}

function translateIndicator(value) {
  return indicatorNames[currentLanguage][value] || value;
}

function htmlIcon(name) {
  return `<span class="icon" aria-hidden="true">${icons[name] || icons.heart}</span>`;
}

function pageButton(target, label, kind = "primary-button") {
  return `<button class="${kind}" type="button" data-goto="${target}">${label}</button>`;
}

function renderShell() {
  const copy = t();
  document.documentElement.lang = currentLanguage === "en" ? "en" : currentLanguage === "zhCN" ? "zh-CN" : "zh-HK";
  document.documentElement.style.setProperty("--font-scale", fontSize === "large" ? "1.12" : fontSize === "xlarge" ? "1.24" : "1");
  document.title = `${copy.home.title} | Customer Platform`;

  $("#app").innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <button class="brand nav-link" type="button" data-goto="home" aria-label="${copy.nav.home}">
          <span class="brand-mark">康</span>
          <span><span class="brand-name">${copy.brand}</span><span class="brand-sub">${copy.brandSub}</span></span>
        </button>
        <nav class="desktop-nav" aria-label="Main navigation">
          ${navPages.map((page) => `<button class="nav-link ${page === activePage ? "active" : ""}" type="button" data-goto="${page}">${copy.nav[page]}</button>`).join("")}
        </nav>
        <div class="top-controls" aria-label="Display controls">
          <div class="control-group" aria-label="Language">
            ${["en", "zhCN", "zhHK"].map((lang) => `<button class="control-button ${lang === currentLanguage ? "active" : ""}" type="button" data-lang="${lang}">${lang === "en" ? "EN" : lang === "zhCN" ? "简" : "繁"}</button>`).join("")}
          </div>
          <div class="control-group" aria-label="Font size">
            ${[
              ["normal", "A-"],
              ["large", "A"],
              ["xlarge", "A+"],
            ].map(([size, label]) => `<button class="control-button ${size === fontSize ? "active" : ""}" type="button" data-font="${size}">${label}</button>`).join("")}
          </div>
        </div>
      </div>
    </header>
    <main class="app-shell">
      ${pages.map((page) => `<section id="${page}" class="page ${page === activePage ? "active" : ""}">${renderPage(page)}</section>`).join("")}
    </main>
    <footer class="footer"><div class="footer-inner">${copy.footer}</div></footer>
    <nav class="mobile-bottom-nav" aria-label="Mobile navigation">
      ${bottomPages.map((page) => `<button class="bottom-link ${page === activePage ? "active" : ""}" type="button" data-goto="${page}">${copy.nav[page]}</button>`).join("")}
    </nav>
  `;
  bindEvents();
  renderCharts();
}

function renderPage(page) {
  const renderers = {
    home: renderHome,
    about: renderAbout,
    services: renderServices,
    booking: renderBooking,
    record: renderRecord,
    report: renderReport,
    reminder: renderReminder,
    family: renderFamily,
    cooperation: renderCooperation,
    contact: renderContact,
  };
  return renderers[page]();
}

function sectionHead(title, subtitle) {
  return `<div class="section-head"><div><p class="kicker">${t().brandSub}</p><h2>${title}</h2></div><p class="section-note">${subtitle}</p></div>`;
}

function renderHome() {
  const copy = t().home;
  return `
    <div class="hero">
      <div>
        <p class="kicker">${copy.kicker}</p>
        <h1>${copy.title}</h1>
        <p class="hero-copy">${copy.subtitle}</p>
        <div class="hero-actions">
          ${pageButton("booking", copy.actions[0])}
          ${pageButton("record", copy.actions[1], "secondary-button")}
          ${pageButton("services", copy.actions[2], "secondary-button")}
          ${pageButton("reminder", copy.actions[3], "secondary-button")}
        </div>
        <div class="summary-band">${copy.note}</div>
      </div>
      <aside class="hero-panel pulse-card">
        <div class="pulse-ring" aria-hidden="true">${icons.heart}</div>
        <div class="quick-stats">${copy.stats.map(([n, l]) => `<div class="quick-stat"><strong>${n}</strong><span>${l}</span></div>`).join("")}</div>
      </aside>
    </div>
    <section class="section">
      <div class="grid four">
        ${copy.values.map(([title, text, icon]) => `<article class="card">${htmlIcon(icon)}<h3>${title}</h3><p>${text}</p></article>`).join("")}
      </div>
    </section>
  `;
}

function renderAbout() {
  const copy = t().about;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="grid three">
        <article class="card">${htmlIcon("cross")}<h3>${copy.labels[0]}</h3><p>${copy.identity}</p></article>
        <article class="card">${htmlIcon("shield")}<h3>${copy.labels[1]}</h3><p>${copy.vision}</p></article>
        <article class="card">${htmlIcon("handshake")}<h3>${copy.labels[2]}</h3><p>${copy.mission}</p></article>
      </div>
      <div class="grid four section">
        ${copy.values.map((value) => `<article class="card">${htmlIcon("heart")}<h3>${value}</h3></article>`).join("")}
      </div>
      <div class="boundary-grid">
        <article class="card"><h3>${copy.provide}</h3><ul class="check-list">${copy.provideItems.map((item) => `<li>${item}</li>`).join("")}</ul></article>
        <article class="card"><h3>${copy.notProvide}</h3><ul class="check-list">${copy.notProvideItems.map((item) => `<li>${item}</li>`).join("")}</ul></article>
      </div>
    </section>
  `;
}

function renderServices() {
  const copy = t().services;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="grid three">
        ${packages.map((pkg) => {
          const item = localPackage(pkg);
          return `<article class="card">${htmlIcon("clipboard")}<h3>${item.name}</h3><div class="price">${pkg.price} ${pkg.sessions ? `<small>${pkg.sessions}</small>` : ""}</div><p>${item.description}</p><div class="button-row">${pageButton("booking", copy.book)}<button class="secondary-button" type="button" data-goto="contact">${copy.learn}</button></div></article>`;
        }).join("")}
      </div>
      <p class="notice section-note" style="margin-top:18px">${copy.note}</p>
    </section>
  `;
}

function renderBooking() {
  const copy = t().booking;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <form id="bookingForm" class="form-panel form-grid">
        ${field("name", copy.fields.name, "text", "required autocomplete='name'")}
        ${field("age", copy.fields.age, "number", "required min='1' max='120'")}
        ${selectField("gender", copy.fields.gender, copy.genders)}
        ${field("phone", copy.fields.phone, "tel", "required autocomplete='tel'")}
        ${selectField("language", copy.fields.language, [translations.en.langName, translations.zhCN.langName, translations.zhHK.langName])}
        ${field("date", copy.fields.date, "date", "required")}
        ${selectField("time", copy.fields.time, copy.times)}
        ${selectField("package", copy.fields.package, packages.map((pkg) => `${localPackage(pkg).name} - ${pkg.price}`))}
        <fieldset class="wide">
          <legend>${copy.fields.concerns}</legend>
          <div class="checkbox-grid">${concerns.map((item) => `<label class="check-option"><input type="checkbox" name="concerns" value="${item.en}" /><span>${item[currentLanguage]}</span></label>`).join("")}</div>
        </fieldset>
        ${field("contact", copy.fields.contact, "text", "required")}
        <label class="check-option wide"><input id="consent" type="checkbox" required /><span>${copy.fields.consent}</span></label>
        <div class="wide button-row"><button class="primary-button" type="submit">${copy.submit}</button></div>
        <div id="bookingMessage" class="form-message wide">${copy.success}</div>
      </form>
    </section>
  `;
}

function field(id, label, type, attrs = "") {
  return `<label><span>${label}</span><input id="${id}" name="${id}" type="${type}" ${attrs} /></label>`;
}

function selectField(id, label, options) {
  return `<label><span>${label}</span><select id="${id}" name="${id}">${options.map((option) => `<option value="${option}">${option}</option>`).join("")}</select></label>`;
}

function renderRecord() {
  const copy = t().record;
  const latest = getBookings().at(-1);
  const packageName = latest ? latest.package : localPackage(packages[2]).name;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="record-top">
        ${mini(copy.latest, latest?.date || mockCustomer.latestScreeningDate)}
        ${mini(copy.package, packageName)}
        ${mini(copy.follow, statusBadge("follow"))}
        ${mini(copy.review, mockCustomer.reviewStatus[currentLanguage])}
        ${mini(copy.family, mockCustomer.familyCareEnabled ? copy.connected : "-")}
      </div>
      <div class="grid three section">
        ${indicators.map((item) => `<article class="card">${htmlIcon("chart")}<h3>${translateIndicator(item.key)}</h3><span class="indicator-value">${translateIndicator(item.value)}</span>${statusBadge(item.status)}</article>`).join("")}
      </div>
    </section>
  `;
}

function mini(label, value) {
  return `<div class="mini-card"><span>${label}</span><strong>${value}</strong></div>`;
}

function statusBadge(status) {
  const labels = t().record.statuses;
  const className = status === "stable" ? "status-stable" : status === "attention" ? "status-attention" : status === "referral" ? "status-referral" : "status-follow";
  return `<span class="status-badge ${className}">${labels[status]}</span>`;
}

function renderReport() {
  const copy = t().report;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="report-layout">
        <div class="grid">
          <article class="card">${htmlIcon("clipboard")}<h3>${copy.summary}</h3><p>${copy.text}</p></article>
          <article class="card"><h3>${copy.lifestyle}</h3><ul class="check-list">${copy.lifestyleItems.map((item) => `<li>${item}</li>`).join("")}</ul></article>
          <article class="card"><h3>${copy.review}</h3><p>${mockCustomer.reviewStatus[currentLanguage]}</p></article>
          <article class="card"><h3>${copy.tcm}</h3><p>${copy.lifestyleItems.join(" / ")}</p></article>
          <article class="card"><h3>${copy.next}</h3><p>${mockCustomer.followUpDate}</p></article>
        </div>
        <div class="grid">
          <article class="chart-panel"><h3>${copy.risk}</h3><div class="bar-chart">${indicators.slice(0, 4).map((item, i) => barRow(item, 42 + i * 13)).join("")}</div></article>
          <article class="chart-panel"><h3>${translateIndicator("Lifestyle Risk")}</h3><svg id="trendChart" class="trend-chart" viewBox="0 0 420 260" role="img"></svg></article>
        </div>
      </div>
    </section>
  `;
}

function barRow(item, value) {
  return `<div class="bar-row"><strong>${translateIndicator(item.key)}</strong><div class="bar-track"><div class="bar-fill" style="width:${value}%"></div></div><span>${value}%</span></div>`;
}

function renderReminder() {
  const copy = t().reminder;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="grid three">
        ${mini(copy.next, mockCustomer.followUpDate)}
        ${mini(copy.remain, "21 / 28")}
        ${mini(copy.renewal, copy.statuses[0])}
        ${mini(copy.staff, mockCustomer.reviewStatus[currentLanguage])}
        ${mini(copy.family, copy.statuses[0])}
        ${mini(copy.missed, copy.statuses[1])}
      </div>
      <div class="button-row">
        ${copy.actions.map((action) => `<button class="primary-button" type="button">${action}</button>`).join("")}
      </div>
      <div class="timeline section">
        ${copy.statuses.map((status) => `<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${status}</strong><p class="section-note">${mockCustomer.followUpDate}</p></div></div>`).join("")}
      </div>
    </section>
  `;
}

function renderFamily() {
  const copy = t().family;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="summary-band">${copy.flow}</div>
      <div class="grid three section">
        ${[
          [copy.add, "family"],
          [copy.share, "clipboard"],
          [copy.send, "bell"],
          [copy.view, "chart"],
          [copy.alert, "shield"],
        ].map(([title, icon]) => `<article class="card">${htmlIcon(icon)}<h3>${title}</h3></article>`).join("")}
      </div>
      <form id="familyForm" class="form-panel form-grid">
        ${field("familyName", copy.name, "text", "required")}
        ${field("familyRelation", copy.relation, "text", "required")}
        ${field("familyPhone", copy.phone, "tel", "required")}
        ${selectField("familyPermission", copy.permission, copy.permissions)}
        <p class="notice wide">${copy.notice}</p>
        <div class="wide button-row"><button class="primary-button" type="submit">${copy.save}</button></div>
        <div id="familyMessage" class="form-message wide">${copy.success}</div>
      </form>
    </section>
  `;
}

function renderCooperation() {
  const copy = t().cooperation;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="grid three">
        ${copy.audience.map((item) => `<article class="card">${htmlIcon("handshake")}<h3>${item}</h3></article>`).join("")}
      </div>
      <div class="grid three section">
        ${copy.sections.map((item) => `<article class="card">${htmlIcon("shield")}<h3>${item}</h3></article>`).join("")}
      </div>
      <form id="cooperationForm" class="form-panel form-grid">
        ${field("org", copy.org, "text", "required")}
        ${field("person", copy.person, "text", "required")}
        ${field("coopPhone", copy.phone, "text", "required")}
        ${selectField("coopType", copy.type, copy.types)}
        <label class="wide"><span>${copy.message}</span><textarea id="coopMessage" name="message" rows="4"></textarea></label>
        <div class="wide button-row"><button class="primary-button" type="submit">${copy.submit}</button></div>
        <div id="cooperationMessage" class="form-message wide">${copy.success}</div>
      </form>
    </section>
  `;
}

function renderContact() {
  const copy = t().contact;
  return `
    <section class="section">
      ${sectionHead(copy.title, copy.subtitle)}
      <div class="grid two">
        <article class="card">${htmlIcon("heart")}<h3>${copy.company}</h3><ul class="check-list"><li>${copy.phone}</li><li>${copy.email}</li><li>${copy.address}</li><li>${copy.hours}</li></ul></article>
        <article class="card">${htmlIcon("calendar")}<h3>${t().nav.contact}</h3><div class="button-row">${pageButton("booking", copy.ctas[0])}${pageButton("services", copy.ctas[1], "secondary-button")}${pageButton("cooperation", copy.ctas[2], "secondary-button")}</div></article>
      </div>
    </section>
  `;
}

function getBookings() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.bookings) || "[]");
}

function saveRecord(key, data) {
  const records = JSON.parse(localStorage.getItem(key) || "[]");
  records.push({ ...data, createdAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(records));
}

function bindEvents() {
  document.querySelectorAll("[data-goto]").forEach((button) => {
    button.addEventListener("click", () => setPage(button.dataset.goto));
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      currentLanguage = button.dataset.lang;
      localStorage.setItem(STORAGE_KEYS.language, currentLanguage);
      renderShell();
    });
  });
  document.querySelectorAll("[data-font]").forEach((button) => {
    button.addEventListener("click", () => {
      fontSize = button.dataset.font;
      localStorage.setItem(STORAGE_KEYS.fontSize, fontSize);
      renderShell();
    });
  });
  const bookingForm = $("#bookingForm");
  if (bookingForm) bookingForm.addEventListener("submit", handleBookingSubmit);
  const familyForm = $("#familyForm");
  if (familyForm) familyForm.addEventListener("submit", handleFamilySubmit);
  const cooperationForm = $("#cooperationForm");
  if (cooperationForm) cooperationForm.addEventListener("submit", handleCooperationSubmit);
}

function setPage(page) {
  activePage = page;
  window.location.hash = page;
  document.querySelectorAll(".page").forEach((section) => section.classList.toggle("active", section.id === page));
  document.querySelectorAll("[data-goto]").forEach((button) => button.classList.toggle("active", button.dataset.goto === page));
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderCharts();
}

function formData(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  data.concerns = Array.from(form.querySelectorAll('input[name="concerns"]:checked')).map((input) => input.value);
  return data;
}

function handleBookingSubmit(event) {
  event.preventDefault();
  saveRecord(STORAGE_KEYS.bookings, formData(event.currentTarget));
  event.currentTarget.reset();
  $("#bookingMessage").classList.add("show");
}

function handleFamilySubmit(event) {
  event.preventDefault();
  saveRecord(STORAGE_KEYS.family, Object.fromEntries(new FormData(event.currentTarget).entries()));
  event.currentTarget.reset();
  $("#familyMessage").classList.add("show");
}

function handleCooperationSubmit(event) {
  event.preventDefault();
  saveRecord(STORAGE_KEYS.cooperation, Object.fromEntries(new FormData(event.currentTarget).entries()));
  event.currentTarget.reset();
  $("#cooperationMessage").classList.add("show");
}

function renderCharts() {
  const chart = $("#trendChart");
  if (!chart) return;
  const scores = indicators[5].scores;
  const points = scores.map((score, index) => {
    const x = 35 + index * 88;
    const y = 220 - score * 2.5;
    return `${x},${y}`;
  });
  chart.innerHTML = `
    <line x1="35" y1="220" x2="390" y2="220" stroke="#d6e4eb" stroke-width="2"/>
    <line x1="35" y1="30" x2="35" y2="220" stroke="#d6e4eb" stroke-width="2"/>
    <polyline points="${points.join(" ")}" fill="none" stroke="#0f8b8d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${points.map((point) => {
      const [x, y] = point.split(",");
      return `<circle cx="${x}" cy="${y}" r="6" fill="#075985"/>`;
    }).join("")}
    <text x="35" y="245" fill="#557084" font-size="16">1</text>
    <text x="382" y="245" fill="#557084" font-size="16">5</text>
  `;
}

window.addEventListener("hashchange", () => {
  const page = window.location.hash.replace("#", "");
  if (pages.includes(page) && page !== activePage) setPage(page);
});

renderShell();
