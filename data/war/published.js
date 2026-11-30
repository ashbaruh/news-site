/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-11-30T2345__yemen-202611302345.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-11-30T23:45:59+00:00",
   "window": {
    "from": "2026-11-29T23:45:59+00:00",
    "to": "2026-11-30T23:45:59+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202611302345"
   },
   "summary": "הלחימה בזירת תימן נמשכת ביתאת עצימות הכוללת חילופי תקיפות הדדיות בין המיליציות החות'יות לבין הקואליציה בהובלת סעודיה, המשלבות תקיפות אוויריות, שיגורי כטב\"מים וטילים לעבר מתקנים בסעודיה ובתוך שטח תימן. במקביל, מתנהלים קרבות קרקעיים והתמודדות עם משבר הומטרני ומצוקת עקירה חמורה במדינה.",
   "fronts": [
    {
     "name": "החזית הפנימית בתימן ועימותי גבול סעודיה",
     "status": "פעיל"
    },
    {
     "name": "זירת הים האדום ומפרץ עדן",
     "status": "פעיל"
    }
   ],
   "events": [
    {
     "id": "YEMEN-11302345-01",
     "title": "תקיפת מתקן גז בחמיש משיט",
     "summary": "החות'ים לקחו אחריות על תקיפת מתקן גז פרטי בחמיש משיט באמצעות כטב\"מ, וקואליציית המדינות בהובלת סעודיה אישרה שנגרמה שריפה מוגבלת ללא נפגעים.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T15:29:36+00:00",
     "last_update_at": "2026-11-30T21:22:13+00:00",
     "what_is_not_verified": "היקף הנזק המדויק מעבר לדיווח על שריפה מוגבלת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_d84c109dde7a82a5",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-claim-responsibility-attack-gas-facility-saudi-arabia",
       "published_at": "2026-11-30T21:22:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_d84c109dde7a82a5",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-gas-facility-khamis-mushait-attacked-houthis",
       "published_at": "2026-11-30T19:44:21+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_d84c109dde7a82a5",
       "url": "https://www.sabanew.net/viewstory/156817",
       "published_at": "2026-11-30T19:42:57+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_d84c109dde7a82a5",
       "url": "https://www.newarab.com/news/houthi-says-proposal-sent-oman-intl-force-enter-gaza",
       "published_at": "2026-11-30T15:29:36+00:00"
      }
     ],
     "places": [
      {
       "name": "חמיש משיט, סעודיה",
       "lat": 18.3,
       "lon": 42.7333
      }
     ]
    },
    {
     "id": "YEMEN-11302345-02",
     "title": "תקיפות אוויריות נרחבות ברחבי תימן",
     "summary": "דובר צבא החות'ים דיווח כי הקואליציה בהובלת סעודיה ביצעה עשרות תקיפות אוויריות באזורים שונים בתימן, בהם הבירה צנעא ומספר מחוזות.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T19:19:20+00:00",
     "last_update_at": "2026-11-30T19:19:20+00:00",
     "what_is_not_verified": "מספר נפגעים האזרחיים המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-saudi-led-coalition-launched-90-air-attacks-across-yemen",
       "published_at": "2026-11-30T19:19:20+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-11302345-03",
     "title": "השתלטות חמושים על אוניית מכולות במפרץ עדן",
     "summary": "שישה שודדי ים חמושים עלו על אוניית מכולות והשתלטו עליה בקצרה במפרץ עדן במהלך סוף השבוע, בטרם הצליח הצוות להשתלט מחדש על כלי השיט.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T18:25:51+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T18:25:51+00:00",
     "last_update_at": "2026-11-30T18:25:51+00:00",
     "what_is_not_verified": "זהותם המדויקת של שודדי הים והקשר שלהם לכוחות מאורגנים",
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
    },
    {
     "id": "YEMEN-11302345-04",
     "title": "קריאה להפגנת ענק של מועצת המעבר הדרומית בעדן",
     "summary": "מועצת המעבר הדרומית בתימן קיימה קריאה לצעדת עונים המונית בעיר הדרומית עדן לרגל ציון יום השנה לעצמאות דרום תימן לשם הפגנת כוח פוליטי.",
     "axis": "תימן והחות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T14:59:25+00:00",
     "last_update_at": "2026-11-30T14:59:25+00:00",
     "what_is_not_verified": "היקף ההשתתפות בפועל בצעדה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-stc-calls-mass-independence-rally-aden",
       "published_at": "2026-11-30T14:59:25+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    },
    {
     "id": "YEMEN-11302345-05",
     "title": "פעולות פינוי נשקים וסילוק מוקשים בתימן",
     "summary": "פרויקט מסאם דיווח על פינוי אלפי מוקשים שהונחו על ידי המיליציות החות'יות במהלך השבוע.",
     "axis": "תימן והחות'ים",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T06:07:17+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T06:07:17+00:00",
     "last_update_at": "2026-11-30T06:07:17+00:00",
     "what_is_not_verified": "לא מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156777",
       "published_at": "2026-11-30T06:07:17+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-11302345-06",
     "title": "חילופי תקיפות הדדיות בין החות'ים לקואליציה הסעודית",
     "summary": "החות'ים והקואליציה בהובלת סעודיה החליפו סדרת תקיפות שכללו ירי טילים וכטב\"מים מצד החות'ים לעבר מטרות בסעודיה ותקיפות אוויריות נגד נמל ראס עיסา בתימן.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T01:02:30+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T01:02:30+00:00",
     "last_update_at": "2026-11-30T01:02:30+00:00",
     "what_is_not_verified": "מלוא היקף הפגיעות בכלל המתקנים שהותקפו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-coalition-houthis-trade-strikes-after-evacuation-warnings",
       "published_at": "2026-11-30T01:02:30+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      },
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      },
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    }
   ],
   "not_verified": [
    "היקף הנזק המדויק במתקני הגז שהותקפו בסעודיה",
    "מספר נפגעים האזרחיים המדויק בתקיפות האוויריות בתימן",
    "זהותם המדויקת של שודדי הים במפרץ עדן והקשר האפשרי שלהם לכוחות חות'יים"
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
      "תגובה על התוקפנות והפשעים של הקואליציה בתימן",
      "פגיעה במתקנים כלכליים וצבאיים בסעודיה"
     ],
     "inferred": [
      "הפעלת לחץ על סעודיה באמצעות פגיעה בתשתיות אנרגיה כדי להביא להפסקת הלחימה בתנאים שלהם"
     ],
     "forecast": [
      "המשך שיגור כטב\"מים וטילים לעבר מטרות בתוך סעודיה ובמרחב הימי"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה",
     "declared": [
      "הגנה על תשתיות אנרגיה ומדינה מפני תקיפות חות'יות",
      "פגיעה במערכי הטילים והכטב\"מים של החות'ים"
     ],
     "inferred": [
      "בלימת ההתקפות החות'יות על ידי השמדת יכולות צבאיות ונמלים בשליטתם בתימן"
     ],
     "forecast": [
      "המשך תקיפות אוויריות נגד יעדים חות'יים בתימן כתגובה לשיגורים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/pirates-abandon-containership-in-gulf-of-aden-all-crew-safe/",
     "accessed_at": "2026-11-30T23:45:59+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-saudi-led-coalition-launched-90-air-attacks-across-yemen",
     "accessed_at": "2026-11-30T23:45:59+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/saudi-coalition-houthis-trade-strikes-after-evacuation-warnings",
     "accessed_at": "2026-11-30T23:45:59+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156777",
     "accessed_at": "2026-11-30T23:45:59+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T18:55:49+00:00",
  "changes": {
   "YEMEN-11302345-01": {
    "kind": "new"
   },
   "YEMEN-11302345-02": {
    "kind": "possible",
    "prev": "טענות לתקיפות אוויריות במחוזות אל-בידא ואל-ג'וף",
    "score": 0.467
   },
   "YEMEN-11302345-03": {
    "kind": "new"
   },
   "YEMEN-11302345-04": {
    "kind": "possible",
    "prev": "הצהרת הקואליציה על קו אדום בעדן ותנאי לסיום הלחימה",
    "score": 0.633
   },
   "YEMEN-11302345-05": {
    "kind": "new"
   },
   "YEMEN-11302345-06": {
    "kind": "possible",
    "prev": "התרעת פינוי ותקיפת נמל ראס עיסא לצד איומי חות'ים על נמלי סעודיה",
    "score": 0.633
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-11-30T0040__iran-202611300040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-11-30T00:40:38+00:00",
   "window": {
    "from": "2026-11-29T00:40:38+00:00",
    "to": "2026-11-30T00:40:38+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202611300040"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל נמשך בצל מתיחות ביטחונית גבוהה בנתיבי השיט במצרי הורמוז, שם נרשמו פגיעות מוקשים במכליות ואיומים הדדיים על חופש השיט. במקביל נמשך הלחץ הישראלי לפעולה צבאית נגד מתקני הגרעין, בעוד איראן מתמודדת עם משבר כלכלי חריף, קריסת המטבע, ושינויים פנימיים בצמרת המודיעין בעקבות פגיעות עבר. במרחב האזורי שלוחותיה החות'יות של איראן ממשיכות לשגר תקיפות לעבר מתקנים ותשתיות בסעודיה, המובילות לצעדי תגבור צבאיים מצד בעלות בריתה.",
   "fronts": [
    {
     "name": "מצרי הורמוז והמפרץ הפרסי",
     "status": "מתיחות צבאית גבוהה הכוללת פגיעת מוקשים במכליות, אזהרות שיט והצעות איראניות לפתיחת המצר בתנאים מוגדרים"
    },
    {
     "name": "החזית הישראלית-אמריקנית מול איראן",
     "status": "היערכות ודיונים לפעולה צבאית, התנגדות איראנית לפיקוח גרעיני ללא גינוי תקיפות, ושינויי היערכות מודיעיניים בטהראן"
    },
    {
     "name": "חזית תימן - סעודיה (שלוחות איראן)",
     "status": "התקפות טילים וכטב\"מים מתמשכות של החות'ים על יעדים בסעודיה לצד שיגור כוחות צבא מפקיסטן לסיוע בהגנה"
    }
   ],
   "events": [
    {
     "id": "IRAN-11300040-01",
     "title": "הכחשת חברת ספייס-אקס לגבי שימוש איראני בסטארלינק",
     "summary": "חברת ספייס-אקס הכחישה בתוקף דיווח של עיתון וושינגטון פוסט, שלפיו איראן השתמשה בשירותי לוויין סטארלינק כדי לתקוף כוחות של ארצות הברית לאחר תקיפות ישראליות ואמריקניות.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:46:26+00:00",
     "last_update_at": "2026-11-30T00:26:49+00:00",
     "what_is_not_verified": "האם איראן אכן השתמשה ברשת הלוויינים לצורך פגיעה בכוחות אמריקניים, כפי שפורסם בעיתונות הזרה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611303129",
       "published_at": "2026-11-30T00:26:49+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/11/29/patently-false-spacex-denies-claims-that-iran-used-starlink-to-attack-us?traffic_source=rss",
       "published_at": "2026-11-29T21:14:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/spacex-says-wapo-report-iran-using-starlink-attack-us-false",
       "published_at": "2026-11-29T17:22:18+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/spacex-says-washington-post-reporting-iran-used-starlink-attack-us-forces",
       "published_at": "2026-11-29T00:46:26+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-02",
     "title": "פגיעת מוקשים ימיים במכליות נפט במצרי הורמוז",
     "summary": "חיל הים של משמרות המהפכה הודיע כי שתי מכליות נפט עלו על מוקשים ימיים במצרי הורמוז, אחת מהן מצפון לנמל ח'סב שבעומאן והשנייה במזרח המצר, ואחת המכליות עלתה באש.",
     "axis": "איראן - המפרץ / מצרי הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T07:53:08+00:00",
     "last_update_at": "2026-11-29T10:07:51+00:00",
     "what_is_not_verified": "מי הניח את המוקשים הימיים ומידת הנזק המדויקת למכליות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-two-tankers-hit-naval-mines-strait-hormuz",
       "published_at": "2026-11-29T10:07:51+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      }
     ],
     "places": [
      {
       "name": "ח'סב, עומאן",
       "lat": 26.1841,
       "lon": 56.247
      }
     ]
    },
    {
     "id": "IRAN-11300040-03",
     "title": "אזהרת חיל הים האיראני לכלי שיט במצרי הורמוז",
     "summary": "חיל הים האיראני הזהיר ספינות משיט בנתיבים לא מורשים במצרי הורמוז וציין כי הבטחות אמריקניות אינן מבטיחות מעבר בטוח מפני מוקשים ימיים.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:24:12+00:00",
     "last_update_at": "2026-11-29T12:24:12+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-ships-against-using-unauthorised-routes-strait-hormuz",
       "published_at": "2026-11-29T12:24:12+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-04",
     "title": "הצעת איראן לפתיחת מצרי הורמוז והיעדר התקדמות בשיחות",
     "summary": "שר החוץ של איראן הצהיר כי הצעתה לפתוח את מצרי הורמוז תוך יומיים עומדת בעינה אם ימולאו תנאיה, וציין כי אין התקדמות בשיחות העקיפות מול ארצות הברית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:38:08+00:00",
     "last_update_at": "2026-11-30T00:00:00+00:00",
     "what_is_not_verified": "פרטי התנאים האיראניים המלאים לפתיחת המצר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/11/30/iran-war-live-tehran-says-no-progress-in-us-talks-yemens-ras-isa-hit?traffic_source=rss",
       "published_at": "2026-11-30T00:00:00+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86336069/Iran-s-two-day-proposal-remains-on-table-Araghchi",
       "published_at": "2026-11-29T17:38:08+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-05",
     "title": "דרישת איראן לגינוי תקיפות נגד מתקניה הגרעיניים",
     "summary": "ראש סוכנות האנרגיה האטומית של איראן הודיע כי פקחי הסוכנות הבינלאומית לא יוכלו לדרוש בדיקות במתקנים הנתונים לאיום מבלי לגנות תקיפות צבאיות, וציין כי מתקנים תת-קרקעיים הוקמו עקב איומי ארצות הברית וישראל.",
     "axis": "איראן - ישראל / ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:55:12+00:00",
     "last_update_at": "2026-11-29T12:55:12+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-un-nuclear-watchdog-must-condemn-strikes-inspections-state",
       "published_at": "2026-11-29T12:55:12+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-06",
     "title": "הנחיית מנהיג איראן לשינויים במערך המודיעין",
     "summary": "המנהיג העליון מוג'תבא חמינאי הורה על שינויים נרחבים במערך המודיעין של איראן בעקבות כשלים ביטחוניים וחדירות שיוחסו לישראל, לצד אי-מינוי שר מודיעין קבוע מאז חיסול קודמו.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T12:46:28+00:00",
     "last_update_at": "2026-11-29T15:06:28+00:00",
     "what_is_not_verified": "אופי השינויים המבניים המדויקים במערך המודיעין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21958446",
       "published_at": "2026-11-29T15:06:28+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/irans-supreme-leader-orders-intelligence-ministry-overhaul",
       "published_at": "2026-11-29T12:46:28+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-11300040-07",
     "title": "דיונים בישראל על פעולה צבאית נגד איראן",
     "summary": "ראש ממשלת ישראל מקדם פעולה צבאית נגד איראן, במשותף עם האמריקנים או באופן עצמאי בכפוף לאישור אמריקני, בעוד בישראל ממתינים להחלטת נשיא ארצות הברית.",
     "axis": "איראן - ישראל / ארה\"ב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T20:41:30+00:00",
     "last_update_at": "2026-11-29T20:41:30+00:00",
     "what_is_not_verified": "האם תתקבל הסכמה אמריקנית לתקיפה ומועד יציאתה לפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/hjv0heqyxx",
       "published_at": "2026-11-29T20:41:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-08",
     "title": "האשמות משמרות המהפכה בדבר כוונת ארצות הברית להצית מחאות",
     "summary": "דובר משמרות המהפכה טען כי ארצות הברית ומתנגדי משטר מתכננים להפעיל קבוצות חמושות כדי להצית מחדש מהומות באיראן סביב יום השנה לאירועי ינואר.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T10:52:46+00:00",
     "last_update_at": "2026-11-29T10:52:46+00:00",
     "what_is_not_verified": "קיומן של קבוצות חמושות שמאומנות בידי ארצות הברית כפי שנטען.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49999",
       "published_at": "2026-11-29T10:52:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-09",
     "title": "התקפות החות'ים על סעודיה ושליחת כוחות מפקיסטן",
     "summary": "החות'ים בתימן הודיעו כי תקפו את נמל ג'דה ומתקני גז במזרח סעודיה וכן יעדים בריאד ובג'זאן, בעוד פקיסטן הודיעה על שיגור חיילים לתגבור ההגנה בסעודיה על רקע התקפות אלו.",
     "axis": "שלוחות איראן - המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T07:53:08+00:00",
     "last_update_at": "2026-11-29T19:25:41+00:00",
     "what_is_not_verified": "אישור רשמי של סעודיה על הפגיעות בנמל ג'דה ובמתקני הגז.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-attacked-saudi-arabias-jeddah-port",
       "published_at": "2026-11-29T19:25:41+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/pakistan-will-send-troops-to-saudi-arabia-to-strengthen-defenses",
       "published_at": "2026-11-29T17:34:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/pakistan-sends-troops-saudi-arabia-houthi-attacks-test-new-defence-pact",
       "published_at": "2026-11-29T14:02:32+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      },
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "IRAN-11300040-10",
     "title": "קריסת שער המטבע האיראני לשפל היסטורי",
     "summary": "המטבע האיראני הגיע לשפל היסטורי וחצה את רף שלושת מיליוני הריאל לדולר אמריקאי אחד בשוק החופשי, לצד נתוני אינפלציה חדים ומצוקה כלכלית כבדה.",
     "axis": "איראן - פנים וכלכלה תחת סנקציות",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T08:44:33+00:00",
     "last_update_at": "2026-11-29T16:17:15+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50008",
       "published_at": "2026-11-29T16:17:15+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611292625",
       "published_at": "2026-11-29T10:20:39+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134425",
       "published_at": "2026-11-29T08:44:33+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת הדיווח בוושינגטון פוסט בדבר שימוש איראני בתשתית סטארלינק לפגיעה בכוחות ארצות הברית",
    "אישור סעודי רשמי על הצלחת פגיעות החות'ים בנמל ג'דה ובמתקני הגז במחוז המזרחי",
    "ההאשמה האיראנית כי ארצות הברית מפעילה ומאמנת קבוצות חמושות להצתת מהומות בתוך איראן"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "התניית בדיקות פקחי הגרעין בגינוי התקיפות הצבאיות נגד מתקניה",
      "נכונות לפתיחת מצרי הורמוז בתוך יומיים בכפוף לקבלת תנאיה"
     ],
     "inferred": [
      "מינוף הלוחמה הימית במצרי הורמוז כדי לאלץ את המערב להסיר לחצים כלכליים",
      "הידוק ההגנה הפנימית והמודיעינית למניעת חדירות ישראליות ולבלימת מרי אזרחי על רקע קריסת המטבע"
     ],
     "forecast": [
      "המשך הגבלות על נתיבי שיט במפרץ ודחיית שיתוף פעולה מלא עם סבא\"א",
      "הגברת האבטחה והפיקוח על גופי הביטחון הפנימיים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "קידום מוכנות לפעולה צבאית נגד תשתיות ומתקנים באיראן"
     ],
     "inferred": [
      "שאיפה לגייס אור ירוק או שיתוף פעולה מבצעי מצד הממשל האמריקני לפגיעה באיראן",
      "ניצול המצוקה הכלכלית וחולשת מערכי המודיעין בטהראן לשיבוש תוכניותיה"
     ],
     "forecast": [
      "המשך לחץ מדיני וביטחוני על וושינגטון לאישור פעולה צבאית ישירה"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הבטחת מעבר ימי בטוח בנתיבי המפרץ באמצעות פיקוד המרכז"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי מרבי על המשטר האיראני ללא גלישה למלחמה אזורית כוללת",
      "שמירה על נכסים צבאיים והגנה על שותפות אזוריות מפני פגיעת שלוחות איראן"
     ],
     "forecast": [
      "בחינת אפשרויות הפעולה מול איראן תוך שמירה על ערוצי שיחות עקיפים בלתי מתקדמים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/11/30/iran-war-live-tehran-says-no-progress-in-us-talks-yemens-ras-isa-hit?traffic_source=rss",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/irans-supreme-leader-orders-intelligence-ministry-overhaul",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/pakistan-will-send-troops-to-saudi-arabia-to-strengthen-defenses",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202611292625",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86336069/Iran-s-two-day-proposal-remains-on-table-Araghchi",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21958446",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134425",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50008",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hjv0heqyxx",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T07:53:35+00:00",
  "changes": {
   "IRAN-11300040-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיווח על שימוש איראני במערכת סטארלינק נגד כוחות אמריקניים",
    "score": 0.65
   },
   "IRAN-11300040-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעת מוקש ימי במכלית נפט במצר הורמוז והפלת כטב\"ם",
    "score": 1.0
   },
   "IRAN-11300040-03": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפת כלי שיט איראני על ידי פיקוד המרכז של ארה\"ב",
    "score": 0.65
   },
   "IRAN-11300040-04": {
    "kind": "new"
   },
   "IRAN-11300040-05": {
    "kind": "new"
   },
   "IRAN-11300040-06": {
    "kind": "new"
   },
   "IRAN-11300040-07": {
    "kind": "new"
   },
   "IRAN-11300040-08": {
    "kind": "new"
   },
   "IRAN-11300040-09": {
    "kind": "possible",
    "prev": "פגיעת כטב\"ם בסירת דיג בדרום איראן",
    "score": 0.4
   },
   "IRAN-11300040-10": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "קריסת המטבע האיראני והחרפת המשבר הכלכלי",
    "score": 0.65
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-11-29T1851__ukraine-202611291851.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-11-29T18:51:15+00:00",
   "window": {
    "from": "2026-11-28T18:51:15+00:00",
    "to": "2026-11-29T18:51:15+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202611291851"
   },
   "summary": "רוסיה ואוקראינה מנהלות לחימה בעצימות גבוהה הכוללת מתקפות הדדיות נרחבות של כטב\"מים וטילים, לצד שימוש רוסי גובר בכטב\"מים מהירים בעלי מנועי סילון. רוסיה ממשיכה לפגוע בערי העורף, בתשתיות אזרחיות ובמתקני תחבורה ואנרגיה באוקראינה, בעוד קייב מתמודדת עם שחיקה בתשתיות ומטילה צנזורה תקשורתית על נזקי הפגיעות. במקביל, בעולם נרשמת השפעה של המלחמה על מדיניות הייצוא הביטחוני כפי שהתבטא במשאל העם בשווייץ, וכן נשמעות קריאות במדינות שכנות כמו פולין להרחבת חופש הפעולה ליירוט איומים אוויריים.",
   "fronts": [
    {
     "name": "חזית זפוריז'יה",
     "status": "חילופי אש ותקיפות בעומק המערך, כולל פגיעה אוקראינית בבסיס מפעילי כטב\"מים מיוחדים ותקיפות רוסיות על יעדים אזרחיים וצבאיים בעיר ובסביבתה."
    },
    {
     "name": "חזית חרקוב",
     "status": "המשך ירי ארטילרי והפצצות רוסיות על העיר וסביבתה, פגיעה בריכוזי אוכלוסייה ובמרכזים אזרחיים, ופעילות ביטחון פנים נגד עריקים."
    },
    {
     "name": "מערך העורף והתשתיות באוקראינה",
     "status": "מתקפות כטב\"מים וטילים רוסיות נרחבות במחוזות אודסה, רובנה, ויניצה, סומי ופולטבה, שגורמות לפגיעה ברשת החשמל, התחבורה ומצבורי התבואה."
    },
    {
     "name": "זירת הים השחור והאגף המערבי",
     "status": "זליגת פעילות כלי טיס בלתי מאוישים למרחב הים השחור ולמדינות האזור כגון טורקיה, ודריכות ביטחונית גוברת בגבולות נאט\"ו."
    }
   ],
   "events": [
    {
     "id": "UKRAINE-11291851-01",
     "title": "הצהרת הקרמלין על נכונות למגעים להסדר",
     "summary": "דובר הקרמלין דמיטרי פסקוב הצהיר כי רוסיה מעוניינת בשלום והנשיא פוטין פתוח לקיום מגעים במטרה להגיע להסדר, כולל מול מדינות אירופיות.",
     "axis": "משא ומתן ומדיניות בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T18:41:50+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T18:41:50+00:00",
     "last_update_at": "2026-11-29T18:41:50+00:00",
     "what_is_not_verified": "לא פורטו תנאים או ערוצי מגע קונקרטיים מצד רוסיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50013",
       "published_at": "2026-11-29T18:41:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-02",
     "title": "משאל עם בשווייץ על הקלת הגבלות ייצוא אמצעי לחימה",
     "summary": "אזרחי שווייץ אישרו במשאל עם הקלות בחוקי הניטרליות הנוקשים לייצוא נשק, מה שיאפשר מכירת אמל\"ח לבעלות ברית מערביות ואפשרות העברה לצדדים שלישיים, אם כי לפי אחד המקורות המכירה אינה כוללת ישירות את אוקראינה.",
     "axis": "סיוע צבאי וחימוש",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T11:45:40+00:00",
     "last_update_at": "2026-11-29T18:02:14+00:00",
     "what_is_not_verified": "קיימים פערים בנתוני התוצאות בין הדיווחים (54.3% לעומת 58% בספירה ראשונית) וסוגיית ההעברה הישירה או העקיפה לאוקראינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/nov/29/switzerland-votes-to-ease-strict-restrictions-on-arms-exports",
       "published_at": "2026-11-29T18:02:14+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1g00l3tymx",
       "published_at": "2026-11-29T16:01:02+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50000",
       "published_at": "2026-11-29T11:45:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-03",
     "title": "תקיפה אוקראינית על בסיס יחידת כטב\"מים רוסית בזפוריז'יה",
     "summary": "כוחות אוקראינה פגעו בבסיס של יחידת הרחפנים והכטב\"מים 'רוביקון' של הצבא הרוסי בשטח הכבוש במחוז זפוריז'יה.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:56:34+00:00",
     "last_update_at": "2026-11-29T17:56:34+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים בבסיס הרוסי אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-29T17:56:34+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז זפוריז'יה, אוקראינה",
       "lat": 46.4609,
       "lon": 34.8643
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-04",
     "title": "צו נשיאותי באוקראינה להגבלת סיקור תקשורתי של פגיעות בתשתיות",
     "summary": "הנשיא ולדימיר זלנסקי הוציא צו המגביל ומטיל צנזורה על כלי התקשורת בפרסום מידע על נזקים, זמני שיקום ומבני מיגון של מתקני תשתית קריטית שהותקפו.",
     "axis": "עורף וכלכלה באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T01:57:49+00:00",
     "last_update_at": "2026-11-29T17:56:34+00:00",
     "what_is_not_verified": "אופן אכיפת ההגבלות בערוצי רשת עצמאיים אינו מוסדר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-29T17:56:34+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/nov/29/ukraine-war-briefing-kyiv-restricts-media-reporting-of-damage-to-key-infrastructure-from-russian-strikes",
       "published_at": "2026-11-29T01:57:49+00:00"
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
     "id": "UKRAINE-11291851-05",
     "title": "פגיעות רוסיות בתשתיות ובמצבורי תבואה באודסה",
     "summary": "מתקפות רוסיות פגעו בתשתיות, במחסנים ובמבני מגורים באודסה, וגרמו להשמדת תבואה, להרוג אחד ולפציעת אזרחים.",
     "axis": "הגנת העורף וערי הנמל באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:44:26+00:00",
     "last_update_at": "2026-11-29T17:56:34+00:00",
     "what_is_not_verified": "כמות התבואה המדויקת שהושמדה לא פורטה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-29T17:56:34+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attacks-kill-3-injure-25-over-past-day/",
       "published_at": "2026-11-29T12:44:26+00:00"
      }
     ],
     "places": [
      {
       "name": "אודסה, אוקראינה",
       "lat": 46.4843,
       "lon": 30.7323
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-06",
     "title": "יירוט כטב\"מים אוקראיניים מעל שטח רוסיה",
     "summary": "משרד ההגנה הרוסי טען כי מערכות ההגנה יירטו והשמידו 19 כטב\"מים אוקראיניים מעל ארבעה מחוזות ברוסיה במהלך היממה.",
     "axis": "העורף הרוסי",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:45:27+00:00",
     "last_update_at": "2026-11-29T17:45:27+00:00",
     "what_is_not_verified": "לא פורטו שמות המחוזות המדויקים ונזקים אפשריים בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226677",
       "published_at": "2026-11-29T17:45:27+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-07",
     "title": "קריאת בכיר ביטחוני פולני להסרת מגבלות הפלת טילים רוסיים",
     "summary": "ראש המשרד לביטחון לאומי של פולין קרא להסיר מגבלות משפטיות ופרוצדורליות ליירוט טילים וכטב\"מים רוסיים במרחב נאט\"ו ואף ליירטם בשמי אוקראינה.",
     "axis": "מדיניות נאט\"ו ומדינות שכנות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:12:00+00:00",
     "last_update_at": "2026-11-29T17:12:00+00:00",
     "what_is_not_verified": "אין החלטה רשמית של ברית נאט\"ו בנושא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_wirtualna_polska",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065245/",
       "published_at": "2026-11-29T17:12:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-08",
     "title": "התרסקות כטב\"ם בחופי טורקיה",
     "summary": "כטב\"ם, המוערך כבעל מוצא אוקראיני, התרסק במטע תה בנפת ריזה בטורקיה לחופי הים השחור וגרם לניפוץ חלונות במבנים סמוכים ללא נפגעים.",
     "axis": "זירת הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T15:44:50+00:00",
     "last_update_at": "2026-11-29T16:37:00+00:00",
     "what_is_not_verified": "זהות הכטב\"ם והסיבה לנפילתו טרם אומתו סופית מעבר להערכות ראשוניות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065241/",
       "published_at": "2026-11-29T16:37:00+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2226647",
       "published_at": "2026-11-29T15:44:50+00:00"
      }
     ],
     "places": [
      {
       "name": "צ'אילי, טורקיה",
       "lat": 41.0878,
       "lon": 40.7237
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-09",
     "title": "תקיפות והפגזות רוסיות על מחוז חרקוב",
     "summary": "הפגזות ותקיפות רוסיות על רובעים שונים בעיר חרקוב ובמחוז פגעו במוקדים אזרחיים, כולל מוקד דואר, וגרמו לפציעת לפחות 13 בני אדם, בהם ילדים וקשיש.",
     "axis": "חזית חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T13:07:00+00:00",
     "last_update_at": "2026-11-29T16:05:13+00:00",
     "what_is_not_verified": "סוגי החימושים המדויקים בחלק מהפגיעות תוארו כחפצים בלתי מזוהים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/13-injured-as-russia-terrorizes-kharkiv-in-daytime-attacks/",
       "published_at": "2026-11-29T16:05:13+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189820-russian-forces-strike-kharkiv-again-casualties-reported.html",
       "published_at": "2026-11-29T15:28:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189807-explosion-of-unidentified-object-injures-elderly-man-in-kharkiv-region.html",
       "published_at": "2026-11-29T13:31:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189792-russian-strike-on-kharkiv-injures-11-including-two-children.html",
       "published_at": "2026-11-29T13:07:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      },
      {
       "name": "צ'והויב, אוקראינה",
       "lat": 49.8366,
       "lon": 36.6899
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-10",
     "title": "מתקפה רוסית ממושכת על מחוז רובנה",
     "summary": "כוחות רוסיים תקפו לאורך שעות היום את מחוז רובנה שבמערב אוקראינה, בעיקר בנפת סארני, ופצעו 13 אזרחים, מתוכם חמישה באורח קשה.",
     "axis": "העורף המערבי של אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T15:34:00+00:00",
     "last_update_at": "2026-11-29T15:34:00+00:00",
     "what_is_not_verified": "היקף הנזק לתשתיות או למבנים באזור לא נמסר במלואו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065229/",
       "published_at": "2026-11-29T15:34:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סארני, אוקראינה",
       "lat": 51.335,
       "lon": 26.6171
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-11",
     "title": "נתוני יירוט כטב\"מים רוסיים בעלי מנוע סילון",
     "summary": "המטה הכללי של צבא אוקראינה דיווח כי מתוך למעלה מ-1,900 כטב\"מים ששיגרה רוסיה בשבוע האחרון, יורטו או שובשו כ-1,600, בהם מעל 77% מכטב\"מי השאהד בעלי הנעת סילון.",
     "axis": "הגנה אווירית אוקראינית",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T15:19:00+00:00",
     "last_update_at": "2026-11-29T15:19:00+00:00",
     "what_is_not_verified": "הנתונים מתבססים באופן בלעדי על דיווחי צבא אוקראינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065226/",
       "published_at": "2026-11-29T15:19:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-12",
     "title": "הרוגים במתקפה רוסית במחוז ויניצה",
     "summary": "מתקפה אווירית רוסית שכללה שימוש בכטב\"ם בעל הנעת סילון על מחוז ויניצה גרמה למותם של גבר ואישה, לפציעת אדם נוסף ולנזק למבני מגורים וכלי רכב.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T14:49:00+00:00",
     "last_update_at": "2026-11-29T14:49:00+00:00",
     "what_is_not_verified": "היעד המדויק של הפגיעה אינו מאומת מלבד פגיעה במבנה מגורים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065224/",
       "published_at": "2026-11-29T14:49:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-13",
     "title": "פגיעות רוסיות במטרות צבאיות ותעשייתיות במחוזות פולטבה וסומי",
     "summary": "הצבא הרוסי טען כי תקף מאגר כטב\"מים במחוז סומי וסדנאות ייצור במפעל טבק בקרמנצ'וג שבמחוז פולטבה, וכן השמיד שלושה משגרי טילי נפטון בעשרות אזורי פעולה.",
     "axis": "התקיפות הרוסיות בעורף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T06:28:26+00:00",
     "last_update_at": "2026-11-29T10:19:42+00:00",
     "what_is_not_verified": "הטענות על השמדת משגרי הטילים ומאגרי הכטב\"מים מבוססות על הודעות הצבא הרוסי בלבד ללא אימות עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226593",
       "published_at": "2026-11-29T10:19:42+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226545",
       "published_at": "2026-11-29T06:28:26+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמנצ'וג, אוקראינה",
       "lat": 49.0929,
       "lon": 33.4308
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-14",
     "title": "פציעת אזרחים בתקיפה רוסית על זפוריז'יה",
     "summary": "שני בני אדם נפצעו כתוצאה מתקיפה של כוחות הצבא הרוסי ברובע ווזנסניבסקי בעיר זפוריז'יה.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T16:28:00+00:00",
     "last_update_at": "2026-11-29T16:28:00+00:00",
     "what_is_not_verified": "סוג הנשק שהופעל בתקיפה לא צוין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_ukrinform",
       "url": "https://www.ukrinform.net/rubric-ato/4189848-russian-attack-on-zaporizhzhia-injures-two.html",
       "published_at": "2026-11-29T16:28:00+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    }
   ],
   "not_verified": [
    "טענת משרד ההגנה הרוסי בדבר השמדת שלושה משגרי טילי נפטון ומספרי אבדות צבא אוקראינה (כ-1,160 חיילים ביממה).",
    "זיהויו הוודאי של הכטב\"ם שהתרסק בטורקיה ככלי טיס אוקראיני.",
    "ההיקף המדויק של אחוזי ההצבעה במשאל העם בשווייץ עקב פערים בדיווחים הראשוניים.",
    "ההשלכות והנזקים הספציפיים לתשתיות קריטיות באוקראינה עקב הטלת הצנזורה הנשיאותית."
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
     "value": 1.0957,
     "unit": "USD",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "הבעת נכונות פומבית למשא ומתן ולמגעים להסדר שלום, כולל פתיחות לשיח מול מדינות אירופה.",
      "פגיעה בתשתיות צבאיות, מפעלי ייצור אמל\"ח ומאגרי רחפנים של צבא אוקראינה."
     ],
     "inferred": [
      "שחיקת כושר העמידה של העורף האוקראיני לקראת עונת החורף באמצעות פגיעה שיטתית במערכות התחבורה, האנרגיה ושרשראות האספקה.",
      "שימוש מוגבר בכטב\"מים מהירים מונעי סילון לאתגור מערכות ההגנה האווירית האוקראיניות."
     ],
     "forecast": [
      "המשך גלי התקיפה האוויריים על מוקדי אנרגיה ומסילות ברזל בעומק אוקראינה במטרה להכביד על הלוגיסטיקה הצבאית והאזרחית.",
      "שימור הלחץ הצבאי במקביל לשידור מסרים פוליטיים על מוכנות להסדר בתנאי מוסקבה."
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "מניעת זליגת מידע מודיעיני לאויב באמצעות איסור גורף על פרסום נזקים לתשתיות קריטיות.",
      "דרישה לאספקה דחופה של טילי יירוט ומערכות הגנה אווירית ממדינות המערב כדי להתמודד עם גלי הכטב\"מים."
     ],
     "inferred": [
      "ניסיון לפגוע ביכולות האיסוף והתקיפה הרוסיות על ידי תקיפת בסיסי כטב\"מים ייעודיים מעבר לקווי החזית.",
      "שמירה על יציבות המשק באמצעות תמיכה כלכלית בעסקים לרכישת ציוד אנרגיה חלופי והסדרת ענף התחבורה."
     ],
     "forecast": [
      "החרפת הצנזורה הפנימית והקשחת האכיפה סביב תיעוד פגיעות טילים ורחפנים ברשתות החברתיות.",
      "המשך ניסיונות לפגוע בעומק המערך הרוסי כדי לשבש את קצב המתקפות האוויריות."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/nov/29/ukraine-war-briefing-kyiv-restricts-media-reporting-of-damage-to-key-infrastructure-from-russian-strikes",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/13-injured-as-russia-terrorizes-kharkiv-in-daytime-attacks/",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065224/",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/defense/2226545",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50000",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4189848-russian-attack-on-zaporizhzhia-injures-two.html",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1g00l3tymx",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T03:40:29+00:00",
  "changes": {
   "UKRAINE-11291851-01": {
    "kind": "new"
   },
   "UKRAINE-11291851-02": {
    "kind": "new"
   },
   "UKRAINE-11291851-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "מתקפה אוקראינית על בסיס יחידת הרחפנים רוביקון בברדיאנסק",
    "score": 0.65
   },
   "UKRAINE-11291851-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "צו נשיאותי באוקראינה להגבלת פרסומים על פגיעה בתשתיות",
    "score": 1.0
   },
   "UKRAINE-11291851-05": {
    "kind": "possible",
    "prev": "פגיעה במחסן תבואה במחוז אודסה",
    "score": 0.467
   },
   "UKRAINE-11291851-06": {
    "kind": "up",
    "from": "initial",
    "to": "verified",
    "prev": "יירוט כטב\"מים אוקראיניים מעל שטח רוסיה",
    "score": 0.65
   },
   "UKRAINE-11291851-07": {
    "kind": "new"
   },
   "UKRAINE-11291851-08": {
    "kind": "new"
   },
   "UKRAINE-11291851-09": {
    "kind": "possible",
    "prev": "נפגעים בתקיפות אוקראיניות במחוז קורסק ובלוגנסק",
    "score": 0.467
   },
   "UKRAINE-11291851-10": {
    "kind": "new"
   },
   "UKRAINE-11291851-11": {
    "kind": "possible",
    "prev": "פגיעות כטב\"מים רוסיים בעיר קייב ובסביבתה",
    "score": 0.467
   },
   "UKRAINE-11291851-12": {
    "kind": "new"
   },
   "UKRAINE-11291851-13": {
    "kind": "new"
   },
   "UKRAINE-11291851-14": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפה רוסית על זפורוז'יה",
    "score": 0.817
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-11-30T2348__north-202611302348.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-11-30T23:48:52+00:00",
   "window": {
    "from": "2026-11-29T23:48:52+00:00",
    "to": "2026-11-30T23:48:52+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202611302348"
   },
   "summary": "הזירה הצפונית מתאפיינת בפעילות צבאית נמשכת של ישראל בדרום לבנון ובלב בקעת הלבנון המכוונת נגד תשתיות חיזבאללה, לצד התפתחויות פוליטיות ומשפטיות בלבנון הכוללות מעצר גנרלים סורים לשעבר ודיונים בינלאומיים על עתיד נוכחות יוניפי\"ל והסדרי הביטחון בגבול. במקביל, מתקיימים מהלכי הידוק פיקוח פנימיים בלבנון הכוללים השעיית אישורי נשק.",
   "fronts": [
    {
     "name": "החזית הישראלית-לבנונית",
     "status": "פעיל - תקיפות אוויריות וארטילריות של צה\"ל מול תשתיות חיזבאללה"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "מתיחות פוליטית ומשפטית, מעצר מבוקשים והגבלות ביטחון פנים"
    }
   ],
   "events": [
    {
     "id": "NORTH-11302348-01",
     "title": "מעצר בסאם אל-חסן בביירות",
     "summary": "כוחות הביטחון בלבנון עצרו את בסאם אל-חסן, יועץ צבאי לשעבר של נשיא סוריה המודח בשאר אל-אסד, בעקבות צו מעצר שissued צרפת בקשר למתקפות נשק כימי בשנת 2013.",
     "axis": "לבנון-סוריה-צרפת",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T11:24:37+00:00",
     "last_update_at": "2026-11-30T19:46:33+00:00",
     "what_is_not_verified": "ההסגרה העתידית לצרפת לא מאומתת באופן סופי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.al-monitor.com/originals/2026/11/assad-adviser-wanted-over-2013-chemical-attacks-arrested-beirut-sources-say",
       "published_at": "2026-11-30T19:46:33+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.bbc.co.uk/news/articles/cmly74nvjglzo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-11-30T19:37:09+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.aa.com.tr/en/middle-east/lebanon-arrests-syrian-ex-general-ahead-of-deportation-to-syria/4143178",
       "published_at": "2026-11-30T16:58:51+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/11/30/lebanon-detains-syrian-general-wanted-over-2013-ghouta-chemical-attacks-2?traffic_source=rss",
       "published_at": "2026-11-30T16:49:35+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.newarab.com/news/lebanon-arrests-former-assad-aide-over-2013-chemical-attack",
       "published_at": "2026-11-30T16:21:51+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.ynet.co.il/news/article/bkdysbijmg",
       "published_at": "2026-11-30T16:17:01+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21966552",
       "published_at": "2026-11-30T15:58:33+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_reuters_sources",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/970332/lebanon-arrests-syria-ex-general-wanted-by-france-security-official-to/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970332",
       "published_at": "2026-11-30T11:24:37+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-11302348-02",
     "title": "תקיפות צה\"ל בדרום לבנון",
     "summary": "כוחות צה\"ל ביצעו תקיפות אוויריות, ירי ארטילרי, הפצצות רחפנים ופעולות הריסה באזורים שונים בדרום לבנון.",
     "axis": "ישראל-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T13:13:49+00:00",
     "last_update_at": "2026-11-30T16:00:29+00:00",
     "what_is_not_verified": "היקף הנזק המלא והנפגעים אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_reporter",
       "url": "https://english.almanar.com.lb/article/157377/",
       "published_at": "2026-11-30T16:00:29+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_al_manar_reporter",
       "url": "https://t.me/alexmehacarmel/50042",
       "published_at": "2026-11-30T13:22:33+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_reporter",
       "url": "https://english.almanar.com.lb/article/157342/",
       "published_at": "2026-11-30T13:13:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-11302348-03",
     "title": "השעיית אישורי נשיאת נשק ונסיעה בלבנון",
     "summary": "משרד ההגנה והצבא בלבנון הודיעו על השעיית אישורי נשיאת נשק ואישורי הקלת נסיעה בכל רחבי המדינה החל מ-1 בדצמבר.",
     "axis": "לבנון פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T09:50:20+00:00",
     "last_update_at": "2026-11-30T11:32:10+00:00",
     "what_is_not_verified": "דבר לא מאומת מעבר להודעות הרשמיות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_3d823311b184d382",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/970335/lebanese-army-suspends-travel-facilitation-permits-nationwide/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970335",
       "published_at": "2026-11-30T11:32:10+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_a49ac78b2d0094eb",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/970319/lebanon-suspends-gun-carrying-permits-nationwide-as-of-december-1/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970319",
       "published_at": "2026-11-30T09:50:20+00:00"
      }
     ],
     "places": [
      {
       "name": "לבנון",
       "lat": 40.3757,
       "lon": -76.4626
      }
     ]
    },
    {
     "id": "NORTH-11302348-04",
     "title": "תקיפת משגרים של חיזבאללה בעין אל-טינה",
     "summary": "חיל האוויר הישראלי תקף תשתיות שיגור מוכנות של חיזבאללה באזור עין אל-טינה בבקעת הלבנון המערבית.",
     "axis": "ישראל-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T07:49:44+00:00",
     "last_update_at": "2026-11-30T07:49:44+00:00",
     "what_is_not_verified": "לא צוינו פרטים על נפגעים בצד השני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_alma",
       "source_root_id": "or_idf",
       "url": "https://israel-alma.org/idf-airstrike-on-loaded-hezbollah-rocket-launchers-near-ain-el-tineh-26-november-2026/",
       "published_at": "2026-11-30T07:49:44+00:00"
      }
     ],
     "places": [
      {
       "name": "עין אל-טינה, לבנון",
       "lat": 33.5021,
       "lon": 35.6423
      }
     ]
    }
   ],
   "not_verified": [
    "טענות על קבלת הגנה וסיוע כספי מארה\"ב עבור בסאם אל-חסן בתמורה למידע על עיתונאי אמריקני",
    "פרטי הניסוח המדויק של החלטת מועצת הביטחון המתגבשת בנוגע לעתיד כוח יוניפי\"ל"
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
     "declared": [
      "מניעת התחמשות ושיקום תשתיות חיזבאללה בלבנון"
     ],
     "inferred": [
      "שמירת חופש פעולה צבאי בגבול לבנון ופגיעה ביכולות השיגור של חיזבאללה"
     ],
     "forecast": [
      "המשך התקיפות הנקודתיות נגד אתרי שיגור ותשתיות צבאיות בלבנון"
     ]
    },
    {
     "actor": "לבנון",
     "declared": [
      "שמירה על הביטחון הפנימי ואכיפת חוק דרך החלטות ממשלתיות וצבאיות"
     ],
     "inferred": [
      "ניסיון לנווט בין דרישות בינלאומיות (צרפתיות ואמריקאיות) לבין המציאות הביטחונית המורכבת מול ישראל וחיזבאללה"
     ],
     "forecast": [
      "המשך לחץ פנימי וחיצוני סביב סוגיית הסדרת הגבול והנוכחות הבינלאומית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/11/30/lebanon-detains-syrian-general-wanted-over-2013-ghouta-chemical-attacks-2?traffic_source=rss",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/idf-airstrike-on-loaded-hezbollah-rocket-launchers-near-ain-el-tineh-26-november-2026/",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/157342/",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/assad-adviser-wanted-over-2013-chemical-attacks-arrested-beirut-sources-say",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/lebanon-arrests-syrian-ex-general-ahead-of-deportation-to-syria/4143178",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmly74nvjglzo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21966552",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/970319/lebanon-suspends-gun-carrying-permits-nationwide-as-of-december-1/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970319",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/lebanon-arrests-former-assad-aide-over-2013-chemical-attack",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50042",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bkdysbijmg",
     "accessed_at": "2026-11-30T23:48:52+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-30T00:54:34+00:00",
  "changes": {
   "NORTH-11302348-01": {
    "kind": "new"
   },
   "NORTH-11302348-02": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "פעילות צבאית ותקיפות של צה\"ל בדרום לבנון",
    "score": 0.65
   },
   "NORTH-11302348-03": {
    "kind": "new"
   },
   "NORTH-11302348-04": {
    "kind": "new"
   }
  }
 }
};
