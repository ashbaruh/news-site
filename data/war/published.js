/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-16T1026__yemen-202612161026.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-16T10:26:05+00:00",
   "window": {
    "from": "2026-12-15T10:26:05+00:00",
    "to": "2026-12-16T10:26:05+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612161026"
   },
   "summary": "הלחימה בזירת תימן והחות'ים מתאפיינת בהסלמה משמעותית המשלבת תקיפות אוויריות וימיות הדדיות בין החות'ים לבין סעודיה והקואליציה המקורבת לממשלת תימן. במקביל לתקיפות רקטיות וכטב\"מים לעבר שטחי סעודיה ולחימה פנימית סביב הערים תאיז ועדן, נרשמות תקריות אבטחה ימיות באזור מצר באב אל-מנדב ובחופי תימן.",
   "fronts": [
    {
     "name": "חזית סעודיה-החות'ים",
     "status": "פעילה עם שיגורי טילים וכטב\"מים לעבר סעודיה ותקיפות נגד בתימן"
    },
    {
     "name": "הזירה הפנימית בתימן",
     "status": "לחימה ומצור סביב תאיז, ועימותים סביב עדן ונמל מוחא"
    },
    {
     "name": "מרחב הים האדום ובאב אל-מנדב",
     "status": "תקריות ימיות וסיכונים לנתיבי סחר"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12161026-01",
     "title": "יירוט טילים וכטב\"מים בסעודיה",
     "summary": "הקואליציה בהובלת סעודיה דיווחה על יירוט טיל שייט וטיל בליסטי וכן כטב\"מים שכוון לעבר אזור הבירה ריאד.",
     "axis": "סעודיה מול החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T23:10:46+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T23:10:46+00:00",
     "last_update_at": "2026-12-16T09:31:48+00:00",
     "what_is_not_verified": "האם כל אמצעי הלחימה יורטו בהצלחה ללא נזק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_c468d64ddcd204bb",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-cruise-missile-launched-houthis",
       "published_at": "2026-12-16T09:31:48+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_ba8bd743757c7cc8",
       "url": "https://www.sabanew.net/viewstory/157821",
       "published_at": "2026-12-16T07:33:53+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_c468d64ddcd204bb",
       "url": "https://www.newarab.com/news/yemens-houthis-say-launched-six-attacks-saudi-arabia",
       "published_at": "2026-12-15T23:10:46+00:00"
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
     "id": "YEMEN-12161026-02",
     "title": "הצהרת החות'ים על תקיפות בסעודיה",
     "summary": "החות'ים הוציאו הצהרה על ביצוע שפע פעולות צבאיות לעבר מטרות שונות בסעודיה בהן מתקני אנרגיה, נמלים ואזורים צבאיים.",
     "axis": "סעודיה מול החות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T15:13:54+00:00",
     "last_update_at": "2026-12-15T23:10:46+00:00",
     "what_is_not_verified": "נכונות הטענות על פגיעה במטרות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-launched-six-attacks-saudi-arabia",
       "published_at": "2026-12-15T23:10:46+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-attacked-saudi-oil-refinery-riyadh-targets",
       "published_at": "2026-12-15T17:46:11+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-they-attacked-saudi-oil-refinery-riyadh-targets",
       "published_at": "2026-12-15T15:13:54+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      },
      {
       "name": "ג'ובייל, סעודיה",
       "lat": 27.0007,
       "lon": 49.6532
      }
     ]
    },
    {
     "id": "YEMEN-12161026-03",
     "title": "תקיפות סעודיות בתימן",
     "summary": "כוחות הקואליציה תקפו מטרות בתימן, בין היתר מוקדים בעיר מוחא ובסעדה, וגרמו לנפגעים בנפש.",
     "axis": "סעודיה מול החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T15:13:54+00:00",
     "last_update_at": "2026-12-15T23:10:46+00:00",
     "what_is_not_verified": "זהות הנפגעים המדויקת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-launched-six-attacks-saudi-arabia",
       "published_at": "2026-12-15T23:10:46+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-they-attacked-saudi-oil-refinery-riyadh-targets",
       "published_at": "2026-12-15T15:13:54+00:00"
      }
     ],
     "places": [
      {
       "name": "מוחא, תימן",
       "lat": 13.3179,
       "lon": 43.2501
      },
      {
       "name": "סעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-12161026-04",
     "title": "השתלטות בלתי חוקית על כלי שיט מול חופי תימן",
     "summary": "סוכנות סחר ימי דיווחה על עלייה של אנשים בלתי מורשים על גבי אוניית צובר מדרום לנישתוט בתימן, כאשר הצוות נעל במצודה והשתלט מחדש על האונייה.",
     "axis": "הים האדום ומצר באב אל-מנדב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T15:59:54+00:00",
     "last_update_at": "2026-12-15T22:56:28+00:00",
     "what_is_not_verified": "זהותם המדויקת של הפולשים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_c165fd6f59d48173",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-reports-illegal-boarding-vessel-gulf-aden",
       "published_at": "2026-12-15T22:56:28+00:00"
      },
      {
       "source_id": "src_gcaptain",
       "source_root_id": "fh_01de26632c3f2a4e",
       "url": "https://gcaptain.com/bulk-carrier-boarded-off-yemen-as-crew-shelters-in-citadel/",
       "published_at": "2026-12-15T15:59:54+00:00"
      }
     ],
     "places": [
      {
       "name": "נישתוט, תימן",
       "lat": 15.8233,
       "lon": 52.186
      }
     ]
    },
    {
     "id": "YEMEN-12161026-05",
     "title": "החמרת המצור והלחימה בעיר תאיז",
     "summary": "לחימה עזה והחמרה במצור שהטילו החות'ים על העיר תאיז בתימן, המובילה לסגירת בתי ספר ופגיעה באזרחים.",
     "axis": "הלחימה בתימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T15:46:34+00:00",
     "last_update_at": "2026-12-16T07:33:00+00:00",
     "what_is_not_verified": "היקף הנזקים המדויק במוסדות החינוך",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_bc089c7aacac0f19",
       "url": "https://www.newarab.com/news/trump-threatens-hit-irans-pickaxe-qatar-increases-diplomacy",
       "published_at": "2026-12-16T07:33:00+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_bc089c7aacac0f19",
       "url": "https://www.al-monitor.com/originals/2026/12/besieged-yemeni-city-dental-student-fills-shuttered-schools",
       "published_at": "2026-12-15T17:46:29+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_bc089c7aacac0f19",
       "url": "https://www.sabanew.net/viewstory/157786",
       "published_at": "2026-12-15T15:46:34+00:00"
      }
     ],
     "places": [
      {
       "name": "תאיז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12161026-06",
     "title": "תקיפת בסיס משמר החופים בעדן",
     "summary": "כוחות החות'ים תקפו בסיס משמר חופים בעדן באמצעות כלי טיס.",
     "axis": "הלחימה בתימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T15:13:54+00:00",
     "last_update_at": "2026-12-15T15:13:54+00:00",
     "what_is_not_verified": "היקף הנזק המלא בבסיס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-they-attacked-saudi-oil-refinery-riyadh-targets",
       "published_at": "2026-12-15T15:13:54+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    }
   ],
   "not_verified": [
    "ההצלחה המלאה של יירוטי כלל הטילים והכטב\"מים בשמי סעודיה",
    "היקף הנפגעים והנזקים המדויק בכל אתר שהותקף על ידי שני הצדדים",
    "הזהות המדויקת של הגורמים שהשתלטו על האונייה מול חופי נישתוט"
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
     "value": 3.3565,
     "unit": "ILS",
     "change_pct": 1.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "פגיעה בתשתיות אסטרטגיות, כלכליות וצבאיות בסעודיה"
     ],
     "inferred": [
      "הרחבת חזית העימות מול ברית סעודיה במקביל לאירועים אזוריים רחבים",
      "הפעלת לחץ צבאי וימי באזור הים האדום ובאב אל-מנדב"
     ],
     "forecast": [
      "המשך שיגורים לעבר יעדים בסעודיה",
      "הגברת פעילות ימית מאיימת בנתיבי השיט"
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "יירוט והגנה על המרחב האווירי והתשתיות של המדינה",
      "תמיכה בממשלת תימן המוכרת בינלאומית"
     ],
     "inferred": [
      "בלימת התקדמות החות'ים באזורים אסטרטגיים לחופי הים האדום ובאב אל-מנדב",
      "תגובה צבאית ישירה נגד מטרות חות'יות בתימן"
     ],
     "forecast": [
      "המשך תקיפות אוויריות נגד מעוזי החות'ים בתימן",
      "שמירה על כוננות עליונה להגנה על מתקני אנרגיה ואוכלוסייה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/besieged-yemeni-city-dental-student-fills-shuttered-schools",
     "accessed_at": "2026-12-16T10:26:05+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/bulk-carrier-boarded-off-yemen-as-crew-shelters-in-citadel/",
     "accessed_at": "2026-12-16T10:26:05+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-reports-illegal-boarding-vessel-gulf-aden",
     "accessed_at": "2026-12-16T10:26:05+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthis-say-they-attacked-saudi-oil-refinery-riyadh-targets",
     "accessed_at": "2026-12-16T10:26:05+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157786",
     "accessed_at": "2026-12-16T10:26:05+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T17:18:01+00:00",
  "changes": {
   "YEMEN-12161026-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "יירוט כטב\"מים וטילים ששוגרו על ידי החות'ים לעבר סעודיה ואיומים על נמל ג'דה",
    "score": 1.0
   },
   "YEMEN-12161026-02": {
    "kind": "new"
   },
   "YEMEN-12161026-03": {
    "kind": "new"
   },
   "YEMEN-12161026-04": {
    "kind": "up",
    "from": "initial",
    "to": "verified",
    "prev": "עליה בלתי מורשית של חמושים על ספינת צובר מול חופי תימן",
    "score": 1.0
   },
   "YEMEN-12161026-05": {
    "kind": "possible",
    "prev": "הסלמה בלחימה ונפגעים אזרחיים מתקיפות במחוז תעז",
    "score": 0.4
   },
   "YEMEN-12161026-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפת כטב\"ם חות'י נגד בסיס משמר החופים בעדן",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-16T1018__iran-202612161018.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-16T10:18:07+00:00",
   "window": {
    "from": "2026-12-15T10:18:07+00:00",
    "to": "2026-12-16T10:18:07+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612161018"
   },
   "summary": "העימות בין איראן לבין ארה\"ב וישראל מתמקד בלחץ כלכלי, מצור ימי ואיומים על תשתיות הגרעין. במצר הורמוז ובמפרץ הפרסי מתרחשות תקריות ימיות הכוללות תפיסת כלי שיט אוטונומיים אמריקאיים ופגיעות מוקשים, במקביל לאיומי תקיפה הדדיים בין טראמפ וההנהגה האיראנית. במקביל, בעיראק פועל הממשל לפירוק מיליציות המזוהות עם טהראן, בעוד ישראל ושותפותיה מעלות את רמת המוכנות הצבאית.",
   "fronts": [
    {
     "name": "זירת המפרץ הפרסי ומצר הורמוז",
     "status": "חיכוך ימי ישיר הכולל תפיסת כלים בלתי מאוישים, איומים לפריצת מצור ופגיעות מוקשים"
    },
    {
     "name": "זירת הגרעין והעימות הצבאי הישיר",
     "status": "איומי תקיפה מפורשים מצד ארה\"ב וישראל נגד אתרי גרעין, והעלאת כוננות ישראלית"
    },
    {
     "name": "הזירה המדינית-כלכלית",
     "status": "החרפת העיצומים האמריקאיים על נפט וטיסות, מול ניסיונות עקיפה איראניים"
    },
    {
     "name": "זירת השלוחות בעיראק ובלבנון",
     "status": "לחץ פנימי לפירוק כוחות פרו-איראניים בעיראק וקריאות להגבלת חיזבאללה בלבנון"
    }
   ],
   "events": [
    {
     "id": "IRAN-12161018-01",
     "title": "תפיסת כלי שיט בלתי מאויש אמריקאי במצר הורמוז בידי משמרות המהפכה",
     "summary": "חיל הים של משמרות המהפכה הודיע כי תפס כלי שיט אוטונומי בלתי מאויש שלישי של ארה\"ב מדגם קורסייר במצר הורמוז, והחרים את גופו, המכ\"ם והמצלמות שלו.",
     "axis": "המפרץ הפרסי ומצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T17:34:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T17:34:01+00:00",
     "last_update_at": "2026-12-16T08:01:37+00:00",
     "what_is_not_verified": "אין אישור עצמאי או תגובה אמריקאית לתפיסת כלי השיט ולמספרי האבדות הנטענים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86351371/IRGC-Navy-says-it-seized-third-US-unmanned-surface-vessel-in",
       "published_at": "2026-12-16T08:01:37+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-captures-third-us-unmanned-vessel-strait-hormuz-irgc-says",
       "published_at": "2026-12-15T18:36:06+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135326",
       "published_at": "2026-12-15T17:34:01+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12161018-02",
     "title": "פגיעת מוקש ימי במכלית נפט במזרח מצר הורמוז",
     "summary": "חיל הים האיראני דיווח כי מכלית נפט שחדרה לאזור מוגבל ממזרח למצר הורמוז חרף התראות מוקדמות נפגעה ממוקש ימי ועלתה באש.",
     "axis": "המפרץ הפרסי ומצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T08:37:35+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T08:37:35+00:00",
     "last_update_at": "2026-12-16T08:37:35+00:00",
     "what_is_not_verified": "זהות המכלית ומצבה הנוכחי אינם מפורטים ולא אומתו ממקור חיצוני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86351533/Tanker-catches-fire-after-striking-sea-mine-near-Strait-of-Hormuz",
       "published_at": "2026-12-16T08:37:35+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12161018-03",
     "title": "היערכות והצהרות איראניות לשבירת המצור הימי האמריקאי",
     "summary": "בכירים ביטחוניים באיראן הצהירו כי התוכניות לפריצת המצור הימי האמריקאי מוכנות ונמצאות בביצוע, כולל מתן הוראות לצבא לפגוע בכלי שיט אמריקאיים בטווח מסוים.",
     "axis": "המפרץ הפרסי ומצר הורמוז",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T11:12:01+00:00",
     "last_update_at": "2026-12-16T09:38:28+00:00",
     "what_is_not_verified": "היקף הפעולות המעשיות של שבירת המצור והאם ייושמו תקיפות בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86351625/Blockade-breaking-plans-ready-to-be-implemented-when-due-Iran-s",
       "published_at": "2026-12-16T09:38:28+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-taking-concrete-steps-break-us-blockade-top-security-official-says",
       "published_at": "2026-12-15T20:12:37+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135310",
       "published_at": "2026-12-15T11:12:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12161018-04",
     "title": "איומי טראמפ בתקיפת אתר הר המכוש באיראן",
     "summary": "נשיא ארה\"ב דונלד טראמפ הצהיר כי וושינגטון תתקוף את אתר הגרעין התת-קרקעי הר המכוש אם איראן תפעל בו, והדגיש כי לעולם לא יאפשר לה להשיג נשק גרעיני.",
     "axis": "ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T00:00:53+00:00",
     "last_update_at": "2026-12-16T06:18:00+00:00",
     "what_is_not_verified": "מצב הפעילות הנוכחי באתר הר המכוש והיקף ההרס הנטען במתקני הגרעין האחרים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_g20",
       "url": "https://t.me/abualiexpress/135338",
       "published_at": "2026-12-16T06:18:00+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_g20",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22075564",
       "published_at": "2026-12-16T00:00:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12161018-05",
     "title": "הוראת ממשלת עיראק לפרק שלוש חטיבות של גדודי חיזבאללה",
     "summary": "ראש ממשלת עיראק הורה על פירוק שלוש חטיבות ומפקדת מבצעים של ארגון גדודי חיזבאללה הנתמך בידי איראן ועל העברת אמצעי הלחימה שלהן למדינה.",
     "axis": "הזירה העיראקית ושלוחות איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T19:46:41+00:00",
     "last_update_at": "2026-12-16T00:21:46+00:00",
     "what_is_not_verified": "האם הנשק והמתקנים הועברו בפועל לרשויות המדינה בעיראק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612169992",
       "published_at": "2026-12-16T00:21:46+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50497",
       "published_at": "2026-12-15T20:55:54+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iraq-pm-escalates-crackdown-powerful-iran-backed-militia",
       "published_at": "2026-12-15T19:46:41+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12161018-06",
     "title": "פניית איראן לארגון הימאות הבינלאומי נגד כוחות ארה\"ב",
     "summary": "איראן הודיעה כי תגיש תלונה לארגון הימאות הבינלאומי בגין שימוש לרעה של כוחות צבא ארה\"ב בערוץ רדיו ימי לשעת חירום במפרץ הפרסי.",
     "axis": "המפרץ הפרסי ומצר הורמוז",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T09:19:07+00:00",
     "last_update_at": "2026-12-16T09:19:07+00:00",
     "what_is_not_verified": "מועד הגשת הפנייה הרשמית ותגובת ארגון הימאות הבינלאומי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86351587/Iran-to-take-US-misuse-of-maritime-emergency-channel-to-IMO",
       "published_at": "2026-12-16T09:19:07+00:00"
      }
     ],
     "places": [
      {
       "name": "המפרץ הפרסי",
       "lat": 36.3237,
       "lon": 50.012
      }
     ]
    },
    {
     "id": "IRAN-12161018-07",
     "title": "האשמות איראניות על פגיעת הסנקציות האמריקאיות באספקת תרופות",
     "summary": "סגן שר החוץ של איראן האשים את ארה\"ב בהטלת עיצומים על טיסות הנושאות תרופות ומזון, וכינה צעדים אלה פשעי מלחמה.",
     "axis": "ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T20:16:52+00:00",
     "last_update_at": "2026-12-16T10:03:18+00:00",
     "what_is_not_verified": "היקף החסימה בפועל של משלוחי תרופות ומזון לנמלי התעופה באיראן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86351663/Iran-Sanctioning-flights-carrying-medicine-constitutes-war-crime",
       "published_at": "2026-12-16T10:03:18+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-us-sanctions-blocking-food-and-medicine",
       "published_at": "2026-12-15T20:16:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12161018-08",
     "title": "מגעים ותיאום ביטחוני בין ישראל לארה\"ב בנושא האיום האיראני",
     "summary": "שר הביטחון הישראלי שוחח עם השליח האמריקאי המיוחד סטיב ויטקוף על האיום האיראני, במקביל לדיווח על העלאת רמת המוכנות של פיקוד העורף בישראל לקראת אפשרות של תקיפה.",
     "axis": "ישראל-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T17:24:23+00:00",
     "last_update_at": "2026-12-16T08:52:18+00:00",
     "what_is_not_verified": "ההחלטה הסופית לגבי תקיפה צבאית ישראלית או מועדה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "fh_dd3b82b84d1bee29",
       "url": "https://www.maariv.co.il/breaking-news/article-1399249",
       "published_at": "2026-12-16T08:52:18+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_dd3b82b84d1bee29",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israels-new-defence-minister-us-envoy-discuss-iranian-threat",
       "published_at": "2026-12-15T17:24:23+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מידת הנזק המדויקת למתקני הגרעין האיראניים עד כה",
    "הטענה בדבר תפיסת כלי שיט אמריקאי שלישי ומספר האבדות האמריקאיות",
    "היקף הפגיעה של תקיפות ישראליות במשק הגז והאנרגיה באיראן",
    "הערכות נשיא לבנון בדבר מצבו המפורק של חיזבאללה וניהולו הישיר בידי משמרות המהפכה"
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
     "value": 3.3565,
     "unit": "ILS",
     "change_pct": 1.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי האמריקאי על נמלי המדינה לפי לוח זמנים מוגדר",
      "המשך יצוא הנפט והרחבת קשרי הסחר החלופיים חרף העיצומים",
      "הגנה על חופש השיט ומניעת שימוש צבאי אמריקאי בערוצי חירום ימיים"
     ],
     "inferred": [
      "הרתעת ארה\"ב וישראל מתקיפת אתר הר המכוש באמצעות הסלמה ימית",
      "שמירה על השפעת השלוחות האזוריות תוך צמצום מעורבות ישירה בלבנון ובעיראק"
     ],
     "forecast": [
      "המשך הטרדות ימיות ויירוט כלים אמריקאיים במפרץ הפרסי תוך הימנעות ממלחמה כוללת",
      "הגברת המאמצים הדיפלומטיים והכלכליים מול מדינות אפריקה ורוסיה לעקיפת המצור"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "מניעה מוחלטת של השגת נשק גרעיני בידי איראן",
      "תקיפת האתר התת-קרקעי בהר המכוש במקרה של חידוש הפעילות בו",
      "ניתוק מקורות ההכנסה של איראן באמצעות אכיפת מצור ימי ועיצומים בינלאומיים"
     ],
     "inferred": [
      "בידוד כלכלי ומדיני מלא של איראן במטרה לכפות עליה ויתורים אסטרטגיים",
      "החלשת רשת המיליציות הפרו-איראניות במזרח התיכון באמצעות בני ברית אזוריים"
     ],
     "forecast": [
      "המשך שימוש בכלים בלתי מאוישים לאיסוף מודיעין במפרץ הפרסי",
      "הידוק שיתוף הפעולה המבצעי והמודיעיני עם ישראל וסעודיה כנגד טהראן"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת נשק גרעיני מאיראן כפי שהצהירו הדרגים המדיניים והביטחוניים",
      "המשך תיאום אסטרטגי וביטחוני הדוק עם הממשל האמריקאי"
     ],
     "inferred": [
      "היערכות עורפית ומבצעית לאפשרות של עימות צבאי ישיר ותקיפת מתקנים באיראן",
      "פגיעה בתשתיות אסטרטגיות איראניות להעמקת הלחץ הכלכלי על המשטר"
     ],
     "forecast": [
      "שמירה על כוננות גבוהה בפיקוד העורף לקראת פעולה אפשרית",
      "קידום פגישות תיאום מדיניות-ביטחוניות בוושינגטון לגיבוש מענה לאיום האיראני"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iraq-pm-escalates-crackdown-powerful-iran-backed-militia",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612169992",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86351663/Iran-Sanctioning-flights-carrying-medicine-constitutes-war-crime",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22075564",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1399249",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israels-new-defence-minister-us-envoy-discuss-iranian-threat",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135338",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50497",
     "accessed_at": "2026-12-16T10:18:07+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T17:02:20+00:00",
  "changes": {
   "IRAN-12161018-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "דרישה סעודית להחזרת תנועת השיט הסדירה במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12161018-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "פגיעה במכליות נפט ממזרח למצר הורמוז",
    "score": 1.0
   },
   "IRAN-12161018-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "איומים איראניים לתקיפת כוחות מצור אמריקאיים ולפגיעה בישראל",
    "score": 1.0
   },
   "IRAN-12161018-04": {
    "kind": "new"
   },
   "IRAN-12161018-05": {
    "kind": "new"
   },
   "IRAN-12161018-06": {
    "kind": "new"
   },
   "IRAN-12161018-07": {
    "kind": "new"
   },
   "IRAN-12161018-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הצהרות נשיא ארה\"ב על המדיניות מול איראן והתיאום עם ישראל",
    "score": 0.65
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-16T1024__ukraine-202612161024.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-16T10:24:15+00:00",
   "window": {
    "from": "2026-12-15T10:24:15+00:00",
    "to": "2026-12-16T10:24:15+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612161024"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת לאורך החזיתות בחרקוב ובזפוריז'יה, לצד חילופי מהלומות טילים עמוקות בעורף הרוסי והאוקראיני. במקביל להסלמה הצבאית, הצדדים מקיימים עסקת חילופי שבויים רחבת היקף בבלארוס בתיווך אמריקני. בזירה המדינית נרשמת מתיחות גוברת סביב היתכנות המשא ומתן להפסקת אש ולגיטימיות ההנהגות בעקבות פסגת ה-G20.",
   "fronts": [
    {
     "name": "חזית חרקוב",
     "status": "תקיפות טילים רוסיות על העיר ודיווחים על פגיעה באמל\"ח ורכבים קרביים סמוך לעיר."
    },
    {
     "name": "חזית זפוריז'יה",
     "status": "הפגזות ופצצות גולשות רוסיות, לצד פקודות פינוי חובה של יישובים סמוכים לקו המגע."
    },
    {
     "name": "עורף רוסיה",
     "status": "פגיעות טילים אוקראיניות במתקנים תעשייתיים בעומק המדינה, כולל במחוז פרם."
    },
    {
     "name": "עורף אוקראינה",
     "status": "אירועי פיצוץ חבלניים בערי עורף דוגמת אודסה ותקיפות ממושכות על תשתיות ואזרחים."
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12161024-01",
     "title": "עסקת חילופי שבויים נרחבת בין רוסיה לאוקראינה בבלארוס",
     "summary": "הוצאה לפועל של עסקת שחרור שבויי מלחמה בין הצדדים בתיווך אמריקני דרך בלארוס, שכוללת אלפי שבויים ומספר שלבים.",
     "axis": "דיפלומטיה ושבויים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T11:27:21+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T11:27:21+00:00",
     "last_update_at": "2026-12-16T10:14:40+00:00",
     "what_is_not_verified": "המספר הכולל המדויק של המוחלפים שנוי במחלוקת קלה בין הדיווחים (3,404 או 3,408).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/16/france-ukraine-macron-zelenskyy-russia-putin-g20-europe-latest-news",
       "published_at": "2026-12-16T10:14:40+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22077572",
       "published_at": "2026-12-16T10:08:38+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/pressreview/2235939",
       "published_at": "2026-12-16T10:00:01+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2236049",
       "published_at": "2026-12-16T09:49:36+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2236041",
       "published_at": "2026-12-16T09:47:08+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8067998/",
       "published_at": "2026-12-16T09:16:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm4gn138dl9wo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-15T21:32:38+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/ckx27dqq15gjo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-15T17:42:03+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50486",
       "published_at": "2026-12-15T14:17:42+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50481",
       "published_at": "2026-12-15T11:27:21+00:00"
      }
     ],
     "places": [
      {
       "name": "הומל, בלארוס",
       "lat": 52.4239,
       "lon": 31.0132
      },
      {
       "name": "נובה הוטה, בלארוס",
       "lat": 53.6867,
       "lon": 25.573
      }
     ]
    },
    {
     "id": "UKRAINE-12161024-02",
     "title": "פגיעת טיל אוקראיני במפעל בעיר פרם ברוסיה",
     "summary": "טיל ששוגר על ידי כוחות אוקראינה פגע במבנה של מתקן תעשייתי בפרם וגרם לפציעת חמישה עובדים.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T02:16:06+00:00",
     "last_update_at": "2026-12-16T08:57:17+00:00",
     "what_is_not_verified": "האם היעד המדויק שנפגע היה מפעל אבק שריפה כפי שטענו ערוצי טלגרם ופרויקטי ניטור.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/16/ukrainian-missile-strike-hits-russia-s-perm-injuring-five",
       "published_at": "2026-12-16T08:57:17+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/5-injured-in-attack-on-russias-perm-gunpowder-factory-reportedly-on-fire/",
       "published_at": "2026-12-16T03:59:42+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50501",
       "published_at": "2026-12-16T02:16:06+00:00"
      }
     ],
     "places": [
      {
       "name": "פרם, רוסיה",
       "lat": 58.0109,
       "lon": 56.2319
      }
     ]
    },
    {
     "id": "UKRAINE-12161024-03",
     "title": "תקיפות טילים רוסיות על חרקוב",
     "summary": "כוחות צבא רוסיה ביצעו תקיפות טילים על מחוז קייבסקי בעיר חרקוב, שהביאו להרוג אחד ושמונה פצועים.",
     "axis": "חזית חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T09:37:00+00:00",
     "last_update_at": "2026-12-16T09:37:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4195789-russian-missile-strikes-on-kharkiv-kill-one-injure-eight.html",
       "published_at": "2026-12-16T09:37:00+00:00"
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
     "id": "UKRAINE-12161024-04",
     "title": "טענת צבא רוסיה להשמדת משאית כטב\"מים ורכבים משוריינים ליד חרקוב",
     "summary": "גורם ביטחוני רוסי טען כי כוחות רוסיים השמידו משאית אוקראינית שהובילה רחפנים ושני רכבי קרב משוריינים מסוג קוזאק.",
     "axis": "חזית חרקוב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T10:10:03+00:00",
     "last_update_at": "2026-12-16T10:10:03+00:00",
     "what_is_not_verified": "הטענה נשענת על מקור ביטחוני רוסי ללא אימות עצמאי או תיעוד מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2236069",
       "published_at": "2026-12-16T10:10:03+00:00"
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
     "id": "UKRAINE-12161024-05",
     "title": "פינוי חובה בעיירה קומישוואחה במחוז זפוריז'יה",
     "summary": "רשויות מקומיות הודיעו על פינוי חובה של תושבים בעיירה קומישוואחה הסמוכה לקו החזית בשל לחימה פעילה.",
     "axis": "חזית הדרום (זפוריז'יה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T23:07:36+00:00",
     "last_update_at": "2026-12-15T23:07:36+00:00",
     "what_is_not_verified": "סתירה בין הודעת המנהל המקומי של קומישוואחה לבין המנהל המחוזי שלא ציין את העיירה מפורשות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/16/ukraine-orders-a-mandatory-evacuation-of-komyshuvakha-a-town-in-the-zaporizhzhia-region-where-a-russian-airstrike-killed-more-than-70-people-in-november",
       "published_at": "2026-12-15T23:07:36+00:00"
      }
     ],
     "places": [
      {
       "name": "קומישוואחה, אוקראינה",
       "lat": 48.6403,
       "lon": 37.4558
      }
     ]
    },
    {
     "id": "UKRAINE-12161024-06",
     "title": "פיצוץ מכונית בעיר אודסה",
     "summary": "נהג רכב נפצע כתוצאה מפיצוץ במכונית מסוג ב.מ.וו ברחוב ליוסטדורפסקה במחוז קייבסקי שבאודסה.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T08:50:00+00:00",
     "last_update_at": "2026-12-16T08:50:00+00:00",
     "what_is_not_verified": "נסיבות הפיצוץ והגורם העומד מאחוריו נתונים בחקירה משטרתית ולא אומתו סופית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_ca8752fa5ccd7ed2",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8067995/",
       "published_at": "2026-12-16T08:50:00+00:00"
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
     "id": "UKRAINE-12161024-07",
     "title": "הצהרת זלנסקי על נכונות לפרישה בתמורה לסיום המלחמה",
     "summary": "נשיא אוקראינה הצהיר בריאיון כי הוא מוכן להתפטר מתפקידו ולא להתמודד שוב אם הדבר יביא לסיום המלחמה ולקבלת ערבויות ביטחון.",
     "axis": "מדיני ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T00:45:11+00:00",
     "last_update_at": "2026-12-16T10:08:38+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22077572",
       "published_at": "2026-12-16T10:08:38+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/16/if-the-price-is-me-i-m-ready-yesterday-zelensky-says-he-s-ready-to-resign-if-putin-ends-the-war",
       "published_at": "2026-12-16T08:27:51+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/16/ukraine-war-briefing-zelenskyy-step-down-president-to-end-conflict",
       "published_at": "2026-12-16T00:45:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12161024-08",
     "title": "חשיפת רשת רוסית לגיוס זרים ללחימה באמצעות בינה מלאכותית",
     "summary": "חברות טכנולוגיה מערביות חשפו כי חברת מחשוב ממוסקבה השתמשה בכלי בינה מלאכותית מערביים כדי לגייס אזרחים זרים לצבא רוסיה.",
     "axis": "גיוס וכוח אדם",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T02:34:56+00:00",
     "last_update_at": "2026-12-16T09:47:21+00:00",
     "what_is_not_verified": "הנתונים על מספר הנענים והמגויסים בפועל מבוססים על הערכות החברות החוקרות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/16/a-russian-it-firm-used-chatgpt-and-claude-to-recruit-foreigners-for-the-war-in-ukraine-it-barely-recruited-anyone-and-ended-up-getting-scammed-itself",
       "published_at": "2026-12-16T09:47:21+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-firm-used-ai-to-lure-foreign-recruits-into-war-against-ukraine-tech-companies-say/",
       "published_at": "2026-12-16T02:34:56+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    },
    {
     "id": "UKRAINE-12161024-09",
     "title": "הצטרפות בלגיה לקואליציה האירופית נגד טילים בליסטיים",
     "summary": "בלגיה השתתפה לראשונה במפגש הקואליציה האירופית להגנה מפני טילים בליסטיים שנערך בפריז למען אוקראינה.",
     "axis": "סיוע צבאי וקואליציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T08:00:00+00:00",
     "last_update_at": "2026-12-16T08:00:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4195747-belgium-joins-antiballistic-coalition-for-ukraine.html",
       "published_at": "2026-12-16T08:00:00+00:00"
      }
     ],
     "places": [
      {
       "name": "פריז, צרפת",
       "lat": 48.8535,
       "lon": 2.3484
      }
     ]
    },
    {
     "id": "UKRAINE-12161024-10",
     "title": "השמטת המלחמה באוקראינה מהצהרת הסיכום של פסגת ה-G20",
     "summary": "מנהיגי פסגת ה-G20 במיאמי אימצו הצהרת סיכום שלא כללה כל אזכור למלחמה בין רוסיה לאוקראינה, חרף דיונים נרחבים בנושא במהלך הפסגה.",
     "axis": "זירה בין-לאומית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T08:47:00+00:00",
     "last_update_at": "2026-12-16T09:02:45+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/16/g20-summit-s-final-declaration-omits-any-mention-of-russia-s-war-against-ukraine",
       "published_at": "2026-12-16T09:02:45+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8067994/",
       "published_at": "2026-12-16T08:47:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מיאמי, ארצות הברית",
       "lat": 25.7742,
       "lon": -80.1936
      }
     ]
    }
   ],
   "not_verified": [
    "טענת רוסיה על השמדת משאית רחפנים ושני משורייני קוזאק במחוז חרקוב.",
    "הדיווחים הלא רשמיים כי היעד שהותקף בפרם הוא מפעל לייצור אבק שריפה.",
    "הנתון המדויק לגבי סך השבויים המשתחררים בעסקה (3,404 לעומת 3,408).",
    "ההיקף המדויק של יישובי הפינוי בזפוריז'יה והכללת קומישוואחה בהנחיות הרשמיות של המחוז.",
    "נסיבות פיצוץ הרכב הממולכד באודסה והקשר הישיר שלו לפעילות חבלה רוסית.",
    "נתוני המטה הכללי של צבא אוקראינה על אבדות הכוחות הרוסיים."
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
     "value": 1.0733,
     "unit": "USD",
     "change_pct": -0.2,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "השבת כל השבויים והילדים המוחזקים בידי רוסיה לשטח המדינה.",
      "השגת הסדר שיכלול ערבויות ביטחון מוצקות עבור המדינה."
     ],
     "inferred": [
      "הפעלת לחץ צבאי על מתקנים תעשייתיים בתוך רוסיה לשיבוש מאמץ המלחמה.",
      "שימור התמיכה והקואליציות הביטחוניות האירופיות להגנה אווירית."
     ],
     "forecast": [
      "המשך דרישה לערבויות בינלאומיות מחייבות לפני כל ויתור על תפקידים שלטוניים.",
      "החרפת התקיפות הממוקדות על תשתיות צבאיות רוסיות בעומק העורף."
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "דרישה לכינון שלטון לגיטימי באוקראינה באמצעות בחירות כתנאי להסכם שלום.",
      "המשך הפעולות הצבאיות עד למימוש היעדים המבצעיים."
     ],
     "inferred": [
      "ערעור מעמדו הבינלאומי והפנימי של נשיא אוקראינה כדי לפגוע בלגיטימיות שלטונו.",
      "המשך שחיקת מערכי ההגנה האוקראיניים והרחבת השליטה בשטחים בחזיתות השונות."
     ],
     "forecast": [
      "המשך העלאת תנאים מוקדמים פוליטיים במטרה לעכב משא ומתן מהותי.",
      "המשך הפעלת לחץ באמצעות תקיפות ארוכות טווח נגד ערי אוקראינה."
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "דחיפה לקידום עסקת שלום מיידית בין רוסיה לאוקראינה.",
      "תביעה מקייב לקיים בחירות לנשיאות על אף מצב המלחמה."
     ],
     "inferred": [
      "הפעלת לחץ מדיני ופומבי על ההנהגה האוקראינית להתגמש לקראת שיחות.",
      "הצגת תיווך הומניטרי מוצלח בעסקאות שבויים כמנוף למשא ומתן רחב יותר."
     ],
     "forecast": [
      "המשך הגברת הלחץ הדיפלומטי על קייב לבצע צעדים פוליטיים פנימיים.",
      "ניסיונות חוזרים לייצר הפסקות אש קצרות מועד כבסיס להסדר כולל."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/ckx27dqq15gjo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/16/ukraine-war-briefing-zelenskyy-step-down-president-to-end-conflict",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22077572",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/russian-firm-used-ai-to-lure-foreign-recruits-into-war-against-ukraine-tech-companies-say/",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/16/g20-summit-s-final-declaration-omits-any-mention-of-russia-s-war-against-ukraine",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8067994/",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2236069",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50501",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4195747-belgium-joins-antiballistic-coalition-for-ukraine.html",
     "accessed_at": "2026-12-16T10:24:15+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T17:11:53+00:00",
  "changes": {
   "UKRAINE-12161024-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "ביצוע השלב הראשון של עסקת חילופי שבויים רחבה בין רוסיה לאוקראינה",
    "score": 1.0
   },
   "UKRAINE-12161024-02": {
    "kind": "new"
   },
   "UKRAINE-12161024-03": {
    "kind": "new"
   },
   "UKRAINE-12161024-04": {
    "kind": "possible",
    "prev": "תקיפת כטב\"ם רוסי בחרקוב",
    "score": 0.633
   },
   "UKRAINE-12161024-05": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הוראת פינוי חובה באחד-עשר יישובים במחוז זפוריז'יה",
    "score": 0.65
   },
   "UKRAINE-12161024-06": {
    "kind": "new"
   },
   "UKRAINE-12161024-07": {
    "kind": "new"
   },
   "UKRAINE-12161024-08": {
    "kind": "new"
   },
   "UKRAINE-12161024-09": {
    "kind": "new"
   },
   "UKRAINE-12161024-10": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "התעמתות מנהיגי המערב מול נשיא רוסיה בפסגת ה-G20",
    "score": 0.817
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-16T1042__north-202612161042.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-16T10:42:36+00:00",
   "window": {
    "from": "2026-12-15T10:42:36+00:00",
    "to": "2026-12-16T10:42:36+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612161042"
   },
   "summary": "בגזרה הצפונית מתחדדת המתיחות הפנימית בלבנון סביב ניסיונות הממשלה לפרק את חזבאללה מנשקו, לצד פעילות מבצעית והפגזות צה\"ל בדרום המדינה. במקביל, הממשל החדש בסוריה ממשיך לבסס לגיטימציה וקשרים עם מדינות ערב וחברות מערביות, תוך הידוק שיתוף הפעולה הצבאי עם ערב הסעודית. בזירה האזורית מסתמן חיכוך גובר בין ישראל לטורקיה על רקע תוכניות ארצות הברית לאספקת מטוסי קרב מתקדמים לאנקרה.",
   "fronts": [
    {
     "name": "דרום לבנון וגבול הצפון",
     "status": "חיכוך מבצעי מתמשך הכולל הריסות וירי צה\"ל לצד אירועי זיהוי שגוי"
    },
    {
     "name": "לבנון - הזירה הפנימית",
     "status": "הסלמה פוליטית ואלימות רחוב בביירות סביב דרישת הממשלה לפרק את חזבאללה מנשקו"
    },
    {
     "name": "סוריה - שיקום ודיפלומטיה",
     "status": "התייצבות שלטונית, חידוש קשרים דיפלומטיים והסכמי ביטחון ותשתיות"
    },
    {
     "name": "ציר ישראל - טורקיה",
     "status": "מתיחות צפויה סביב עסקאות נשק אמריקאיות ואיזון העוצמה הצבאית"
    }
   ],
   "events": [
    {
     "id": "NORTH-12161042-01",
     "title": "פעילות מבצעית וירי כוחות צה\"ל בדרום לבנון",
     "summary": "כוחות צה\"ל ביצעו עבודות הריסה, פיצוץ חומרי נפץ סמוך לבית ספר בעיירה אל-חיאם, ירי ארטילרי ונק\"ל בדרום לבנון, ובמקביל שוגר מיירט לעבר כלי רכב צבאי של צה\"ל עקב זיהוי שגוי.",
     "axis": "גבול ישראל-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T22:24:30+00:00",
     "last_update_at": "2026-12-16T10:15:37+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים כתוצאה מהפיצוצים וההפגזות בדרום לבנון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-carry-out-demolition-shelling-gunfire-in-southern-lebanon/4161094",
       "published_at": "2026-12-16T10:15:37+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/trump-threatens-hit-irans-pickaxe-qatar-increases-diplomacy",
       "published_at": "2026-12-16T07:33:00+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25843",
       "published_at": "2026-12-15T22:24:30+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-חיאם, לבנון",
       "lat": 33.3272,
       "lon": 35.609
      }
     ]
    },
    {
     "id": "NORTH-12161042-02",
     "title": "הפגנות ועימותים אלימים בביירות על רקע ניסיונות פירוק חזבאללה מנשקו",
     "summary": "עימותים פרצו בבירת לבנון בין כוחות הביטחון למפגינים תומכי חזבאללה, על רקע הצהרות הממשלה על כוונה לפרק את הארגון מנשקו ומחאות של סקטור החינוך להגנה על ההתנגדות.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T16:54:01+00:00",
     "last_update_at": "2026-12-16T10:10:03+00:00",
     "what_is_not_verified": "דיווחים על קבלת תשלום כספי יומי על ידי מפגינים תמורת השתתפות במהומות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/163672/",
       "published_at": "2026-12-16T10:10:03+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/cwkgr51gxm90o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-16T06:13:18+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/c3rrgyz9gj4qo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-16T06:09:13+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50495",
       "published_at": "2026-12-15T18:58:51+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/opinion/how-lebanon-can-confront-hezbollah-without-breaking-state",
       "published_at": "2026-12-15T16:54:01+00:00"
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
     "id": "NORTH-12161042-03",
     "title": "העברת חקירת משאית חומרי הנפץ למועצת השיפוט העליונה בלבנון",
     "summary": "ממשלת לבנון העבירה את הטיפול בפרשת תפיסת משאית חומרי הנפץ בדהר אל-בידר למועצת השיפוט העליונה, כאשר לפי פרסומים החקירה עשויה להגיע עד למזכ\"ל חזבאללה.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T16:54:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T16:54:01+00:00",
     "last_update_at": "2026-12-16T08:39:23+00:00",
     "what_is_not_verified": "הכוונה הרשמית לזמן ולחקור ישירות את נעים קאסם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135347",
       "published_at": "2026-12-16T08:39:23+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/opinion/how-lebanon-can-confront-hezbollah-without-breaking-state",
       "published_at": "2026-12-15T16:54:01+00:00"
      }
     ],
     "places": [
      {
       "name": "דהר אל-בידר, לבנון",
       "lat": 33.8103,
       "lon": 35.7619
      }
     ]
    },
    {
     "id": "NORTH-12161042-04",
     "title": "עימות דיפלומטי חריף בין איראן לארצות הברית על המצב בלבנון",
     "summary": "שר החוץ של איראן גינה בחריפות את שגריר ארצות הברית בביירות בעקבות אמירותיו נגד חזבאללה ובסיס תמיכתו, והאשים את וושינגטון באיומים ובהתערבות בוטה בענייניה הפנימיים של לבנון.",
     "axis": "ציר ארה\"ב - איראן בלבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T21:13:32+00:00",
     "last_update_at": "2026-12-16T10:20:04+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_14911056945e9db6",
       "url": "https://english.almanar.com.lb/article/163682/",
       "published_at": "2026-12-16T10:20:04+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_364545e4660fe2c1",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-accuses-us-envoy-meddling-lebanons-affairs",
       "published_at": "2026-12-15T21:13:32+00:00"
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
     "id": "NORTH-12161042-05",
     "title": "סוריה וערב הסעודית יקיימו קורסי אימון צבאי משותפים",
     "summary": "סוריה וערב הסעודית מתכננות להשיק בקרוב אימונים צבאיים משותפים בתחומי המאבק בטרור והגנת הגבולות, במסגרת הסכם שיתוף פעולה צבאי שנחתם ביניהן.",
     "axis": "סוריה - מדינות ערב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T10:27:35+00:00",
     "last_update_at": "2026-12-16T10:27:35+00:00",
     "what_is_not_verified": "התאריכים והמיקומים המדויקים שבהם ייערכו האימונים המשותפים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-saudi-arabia-to-launch-joint-military-training-courses-soon-/4161113",
       "published_at": "2026-12-16T10:27:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12161042-06",
     "title": "סוריה העניקה רישיון רשמי להפעלת שירותי אינטרנט לווייני של סטארלינק",
     "summary": "משרד התקשורת ורשות הסדרת התקשורת בסוריה חתמו על רישיון לחברת ספייס אקס להפעלת שירותי סטארלינק ברחבי המדינה כדי לשקם את תשתיות התקשורת.",
     "axis": "סוריה - פנים ושיקום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T12:32:23+00:00",
     "last_update_at": "2026-12-16T00:52:02+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_7d1635b8521c7d9a",
       "url": "https://www.newarab.com/news/syria-authorises-spacex-provide-starlink-internet-services",
       "published_at": "2026-12-16T00:52:02+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_7d1635b8521c7d9a",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-licenses-spacex-to-provide-starlink-internet-services/",
       "published_at": "2026-12-15T20:15:40+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_7d1635b8521c7d9a",
       "url": "https://t.me/alexmehacarmel/50484",
       "published_at": "2026-12-15T12:32:23+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12161042-07",
     "title": "מרוקו חידשה את הייצוג הדיפלומטי בסוריה ברמת שגריר",
     "summary": "מלך מרוקו מינה שגריר חדש לדמשק, ובכך סיים תקופה של כארבע-עשרה שנים ללא שגריר מרוקאי בסוריה.",
     "axis": "סוריה - מדינות ערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T21:16:53+00:00",
     "last_update_at": "2026-12-15T21:16:53+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_map",
       "url": "https://english.enabbaladi.net/archives/2026/12/morocco-appoints-first-ambassador-to-syria-since-2012/",
       "published_at": "2026-12-15T21:16:53+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12161042-08",
     "title": "התרעות לחיכוך ביחסי ישראל וטורקיה ברקע עסקאות נשק אמריקאיות",
     "summary": "גורם במשרד ההגנה האמריקאי העריך כי צפויה מתיחות משמעותית בין ישראל לטורקיה, כאשר בישראל נערכים לניסיונות בלימת אספקת מטוסי חמקן אמריקאיים לטורקיה.",
     "axis": "ישראל - טורקיה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-15T23:19:09+00:00",
     "last_update_at": "2026-12-16T10:02:55+00:00",
     "what_is_not_verified": "מועד ומהות הצעדים המעשיים שבהם יתבטא המשבר בין המדינות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1399281",
       "published_at": "2026-12-16T10:02:55+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1zaw11yzxl",
       "published_at": "2026-12-15T23:19:09+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "ציטוטים משיחה סגורה שיוחסו לנשיא לבנון ג'וזף עאון לפיהם חזבאללה מפורק וקריסתו קרובה",
    "דיווחים על כוונה רשמית של מועצת השיפוט הלבנונית לחקור את מזכ\"ל חזבאללה נעים קאסם",
    "הטענה לפיה מפגינים שנעצרו במהומות בביירות קיבלו שכר יומי מחזבאללה",
    "אופי ומועד הדרמה הצפויה בין ישראל לטורקיה כפי שטען יועץ במשרד ההגנה האמריקאי"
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
     "value": 3.3565,
     "unit": "ILS",
     "change_pct": 1.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-15T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "פירוק חזבאללה מנשקו",
      "העברת חקירות ביטחוניות חמורות להכרעת מועצת השיפוט העליונה",
      "ביסוס ריבונות בלעדית של מוסדות המדינה על החזקת כלי נשק"
     ],
     "inferred": [
      "ניצול מצוקתו של חזבאללה כדי לצמצם את אחיזתו הצבאית והפוליטית במדינה",
      "מניעת היגררות המדינה למלחמה אזורית נוספת"
     ],
     "forecast": [
      "המשך מאמצי אכיפה וחיכוך פוליטי חריף מול חזבאללה תוך זהירות מגלישה למלחמת אזרחים"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "שמירה על קיום ההתנגדות וכלי נשקה נגד כוחות צה\"ל",
      "דחיית הלחצים והאיומים מצד ארצות הברית וממשלת לבנון"
     ],
     "inferred": [
      "הפעלת כוח הרחוב ומחאות עממיות כדי להרתיע את הממשלה מנקיטת צעדים משפטיים וצבאיים נגדו",
      "שימור רשת ההשפעה והשליטה המוניציפלית בקרב האוכלוסייה השיעית"
     ],
     "forecast": [
      "המשך גיוס תומכים להפגנות בביירות והתנגדות לכל ניסיון לחקור את בכיריו"
     ]
    },
    {
     "actor": "הממשל בסוריה",
     "declared": [
      "שיקום תשתיות המדינה וחיבור אזורים מרוחקים לרשת האינטרנט",
      "הידוק שיתוף הפעולה הצבאי עם מדינות ערב במאבק בטרור ובהגנת גבולות"
     ],
     "inferred": [
      "השגת לגיטימציה אזורית ובינלאומית מחודשת לאחר חילופי השלטון",
      "משיכת השקעות וטכנולוגיות מערביות לשיקום הכלכלה"
     ],
     "forecast": [
      "המשך חידוש היחסים הדיפלומטיים עם מדינות נוספות וכניסת חברות זרות למשק הסורי"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על חופש פעולה מבצעי והגנה על הגבול הצפוני",
      "שימור היתרון הצבאי האיכותי באזור"
     ],
     "inferred": [
      "מניעת התבססות מחדש של תשתיות חזבאללה סמוך לגבול בדרום לבנון",
      "בלימה דיפלומטית של אספקת מטוסי חמקן מתקדמים לטורקיה דרך הממשל והקונגרס בארצות הברית"
     ],
     "forecast": [
      "המשך אכיפה מבצעית נוקשה בדרום לבנון ופעילות מדינית מוגברת בוושינגטון סביב החימוש הטורקי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/163682/",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syria-saudi-arabia-to-launch-joint-military-training-courses-soon-/4161113",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/c3rrgyz9gj4qo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/morocco-appoints-first-ambassador-to-syria-since-2012/",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1399281",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-accuses-us-envoy-meddling-lebanons-affairs",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-authorises-spacex-provide-starlink-internet-services",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135347",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50484",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25843",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1zaw11yzxl",
     "accessed_at": "2026-12-16T10:42:36+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-15T17:20:05+00:00",
  "changes": {
   "NORTH-12161042-01": {
    "kind": "possible",
    "prev": "התרסקות כטבם ישראלי ותקיפות אוויריות בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12161042-02": {
    "kind": "new"
   },
   "NORTH-12161042-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות וחסימות צירים של תומכי חיזבאללה בביירות בעקבות פרשת חומרי הנפץ",
    "score": 1.0
   },
   "NORTH-12161042-04": {
    "kind": "possible",
    "prev": "מעצר חוליית פעילי דאעש בלבנון",
    "score": 0.633
   },
   "NORTH-12161042-05": {
    "kind": "new"
   },
   "NORTH-12161042-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הענקת רישיון אינטרנט לווייני בסוריה לחברת ספייס אקס",
    "score": 1.0
   },
   "NORTH-12161042-07": {
    "kind": "new"
   },
   "NORTH-12161042-08": {
    "kind": "new"
   }
  }
 }
};
