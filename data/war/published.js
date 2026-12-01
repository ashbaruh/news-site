/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-01T1154__yemen-202612011154.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-01T11:54:19+00:00",
   "window": {
    "from": "2026-11-30T11:54:19+00:00",
    "to": "2026-12-01T11:54:19+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612011154"
   },
   "summary": "בלחימה בתימן נרשמת הסלמה הכוללת מתקפות טילים וכטב\"מים של החות'ים לעבר שטחי סעודיה, מול תגובות צבאיות של הקואליציה בהובלת סעודיה. במקביל, מתקיימת פעילות הומניטרית מוגברת בדרום תימן על רקע משבר עקירה ותנועות פוליטיות מקומיות.",
   "fronts": [
    {
     "name": "גבול סעודיה-תימן",
     "status": "פעיל עם תקיפות טילים וחילופי אש"
    },
    {
     "name": "המרחב האווירי של סעודיה",
     "status": "פעיל עם יירוטי כטב\"מים וטילי שיוט"
    },
    {
     "name": "מפרץ עדן והים האדום",
     "status": "פעיל עם אירועים ימיים וסיכוני ניווט"
    },
    {
     "name": "דרום תימן",
     "status": "פעיל עם התארגנויות פוליטיות ופעילות סיוע הומניטרי"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12011154-01",
     "title": "מתקפת טילים של החות'ים בסעודיה",
     "summary": "מתקפת טילים של החות'ים הרגה עשרות חיילים תימנים ופצעה אחרים באזור גבול סעודיה",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T09:30:39+00:00",
     "last_update_at": "2026-12-01T11:16:38+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק ומצב החיילים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthi-missile-attack-kills-60-yemeni-soldiers-saudi-arabia",
       "published_at": "2026-12-01T11:16:38+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/houthi-strike-kills-60-yemeni-soldiers-across-saudi-border-yemeni-military",
       "published_at": "2026-12-01T09:30:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12011154-02",
     "title": "יירוט טילים וכטב\"מים על ידי הקואליציה בהובלת סעודיה",
     "summary": "הקואליציה בהובלת סעודיה הודיעה על יירוט והשמדת טילי שיוט וכטב\"מים שהוצתו לעבר אזור ריאד והמחוז המזרחי",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T03:48:01+00:00",
     "last_update_at": "2026-12-01T07:51:13+00:00",
     "what_is_not_verified": "היתס הנזק המדויק בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_990e8c013bb88608",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-686",
       "published_at": "2026-12-01T07:51:13+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_df2937e94fa4396a",
       "url": "https://www.sabanew.net/viewstory/156820",
       "published_at": "2026-12-01T05:01:21+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_8996e013d5ae6fb1",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-houthi-missiles-drones",
       "published_at": "2026-12-01T03:48:01+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12011154-03",
     "title": "תקיפת מתקן גז בדרום סעודיה",
     "summary": "שריפה פרצה במתקן גז בדרום סעודיה בעקבות פגיעת כלי טיס בלתי מאויש ששוגר מתימן",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T15:29:36+00:00",
     "last_update_at": "2026-11-30T19:42:57+00:00",
     "what_is_not_verified": "נסיבות פגיעת הכטב\"ם המדויקות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_d84c109dde7a82a5",
       "url": "https://www.sabanew.net/viewstory/156817",
       "published_at": "2026-11-30T19:42:57+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_4f93b5c4707d8816",
       "url": "https://www.newarab.com/news/houthi-says-proposal-sent-oman-intl-force-enter-gaza",
       "published_at": "2026-11-30T15:29:36+00:00"
      }
     ],
     "places": [
      {
       "name": "ח'מיס מושייט, סעודיה",
       "lat": 18.3,
       "lon": 42.7333
      }
     ]
    },
    {
     "id": "YEMEN-12011154-04",
     "title": "השתלטות פיראטים על אוניית מכולות במפרץ עדן",
     "summary": "פיראטים חמושים עלו על אוניית מכולות והשתלטו עליה בקצרה לפני שהצוות השיב את השליטה",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T18:25:51+00:00",
     "last_update_at": "2026-11-30T18:25:51+00:00",
     "what_is_not_verified": "זהות הפיראטים ושיוכם הארגוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/pirates-abandon-containership-in-gulf-of-aden-all-crew-safe/",
       "published_at": "2026-11-30T18:25:51+00:00"
      }
     ],
     "places": [
      {
       "name": "מפרץ עדן",
       "lat": 12.6147,
       "lon": 47.5063
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים המדויק בתקיפת החות'ים באל-תווילה",
    "השימוש של סעודיה בכטב\"מים אוקראיניים",
    "זהותם של הפיראטים במפרץ עדן"
   ],
   "map": {
    "confidence": "low",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3109,
     "unit": "ILS",
     "change_pct": 0.05,
     "source_id": "src_ecb",
     "as_of": "2026-11-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "קידום יוזמת שלום מול סעודיה דרך עומאן"
     ],
     "inferred": [
      "פגיעה בתשתיות אזרחיות וצבאיות בסעודיה",
      "הרחבת השפעה אזורית בתימן ובים האדום"
     ],
     "forecast": [
      "המשך שיגור טילים וכטב\"מים לעבר יעדים בסעודיה"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה",
     "declared": [
      "מתן מענה תקיף לניסיונות פגיעה באזרחים ובתשתיות"
     ],
     "inferred": [
      "בלימת האיומים האוויריים והקרקעיים מצד החות'ים",
      "הגנה על מרכז כלכלי ואזורי האנרגיה בסעודיה"
     ],
     "forecast": [
      "המשך פעולות היירוט והתקיפה נגד יכולות החות'ים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/houthi-strike-kills-60-yemeni-soldiers-across-saudi-border-yemeni-military",
     "accessed_at": "2026-12-01T11:54:19+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/pirates-abandon-containership-in-gulf-of-aden-all-crew-safe/",
     "accessed_at": "2026-12-01T11:54:19+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-houthi-missiles-drones",
     "accessed_at": "2026-12-01T11:54:19+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthi-says-proposal-sent-oman-intl-force-enter-gaza",
     "accessed_at": "2026-12-01T11:54:19+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156817",
     "accessed_at": "2026-12-01T11:54:19+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-30T23:45:59+00:00",
  "changes": {
   "YEMEN-12011154-01": {
    "kind": "new"
   },
   "YEMEN-12011154-02": {
    "kind": "possible",
    "prev": "חילופי תקיפות הדדיות בין החות'ים לקואליציה הסעודית",
    "score": 0.633
   },
   "YEMEN-12011154-03": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "תקיפת מתקן גז בחמיש משיט",
    "score": 1.0
   },
   "YEMEN-12011154-04": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "השתלטות חמושים על אוניית מכולות במפרץ עדן",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-01T1140__iran-202612011140.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-01T11:40:29+00:00",
   "window": {
    "from": "2026-11-30T11:40:29+00:00",
    "to": "2026-12-01T11:40:29+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612011140"
   },
   "summary": "הזירה מתאפיינת במתיחות רבה סביב נתיבי השיט במיצר הורמוז, שם דווח על פגיעת מוקשים במכליות נפט, לצד עימות כלכלי מחמיר הכולל החמרת סנקציות אמריקאיות וקריסת מוסדות פיננסיים איראניים באירופה. במקביל, בצד המדיני-פוליטי נרשמים מגעים בין הממשל האמריקאי לבין הנהגה חלופית פוטנציאלית בישראל, לצד חילופי איומים בלתי פוסקים בין טהרן לוושינגטון.",
   "fronts": [
    {
     "name": "חזית המפרץ ומיצר הורמוז",
     "status": "פעיל ומתוח"
    },
    {
     "name": "החזית הכלכלית והסנקציות",
     "status": "הסלמה ולחץ מרבי"
    },
    {
     "name": "החזית המדינית ישראל-ארה\"ב",
     "status": "דיאלוג אסטרטגי וחילופי שלטון אפשריים בישראל"
    }
   ],
   "events": [
    {
     "id": "IRAN-12011140-01",
     "title": "פיצוץ מכליות נפט במיצר הורמוז",
     "summary": "משמרות המהפכה של איראן דיווחו כי שתי מכליות נפט חסרות אישור נפגעו ממוקשים ימיים והתפוצצו סמוך לעומאן.",
     "axis": "איראן מול ארה\"ב והמפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T07:36:07+00:00",
     "last_update_at": "2026-12-01T08:53:48+00:00",
     "what_is_not_verified": "האם המכליות אכן נפגעו ממוקשים ופרטים מדויקים על נסיבות האירוע",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_a717f3f9e0903288",
       "url": "https://en.irna.ir/news/86337524/Two-more-offending-oil-tankers-explode-in-Strait-of-Hormuz",
       "published_at": "2026-12-01T08:53:48+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_a717f3f9e0903288",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-686",
       "published_at": "2026-12-01T07:51:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_a717f3f9e0903288",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-navy-says-two-tankers-hit-naval-mines-coast-omans-musandam",
       "published_at": "2026-12-01T07:36:07+00:00"
      }
     ],
     "places": [
      {
       "name": "נמל ח'סאב, עומאן",
       "lat": 26.2043,
       "lon": 56.2537
      }
     ]
    },
    {
     "id": "IRAN-12011140-02",
     "title": "שיחת טלפון בין נשיא ארה\"ב ליו\"ר מפלגת ישר",
     "summary": "נשיא ארצות הברית דונלד טראמפ קיים שיחה עם יו\"ר מפלגת ישר גדי איזנקוט, שבה נדונו האיום האיראני וסוגיות אסטרטגיות נוספות.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T06:01:11+00:00",
     "last_update_at": "2026-12-01T07:51:13+00:00",
     "what_is_not_verified": "תוכנה המלא של השיחה מעבר לדיווחים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-686",
       "published_at": "2026-12-01T07:51:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-holds-first-official-phone-call-israels-eisenkot",
       "published_at": "2026-12-01T06:54:57+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israels-eisenkot-speaks-trump-coalition-talks-gain-steam",
       "published_at": "2026-12-01T06:46:37+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sjw11fyh1ml",
       "published_at": "2026-12-01T06:01:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12011140-03",
     "title": "הכרזה איראנית על היערכות לפריצת הסגר הימי",
     "summary": "מזכיר המועצה העליונה לביטחון לאומי של איראן הצהיר כי המדינה מוכנת לשבור את הסגר הימי האמריקני.",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T23:44:50+00:00",
     "last_update_at": "2026-12-01T10:21:04+00:00",
     "what_is_not_verified": "יכולתה המעשית של איראן ליישם את האיום",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_38de4d61eb5023ad",
       "url": "https://en.irna.ir/photo/86337674/Security-chief-Iran-preparing-to-break-US-naval-blockade",
       "published_at": "2026-12-01T10:21:04+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_38de4d61eb5023ad",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-686",
       "published_at": "2026-12-01T07:51:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_38de4d61eb5023ad",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-prepared-break-us-blockade-says-top-security-official",
       "published_at": "2026-11-30T23:44:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12011140-04",
     "title": "קריסת סניף בנק איראני בבריטניה עקב סנקציות",
     "summary": "שר האוצר האמריקאי הודיע על קריסת הזרוע הבריטית של בנק ספה האיראני בעקבות יישום סנקציות של האו\"ם ובריטניה.",
     "axis": "איראן מול ארה\"ב והמערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T06:24:01+00:00",
     "last_update_at": "2026-12-01T07:51:13+00:00",
     "what_is_not_verified": "ההשפעה המדויקת לטווח ארוך על המערכת הפיננסית האיראנית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-686",
       "published_at": "2026-12-01T07:51:13+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134514",
       "published_at": "2026-12-01T06:24:01+00:00"
      }
     ],
     "places": [
      {
       "name": "לונדון, בריטניה",
       "lat": 51.5074,
       "lon": -0.1278
      }
     ]
    },
    {
     "id": "IRAN-12011140-05",
     "title": "עימות דיפלומטי סביב ציוד סטארלינק שנתפס באיראן",
     "summary": "דובר משרד החוץ של איראן טען כי ציוד התקשורת של סטארלינק שנתפס על ידי הרשויות הפך ל\"שלל חוקי\".",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T04:55:06+00:00",
     "last_update_at": "2026-12-01T04:55:06+00:00",
     "what_is_not_verified": "האם הציוד שימש בפועל את הכוחות האיראניים לפעולות צבאיות כפי שדווח בתקשורת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/watch-iran-calls-seized-starlink-equipment-lawful-spoils",
       "published_at": "2026-12-01T04:55:06+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "הדיווח לפיו ראש הממשלה נתניהו דחף לתקיפה בלעדית באיראן השבוע ובלם אותה הנשיא טראמפ (לשכת רה\"מ הכחישה כפייק ניוז)",
    "הטענה לפיה איראן השתמשה בציוד סטארלינק לצורך תקיפות נגד כוחות אמריקאיים (נדחה על ידי הפנטגון וספייס אקס)"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3109,
     "unit": "ILS",
     "change_pct": 0.05,
     "source_id": "src_ecb",
     "as_of": "2026-11-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת הסגר הימי האמריקני",
      "הגנה על המדינה ודחיית לחצים חיצוניים"
     ],
     "inferred": [
      "פגיעה באינטרסים אמריקאיים וכלכליים באזור במקרה של חידוש הלחימה",
      "התמודדות עם קריסת המטבע והכלכלה באמצעות רטוריקה תקיפה"
     ],
     "forecast": [
      "המשך שיבוש תנועת ספינות המזוהות עם ארה\"ב ובנות בריתה במפרץ",
      "הגברת ההתרסה נגד צעדי אכיפה כלכליים ומערביים"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "הפעלת לחץ מרבי באמצעות סנקציות כלכליות על איראן",
      "מניעת הסלמה אזורית רחבה בעת הזו"
     ],
     "inferred": [
      "החלשת יכולת המימון של מנגנוני הביטחון האיראניים",
      "תיאום מהלכים מול הדרג הפוליטי העתידי בישראל"
     ],
     "forecast": [
      "המשך אכיפת סנקציות וסגירת נכסים איראניים באירופה ובעולם",
      "ריסון יוזמות תקיפה חד-צדדיות מצד ישראל כל עוד אין ממשלה יציבה"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "בחינת תרחישי קיצון רב-זירתית ברציפות תפקודית",
      "חיזוק השותפות האסטרטגית עם ארצות הברית"
     ],
     "inferred": [
      "התלבטות פנימית עמוקה סביב עיתוי פעולה צבאית באיראן מול עמדת הממשל האמריקאי",
      "היערכות פוליטית לשינוי שלטוני אפשרי"
     ],
     "forecast": [
      "המשך היערכות העורף והתשתיות לתרחישי עימות עם איראן ושלוחותיה",
      "ניהול מגעים מדיניים הדוקים עם הבית הלבן לקראת גיבוש ממשלה חדשה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israels-eisenkot-speaks-trump-coalition-talks-gain-steam",
     "accessed_at": "2026-12-01T11:40:29+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/photo/86337674/Security-chief-Iran-preparing-to-break-US-naval-blockade",
     "accessed_at": "2026-12-01T11:40:29+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/watch-iran-calls-seized-starlink-equipment-lawful-spoils",
     "accessed_at": "2026-12-01T11:40:29+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134514",
     "accessed_at": "2026-12-01T11:40:29+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/sjw11fyh1ml",
     "accessed_at": "2026-12-01T11:40:29+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-30T00:40:38+00:00",
  "changes": {
   "IRAN-12011140-01": {
    "kind": "possible",
    "prev": "פגיעת מוקשים ימיים במכליות נפט במצרי הורמוז",
    "score": 0.467
   },
   "IRAN-12011140-02": {
    "kind": "new"
   },
   "IRAN-12011140-03": {
    "kind": "new"
   },
   "IRAN-12011140-04": {
    "kind": "possible",
    "prev": "קריסת שער המטבע האיראני לשפל היסטורי",
    "score": 0.467
   },
   "IRAN-12011140-05": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-01T1153__ukraine-202612011153.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-01T11:53:02+00:00",
   "window": {
    "from": "2026-11-30T11:53:02+00:00",
    "to": "2026-12-01T11:53:02+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612011153"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת במלוא העוצמה עם תקיפות אוויריות נרחבות של רוסיה על תשתיות ומטרות בקייב, צ'רקאסי וחרקוב, לצד תגובות אוקראיניות הכוללות תקיפות עומק על מפעלי צבא ושדות תעופה בתוך שטחי רוסיה. במקביל, נרשמת החמרה בסנקציות ובצעדים הדיפלומטיים, הכוללים את סגירת הגבול היבשתי של אסטוניה מול רוסיה ודיונים בינלאומיים מתמשכים על ערבויות ביטחוניות לאחר המלחמה.",
   "fronts": [
    {
     "name": "חזית המזרח והצפון-מזרח (חרקוב, איזיום)",
     "status": "פעיל"
    },
    {
     "name": "תקיפות עומק ואוויר (קייב, צ'רקאסי, מתקנים ברוסיה)",
     "status": "פעיל מאוד"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12011153-01",
     "title": "תקיפת כוחות אוקראיניים על מפעל מורוזוב ושדה התעופה חוטילוובו",
     "summary": "הכוחות האוקראיניים תקפו את מפעל מורוזוב במחוז לנינגרד ואת שדה התעופה חוטילוובו במחוז טבר שבאזור רוסיה.",
     "axis": "התקפות אוקראיניות בתוך רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T10:38:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T10:38:00+00:00",
     "last_update_at": "2026-12-01T11:36:00+00:00",
     "what_is_not_verified": "היקף הנזק המלא מעבר לדיווחים הראשוניים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_c439198be1cea3f6",
       "url": "https://www.ukrinform.net/rubric-ato/4190432-ukrainian-forces-strike-russian-factory-producing-iskander-warheads-and-mig31-fighter-jet.html",
       "published_at": "2026-12-01T11:36:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_b5e9761d9b6cb48f",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/01/8065489/",
       "published_at": "2026-12-01T10:38:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12011153-02",
     "title": "מתקפת טילים ורחפנים רוסית על קייב",
     "summary": "מתקפה רוסית משולבת שכללה טילים וכטב\"מים פגעה במספר מוקדים בקייב, גרמה להרוגים ופצועים ולנזק ברכוש, וגרמה לסגירת גשרי העיר זמנית.",
     "axis": "תקיפות אוויריות בתוך אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T09:52:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T09:52:00+00:00",
     "last_update_at": "2026-12-01T11:28:41+00:00",
     "what_is_not_verified": "מספר נפגעים מדויק לחלוטין בכל שאר הכתובות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_51b8b3c3067b6330",
       "url": "https://t.me/alexmehacarmel/50064",
       "published_at": "2026-12-01T11:28:41+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_51b8b3c3067b6330",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/01/8065481/",
       "published_at": "2026-12-01T11:28:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_51b8b3c3067b6330",
       "url": "https://www.theguardian.com/world/2026/dec/01/russia-launches-mass-missile-and-drone-strikes-on-ukraine",
       "published_at": "2026-12-01T11:02:42+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_79faa7aa5741b191",
       "url": "https://www.ukrinform.net/rubric-ato/4190397-russian-attack-damages-educational-facility-and-apartment-building-in-kyivs-obolon-district-injures-one.html",
       "published_at": "2026-12-01T10:06:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_166b59e8d8d8f50c",
       "url": "https://www.ukrinform.net/rubric-ato/4190388-nine-injured-in-russian-attacks-on-kyiv.html",
       "published_at": "2026-12-01T09:52:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12011153-03",
     "title": "תקיפת כוחות רוסיים בצ'רקאסי",
     "summary": "הכוחות הרוסיים תקפו את מחוז צ'רקאסי, ופגעו באחד המעברים על הגשר בעיר, מה שהביא להשעיית התנועה על הסכר.",
     "axis": "תקיפות אוויריות בתוך אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T11:17:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T11:17:00+00:00",
     "last_update_at": "2026-12-01T11:17:00+00:00",
     "what_is_not_verified": "היקף הנזק המדויק לגשר והזמן הנדרש לתיקונו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_145007cc6439c720",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/01/8065494/",
       "published_at": "2026-12-01T11:17:00+00:00"
      }
     ],
     "places": [
      {
       "name": "צ'רקאסי, אוקראינה",
       "lat": 49.4447,
       "lon": 32.0588
      }
     ]
    },
    {
     "id": "UKRAINE-12011153-04",
     "title": "תקיפת פצצות דואה רוסיות באיזיום",
     "summary": "הצבא הרוסי ביצע תקיפה אווירית על העיר איזיום שבמחוז חרקוב, וכתוצאה מכך נפצעו שלושה בני אדם ונפגעו בתים פרטיים.",
     "axis": "חזית המזרח",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T11:05:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T11:05:00+00:00",
     "last_update_at": "2026-12-01T11:05:00+00:00",
     "what_is_not_verified": "לא מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_2cda3b3f5fdf3854",
       "url": "https://www.ukrinform.net/rubric-ato/4190406-russian-guided-bombs-strike-izium-injuring-three-people.html",
       "published_at": "2026-12-01T11:05:00+00:00"
      }
     ],
     "places": [
      {
       "name": "איזיום, אוקראינה",
       "lat": 49.1913,
       "lon": 37.2784
      }
     ]
    },
    {
     "id": "UKRAINE-12011153-05",
     "title": "תקיפת כוחות רוסיים בחרקוב",
     "summary": "הצבא הרוסי שיגר תקיפה כפולה במחוז נמישליאנסקי בחרקוב, ויש דיווחים על נפגעים.",
     "axis": "חזית המזרח",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T10:38:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T10:38:00+00:00",
     "last_update_at": "2026-12-01T10:38:00+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_01b8ca5dd9d509d0",
       "url": "https://www.ukrinform.net/rubric-ato/4190403-russian-forces-strike-kharkiv-again-casualties-reported.html",
       "published_at": "2026-12-01T10:38:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-12011153-06",
     "title": "סגירת גבול יבשתי בין אסטוניה לרוסיה",
     "summary": "אסטוניה סגרה את מעבר הגבול היבשתי עם רוסיה לתקופה של שישה חודשים.",
     "axis": "הזירה הדיפלומטית והגבולות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T11:38:24+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T11:38:24+00:00",
     "last_update_at": "2026-12-01T11:38:24+00:00",
     "what_is_not_verified": "לא מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/01/estonia-border-russia-ukraine-war-europe-latest-news-updates",
       "published_at": "2026-12-01T11:38:24+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "נתוני האבדות המדויקים של רוסיה ואוקראינה כפי שדווחו ממקורות זרים או צבאיים",
    "היקף הנזק המלא במפעלי הייצור שהותקפו ברוסיה",
    "פרטים מדויקים על תנאי ההסכמים סביב ערבויות ביטחוניות עתידיות"
   ],
   "map": {
    "confidence": "high",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "אירו/דולר",
     "value": 1.0894,
     "unit": "USD",
     "change_pct": -0.57,
     "source_id": "src_ecb",
     "as_of": "2026-11-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "הטלת צעדים פוליטיים ודיפלומטיים נגד אסטוניה עקב סגירת הגבול",
      "המשך פעילות צבאית באזורי החזית"
     ],
     "inferred": [
      "שחיקת התשתיות והכלכלה האוקראינית באמצעות תקיפות אוויריות בלתי פוסקות",
      "שיבוש יכולת הייצור הצבאי של אוקראינה והרס מרכזי תחבורה"
     ],
     "forecast": [
      "המשך מתקפות אוויריות משולבות על ערים ומתקנים קריטיים באוקראינה",
      "תגובות דיפלומטיות חריפות נגד מדינות אירופאיות המדדקות את גבולותיהן"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "דרישה לערבויות ביטחוניות חזקות דמויות סעיף 5 של נאט\"ו",
      "הגנה על קווי החזית ודחיקת הכוחות הרוסים באזורים מסוימים"
     ],
     "inferred": [
      "העברת המלחמה לשטחי רוסיה באמצעות פגיעה במפעלים צבאיים ותשתיות אסטרטגיות",
      "הגדלת התמיכה הכלכלית והביטחונית מצד בעלות ברית מערביות"
     ],
     "forecast": [
      "המשך ניסיונות תקיפה של מתקני ייצור אמצעי לחימה בתוך רוסיה",
      "הגברת הלחץ לקבלת סיוע נוסף והקמת מנגנוני הגנה כלכליים וצבאיים חדשים עם המערב"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/live/2026/dec/01/estonia-border-russia-ukraine-war-europe-latest-news-updates",
     "accessed_at": "2026-12-01T11:53:02+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/01/8065494/",
     "accessed_at": "2026-12-01T11:53:02+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50064",
     "accessed_at": "2026-12-01T11:53:02+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4190403-russian-forces-strike-kharkiv-again-casualties-reported.html",
     "accessed_at": "2026-12-01T11:53:02+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T18:51:15+00:00",
  "changes": {
   "UKRAINE-12011153-01": {
    "kind": "new"
   },
   "UKRAINE-12011153-02": {
    "kind": "new"
   },
   "UKRAINE-12011153-03": {
    "kind": "new"
   },
   "UKRAINE-12011153-04": {
    "kind": "new"
   },
   "UKRAINE-12011153-05": {
    "kind": "possible",
    "prev": "תקיפות והפגזות רוסיות על מחוז חרקוב",
    "score": 0.633
   },
   "UKRAINE-12011153-06": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-01T1200__north-202612011200.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-01T12:00:46+00:00",
   "window": {
    "from": "2026-11-30T12:00:46+00:00",
    "to": "2026-12-01T12:00:46+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612011200"
   },
   "summary": "הגזרה הצפונית מתאפיינת בלחימה וחיכוך מתמשכים בין ישראל לחיזבאללה בלבנון, לצד לחץ בינלאומי גובר בדמות דוח או\"ם המאשים את ישראל בפשעי מלחמה. בתוך לבנון מעמיקים העימותים הפוליטיים והביטחוניים סביב צעדי הממשלה נגד חיזבאללה, כולל מעצר חשודים בצפון לבנון ובדיקות משפטיות וצבאיות. בסוריה נמשכים תהליכי ייצוב משטריים ומשפטיים לצד מעצרי דמויות מהמשטר הקודם.",
   "fronts": [
    {
     "name": "חזית לבנון-ישראל",
     "status": "פעילה (תקיפות, הרס, עימותים צבאיים ודיפלומטיים)"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "מתוחה (עימות בין ממשלת לבנון וחיזבאללה סביב ריבונות ואכיפת חוק)"
    },
    {
     "name": "חזית סוריה",
     "status": "התייצבות שלטונית מלווה בצעדי אכיפה פנימיים ומעצרי בכירים לשעבר"
    }
   ],
   "events": [
    {
     "id": "NORTH-12011200-01",
     "title": "דוח האו\"ם המאשים את ישראל בפשעי מלחמה בלבנון",
     "summary": "נציבות זכויות האדם של האו\"ם פרסמה דוח הקובע שיש יש ראיות לכך שביצעה פשעים נגד האנושות ופשעי מלחמה בלבנון, כולל עקירה כפויה והריגת אזרחים ותקיפות כטב\"מים.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T06:24:58+00:00",
     "last_update_at": "2026-12-01T11:33:37+00:00",
     "what_is_not_verified": "טענות האו\"ם בדבר פשעי מלחמה ומדיניות שיטתית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.theguardian.com/world/2026/dec/01/israel-crimes-against-humanity-lebanon-hezbollah-un-report-human-rights",
       "published_at": "2026-12-01T11:33:37+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.al-monitor.com/originals/2026/12/un-slams-likely-israeli-war-crimes-lebanon",
       "published_at": "2026-12-01T11:30:25+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.france24.com/en/middle-east/20261201-un-report-slams-likely-israeli-crimes-against-humanity-lebanon-hezbollah",
       "published_at": "2026-12-01T09:54:48+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.al-monitor.com/originals/2026/12/israel-committed-war-crimes-murder-and-forcible-transfer-lebanon-un-investigation",
       "published_at": "2026-12-01T09:46:39+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.ynet.co.il/news/article/bjfk0whyxg",
       "published_at": "2026-12-01T09:41:03+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.aa.com.tr/en/middle-east/un-report-finds-reasonable-grounds-to-believe-israel-committed-war-crimes-in-lebanon-since-march-2026/4143771",
       "published_at": "2026-12-01T09:39:26+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.maariv.co.il/breaking-news/article-1394143",
       "published_at": "2026-12-01T09:17:31+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.aljazeera.com/news/2026/12/1/un-says-israel-may-have-committed-war-crimes-in-lebanon-since-march-2026?traffic_source=rss",
       "published_at": "2026-12-01T09:17:30+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21970667",
       "published_at": "2026-12-01T09:09:09+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/970446/un-investigaton-finds-israel-committed-war-crimes-including-killings-a/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970446",
       "published_at": "2026-12-01T06:24:58+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12011200-02",
     "title": "מעצר הגנרל הסורי לשעבר בסוריה ובלבנון",
     "summary": "הבכיר הסורי לשעבר בסוריה ויועץ אסד, באסם אל-חאסן, נעצר בלבנון לבקשת צרפת עקב חשד למעורבות במתקפות נשק כימי.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T16:21:51+00:00",
     "last_update_at": "2026-12-01T11:28:32+00:00",
     "what_is_not_verified": "האם יוסגר בפועל לצרפת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/1/who-is-bassam-al-hassan-the-syrian-general-arrested-in-lebanon?traffic_source=rss",
       "published_at": "2026-12-01T11:28:32+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/1/30-11-reported-bassam-al-hassan-arrested-lebanon?traffic_source=rss",
       "published_at": "2026-12-01T04:51:49+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmly74nvjglzo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-11-30T19:37:09+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-arrests-former-assad-aide-over-2013-chemical-attack",
       "published_at": "2026-11-30T16:21:51+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12011200-03",
     "title": "ישיבת ממשלת לבנון והיערכות צבא לבנון סביב החלטות נגד חיזבאללה",
     "summary": "ממשלת לבנון מתכנסת לדון בהעברת תיק חומרי נפץ למועצת המשפט, וחיזבאללה קורא להפגנות מחאה בעוד צבא לבנון נערך בביירות.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T15:03:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T15:03:00+00:00",
     "last_update_at": "2026-12-01T11:17:01+00:00",
     "what_is_not_verified": "טיב ההחלטות הסופיות ותגובת חיזבאללה בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134538",
       "published_at": "2026-12-01T11:17:01+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/157597/",
       "published_at": "2026-12-01T11:08:44+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/970343/lebanons-cabinet-faces-mounting-pressure-to-refer-dahr-al-baydar-explo/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970343",
       "published_at": "2026-11-30T15:03:00+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "בעבּדא, לבנון",
       "lat": 33.8336,
       "lon": 35.5446
      }
     ]
    },
    {
     "id": "NORTH-12011200-04",
     "title": "משפט חיילים סורים על הריגת פרמדיק",
     "summary": "בית משפט צבאי בסוריה גזר שני שנות מאסר על שני חיילים שהורשעו בהריגת איש רפואה מתנדב בבית חולים.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T10:28:44+00:00",
     "last_update_at": "2026-12-01T10:28:44+00:00",
     "what_is_not_verified": "טענות הגנה על מצב של זעם עז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_sana",
       "url": "https://www.newarab.com/news/syria-jails-soldiers-2-years-over-volunteer-medics-killing",
       "published_at": "2026-12-01T10:28:44+00:00"
      }
     ],
     "places": [
      {
       "name": "סווידא, סוריה",
       "lat": 32.7094,
       "lon": 36.5687
      }
     ]
    },
    {
     "id": "NORTH-12011200-05",
     "title": "תקיפות והרס בדרום לבנון",
     "summary": "כוחות ישראליים מבצעים פעולות הריסה ומדווח על ירי ארטילרי לעבר ואדי זבקין ופאתי אל-קוסייר בדרום לבנון, לצד תקיפת רחפן בכפר עיטה אל-ג'אבל.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T13:22:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T13:22:33+00:00",
     "last_update_at": "2026-12-01T10:23:52+00:00",
     "what_is_not_verified": "היקף הנזק המלא והנפגעים בכל אירוע תקיפה ספציפי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_correspondent",
       "url": "https://english.almanar.com.lb/article/157557/",
       "published_at": "2026-12-01T10:23:52+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_correspondent",
       "url": "https://english.almanar.com.lb/article/157527/",
       "published_at": "2026-12-01T09:44:54+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_al_manar_correspondent",
       "url": "https://t.me/alexmehacarmel/50042",
       "published_at": "2026-11-30T13:22:33+00:00"
      }
     ],
     "places": [
      {
       "name": "זבקין, לבנון",
       "lat": 33.1644,
       "lon": 35.2665
      },
      {
       "name": "עיטה אל-שעב, לבנון",
       "lat": 33.0991,
       "lon": 35.3408
      }
     ]
    },
    {
     "id": "NORTH-12011200-06",
     "title": "מעצר חשודים בצפון לבנון בחשד להשתייכות לתא צבאי של חיזבאללה",
     "summary": "כוחות הביטחון הפנים של לבנון עצרו חמישה גברים באזור בין בתרון ובשרי בצפון לבנון, והוציאו צווי מעצר לשלושה פעילי חיזבאללה נוספים.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-10T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T10:23:02+00:00",
     "last_update_at": "2026-12-01T10:23:02+00:00",
     "what_is_not_verified": "הקשר המדויק ומלוא היקף הפעילות של התא החשוד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_alma",
       "source_root_id": "or_internal_security_forces",
       "url": "https://israel-alma.org/the-arrest-of-five-suspects-in-northern-lebanon-a-suspected-hezbollah-military-cell-and-another-test-of-the-lebanese-states-sovereignty/",
       "published_at": "2026-12-01T10:23:02+00:00"
      }
     ],
     "places": [
      {
       "name": "בתרון, לבנון",
       "lat": 34.2549,
       "lon": 35.6589
      },
      {
       "name": "בּשרי, לבנון",
       "lat": 34.2507,
       "lon": 36.01
      }
     ]
    }
   ],
   "not_verified": [
    "טענות האו\"ם המפורטות בדוח בדבר כוונות שיטתיות של ישראל לפשעי מלחמה",
    "היקף התכנון המדויק של התא הצבאי של חיזבאללה בצפון לבנון",
    "פרטי ההחלטות הסודיות של ממשלת לבנון בעניין צעדים נגד חיזבאללה"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3109,
     "unit": "ILS",
     "change_pct": 0.05,
     "source_id": "src_ecb",
     "as_of": "2026-11-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [],
     "inferred": [
      "פגיעה בתשתיות הצבאיות של חיזבאללה",
      "הרחקת כוחות חיזבאללה מהגבול",
      "מניעת התחמשות והתבססות מחדש בדרום לבנון"
     ],
     "forecast": [
      "המשך התקיפות הנקודתיות והנוכחות הצבאית בדרום לבנון",
      "התמודדות עם לחץ דיפלומטי ובינלאומי הולך וגובר מצד גופי האו\"ם"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך 'ההתנגדות' והגנה על לבנון מפני תוקפנות ישראלית",
      "דחיית צעדים משפטיים ומדיניים של רשויות לבנון נגד פעיליה"
     ],
     "inferred": [
      "שימור יכולות לוגיסטיות וצבאיות גם באזורים צפוניים של לבנון",
      "בלימת הניסיונות של ממשלת לבנון להפעיל עליה מרות משפטית"
     ],
     "forecast": [
      "הגברת המחאות הציבוריות ולחץ פוליטי בתוך לבנון נגד החלטות הממשלה",
      "המשך עימות מוגבל מול צה\"ל בגבול הצפון"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "שמירה על החוק והסדר ואכיפת ריבונות המדינה"
     ],
     "inferred": [
      "ניסיון לאזן בין לחץ בינלאומי וגורמים פנימיים לבין החשש מתגובה אלימה של חיזבאללה",
      "הגבלת פעילות חמושה עצמאית מחוץ למסגרת המדינה"
     ],
     "forecast": [
      "התמודדות עם משברים פוליטיים ואיומי מחאה אלימים מצד חיזבאללה ותומכיו"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/1/30-11-reported-bassam-al-hassan-arrested-lebanon?traffic_source=rss",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/the-arrest-of-five-suspects-in-northern-lebanon-a-suspected-hezbollah-military-cell-and-another-test-of-the-lebanese-states-sovereignty/",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/157527/",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israel-committed-war-crimes-murder-and-forcible-transfer-lebanon-un-investigation",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/un-report-finds-reasonable-grounds-to-believe-israel-committed-war-crimes-in-lebanon-since-march-2026/4143771",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmly74nvjglzo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261201-un-report-slams-likely-israeli-crimes-against-humanity-lebanon-hezbollah",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/01/israel-crimes-against-humanity-lebanon-hezbollah-un-report-human-rights",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21970667",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/970343/lebanons-cabinet-faces-mounting-pressure-to-refer-dahr-al-baydar-explo/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970343",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1394143",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-jails-soldiers-2-years-over-volunteer-medics-killing",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134538",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50042",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bjfk0whyxg",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-30T23:48:52+00:00",
  "changes": {
   "NORTH-12011200-01": {
    "kind": "new"
   },
   "NORTH-12011200-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מעצר בסאם אל-חסן בביירות",
    "score": 1.0
   },
   "NORTH-12011200-03": {
    "kind": "new"
   },
   "NORTH-12011200-04": {
    "kind": "new"
   },
   "NORTH-12011200-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות צה\"ל בדרום לבנון",
    "score": 1.0
   },
   "NORTH-12011200-06": {
    "kind": "new"
   }
  }
 }
};
