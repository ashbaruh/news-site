/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-27T1712__yemen-202612271712.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-27T17:12:18+00:00",
   "window": {
    "from": "2026-12-26T17:12:18+00:00",
    "to": "2026-12-27T17:12:18+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612271712"
   },
   "summary": "הלחימה במחוז תעז מסלימה באופן חד עם קרבות קרקעיים, תקיפות אוויריות נרחבות ופגיעות קטלניות באוכלוסייה אזרחית. במקביל, החות'ים הגבירו את מתקפות הטילים והכטב\"מים לעבר ערים ותשתיות אנרגיה בעומק ערב הסעודית, כולל ריאד וג'דה, תוך גביית נפגעים בנפש ונזק למתקנים. בתווך הימי בים האדום, הקואליציה בהובלת סעודיה מהדקת את הפיקוח ומפעילה צעדים נגד כלי שיט בנמלי השליטה של החות'ים.",
   "fronts": [
    {
     "name": "מחוז תעז",
     "status": "קרבות עזים, ניסיונות תמרון חות'יים לכיבוש עמדות שולטות לצד תקיפות אוויריות וארטילריות מסיביות"
    },
    {
     "name": "עומק ערב הסעודית (ריאד, ג'דה ומערב הממלכה)",
     "status": "הגברת שיגורי טילי שיוט, טילים בליסטיים וכטב\"מים של החות'ים לעבר תשתיות ואזורים מיושבים לצד פעולות יירוט"
    },
    {
     "name": "נמלי הים האדום (ראס עיסא)",
     "status": "אכיפת סגר ופעולות סיכול נגד כלי שיט החשודים בהברחות אספקה לחות'ים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12271712-01",
     "title": "פגיעת טיל בתחנת כוח בעיר ג'דה",
     "summary": "טיל ששוגר על ידי החות'ים פגע בשנאי חשמל בתחנת מיתוג והולכת חשמל בעיר ג'דה, לאחר שמערכות ההגנה יירטו מוקדם יותר שני טילים נוספים.",
     "axis": "ערב הסעודית - החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T14:10:05+00:00",
     "last_update_at": "2026-12-27T15:12:21+00:00",
     "what_is_not_verified": "היקף הנזק המדויק והשפעתו על אספקת החשמל בעיר ג'דה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-hit-power-station-jeddah-saudi-arabia",
       "published_at": "2026-12-27T15:12:21+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158439",
       "published_at": "2026-12-27T14:10:05+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, ערב הסעודית",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-12271712-02",
     "title": "יירוט טיל שיוט מעל ריאד ונפילת שברי יירוט",
     "summary": "רסיסים של טיל שיוט חות'י שיורט מעל שמי ריאד הביאו למותן של שתי נשים, אזרחיות מצרים וסוריה, ולפציעתם של עשרים וארבעה בני אדם וכן לנזק קל למבנים.",
     "axis": "ערב הסעודית - החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T17:16:46+00:00",
     "last_update_at": "2026-12-26T20:30:23+00:00",
     "what_is_not_verified": "המיקום המדויק בעיר ריאד שבו נחתו שברי היירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/houthi-missile-debris-kills-2-saudi-capital",
       "published_at": "2026-12-26T20:30:23+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/two-women-killed-riyadh-shrapnel-intercepted-houthi-missile",
       "published_at": "2026-12-26T17:46:30+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/two-killed-riyadh-shrapnel-intercepted-houthi-missile",
       "published_at": "2026-12-26T17:16:46+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12271712-03",
     "title": "יירוט שני כלי טיס בלתי מאוישים במערב סעודיה",
     "summary": "ההגנה האווירית של הקואליציה בהובלת סעודיה יירטה והשמידה שני כלי טיס בלתי מאוישים ששוגרו בידי החות'ים לכיוון מערב הממלכה.",
     "axis": "ערב הסעודית - החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T07:57:12+00:00",
     "last_update_at": "2026-12-27T08:06:49+00:00",
     "what_is_not_verified": "היעדים המדויקים שאליהם כוונו כלי הטיס במערב סעודיה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-184",
       "published_at": "2026-12-27T08:06:49+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-intercepts-two-houthi-drones-over-saudi-arabia",
       "published_at": "2026-12-27T07:57:12+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12271712-04",
     "title": "פגיעת כטב\"ם בבית ספר למחוסרי דיור בעיר תעז",
     "summary": "שבעה אזרחים נהרגו ושישים נפצעו מפגיעת כלי טיס בלתי מאויש בבית ספר ששימש מחסה לעקורים בעיר תעז, תקיפה שיוחסה לחות'ים על ידי גורמי ממשל תימניים.",
     "axis": "פנים-תימן: תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T16:23:08+00:00",
     "last_update_at": "2026-12-26T17:12:18+00:00",
     "what_is_not_verified": "אימות עצמאי של מקור שיגור הכטב\"ם אשר יוחס לחות'ים",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/seven-killed-60-wounded-houthi-drone-strike-school-yemens-taiz",
       "published_at": "2026-12-26T16:51:55+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/26/houthi-drone-strike-reportedly-kills-seven-at-school-in-yemeni-city-of-taiz",
       "published_at": "2026-12-26T16:23:08+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12271712-05",
     "title": "פגיעה קטלנית בשוק מפרק שרעב במחוז תעז",
     "summary": "אחד-עשר בני אדם נהרגו ועשרים ואחד נפצעו בפגיעה בשוק במחוז תעז; כלי תקשורת חות'יים טענו כי מדובר בתקיפה אווירית סעודית, ואילו צבא תימן טען כי מדובר בנפילת טיל בליסטי ששוגר בידי החות'ים.",
     "axis": "פנים-תימן: תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T08:51:00+00:00",
     "last_update_at": "2026-12-27T16:47:07+00:00",
     "what_is_not_verified": "זהות הצד האחראי לפגיעה בשוק במחוז תעז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158458",
       "published_at": "2026-12-27T16:47:07+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports",
       "published_at": "2026-12-27T16:46:31+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports",
       "published_at": "2026-12-27T16:09:40+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/eleven-killed-saudi-strike-yemen",
       "published_at": "2026-12-27T08:51:00+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12271712-06",
     "title": "תקיפות אוויריות נרחבות נגד יעדי החות'ים בתעז",
     "summary": "הכוחות המזוינים דיווחו על ביצוע שמונים ושש תקיפות אוויריות נגד עמדות והתקהלויות של החות'ים במחוז תעז ועל נטרול מאתיים שישים וחמישה חמושים.",
     "axis": "פנים-תימן: תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T15:31:03+00:00",
     "last_update_at": "2026-12-27T15:31:03+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק מקרב החות'ים בתקיפות אלו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158447",
       "published_at": "2026-12-27T15:31:03+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12271712-07",
     "title": "פעולת הקואליציה נגד ארבע ספינות בנמל ראס עיסא",
     "summary": "כוחות הקואליציה נקטו פעולה נגד ארבע ספינות בנמל ראס עיסא בטענה להברחת אספקה חיונית לחות'ים ללא אישורי פיקוח של האומות המאוחדות.",
     "axis": "הים האדום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T16:51:55+00:00",
     "last_update_at": "2026-12-26T17:12:18+00:00",
     "what_is_not_verified": "אופי הפעולה שבוצעה נגד ארבע הספינות בנמל",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/seven-killed-60-wounded-houthi-drone-strike-school-yemens-taiz",
       "published_at": "2026-12-26T16:51:55+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      }
     ]
    }
   ],
   "not_verified": [
    "זהות הצד האחראי לפגיעה בשוק במחוז תעז שגבתה אחד-עשר קורבנות",
    "מהות הפעולה שביצעה הקואליציה נגד ארבע הספינות בנמל ראס עיסא",
    "המיקום המדויק של נפילת שברי הטיל בריאד",
    "מקור השיגור של הכטב\"ם שפגע בבית הספר בתעז",
    "מספר הנפגעים המדויק בתקיפות האוויריות המיוחסות לצבא תימן במחוז תעז"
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
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "התנועה החות'ית",
     "declared": [
      "הפעלת לחץ צבאי בתגובה לתקיפות הקואליציה והרחבת השליטה במחוז תעז"
     ],
     "inferred": [
      "ערעור הביטחון הפנימי בסעודיה באמצעות פגיעה בתשתיות אסטרטגיות ואנרגיה",
      "שיפור עמדות השליטה הטריטוריאלית והמיקוח מול ממשלת תימן"
     ],
     "forecast": [
      "המשך שיגור טילים וכטב\"מים לעבר יעדים בסעודיה לצד המשך הלחימה הקרקעית בתעז"
     ]
    },
    {
     "actor": "הקואליציה בהובלת ערב הסעודית וממשלת תימן",
     "declared": [
      "הגנה על שטח סעודיה ועל תושביה",
      "נקיטת כל הצעדים הדרושים כדי להימנע מפגיעה באזרחים בתימן",
      "בלימת הברחות אמצעי לחימה ואספקה לחות'ים דרך נמלי הים האדום"
     ],
     "inferred": [
      "בלימת הישגים טריטוריאליים של החות'ים באמצעות כתישה אווירית",
      "הידוק המצור הכלכלי והימי על נמלי מערב תימן"
     ],
     "forecast": [
      "המשך פעילות יירוט אינטנסיבית של איומים אוויריים ותקיפות תגובה בתימן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports",
     "accessed_at": "2026-12-27T17:12:18+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/26/houthi-drone-strike-reportedly-kills-seven-at-school-in-yemeni-city-of-taiz",
     "accessed_at": "2026-12-27T17:12:18+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports",
     "accessed_at": "2026-12-27T17:12:18+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/seven-killed-60-wounded-houthi-drone-strike-school-yemens-taiz",
     "accessed_at": "2026-12-27T17:12:18+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158447",
     "accessed_at": "2026-12-27T17:12:18+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T00:49:13+00:00",
  "changes": {
   "YEMEN-12271712-01": {
    "kind": "new"
   },
   "YEMEN-12271712-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "שיגור טיל שיוט חות'י וירוטו מעל ריאד",
    "score": 1.0
   },
   "YEMEN-12271712-03": {
    "kind": "new"
   },
   "YEMEN-12271712-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסלמת הקרבות והתקיפות במרחב תעז והשתלטות על ג'בל אל-ערוס",
    "score": 1.0
   },
   "YEMEN-12271712-05": {
    "kind": "new"
   },
   "YEMEN-12271712-06": {
    "kind": "possible",
    "prev": "פגיעת כטב\"ם חות'י במבנה בית ספר בעיר תעז",
    "score": 0.633
   },
   "YEMEN-12271712-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "פעולת הקואליציה כנגד ארבע ספינות בנמל ראס עיסא",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-27T1704__iran-202612271704.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-27T17:04:38+00:00",
   "window": {
    "from": "2026-12-26T17:04:38+00:00",
    "to": "2026-12-27T17:04:38+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612271704"
   },
   "summary": "העימות האזורי מחריף עם מעבר ללחימה ישירה ורב-זירתית בין ישראל וארצות הברית לבין איראן ושלוחותיה. במקביל לסיכול רמטכ\"ל חזבאללה ותקיפות ישראליות בלבנון, מתנהלת לחימה ימית הכוללת פגיעה בכלי שיט באמצעות מוקשים במצר הורמוז תחת מצור ימי אמריקני. המערכת המדינתית באיראן מרחיבה את תקציב הביטחון והחימוש, בעוד שלוחותיה בעיראק מאיימים לפגוע ביעדים אמריקניים וממשלתיים.",
   "fronts": [
    {
     "name": "חזית לבנון - ישראל",
     "status": "הסלמה בעקבות חיסול רמטכ\"ל חזבאללה וגל תקיפות ישראלי בבקאע"
    },
    {
     "name": "חזית המפרץ ומצר הורמוז",
     "status": "פגיעות בכלי שיט, פיזור מוקשים ימיים ומצור אמריקני על יצוא נפט"
    },
    {
     "name": "חזית עיראק",
     "status": "כוננות שיא ממשלתית מול איומי מיליציות פרו-איראניות על שגרירות ארצות הברית"
    },
    {
     "name": "חזית ישירה איראן - ארצות הברית וישראל",
     "status": "מצב מלחמה, סנקציות ומצור ימי, לצד היערכות תקציבית לייצור מוגבר של טילים"
    }
   ],
   "events": [
    {
     "id": "IRAN-12271704-01",
     "title": "סיכול ממוקד נגד רמטכ\"ל חזבאללה בילאל אבו עיסא בלבנון",
     "summary": "חיל האוויר הישראלי תקף מבנה מגורים בדוחת אל-חוס שמדרום לביירות וחיסל את מפקד המערך הצבאי של חזבאללה, בילאל אבו עיסא. חזבאללה אישר את מותו והודיע על קיום הלווייתו בביירות.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T05:40:00+00:00",
     "last_update_at": "2026-12-27T13:36:18+00:00",
     "what_is_not_verified": "קיומו של שם נוסף לבכיר (בילאל ד'אע'ר) וסוג החימוש ששימש בתקיפה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/hezbollah-commander-killed-near-beirut",
       "published_at": "2026-12-27T13:36:18+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/israel-kills-hezbollah-chief-staff-bilal-abu-issa-airstrike-near-beirut",
       "published_at": "2026-12-27T10:43:07+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/hezbollah-confirms-death-of-chief-of-staff-in-israeli-strike",
       "published_at": "2026-12-27T09:31:58+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/26/israel-hits-military-target-near-beirut-in-worst-breach-of-june-ceasefire",
       "published_at": "2026-12-27T05:40:00+00:00"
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
     "id": "IRAN-12271704-02",
     "title": "גל תקיפות ישראלי בבקעת הלבנון בעקבות הסיכול",
     "summary": "ישראל פתחה בסדרת תקיפות אוויריות באזור הבקאע במזרח לבנון, מעוז חזבאללה, במטרה לסכל איומים מיידיים לאחר חיסול המפקד הצבאי.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T11:46:28+00:00",
     "last_update_at": "2026-12-27T11:46:28+00:00",
     "what_is_not_verified": "היקף הנפגעים והנזק המדויק בתקיפות בבקאע",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israel-launches-wave-strikes-eastern-lebanon-after-killing-hezbollah-military",
       "published_at": "2026-12-27T11:46:28+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12271704-03",
     "title": "פגיעות בכלי שיט ומוקשים ימיים ממזרח למצר הורמוז",
     "summary": "סגן מפקד חיל הים האיראני טוען כי מעל 112 כלי שיט נפגעו ממוקשים ימיים באזורים אסורים לשיט ממזרח למצר הורמוז; דווח על מכליות שנפגעו ועלו באש ועל הרוגים מקרב הימאים באזור הלחימה.",
     "axis": "המפרץ הפרסי ומצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T08:06:49+00:00",
     "last_update_at": "2026-12-27T15:25:56+00:00",
     "what_is_not_verified": "מספר כלי השיט המדויק שנפגעו בפועל והיקף הנפגעים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_700a0e4391e8722a",
       "url": "https://en.irna.ir/news/86360793/112-offending-vessels-damaged-east-of-Strait-of-Hormuz-Navy",
       "published_at": "2026-12-27T15:25:56+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_cc167608f6e7c21b",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/27/sailors-killed-and-oil-spills-mount-as-iran-war-engulfs-hormuz?traffic_source=rss",
       "published_at": "2026-12-27T15:06:02+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_700a0e4391e8722a",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-184",
       "published_at": "2026-12-27T08:06:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12271704-04",
     "title": "העלאת כוננות בעיראק ומינוי מפקדים מול מיליציית גדודי חזבאללה",
     "summary": "ממשלת עיראק מינתה מפקדים חדשים לחיל הים ולהגנה האווירית והעלתה את הכוננות לשיא, בעקבות איומים מצד גדודי חזבאללה הנתמכים בידי איראן כלפי שותפיו של ראש הממשלה ואזהרת תושבים להתרחק משגרירות ארצות הברית בבגדאד.",
     "axis": "עיראק",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T12:46:33+00:00",
     "last_update_at": "2026-12-27T12:46:33+00:00",
     "what_is_not_verified": "כוונות הפעולה המעשיות של המיליציה נגד שגרירות ארצות הברית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iraq-appoints-new-military-commanders-amid-rising-tensions-iran-backed-militia",
       "published_at": "2026-12-27T12:46:33+00:00"
      }
     ],
     "places": [
      {
       "name": "בגדאד, עיראק",
       "lat": 33.3062,
       "lon": 44.3872
      }
     ]
    },
    {
     "id": "IRAN-12271704-05",
     "title": "הצגת תקציב הביטחון באיראן בצל עימות ישיר עם ארצות הברית",
     "summary": "נשיא איראן הציג טיוטת תקציב המקצה קרוב ל-13 אחוזים לחיזוק היכולות הצבאיות, כולל ייצור טילים וכטב\"מים, חרף לחצים כלכליים ומצור ימי אמריקני.",
     "axis": "איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T11:10:46+00:00",
     "last_update_at": "2026-12-27T12:46:33+00:00",
     "what_is_not_verified": "היכולת לעמוד ביעדי הכנסות מנפט תחת המצור הימי האמריקני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_44860c3b74b413e8",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-prioritises-military-spending-war-squeezes-finances",
       "published_at": "2026-12-27T12:46:33+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_44860c3b74b413e8",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22150420",
       "published_at": "2026-12-27T12:30:04+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_44860c3b74b413e8",
       "url": "https://www.iranintl.com/en/202612275000",
       "published_at": "2026-12-27T11:10:46+00:00"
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
     "id": "IRAN-12271704-06",
     "title": "כתב אישום בישראל נגד קצין מילואים שהימר על מועדי תקיפות באיראן",
     "summary": "הפרקליטות בישראל הגישה כתב אישום נגד רב-סרן במילואים בחיל האוויר על שימוש במידע מסווג מתדרוכים צבאיים כדי להמר בפלטפורמת פולימרקט על מועדי תקיפות ישראליות ואמריקניות באיראן.",
     "axis": "ישראל",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T13:26:00+00:00",
     "last_update_at": "2026-12-27T14:12:51+00:00",
     "what_is_not_verified": "הסכום המדויק שנגרף (חמישים אלף או חמישים ושניים אלף דולר)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hylpgqr117e",
       "published_at": "2026-12-27T14:12:51+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/crime/article/22151035",
       "published_at": "2026-12-27T13:29:13+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968018",
       "published_at": "2026-12-27T13:26:00+00:00"
      }
     ],
     "places": [
      {
       "name": "תל אביב, ישראל",
       "lat": 32.0853,
       "lon": 34.7818
      }
     ]
    }
   ],
   "not_verified": [
    "הטענה האיראנית לפגיעה ביותר מ-112 כלי שיט במוקשים מזרחית למצר הורמוז",
    "זהותו המדויקת של בכיר חזבאללה שחוסל (בילאל אבו עיסא לעומת בילאל ד'אע'ר)",
    "מידת המעורבות האמריקנית המתוכננת במתקפה חדשה נגד איראן",
    "מספר הנפגעים המדויק בתקיפות האוויריות בבקעת הלבנון"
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
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "הסרת איומים מיידיים על אזרחים וכוחות ביטחון",
      "פגיעה בצמרת הפיקוד של חזבאללה וביכולותיו הצבאיות"
     ],
     "inferred": [
      "ניצול נקודת החולשה הפנימית של חזבאללה כדי לשחוק את יכולותיו ללא גלישה למלחמה כוללת",
      "הרתעת הציר האיראני משיקום מערכיו בלבנון"
     ],
     "forecast": [
      "המשך סיכולים ממוקדים של דרגי פיקוד בלבנון לצד תקיפות נקודתיות של מחסני אמל\"ח"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "הקצאת קרוב ל-13 אחוזים מתקציב המדינה לביטחון וייצור טילים וכטב\"מים מסביב לשעון",
      "תמיכה בעמידות ציר ההתנגדות וביציבות עיראק"
     ],
     "inferred": [
      "הימנעות מעימות צבאי כולל ישיר מול ארצות הברית תוך הפעלת לחץ ימי במצר הורמוז",
      "שמירה על שרידות המשטר תחת לחץ כלכלי ומצור ימי כבד"
     ],
     "forecast": [
      "המשך מיקוש חשאי או תקיפות של ספינות סוחר במפרץ כדי להעלות את מחירי האנרגיה ולהפעיל לחץ נגדי"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "מחאה נגד שלטונות לבנון בדרישה לשחרר עצורים ולהשיב אמצעי לחימה",
      "הגדרת חיסול הבכיר כפעולה תוקפנית ובוגדנית"
     ],
     "inferred": [
      "רצון להימנע ממתן עילה לישראל להרחבת המערכה לנוכח חולשה פנימית ופוליטית בלבנון",
      "שמירה על כוח ההרתעה מבלי לאבד את נכסיו המדיניים בביירות"
     ],
     "forecast": [
      "הבלגה מוגבלת או תגובה מדודה שאינה שוברת את הכלים מול ישראל כדי לא להיגרר למערכה כוללת"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הגנה על כוחות ונציגויות דיפלומטיות באזור המזרח התיכון"
     ],
     "inferred": [
      "הידוק המצור הימי והלחץ הכלכלי על איראן כדי להגביל את יכולותיה הצבאיות",
      "סיוע עקיף או ישיר למהלכים הישראליים לבלימת ההתבססות האיראנית"
     ],
     "forecast": [
      "הגברת האבטחה סביב מתחם השגרירות בבגדאד והמשך פעילות אכיפה ימית נגד מכליות איראניות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/27/sailors-killed-and-oil-spills-mount-as-iran-war-engulfs-hormuz?traffic_source=rss",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-prioritises-military-spending-war-squeezes-finances",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/hezbollah-confirms-death-of-chief-of-staff-in-israeli-strike",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/26/israel-hits-military-target-near-beirut-in-worst-breach-of-june-ceasefire",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612275000",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86360793/112-offending-vessels-damaged-east-of-Strait-of-Hormuz-Navy",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/crime/article/22151035",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-184",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968018",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hylpgqr117e",
     "accessed_at": "2026-12-27T17:04:38+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T00:40:47+00:00",
  "changes": {
   "IRAN-12271704-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפה ישראלית וסיכול בכיר חזבאללה בלבנון",
    "score": 0.65
   },
   "IRAN-12271704-02": {
    "kind": "new"
   },
   "IRAN-12271704-03": {
    "kind": "possible",
    "prev": "התלקחות מכלית נפט במצר הורמוז",
    "score": 0.467
   },
   "IRAN-12271704-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "איומי כתאיב חזבאללה והעלאת כוננות בעיראק",
    "score": 1.0
   },
   "IRAN-12271704-05": {
    "kind": "possible",
    "prev": "הצהרות נשיא איראן לקשרי חוץ חרף לחץ אמריקאי",
    "score": 0.633
   },
   "IRAN-12271704-06": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-27T1709__ukraine-202612271709.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-27T17:09:06+00:00",
   "window": {
    "from": "2026-12-26T17:09:06+00:00",
    "to": "2026-12-27T17:09:06+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612271709"
   },
   "summary": "הלחימה בין צבא רוסיה לצבא אוקראינה התחדשה במלוא עוצמתה עם פקיעת הפסקת האש הזמנית של חג המולד. רוסיה פתחה במתקפות משולבות של טילים בליסטיים ומאות כלי טיס בלתי מאוישים נגד ערי אוקראינה ותשתיות האנרגיה שלה, תוך גרימת נזק קשה לקווי החשמל והחימום. מנגד, אוקראינה ביצעה תקיפת עומק ראשונה מסוגה על מפעל רכיבי טילים ברוסיה באמצעות מערך טילים בליסטיים ושיוט מפיתוח וייצור מקומי עצמאי.",
   "fronts": [
    {
     "name": "עורף אוקראינה (קייב, פולטבה, דניפרו)",
     "status": "מתקפות אוויריות אינטנסיביות של כטב\"מים וטילים רוסיים על תשתיות ואזורי מגורים"
    },
    {
     "name": "חזית הדרום (זפוריז'יה וחרסון)",
     "status": "הפגזות הדדיות, פגיעות בתשתיות אזרחיות ומבצעי חילוץ תחת אש"
    },
    {
     "name": "חזית דונבאס (דונצק וקרמטורסק)",
     "status": "תקיפות אוויריות והשלמת פעולות חילוץ הריסות"
    },
    {
     "name": "עומק וגבול רוסיה (בריאנסק, קורסק, בלגורוד)",
     "status": "תקיפות טילים בליסטיים מתוצרת אוקראינה ופשיטות כטב\"מים על יעדים ביטחוניים ואזרחיים"
    },
    {
     "name": "מרחב הים השחור",
     "status": "תקיפות על תעבורה ימית ותשתיות אספקה סמוך לנמלים"
    },
    {
     "name": "גבול בלארוס - אוקראינה",
     "status": "העלאת כוננות ועיבוי כוחות ביטחון ופנים בצד הבלארוסי"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12271709-01",
     "title": "תקיפה אוקראינית בטילים מתוצרת מקומית על מפעל רכיבי טילים בבריאנסק",
     "summary": "כוחות אוקראינה תקפו את מפעל אלקטרודטאל בעיר קראצ'ב שבמחוז בריאנסק, המייצר רכיבים לטילי איסקנדר וקינז'אל, באמצעות שילוב טילים מייצור עצמי בהם סאפסאן, נפטון, FP-7 ו-FP-5.",
     "axis": "רוסיה - אוקראינה (עומק רוסיה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T23:45:13+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T23:45:13+00:00",
     "last_update_at": "2026-12-27T16:34:37+00:00",
     "what_is_not_verified": "היקף הנזק המדויק ומספר טילי הסאפסאן ששוגרו לא פורטו במדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-for-first-time-ukraine-strikes-russian-plant-with-exclusively-ukrainian-missiles/",
       "published_at": "2026-12-27T16:34:37+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rkd7scrbqx",
       "published_at": "2026-12-27T14:01:23+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199355-ukraines-own-ballistic-missiles-strike-russian-military-facility-for-first-time-zelensky.html",
       "published_at": "2026-12-27T13:45:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50776",
       "published_at": "2026-12-27T13:33:57+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069607/",
       "published_at": "2026-12-27T12:49:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50767",
       "published_at": "2026-12-26T23:45:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-02",
     "title": "פגיעות במבנים ומוסדות חינוך במחוז בריאנסק ממתקפת טילים",
     "summary": "למעלה מ-160 בתים, שני גני ילדים, שני בתי ספר ומבנה אוניברסיטה נפגעו במתקפת טילים אוקראינית במחוז בריאנסק.",
     "axis": "רוסיה - אוקראינה (עומק רוסיה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T16:03:15+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T16:03:15+00:00",
     "last_update_at": "2026-12-27T16:03:15+00:00",
     "what_is_not_verified": "אין אימות עצמאי לדיווח מעבר להודעת המושל המקומי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2241703",
       "published_at": "2026-12-27T16:03:15+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-03",
     "title": "תקיפות אוויריות רוסיות על קייב עם סיום הפסקת האש",
     "summary": "רוסיה חידשה תקיפות טילים וכטב\"מים על קייב לאחר סיום הפסקת האש של חג המולד, גרמה לפגיעה בבנייני מגורים, הרוג ומספר פצועים, ושיבושים באספקת חשמל, מים וחימום.",
     "axis": "רוסיה - אוקראינה (קייב)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T02:51:11+00:00",
     "last_update_at": "2026-12-27T16:40:00+00:00",
     "what_is_not_verified": "נתוני הנפגעים משתנים בין המקורות (בין הרוג אחד לשלושה פצועים עד 13 פצועים בדיווחים שונים)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199391-injury-toll-in-russian-attack-on-kyiv-rises-to-three-one-person-killed.html",
       "published_at": "2026-12-27T16:40:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199369-russian-attack-damages-apartment-building-in-kyiv-leaving-one-dead-one-injured.html",
       "published_at": "2026-12-27T15:05:00+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rkd7scrbqx",
       "published_at": "2026-12-27T14:01:23+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069614/",
       "published_at": "2026-12-27T13:58:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/27/ukraine-war-briefing-zelenskyy-warns-russia-planning-massive-attacks",
       "published_at": "2026-12-27T02:51:11+00:00"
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
     "id": "UKRAINE-12271709-04",
     "title": "מתקפת כטב\"מים רוסית נרחבת על קרמנצ'וק",
     "summary": "פגיעת כטב\"מים בבניין מגורים ובבתים בקרמנצ'וק שבמחוז פולטבה גרמה למותה של אישה ולפציעתם של 26 בני אדם, כחלק ממתקפה רחבה של מאות כטב\"מים.",
     "axis": "רוסיה - אוקראינה (עורף אוקראינה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T13:40:00+00:00",
     "last_update_at": "2026-12-27T15:04:34+00:00",
     "what_is_not_verified": "אין פרטים על זהות כלל הנפגעים מעבר לדיווח מנהל המחוז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-drone-attacks-on-residential-buildings-in-kremenchuk-kill-1-injure-26/",
       "published_at": "2026-12-27T15:04:34+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069596/",
       "published_at": "2026-12-27T13:40:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמנצ'וק, מחוז פולטבה, אוקראינה",
       "lat": 49.0929,
       "lon": 33.4308
      }
     ]
    },
    {
     "id": "UKRAINE-12271709-05",
     "title": "סיום פעולות החילוץ בעקבות תקיפה על בניין מגורים בקרמטורסק",
     "summary": "כוחות החילוץ השלימו את איתור הגופות בבניין בן חמש קומות בקרמטורסק שנפגע מתקיפה אווירית רוסית, וחולצו גופותיהם של שני הרוגים.",
     "axis": "חזית דונצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T16:20:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T16:20:00+00:00",
     "last_update_at": "2026-12-27T16:20:00+00:00",
     "what_is_not_verified": "הטקסט מציין תאריך תקיפה מקורי ב-6 בדצמבר שאינו מתיישב בבירור עם מועד סיום החילוץ",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199388-search-and-rescue-operation-completed-at-site-of-russian-airstrike-on-kramatorsk-two-killed.html",
       "published_at": "2026-12-27T16:20:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-06",
     "title": "פגיעה בתשתיות ואזרחים באזור זפורוז'יה",
     "summary": "הפגזות ותקיפות באזור זפורוז'יה גרמו למותה של ילדה בת 10 במכונית, נזק למערכת החימום באנרגודאר, ופגיעה נרחבת בכ-50% מדירות המגורים בעיר זפוריז'יה.",
     "axis": "חזית זפורוז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T13:38:11+00:00",
     "last_update_at": "2026-12-27T14:26:00+00:00",
     "what_is_not_verified": "טענות הדדיות לגבי הפגיעות באנרגודאר ושיעור הנזק בעיר זפוריז'יה מבוססות על הצהרות פקידים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199361-russian-attacks-damage-half-of-zaporizhzhias-apartment-buildings-city-authorities-say.html",
       "published_at": "2026-12-27T14:26:00+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2241677",
       "published_at": "2026-12-27T13:42:08+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2241675",
       "published_at": "2026-12-27T13:38:11+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12271709-07",
     "title": "תקיפות כטב\"מים אוקראיניים במחוזות קורסק ובלגורוד ברוסיה",
     "summary": "שלושה בני אדם נפצעו בפגיעת כטב\"ם אוקראיני בבית במחוז קורסק, ושלושה נוספים נפצעו בפגיעת כטב\"ם ברכב במחוז בלגורוד.",
     "axis": "רוסיה - אוקראינה (גבול רוסיה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T15:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T15:00:17+00:00",
     "last_update_at": "2026-12-27T17:00:10+00:00",
     "what_is_not_verified": "מיקומי פגיעה מדויקים מעבר לשמות המחוזות לא פורטו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2241709",
       "published_at": "2026-12-27T17:00:10+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2241695",
       "published_at": "2026-12-27T15:00:17+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז קורסק, רוסיה",
       "lat": 52.4432,
       "lon": 78.9225
      },
      {
       "name": "מחוז בלגורוד, רוסיה",
       "lat": 50.5966,
       "lon": 36.5879
      }
     ]
    },
    {
     "id": "UKRAINE-12271709-08",
     "title": "חדירת כטב\"מים רוסיים למרחב האווירי של פולין ומולדובה",
     "summary": "כטב\"מים רוסיים ששוגרו במהלך המתקפות חדרו למרחב האווירי של מולדובה (כאשר לפחות אחד התרסק) ופולין (התרסק באזור הרוביישוב עקב לוחמה אלקטרונית).",
     "axis": "גבולות בינלאומיים (מולדובה ופולין)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T20:38:45+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-26T20:38:45+00:00",
     "last_update_at": "2026-12-27T12:52:49+00:00",
     "what_is_not_verified": "סיבת ההתרסקות בפולין מיוחסת להערכות על לוחמה אלקטרונית ללא אישור רשמי עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/",
       "published_at": "2026-12-27T12:52:49+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/27/ukraine-war-briefing-zelenskyy-warns-russia-planning-massive-attacks",
       "published_at": "2026-12-27T02:51:11+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50769",
       "published_at": "2026-12-27T01:04:41+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50762",
       "published_at": "2026-12-26T20:38:45+00:00"
      }
     ],
     "places": [
      {
       "name": "הרוביישוב, פולין",
       "lat": 50.8068,
       "lon": 23.8863
      }
     ]
    },
    {
     "id": "UKRAINE-12271709-09",
     "title": "חילוץ פקידים אוקראינים שנפצעו במחוז חרסון",
     "summary": "שני פקידי מנהל מנובה קחובקה שנפגעו מתקיפת כטב\"מים וארטילריה בבריסלב ב-24 בדצמבר חולצו לבית חולים לאחר שלושה ימים של מתקפות בלתי פוסקות.",
     "axis": "חזית חרסון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T13:56:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T13:56:00+00:00",
     "last_update_at": "2026-12-27T13:56:00+00:00",
     "what_is_not_verified": "פרטי הפציעות ומצבם הנוכחי טרם הושלמו בבדיקות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069613/",
       "published_at": "2026-12-27T13:56:00+00:00"
      }
     ],
     "places": [
      {
       "name": "בריסלב, מחוז חרסון, אוקראינה",
       "lat": 46.8358,
       "lon": 33.4167
      }
     ]
    },
    {
     "id": "UKRAINE-12271709-10",
     "title": "השבתת תשתית חשמל ופגיעה בספינת משא על ידי כוחות רוסיה",
     "summary": "צבא רוסיה פגע בתחנת משנה של חשמל בצפון-מערב אוקראינה ופגע בספינת משא שהובילה מטען צבאי לאוקראינה בים השחור סמוך לאודסה.",
     "axis": "הים השחור ועורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T14:22:11+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T14:22:11+00:00",
     "last_update_at": "2026-12-27T14:22:11+00:00",
     "what_is_not_verified": "זהות הספינה ואופי המטען המדויק מבוססים על דיווח סוכנות הידיעות הרוסית ללא אישור אוקראיני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2241685",
       "published_at": "2026-12-27T14:22:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-11",
     "title": "קשיים באספקת חלפים ותיקון מטוסי קרב עבור אוקראינה",
     "summary": "שר ההגנה הבלגי הצהיר כי עיכובים בתיקון מטוסי F-16 עבור אוקראינה נובעים ממחסור עולמי בחלקי חילוף ובמנועים, והציע שימוש במאגרי מטוסים ישנים בארה\"ב.",
     "axis": "סיוע צבאי ובינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T13:31:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T13:31:00+00:00",
     "last_update_at": "2026-12-27T13:31:00+00:00",
     "what_is_not_verified": "טרם אושר האם ארה\"ב תאשר שימוש בחלפים ממאגר המטוסים באריזונה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069611/",
       "published_at": "2026-12-27T13:31:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-12",
     "title": "קידום החרמת נכסים רוסיים מוקפאים בבריטניה ואירופה",
     "summary": "ראש ממשלת בריטניה הצהיר כי יפעל מול מנהיגי אירופה להעברת כספים ריבוניים רוסיים מוקפאים בהיקף 223 מיליארד ליש\"ט לידי אוקראינה לסיום המלחמה.",
     "axis": "סנקציות וכלכלה בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T12:44:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T12:44:01+00:00",
     "last_update_at": "2026-12-27T12:44:01+00:00",
     "what_is_not_verified": "הסכמת כלל מדינות אירופה למנגנון העברת הכספים אינה מובטחת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/27/andy-burnham-raise-efforts-to-hand-frozen-russian-assets-to-kyiv",
       "published_at": "2026-12-27T12:44:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-13",
     "title": "סירוב סלובקיה להשתתף בהלוואות האיחוד האירופי לאוקראינה",
     "summary": "ראש ממשלת סלובקיה הודיע כי ממשלתו לא תיקח חלק בהלוואות האיחוד האירופי לקייב, אותן תיאר כמענק שאינו ניתן להחזר.",
     "axis": "סיוע צבאי ובינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T15:45:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T15:45:49+00:00",
     "last_update_at": "2026-12-27T15:45:49+00:00",
     "what_is_not_verified": "אין מידע נוסף על תגובת מוסדות האיחוד להחלטה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2241701",
       "published_at": "2026-12-27T15:45:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-14",
     "title": "העלאת כוננות ופריסת כוחות של בלארוס בגבול עם אוקראינה",
     "summary": "בלארוס העלתה את כוננות כוחות הביטחון שלה ופרסה כוחות פנים לאורך גבולותיה, לרבות הגבול עם אוקראינה.",
     "axis": "בלארוס - גבול אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T15:43:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T15:43:00+00:00",
     "last_update_at": "2026-12-27T15:43:00+00:00",
     "what_is_not_verified": "המניעים המדויקים לפריסה אינם חד-משמעיים ומוגדרים כגורמים פנימיים בהערכת מומחים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199378-expert-comments-on-belarus-placing-security-forces-on-high-alert.html",
       "published_at": "2026-12-27T15:43:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12271709-15",
     "title": "סיום שלב בשימועי משפט פיצוץ נורד סטרים בגרמניה",
     "summary": "קצין צבא אוקראיני לשעבר הנאשם במעורבות בפיצוץ צינורות הגז נורד סטרים השלים את דיוני המשפט שלו לשנת 2026 בגרמניה.",
     "axis": "דיפלומטיה ומשפט בינלאומי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T16:45:51+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T16:45:51+00:00",
     "last_update_at": "2026-12-27T16:45:51+00:00",
     "what_is_not_verified": "טרם נקבע פסק דין או הכרעה סופית במשפט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/the-uncomfortable-questions-behind-germanys-nord-stream-trial/",
       "published_at": "2026-12-27T16:45:51+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות רוסיות על תקיפת ספינת משא שנשאה ציוד צבאי בים השחור",
    "מספר הנפגעים המדויק בתקיפות בקייב בעקבות פערים בדיווחים השונים",
    "כמות וסוג הנזק שנגרם לכל מתקן במפעל בבריאנסק מכל סוג טיל אוקראיני",
    "סיבת הסטת הכטב\"ם הרוסי לפולין באמצעות לוחמה אלקטרונית",
    "מעורבות רוסית רשמית בשרפות ובפיצוצים במפעלי תעשייה ומחסנים ברחבי אירופה"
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
     "value": 1.0695,
     "unit": "USD",
     "change_pct": 0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הכנסת טילים בליסטיים מתוצרת מקומית לשימוש מבצעי מלא להשגת עצמאות חימושית",
      "פגיעה במפעלי ייצור אמצעי לחימה של רוסיה המספקים טילים לתקיפות באוקראינה",
      "שיקום רשתות החשמל, המים והחימום שנפגעו בתקיפות בליסטיות"
     ],
     "inferred": [
      "צמצום התלות בספקי נשק מערביים ובהגבלות שימוש בעומק שטח רוסיה",
      "יצירת הרתעה ושיבוש שרשראות הייצור של טילים רוסיים מתקדמים"
     ],
     "forecast": [
      "המשך והרחבת תקיפות עומק על מתקנים ביטחוניים ברוסיה באמצעות טילי סאפסאן ו-FP-7",
      "מאמצים מוגברים להצטיידות בחלפים למטוסי קרב ולחיזוק מערכות הגנה אווירית"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "תקיפת מתקני אנרגיה, מטרות תשתית וספינות אספקה צבאית באוקראינה",
      "פגיעה במאמצי הלחימה וההתעצמות של הכוחות האוקראיניים"
     ],
     "inferred": [
      "הפעלת לחץ כבד על האוכלוסייה וההנהגה האוקראינית לקראת מועדי הפסקות האש הבאים",
      "שחיקת מערכות ההגנה האווירית של אוקראינה באמצעות מטחי כטב\"מים וטילים המוניים"
     ],
     "forecast": [
      "ביצוע מתקפות מסיביות נוספות לפני כניסת הפוגת השנה החדשה לתוקף",
      "המשך תקיפת תשתיות חום וחשמל בערי אוקראינה לאורך עונת החורף"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/27/andy-burnham-raise-efforts-to-hand-frozen-russian-assets-to-kyiv",
     "accessed_at": "2026-12-27T17:09:06+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/the-uncomfortable-questions-behind-germanys-nord-stream-trial/",
     "accessed_at": "2026-12-27T17:09:06+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069611/",
     "accessed_at": "2026-12-27T17:09:06+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2241701",
     "accessed_at": "2026-12-27T17:09:06+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50762",
     "accessed_at": "2026-12-27T17:09:06+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4199378-expert-comments-on-belarus-placing-security-forces-on-high-alert.html",
     "accessed_at": "2026-12-27T17:09:06+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rkd7scrbqx",
     "accessed_at": "2026-12-27T17:09:06+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T00:44:09+00:00",
  "changes": {
   "UKRAINE-12271709-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תקיפת מפעל ביטחוני בעיר קראצ'ב ברוסיה",
    "score": 1.0
   },
   "UKRAINE-12271709-02": {
    "kind": "new"
   },
   "UKRAINE-12271709-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפה נרחבת של רוסיה על קייב לאחר סיום הפסקת האש של חג המולד",
    "score": 1.0
   },
   "UKRAINE-12271709-04": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "מתקפת כטב\"מים רוסית על צ'רקאסי",
    "score": 0.65
   },
   "UKRAINE-12271709-05": {
    "kind": "new"
   },
   "UKRAINE-12271709-06": {
    "kind": "possible",
    "prev": "פגיעה בבניין מגורים רב-קומות בזפוריז'יה",
    "score": 0.633
   },
   "UKRAINE-12271709-07": {
    "kind": "possible",
    "prev": "תקיפת כטב\"מים אוקראינית על העיר פרם ברוסיה",
    "score": 0.467
   },
   "UKRAINE-12271709-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "התרסקות כטב\"ם רוסי בשטח פולין",
    "score": 1.0
   },
   "UKRAINE-12271709-09": {
    "kind": "new"
   },
   "UKRAINE-12271709-10": {
    "kind": "possible",
    "prev": "פגיעה בתשתיות חשמל והשבתת תחבורה במחוז דניפרופטרובסק",
    "score": 0.467
   },
   "UKRAINE-12271709-11": {
    "kind": "possible",
    "prev": "יירוט מטוס רוסי מעל הים הבלטי על ידי מטוסי קרב פולניים",
    "score": 0.467
   },
   "UKRAINE-12271709-12": {
    "kind": "new"
   },
   "UKRAINE-12271709-13": {
    "kind": "new"
   },
   "UKRAINE-12271709-14": {
    "kind": "new"
   },
   "UKRAINE-12271709-15": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-27T1716__north-202612271716.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-27T17:16:39+00:00",
   "window": {
    "from": "2026-12-26T17:16:39+00:00",
    "to": "2026-12-27T17:16:39+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612271716"
   },
   "summary": "בגזרה הצפונית חלה הסלמה משמעותית בעקבות חיסול רמטכ\"ל חיזבאללה בידי צה\"ל בפרברי ביירות ותקיפות נרחבות בבקעת הלבנון. המהלך מציב את חיזבאללה במלכוד בין לחץ להגיב לבין חשש מהרחבת המערכה ועימות מול ממשלת לבנון המבקשת להגביל את נשקו. במקביל, נרשמת פעילות צבאית ישראלית מקומית בדרום סוריה שפגעה בתשתיות אזרחיות.",
   "fronts": [
    {
     "name": "חזית לבנון–ישראל",
     "status": "הסלמה חריפה בעקבות סיכול בכיר חיזבאללה וגל תקיפות בעומק המדינה חרף הסכם הפסקת האש"
    },
    {
     "name": "חזית סוריה–ישראל",
     "status": "פעילות באש ממוקדת של כוחות צה\"ל באזור קוניטרה עם פגיעה בתשתיות"
    }
   ],
   "events": [
    {
     "id": "NORTH-12271716-01",
     "title": "סיכול ממוקד של רמטכ\"ל חיזבאללה מדרום לביירות",
     "summary": "ישראל תקפה מהאוויר מבנה מגורים שבו שהה רמטכ\"ל חיזבאללה, בלאל אבו עיסא (מוחמד עלי שרף), וחיסלה אותו יחד עם אנשים נוספים.",
     "axis": "ישראל–לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T07:16:09+00:00",
     "last_update_at": "2026-12-27T13:36:18+00:00",
     "what_is_not_verified": "הטענה כי שהה בבית של מאהבת וזהות כלל הנפגעים הנוספים במבנה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25913",
       "published_at": "2026-12-27T07:16:09+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/hezbollah-commander-killed-near-beirut",
       "published_at": "2026-12-27T13:36:18+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israels-eisenkot-resumes-assassinations-and-strikes-lebanon",
       "published_at": "2026-12-27T12:08:39+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/israel-kills-hezbollah-chief-staff-bilal-abu-issa-airstrike-near-beirut",
       "published_at": "2026-12-27T10:43:07+00:00"
      }
     ],
     "places": [
      {
       "name": "הר הלבנון, לבנון",
       "lat": 34.29,
       "lon": 36.092
      }
     ]
    },
    {
     "id": "NORTH-12271716-02",
     "title": "גל תקיפות ישראליות בבקעת הלבנון והוצאת התרעת פינוי",
     "summary": "צה\"ל ביצע סדרת תקיפות אוויריות לעבר מחסן אמצעי לחימה ואתר ייצור טילים של חיזבאללה בבקעת הלבנון, ברכס א-שערה ובכפר א-נבי שית, לאחר הודעת פינוי רשמית.",
     "axis": "ישראל–לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T10:30:44+00:00",
     "last_update_at": "2026-12-27T16:53:29+00:00",
     "what_is_not_verified": "היקף הנפגעים והנזק המדויק בכלל אתרי התקיפה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25915",
       "published_at": "2026-12-27T12:36:27+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135994",
       "published_at": "2026-12-27T16:53:29+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israels-eisenkot-resumes-assassinations-and-strikes-lebanon",
       "published_at": "2026-12-27T12:08:39+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-strike-injures-two-rescue-workers-lebanon",
       "published_at": "2026-12-27T10:30:44+00:00"
      }
     ],
     "places": [
      {
       "name": "א-נבי שית, לבנון",
       "lat": 33.8887,
       "lon": 36.1181
      }
     ]
    },
    {
     "id": "NORTH-12271716-03",
     "title": "מסע הלוויה של בכיר חיזבאללה בדאחיה של ביירות",
     "summary": "קהל רב השתתף במסע הלווייתו של מוחמד עלי שרף ברובע הדאחיה, כאשר בכירי הארגון הצהירו כי כל האפשרויות פתוחות להמשך המאבק.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T14:04:36+00:00",
     "last_update_at": "2026-12-27T16:40:24+00:00",
     "what_is_not_verified": "כוונות התגובה הצבאית המעשית של חיזבאללה בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_70a080a95a9a24be",
       "url": "https://english.almanar.com.lb/article/168412/",
       "published_at": "2026-12-27T15:26:06+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_70a080a95a9a24be",
       "url": "https://www.bbc.co.uk/news/videos/cmjrr8nyyrjyo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-27T16:40:24+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_9d7e29849634366d",
       "url": "https://english.almanar.com.lb/article/168382/",
       "published_at": "2026-12-27T14:04:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12271716-04",
     "title": "ירי ארטילרי ישראלי ופגיעה בתשתיות מים וחשמל בדרום סוריה",
     "summary": "הפגזה ישראלית השביתה תחנת שאיבת מים המשרתת תושבים בקוניטרה וגרמה לניתוקי חשמל בכפרים סמוכים.",
     "axis": "ישראל–סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T12:09:47+00:00",
     "last_update_at": "2026-12-27T12:09:47+00:00",
     "what_is_not_verified": "היקף הנפגעים או קיומם של יעדים צבאיים במקום",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-shelling-disables-water-station-serving-15-000-in-southern-syria/4172451",
       "published_at": "2026-12-27T12:09:47+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות לא רשמיות בדבר מיקום הימצאו של רמטכ\"ל חיזבאללה בדירת מאהבת בעת החיסול",
    "מסר לכאורה שהועבר מטורקיה לישראל",
    "אופי ומועד התגובה הצבאית המתוכננת של חיזבאללה בעקבות החיסול"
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
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "הסרת איומים מיידיים על כוחות צה\"ל ואזרחי ישראל",
      "פגיעה במערכי ייצור ואחסון אמצעי לחימה של ארגון הטרור חיזבאללה"
     ],
     "inferred": [
      "ביסוס חופש פעולה התקפי וסיכולי שגרתי בלבנון תחת הממשלה החדשה ללא תלות בהפסקת האש",
      "הפעלת לחץ מרבי על הנהגת חיזבאללה ואיראן באמצעות פגיעה בצמרת הפיקוד"
     ],
     "forecast": [
      "המשך סיכולים ממוקדים ותקיפת תשתיות נשק מדויק ככל שיזוהו התארגנויות התקפיות"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך ההתנגדות והגנה על אדמת לבנון ועמה",
      "השארת כל האפשרויות פתוחות למניעת קביעת משוואות כוח חדשות בידי ישראל"
     ],
     "inferred": [
      "שמירה על מאזן הרתעה מינימלי תוך הימנעות מגלישה למלחמה כוללת",
      "התמודדות עם שחיקה פוליטית פנימית בלבנון ומניעת פירוקו מנשקו על ידי הממשל הלבנוני"
     ],
     "forecast": [
      "ניסיון להגיב באופן מדוד ומתוחם שלא יגרור תגובה ישראלית שתערער כליל את מעמדו"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/168382/",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/israeli-shelling-disables-water-station-serving-15-000-in-southern-syria/4172451",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/cmjrr8nyyrjyo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/hezbollah-commander-killed-near-beirut",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-strike-injures-two-rescue-workers-lebanon",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/israels-eisenkot-resumes-assassinations-and-strikes-lebanon",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135994",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25915",
     "accessed_at": "2026-12-27T17:16:39+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T01:00:44+00:00",
  "changes": {
   "NORTH-12271716-01": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "תקיפה ישראלית נגד רמטכ\"ל חיזבאללה מדרום לביירות",
    "score": 0.65
   },
   "NORTH-12271716-02": {
    "kind": "new"
   },
   "NORTH-12271716-03": {
    "kind": "possible",
    "prev": "חסימת דרכי הגישה לנמל התעופה בביירות ושיבוש טיסות בידי תומכי חיזבאללה",
    "score": 0.467
   },
   "NORTH-12271716-04": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "תקרית ירי ותגובה ארטילרית סמוך למוצב צה\"ל בדרום סוריה",
    "score": 0.65
   }
  }
 }
};
