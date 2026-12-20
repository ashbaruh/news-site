/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-20T0343__yemen-202612200343.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-20T03:43:43+00:00",
   "window": {
    "from": "2026-12-19T03:43:43+00:00",
    "to": "2026-12-20T03:43:43+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612200343"
   },
   "summary": "העימות בין הקואליציה בהובלת ערב הסעודית לבין החות'ים הסלים לחילופי מהלומות ישירים, הכוללים תקיפות נגד נמלים ותשתיות לצד שיגורי טילים לעבר שטח סעודיה. במקביל להחרפת האיומים ההדדיים במרחב הים האדום, נמשכת לחימה קרקעית עזה בתוך תימן שבה החות'ים לוחצים את כוחות הממשלה ומרחיבים את אחיזתם במחוז תעז. המצב מעיד על קריסה מוחלטת של ההבנות הקודמות ועל התרחבות פוטנציאל הפגיעה בנתיבי שיט ובמתקני אנרגיה אסטרטגיים.",
   "fronts": [
    {
     "name": "חזית תימן - ערב הסעודית",
     "status": "הסלמה הכוללת שיגור טילי שיוט וכטב\"מים לעבר יעדים בריאד ובג'אזאן לצד תקיפות אוויריות בצנעא"
    },
    {
     "name": "חזית הים האדום ונמל ראס עיסא",
     "status": "מתיחות גבוהה בעקבות סיכול כלי שיט בנמל ראס עיסא ואיומי תגובה חות'יים על נמלי סעודיה"
    },
    {
     "name": "חזית פנים-תימן (מחוז תעז)",
     "status": "לחימה פעילה והתקדמות חות'ית המצמצמת את אחיזת כוחות הממשלה במחוז"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12200343-01",
     "title": "פעולת הקואליציה בנמל ראס עיסא נגד כלי שיט ומאגרי ציוד",
     "summary": "הקואליציה בהובלת סעודיה פעלה נגד שלושה כלי שיט ותקפה מתקני אחסון בנמל ראס עיסא שבמערב תימן, בטענה שהפרו נהלים ושימשו להברחה עבור החות'ים.",
     "axis": "תימן - ים סוף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T17:41:21+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:41:21+00:00",
     "last_update_at": "2026-12-20T02:39:09+00:00",
     "what_is_not_verified": "מידת הפגיעה המדויקת בכלי השיט ובמתקנים וסוג הציוד שהוברח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation/",
       "published_at": "2026-12-20T02:39:09+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-threaten-strike-saudi-red-sea-ports-coalition-downs-cruise",
       "published_at": "2026-12-20T00:57:06+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation",
       "published_at": "2026-12-19T20:46:36+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158023",
       "published_at": "2026-12-19T19:21:42+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      }
     ]
    },
    {
     "id": "YEMEN-12200343-02",
     "title": "החות'ים מאיימים לתקוף נמלים סעודיים בים סוף וקוראים לפינויים",
     "summary": "בעקבות התקיפה בנמל ראס עיסא, פרסמו החות'ים איומים לפגוע בנמלי הים האדום של ערב הסעודית וקראו לפינוי מידי שלהם.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:41:21+00:00",
     "last_update_at": "2026-12-20T02:39:09+00:00",
     "what_is_not_verified": "יכולת המימוש המידית של האיום לפגיעה בנמלים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation/",
       "published_at": "2026-12-20T02:39:09+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-threaten-strike-saudi-red-sea-ports-coalition-downs-cruise",
       "published_at": "2026-12-20T00:57:06+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation",
       "published_at": "2026-12-19T20:46:36+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/19/houthis-claim-strikes-on-saudi-power-stations-urge-port-evacuations?traffic_source=rss",
       "published_at": "2026-12-19T20:02:06+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12200343-03",
     "title": "יירוט טיל שיוט וכטב\"ם חות'יים ששוגרו לעבר אזור ריאד",
     "summary": "כוחות הקואליציה יירטו והשמידו טיל שיוט וכלי טיס בלתי מאויש ששיגרו החות'ים בכיוון אזור הבירה הסעודית ריאד.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T17:41:21+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:41:21+00:00",
     "last_update_at": "2026-12-20T00:57:06+00:00",
     "what_is_not_verified": "האם היו נזקים או נפגעים משברי היירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-threaten-strike-saudi-red-sea-ports-coalition-downs-cruise",
       "published_at": "2026-12-20T00:57:06+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158028",
       "published_at": "2026-12-19T20:47:03+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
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
     "id": "YEMEN-12200343-04",
     "title": "תקיפות חות'יות נגד תשתיות חשמל ואנרגיה במחוז ג'אזאן",
     "summary": "החות'ים שיגרו תקיפות לעבר תחנות כוח וחלוקת חשמל באזור ג'אזאן, ובהן תחנת אל-מדאיא, וטענו שגרמו להפסקת חשמל ולנזק כבד.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T14:03:07+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T14:03:07+00:00",
     "last_update_at": "2026-12-19T20:02:06+00:00",
     "what_is_not_verified": "מידת הנזק הממשית לתחנות הכוח והיקף הפסקות החשמל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/19/houthis-claim-strikes-on-saudi-power-stations-urge-port-evacuations?traffic_source=rss",
       "published_at": "2026-12-19T20:02:06+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158004",
       "published_at": "2026-12-19T16:18:15+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50577",
       "published_at": "2026-12-19T14:04:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-hit-power-station-saudi-arabia-second-time",
       "published_at": "2026-12-19T14:03:07+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, ערב הסעודית",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "YEMEN-12200343-05",
     "title": "תקיפות אוויריות בצנעא המיוחסות לקואליציה הסעודית",
     "summary": "כלי טיס תקפו כביש ראשי ותחנת דלק מצפון לצנעא. גורמים חות'יים דיווחו על הרוגים ופצועים והאשימו את ערב הסעודית, בעוד הקואליציה לא דיווחה על תקיפות בעיר.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T09:06:18+00:00",
     "last_update_at": "2026-12-19T20:02:06+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק (דיווחים שנעים בין 7 ל-10 הרוגים) וזהות הגורם התוקף בהיעדר אישור סעודי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/19/houthis-claim-strikes-on-saudi-power-stations-urge-port-evacuations?traffic_source=rss",
       "published_at": "2026-12-19T20:02:06+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa",
       "published_at": "2026-12-19T17:41:21+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-saudi-strikes-kill-seven-sanaa",
       "published_at": "2026-12-19T15:21:26+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50575",
       "published_at": "2026-12-19T12:20:57+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/violence-erupts-protests-against-new-israeli-government",
       "published_at": "2026-12-19T09:06:18+00:00"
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
     "id": "YEMEN-12200343-06",
     "title": "התרחבות שליטת החות'ים ונפגעים אזרחיים במחוז תעז",
     "summary": "החות'ים העמיקו את שליטתם ברוב שטחו של מחוז תעז מול כוחות הממשלה. במקביל דווח על ירי צלפים והפגזות חות'יות שגרמו למותם של שני ילדים ולפציעת שישה אזרחים.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T13:48:15+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T13:48:15+00:00",
     "last_update_at": "2026-12-19T20:47:41+00:00",
     "what_is_not_verified": "אחוזי השליטה המדויקים על הקרקע במחוז תעז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158029",
       "published_at": "2026-12-19T20:47:41+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135520",
       "published_at": "2026-12-19T13:48:15+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    }
   ],
   "not_verified": [
    "טענת החות'ים בדבר היקף ההרוגים והפצועים בתקיפה המיוחסת לסעודיה בצנעא",
    "מידת הנזק הממשית והפסקות החשמל שנגרמו בתחנות הכוח באזור ג'אזאן",
    "הטענה לפגיעה במתקן נפט סעודי מעבר לפגיעה בתחנות חלוקת חשמל",
    "האחוז המדויק של שליטת החות'ים במחוז תעז"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "תקיפת מתקני אנרגיה סעודיים ופגיעה בנמלי הים האדום של ערב הסעודית בתגובה לפעולותיה",
      "דרישה לפינוי מידי של נמלי הים האדום בסעודיה"
     ],
     "inferred": [
      "יצירת מאזן הרתעה מול הקואליציה על ידי איום ישיר על תשתיות קריטיות וסחר ימי",
      "השלמת ההשתלטות הקרקעית על מחוז תעז כדי לאיים על מעוז הממשלה בעדן"
     ],
     "forecast": [
      "המשך ניסיונות שיגור של טילים וכטב\"מים לעבר מתקנים כלכליים בדרום ובמרכז סעודיה",
      "החרפת האיומים ואפשרות לפעולות הטרדה נגד כלי שיט ונמלים בים סוף"
     ]
    },
    {
     "actor": "הקואליציה בהובלת ערב הסעודית וממשלת תימן",
     "declared": [
      "סיכול הברחות ומשאבים חיוניים המגיעים לחות'ים ללא היתר דרך נמלי הים האדום",
      "הגנה על שטח סעודיה ויירוט איומי טילים וכטב\"מים המשוגרים לעבר עריה"
     ],
     "inferred": [
      "הידוק המצור הימי על הנמלים שבשליטת החות'ים כדי לצמצם את התעצמותם הצבאית",
      "בלימת הלחץ הצבאי החות'י על מוקדי השלטון של ממשלת תימן בדרום המדינה"
     ],
     "forecast": [
      "הגברת פעילות האכיפה והתקיפות נגד תנועת כלי שיט חשודים במרחב נמל ראס עיסא",
      "המשך פעולות סיכול אוויריות ממוקדות במידה שיימשכו השיגורים לעבר שטח סעודיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/19/houthis-claim-strikes-on-saudi-power-stations-urge-port-evacuations?traffic_source=rss",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/yemens-houthis-threaten-saudi-ports-after-ras-isa-operation/",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-saudi-strikes-kill-seven-sanaa",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/violence-erupts-protests-against-new-israeli-government",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158029",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135520",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50575",
     "accessed_at": "2026-12-20T03:43:43+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T15:38:54+00:00",
  "changes": {
   "YEMEN-12200343-01": {
    "kind": "new"
   },
   "YEMEN-12200343-02": {
    "kind": "new"
   },
   "YEMEN-12200343-03": {
    "kind": "new"
   },
   "YEMEN-12200343-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפות טילים וכטב\"מים חות'יים לעבר מתקני אנרגיה בסעודיה",
    "score": 1.0
   },
   "YEMEN-12200343-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוויריות בצנעא המיוחסות לקואליציה בהובלת סעודיה",
    "score": 1.0
   },
   "YEMEN-12200343-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "התקדמות כוחות החות'ים במחוז תעז ולחימה מול כוחות הממשלה",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-20T0340__iran-202612200340.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-20T03:40:45+00:00",
   "window": {
    "from": "2026-12-19T03:40:45+00:00",
    "to": "2026-12-20T03:40:45+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612200340"
   },
   "summary": "העימות בין איראן לבין ארה\"ב וישראל מתמקד בשיבוש חריף של נתיבי השיט במצר הורמוז לצד לוחמה כלכלית ומצור ימי אמריקאי. טהראן מגיבה בצעדי הרתעה ובפגיעה במכליות נפט כדי ללחוץ על הכלכלה העולמית, בעוד ארה\"ב מחזקת את התמיכה הצבאית בישראל. במקביל, בצדדים השונים נרשמת מחלוקת פוליטית ופנימית סביב ניהול המערכה והמשך הפעלת הכוח.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "הסלמה ימית הכוללת פגיעה במכליות נפט, איומים בהגברת הניטור ושיבוש מעבר סחורות"
    },
    {
     "name": "איראן - ארה\"ב",
     "status": "מצור ימי מתמשך, איומים הדדיים בהסלמה צבאית ומחלוקת פוליטית פנימית בוושינגטון"
    },
    {
     "name": "ישראל - איראן",
     "status": "עימות בעצימות גבוהה הכולל תקיפות הדדיות בעבר, היערכות מדינית חדשה והצטיידות צבאית"
    }
   ],
   "events": [
    {
     "id": "IRAN-12200340-01",
     "title": "פיצוצים ופגיעה בארבע מכליות נפט במצר הורמוז",
     "summary": "חיל הים של משמרות המהפכה טען כי ארבע מכליות עלו באש עקב פיצוצים בעת העברות נפט, בעוד מומחים וניתוחי תקשורת מייחסים את הפגיעות לתקיפות טילים וכטבמים איראניים ולא למוקשים ימיים כפי שנטען.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T09:30:23+00:00",
     "last_update_at": "2026-12-20T01:58:04+00:00",
     "what_is_not_verified": "הסיבה המדויקת לפיצוצים (מוקשים ימיים מול פגיעות טילים או כטבמים) ושמות כלי השיט שנפגעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_599fc76db5c1f043",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-says-four-tankers-fire-hormuz-after-explosions",
       "published_at": "2026-12-20T01:58:04+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_599fc76db5c1f043",
       "url": "https://www.iranintl.com/en/202612197211",
       "published_at": "2026-12-19T16:54:10+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_599fc76db5c1f043",
       "url": "https://en.irna.ir/news/86354454/IRGC-says-two-more-violating-vessels-hit-naval-mines-in-Strait",
       "published_at": "2026-12-19T16:52:34+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_599fc76db5c1f043",
       "url": "https://t.me/abualiexpress/135510",
       "published_at": "2026-12-19T11:05:26+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_599fc76db5c1f043",
       "url": "https://www.al-monitor.com/originals/2026/12/ships-hormuz-hit-strikes-not-mines-sources-afp-analysis",
       "published_at": "2026-12-19T09:30:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12200340-02",
     "title": "משמרות המהפכה הכריזו על החמרת הפיקוח והצעדים נגד מכליות נפט",
     "summary": "איראן הזהירה כלי שיט שמבצעים העברות נפט מספינה לספינה מפני צעדים תקיפים ומעקב מודיעיני מוגבר תחת שלב חדש של ניטור חכם.",
     "axis": "מצר הורמוז",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T01:58:04+00:00",
     "last_update_at": "2026-12-20T01:58:04+00:00",
     "what_is_not_verified": "אופן הפעלת הפיקוח החכם והיקף האכיפה המעשי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-says-four-tankers-fire-hormuz-after-explosions",
       "published_at": "2026-12-20T01:58:04+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12200340-03",
     "title": "אזהרות איראניות לארצות הברית מפני חידוש הלחימה",
     "summary": "בכירים צבאיים ומדיניים בטהראן הזהירו מפני סכנות מוגברות ומחיר דמים כבד עבור אזרחים אמריקאים אם וושינגטון תחדש את התוקפנות הצבאית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T12:46:06+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:46:06+00:00",
     "last_update_at": "2026-12-20T00:00:26+00:00",
     "what_is_not_verified": "לא מאומת האם מדובר בהתרעה קונקרטית או בהצהרות הרתעה שגרתיות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_005080bacc1ebdd7",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/20/iran-war-live-tehran-warns-us-of-greater-risks-if-fighting-resumes?traffic_source=rss",
       "published_at": "2026-12-20T00:00:26+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_005080bacc1ebdd7",
       "url": "https://en.irna.ir/news/86354257/Iran-s-top-commander-warns-American-public-of-human-cost-of-any",
       "published_at": "2026-12-19T12:46:06+00:00"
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
     "id": "IRAN-12200340-04",
     "title": "טענת איראן על תפיסת כלי נשק מוברחים מארצות הברית",
     "summary": "משרד המודיעין האיראני הודיע על תפיסת קרוב לחמש מאות כלי נשק מוברחים בתוך חודש, תוך האשמת ארצות הברית בחימוש מתנגדי משטר.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T23:44:32+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T23:44:32+00:00",
     "last_update_at": "2026-12-19T23:44:32+00:00",
     "what_is_not_verified": "הטענה בדבר מעורבות ישירה של ארצות הברית בהברחת כלי הנשק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/19/iran-claims-the-us-is-arming-dissidents-is-it-true?traffic_source=rss",
       "published_at": "2026-12-19T23:44:32+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12200340-05",
     "title": "קידום עסקת נשק אמריקאית לישראל לקראת פגישת מנהיגים",
     "summary": "ממשל טראמפ הודיע לקונגרס על קידום עסקת מכירת נשק לישראל בהיקף של שבעה מיליארד דולרים, הכוללת נשק התקפי ומיירטים, לקראת פגישה עם ראש הממשלה הישראלי.",
     "axis": "ישראל - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:24:17+00:00",
     "last_update_at": "2026-12-19T12:24:17+00:00",
     "what_is_not_verified": "מועד האספקה המדויק ואישור סופי מול התנגדויות בקונגרס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/trump-pushes-through-7bn-israel-arms-package-despite-democratic-opposition",
       "published_at": "2026-12-19T12:24:17+00:00"
      }
     ],
     "places": [
      {
       "name": "וושינגטון, ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    },
    {
     "id": "IRAN-12200340-06",
     "title": "השפעת המצור הימי האמריקאי והמלחמה על משק האנרגיה באיראן",
     "summary": "רשויות איראן הודיעו על צמצום שעות העבודה במשרדי הממשלה עקב מחסור חריף באנרגיה והשפעות המצור הימי האמריקאי והמלחמה.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T04:33:17+00:00",
     "last_update_at": "2026-12-19T11:33:47+00:00",
     "what_is_not_verified": "היקף ההשבתה של בתי ספר ומשרדים בשבועות הקרובים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612198441",
       "published_at": "2026-12-19T11:33:47+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612188561",
       "published_at": "2026-12-19T04:33:17+00:00"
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
     "id": "IRAN-12200340-07",
     "title": "הובלת שרידי מטוס קרב איראני שהושמד באספהאן",
     "summary": "משאית הובילה שרידי מטוס קרב בכביש מהיר באספהאן, אשר ככל הנראה נפגע בתקיפות ישראליות קודמות על בסיס חיל האוויר באזור.",
     "axis": "ישראל - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T04:51:37+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T04:51:37+00:00",
     "last_update_at": "2026-12-19T04:51:37+00:00",
     "what_is_not_verified": "המועד המדויק והגורם שהוביל להשמדת כלי הטיס (נרשם כמשוער)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50568",
       "published_at": "2026-12-19T04:51:37+00:00"
      }
     ],
     "places": [
      {
       "name": "אספהאן, איראן",
       "lat": 32.6708,
       "lon": 51.665
      }
     ]
    },
    {
     "id": "IRAN-12200340-08",
     "title": "בדיקת הסנאט האמריקאי לכניסת ארצות הברית למלחמה עם איראן",
     "summary": "יושב ראש ועדת החוץ הנכנס בסנאט הודיע על כוונה לחקור את האופן שבו הנשיא טראמפ הוביל את ארצות הברית למלחמה מול איראן ואת השפעותיה הכלכליות.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T11:46:27+00:00",
     "last_update_at": "2026-12-19T11:46:27+00:00",
     "what_is_not_verified": "לוח הזמנים של החקירה ומסקנותיה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/exclusive-us-senate-will-probe-how-trump-took-us-war-iran-senior-lawmaker-says",
       "published_at": "2026-12-19T11:46:27+00:00"
      }
     ],
     "places": [
      {
       "name": "וושינגטון, ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    }
   ],
   "not_verified": [
    "הטענה האיראנית שספינות במצר הורמוז נפגעו ממוקשים ימיים",
    "מעורבות ישירה של ארצות הברית בהברחת אמצעי לחימה לתוך איראן",
    "נסיבות השמדתו המדויקות של מטוס הקרב שנצפה מובל באספהאן"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "החמרת הפיקוח המודיעיני ונקיטת אמצעים תקיפים נגד ספינות המפרות נהלים ימיים במצר הורמוז",
      "הרתעת ארצות הברית מפני חידוש התוקפנות הצבאית באמצעות אזהרה על אבדות בנפש"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי ואנרגטי על מדינות המערב כדי להביא להסרת המצור הימי והסנקציות",
      "הפגנת שליטה במצרי הורמוז למרות הלחץ הצבאי והקשיים מבית"
     ],
     "forecast": [
      "המשך פעולות ממוקדות נגד מכליות נפט באזור המפרץ כדי לשבש את ייצוא האנרגיה",
      "שמירה על רמת מתיחות גבוהה מול כוחות ארה\"ב כדי למנוע תקיפות מחודשות"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "אספקת מעטפת נשק התקפית והגנתית מקיפה לבעלת בריתה ישראל"
     ],
     "inferred": [
      "שחיקת הכלכלה האיראנית באמצעות מצור ימי וסנקציות לצמצום הכנסותיה",
      "אבטחת חופש השיט הבינלאומי במקביל להכנעת מדיניות השיבוש האיראנית"
     ],
     "forecast": [
      "הגברת הביקורת הפוליטית מבית על ניהול המערכה מול איראן והשפעתה על יוקר המחיה",
      "הידוק שיתוף הפעולה הביטחוני עם ישראל מול האיומים האיראניים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "השגת פתרון ארוך טווח לאיום האיראני כפי שמקדם ראש הממשלה הנכנס"
     ],
     "inferred": [
      "הצטיידות מהירה בחימוש התקפי והגנתי מתקדם מול תרחיש של התחדשות הלחימה",
      "תיאום מהלכים אסטרטגיים עם הממשל האמריקאי לקראת שיחות המנהיגים"
     ],
     "forecast": [
      "המשך היערכות מבצעית לתקיפות נוספות אם יתחדש האיום מצד טהראן",
      "מאבקים פוליטיים פנימיים לגבי יעדי המלחמה מול איראן (הפלת משטר מול הסדרה)"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/19/iran-claims-the-us-is-arming-dissidents-is-it-true?traffic_source=rss",
     "accessed_at": "2026-12-20T03:40:45+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/exclusive-us-senate-will-probe-how-trump-took-us-war-iran-senior-lawmaker-says",
     "accessed_at": "2026-12-20T03:40:45+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612188561",
     "accessed_at": "2026-12-20T03:40:45+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86354257/Iran-s-top-commander-warns-American-public-of-human-cost-of-any",
     "accessed_at": "2026-12-20T03:40:45+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/trump-pushes-through-7bn-israel-arms-package-despite-democratic-opposition",
     "accessed_at": "2026-12-20T03:40:45+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135510",
     "accessed_at": "2026-12-20T03:40:45+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50568",
     "accessed_at": "2026-12-20T03:40:45+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T15:35:07+00:00",
  "changes": {
   "IRAN-12200340-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעה במכליות נפט ושיבוש תנועת השיט במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12200340-02": {
    "kind": "new"
   },
   "IRAN-12200340-03": {
    "kind": "new"
   },
   "IRAN-12200340-04": {
    "kind": "new"
   },
   "IRAN-12200340-05": {
    "kind": "possible",
    "prev": "היערכות לפסגת טראמפ ואיזנקוט לתיאום מטרות הלחימה מול איראן",
    "score": 0.4
   },
   "IRAN-12200340-06": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "החרפת המצוקה האנרגטית באיראן בעקבות המצור הימי האמריקני",
    "score": 1.0
   },
   "IRAN-12200340-07": {
    "kind": "new"
   },
   "IRAN-12200340-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "בדיקת הסנאט האמריקני לגבי המלחמה באיראן ואישור עסקת נשק לישראל",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-20T0342__ukraine-202612200342.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-20T03:42:20+00:00",
   "window": {
    "from": "2026-12-19T03:42:20+00:00",
    "to": "2026-12-20T03:42:20+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612200342"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה כוללת התנגשויות קרקעיות אינטנסיביות לצד מתקפות אוויריות מוגברות ושימוש נרחב בכטב\"מים וטילים. המערכה גולשת יותר ויותר למרחב הימי בים השחור עם פגיעות בספינות סוחר זרות ויירוטי כטב\"מים ליד שטח נאט\"ו, במקביל למאמץ אוקראיני לפגוע בגשר קרים. בציר המדיני והבין-לאומי מועלות טענות לפעולות חבלה רוסיות במדינות אירופיות וקריאות להרחבת הסנקציות על סחר הנפט הימי של רוסיה.",
   "fronts": [
    {
     "name": "ציר פוקרובסק",
     "status": "לחימה כבדה וקרבות מגע רציפים"
    },
    {
     "name": "ציר קוסטיאנטיניבקה",
     "status": "לחימה בעצימות גבוהה עם היתקלויות מרובות"
    },
    {
     "name": "הים השחור ומבואות רומניה",
     "status": "פגיעות בכלי שיט אזרחיים, חדירת כטב\"מים ויירוטים של מטוסי נאט\"ו"
    },
    {
     "name": "חצי האי קרים וגשר קרים",
     "status": "מתקפות טילים וכטב\"מים אוקראיניות מול מערכי נ\"מ רוסיים"
    },
    {
     "name": "זפוריז'יה",
     "status": "תקיפות אוויריות והפצצות רוסיות על מבנים אזרחיים"
    },
    {
     "name": "עורף קריבי ריה ודניפרופטרובסק",
     "status": "תקיפות ממוקדות באמצעות כטב\"מים סילוניים נגד תשתיות תעשייתיות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12200342-01",
     "title": "תקיפות כטב\"מים רוסיים נגד ספינות מסחר ליד סולינה בים השחור",
     "summary": "רומניה האשימה את רוסיה בפגיעה בשלוש ספינות מסחר בים השחור ליד נמל סולינה. אחת הספינות עלתה באש והקברניט שלה נעדר.",
     "axis": "הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T15:03:00+00:00",
     "last_update_at": "2026-12-20T02:20:41+00:00",
     "what_is_not_verified": "רוסיה לא הודתה בביצוע התקיפה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/20/ukraine-war-briefing-romania-has-no-doubt-russia-is-responsible-for-drone-attacks-on-black-sea",
       "published_at": "2026-12-20T02:20:41+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197007-sybiha-attacks-on-ships-off-romania-shows-russia-has-no-intention-of-ending-war.html",
       "published_at": "2026-12-19T23:28:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ck1wrwzzd1vxo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-19T17:22:40+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/romanian-f-16-pilots-shoot-down-drone-over-black-sea/",
       "published_at": "2026-12-19T17:20:59+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068526/",
       "published_at": "2026-12-19T15:03:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סולינה, רומניה",
       "lat": 45.1558,
       "lon": 29.655
      }
     ]
    },
    {
     "id": "UKRAINE-12200342-02",
     "title": "יירוט כטב\"ם על ידי מטוסי אף-16 רומניים בשמי הים השחור",
     "summary": "מטוסי קרב רומניים יירטו כטב\"ם שחדר למרחב האווירי של רומניה מעל הים השחור.",
     "axis": "הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T15:03:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T15:03:00+00:00",
     "last_update_at": "2026-12-20T02:20:41+00:00",
     "what_is_not_verified": "זהות המפעיל של הכטב\"ם שיורט לא צוינה מפורשות בדיווח היירוט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_cf6c0f1fba0725e0",
       "url": "https://www.theguardian.com/world/2026/dec/20/ukraine-war-briefing-romania-has-no-doubt-russia-is-responsible-for-drone-attacks-on-black-sea",
       "published_at": "2026-12-20T02:20:41+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_cf6c0f1fba0725e0",
       "url": "https://kyivindependent.com/romanian-f-16-pilots-shoot-down-drone-over-black-sea/",
       "published_at": "2026-12-19T17:20:59+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_729821cf0d75ea73",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068526/",
       "published_at": "2026-12-19T15:03:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12200342-03",
     "title": "תקיפות אוויריות רוסיות על יעדים אזרחיים בזפוריז'יה",
     "summary": "תקיפות של חיל האוויר הרוסי על מבני מגורים ומבנים בעיר זפוריז'יה גרמו למספר הרוגים ועשרות פצועים במועדים שונים.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T16:09:00+00:00",
     "last_update_at": "2026-12-20T02:20:41+00:00",
     "what_is_not_verified": "סתירה במספרי הנפגעים המדויקים בין הדיווחים השונים (2 או 3 הרוגים, בין 8 ל-20 פצועים).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_105c07e04195be94",
       "url": "https://www.theguardian.com/world/2026/dec/20/ukraine-war-briefing-romania-has-no-doubt-russia-is-responsible-for-drone-attacks-on-black-sea",
       "published_at": "2026-12-20T02:20:41+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_105c07e04195be94",
       "url": "https://kyivindependent.com/russian-airstrikes-kill-3-injure-20-in-zaporizhzhia/",
       "published_at": "2026-12-20T01:53:14+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_105c07e04195be94",
       "url": "https://www.ukrinform.net/rubric-ato/4197115-russian-attack-on-zaporizhzhia-kills-one-injures-four.html",
       "published_at": "2026-12-19T19:15:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_105c07e04195be94",
       "url": "https://www.ukrinform.net/rubric-ato/4197105-russian-strike-sets-apartment-building-ablaze-in-zaporizhzhia-injuring-three.html",
       "published_at": "2026-12-19T17:32:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_20b9d5525aa41627",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068530/",
       "published_at": "2026-12-19T16:09:00+00:00"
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
     "id": "UKRAINE-12200342-04",
     "title": "פגיעה באתר דתי היסטורי באי חורטיצה",
     "summary": "תקיפה רוסית הציתה כנסיית עץ היסטורית באי חורטיצה שבזפוריז'יה, ונמצאו במקום רסיסי כטב\"ם.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:26:01+00:00",
     "last_update_at": "2026-12-19T12:26:01+00:00",
     "what_is_not_verified": "אין אימות עצמאי לזיהוי הרסיסים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_2f5162542f4330db",
       "url": "https://www.theguardian.com/world/video/2026/dec/19/fire-engulfs-historic-ukraine-church-after-reported-russian-strike-video",
       "published_at": "2026-12-19T12:26:01+00:00"
      }
     ],
     "places": [
      {
       "name": "חורטיצה, זפוריז'יה, אוקראינה",
       "lat": 47.8194,
       "lon": 35.102
      }
     ]
    },
    {
     "id": "UKRAINE-12200342-05",
     "title": "מתקפה אוקראינית באמצעות טילים וכטב\"מים על גשר קרים",
     "summary": "דווח על תקיפה מסיבית של כוחות אוקראינה נגד גשר קרים באמצעות כטב\"מים וטילים, לצד פעילות מערכות הגנה אווירית רוסיות.",
     "axis": "קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T23:47:52+00:00",
     "last_update_at": "2026-12-20T00:28:27+00:00",
     "what_is_not_verified": "היקף הנזק המדויק או תוצאות הפגיעות בגשר אינם מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50595",
       "published_at": "2026-12-20T00:28:27+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/explosions-reported-near-crimean-bridge-amid-suspected-renewed-attack/",
       "published_at": "2026-12-20T00:14:35+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50593",
       "published_at": "2026-12-19T23:47:52+00:00"
      }
     ],
     "places": [
      {
       "name": "גשר קרים",
       "lat": 45.2786,
       "lon": 36.5393
      }
     ]
    },
    {
     "id": "UKRAINE-12200342-06",
     "title": "טענות רוסיות לפגיעות אוקראיניות במחוז דונייצק ובמחוז בריאנסק",
     "summary": "כלי תקשורת רוסיים דיווחו על 11 הפגזות אוקראיניות בדונייצק ועל פגיעת כטב\"ם בכפר קיסטר שבמחוז בריאנסק שגרמה למות אדם.",
     "axis": "דונבאס והגבול הרוסי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:56:34+00:00",
     "last_update_at": "2026-12-19T22:51:01+00:00",
     "what_is_not_verified": "אין אימות בלתי תלוי לטענות הרוסיות הרשמיות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2238393",
       "published_at": "2026-12-19T22:51:01+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2238345",
       "published_at": "2026-12-19T17:56:34+00:00"
      }
     ],
     "places": [
      {
       "name": "דונייצק",
       "lat": 48.0159,
       "lon": 37.8013
      },
      {
       "name": "קיסטר, בריאנסק, רוסיה",
       "lat": 52.411,
       "lon": 33.099
      }
     ]
    },
    {
     "id": "UKRAINE-12200342-07",
     "title": "תקיפות אוקראיניות על שלוש מטרות תשתית רוסיות בחרסון, דונייצק ורוסטוב",
     "summary": "המטה הכללי של צבא אוקראינה הודיע על פגיעה ביחידת תיקונים בחרסון, עמדת פיקוד כטב\"מים בדונייצק וריכוז כוחות במחוז רוסטוב שברוסיה.",
     "axis": "מזרח ודרום אוקראינה / רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T16:38:00+00:00",
     "last_update_at": "2026-12-19T16:38:00+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים הממשיים בצד הרוסי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_4e70671d3fba6210",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068531/",
       "published_at": "2026-12-19T16:38:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קטריניבקה, דונייצק, אוקראינה",
       "lat": 47.8749,
       "lon": 37.3442
      },
      {
       "name": "דונייצק, רוסטוב, רוסיה",
       "lat": 48.3383,
       "lon": 39.9509
      }
     ]
    },
    {
     "id": "UKRAINE-12200342-08",
     "title": "תקיפת כטב\"ם נגד רכב פינוי של ארגון צדקה בדונייצק",
     "summary": "כוחות רוסיים תקפו באמצעות כטב\"ם רכב של צוות הפינוי מארגון מלאכי הישועה במחוז דונייצק.",
     "axis": "דונייצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:42:00+00:00",
     "last_update_at": "2026-12-19T17:42:00+00:00",
     "what_is_not_verified": "מצב הנפגעים מהתקיפה לא פורט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197106-russian-drone-strikes-angels-of-salvation-evacuation-teams-vehicle-in-donetsk-region.html",
       "published_at": "2026-12-19T17:42:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12200342-09",
     "title": "תקיפות כפולות נגד מתקן תעשייתי בקריבי ריה",
     "summary": "מתקן תעשייתי בקריבי ריה הותקף פעמיים במהלך היום על ידי כוחות רוסיים, בין היתר באמצעות כטב\"ם סילוני.",
     "axis": "דניפרופטרובסק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T09:21:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T16:53:00+00:00",
     "last_update_at": "2026-12-19T16:53:00+00:00",
     "what_is_not_verified": "שם המתקן והיקף הנזק לא פורסמו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_75a7db935956cf7b",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068532/",
       "published_at": "2026-12-19T16:53:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קריבי ריה, אוקראינה",
       "lat": 47.9103,
       "lon": 33.3918
      }
     ]
    },
    {
     "id": "UKRAINE-12200342-10",
     "title": "הגשת כתב אישום באוקראינה בגין חיסול מפקד צבאי בקייב",
     "summary": "שירות הביטחון האוקראיני הגיש כתב אישום נגד אדם ממוצא רוסי שנמלט לבלארוס, בחשד שהניח מטען חבלה ברכב בהוראת המודיעין הרוסי.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T15:59:59+00:00",
     "last_update_at": "2026-12-19T18:33:48+00:00",
     "what_is_not_verified": "זהות החשוד המדויקת שטרם פורסמה רשמית בשמו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_7ddd2c503611f288",
       "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-charges-man-over-kyiv-car-bomb-that-killed-military-commander",
       "published_at": "2026-12-19T18:33:48+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_7ddd2c503611f288",
       "url": "https://www.bbc.co.uk/news/articles/cm62p2r1109wo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-19T15:59:59+00:00"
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
     "id": "UKRAINE-12200342-11",
     "title": "התפטרות ולרי זלוז'ני מתפקיד שגריר אוקראינה בבריטניה",
     "summary": "מפקד הצבא לשעבר של אוקראינה, ולרי זלוז'ני, התפטר מתפקידו כשגריר בבריטניה לאחר סקר שהציג אותו כיריב פוליטי מוביל לנשיא.",
     "axis": "זירה דיפלומטית ופוליטית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T15:44:06+00:00",
     "last_update_at": "2026-12-19T15:44:06+00:00",
     "what_is_not_verified": "סיבת ההתפטרות הרשמית מפיו של זלוז'ני עצמו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-valerii-zaluzhnyi-resigns-uk-ambassador",
       "published_at": "2026-12-19T15:44:06+00:00"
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
     "id": "UKRAINE-12200342-12",
     "title": "ייחוס פיצוץ מפעל חומרי הנפץ בסרביה למודיעין הרוסי",
     "summary": "הערכת קהילת המודיעין של ארה\"ב קובעת כי המודיעין הצבאי הרוסי אחראי לפיצוצים במפעל חומרי הנפץ פרבה איסקרה בסרביה שסיפק נשק בעקיפין לאוקראינה.",
     "axis": "אירופה ומבצעי חבלה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T17:53:53+00:00",
     "last_update_at": "2026-12-19T18:21:00+00:00",
     "what_is_not_verified": "האם ממשלת רוסיה מודה במעורבות או שמא מדובר בהערכה בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068537/",
       "published_at": "2026-12-19T18:21:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/us-intelligence-believes-russian-spies-behind-massive-blasts-at-serbian-defense-plant-sources-tell-nyt/",
       "published_at": "2026-12-19T17:53:53+00:00"
      }
     ],
     "places": [
      {
       "name": "באריץ', סרביה",
       "lat": 44.6516,
       "lon": 20.2584
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים הכולל בתקיפות הרוסיות בזפוריז'יה עקב סתירה בין הדיווחים",
    "מידת הנזק המדויקת שנגרמה לגשר קרים במתקפה הנוכחית",
    "האחריות הרוסית הישירה לפיצוץ במפעל חומרי הנפץ בסרביה (הערכת מודיעין ללא נטילת אחריות)",
    "גורם השריפה שפרצה במתקן התעשייה הביטחונית בצרפת"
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
     "value": 1.0704,
     "unit": "USD",
     "change_pct": -0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "דרישה להטלת איסור מוחלט על שירותים ימיים להובלת נפט רוסי",
      "השבת כ-2,000 אזרחים אוקראינים הכלואים ברוסיה",
      "הגנה על חופש השיט והצגת התקיפות הימיות של רוסיה כהוכחה לחוסר רצונה בסיום המלחמה"
     ],
     "inferred": [
      "שיבוש קווי האספקה הלוגיסטיים של הצבא הרוסי באמצעות פגיעה בגשר קרים ומתקני פיקוד ותיקונים",
      "גרירת מעורבות דיפלומטית וביטחונית חזקה יותר של מדינות אירופה ונאט\"ו"
     ],
     "forecast": [
      "המשך שימוש גובר ברחפני FPV וכטב\"מים בעומק השטחים שבשליטה רוסית"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "סיכול כטב\"מים וטילים מעל הים השחור, בלגורוד ובריאנסק",
      "טענה לפגיעות אוקראיניות בריכוזי אוכלוסייה בדונייצק ובזפורוז'יה"
     ],
     "inferred": [
      "פגיעה במרחב הסחר הימי של אוקראינה בים השחור והרתעת חברות ספנות זרות",
      "שחיקת תשתיות תעשייתיות ואזרחיות בערי אוקראינה במטרה להפעיל לחץ פסיכולוגי וכלכלי",
      "ביצוע מבצעי חבלה ושיבוש של שרשראות אספקה ביטחוניות באירופה"
     ],
     "forecast": [
      "המשך הלחץ ההתקפי בחזיתות דונבאס וזפוריז'יה לצד הרחבת השימוש בכטב\"מים מתקדמים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cm62p2r1109wo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-20T03:42:20+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-valerii-zaluzhnyi-resigns-uk-ambassador",
     "accessed_at": "2026-12-20T03:42:20+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/us-intelligence-believes-russian-spies-behind-massive-blasts-at-serbian-defense-plant-sources-tell-nyt/",
     "accessed_at": "2026-12-20T03:42:20+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068537/",
     "accessed_at": "2026-12-20T03:42:20+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/defense/2238345",
     "accessed_at": "2026-12-20T03:42:20+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50593",
     "accessed_at": "2026-12-20T03:42:20+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4197106-russian-drone-strikes-angels-of-salvation-evacuation-teams-vehicle-in-donetsk-region.html",
     "accessed_at": "2026-12-20T03:42:20+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T15:37:38+00:00",
  "changes": {
   "UKRAINE-12200342-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת כטב\"מים על שלוש ספינות סוחר בים השחור סמוך לרומניה",
    "score": 1.0
   },
   "UKRAINE-12200342-02": {
    "kind": "new"
   },
   "UKRAINE-12200342-03": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "פגיעות רוסיות חוזרות ונשנות בעיר זפוריז'יה וחיזוק מערך ההגנה האווירית",
    "score": 0.817
   },
   "UKRAINE-12200342-04": {
    "kind": "new"
   },
   "UKRAINE-12200342-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפה אוקראינית על גשר קרים והשבתת תנועת הרכבות",
    "score": 1.0
   },
   "UKRAINE-12200342-06": {
    "kind": "new"
   },
   "UKRAINE-12200342-07": {
    "kind": "new"
   },
   "UKRAINE-12200342-08": {
    "kind": "new"
   },
   "UKRAINE-12200342-09": {
    "kind": "new"
   },
   "UKRAINE-12200342-10": {
    "kind": "new"
   },
   "UKRAINE-12200342-11": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "התפטרות ולרי זלוז'ני מתפקיד שגריר אוקראינה בבריטניה",
    "score": 1.0
   },
   "UKRAINE-12200342-12": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-20T0346__north-202612200346.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-20T03:46:40+00:00",
   "window": {
    "from": "2026-12-19T03:46:40+00:00",
    "to": "2026-12-20T03:46:40+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612200346"
   },
   "summary": "הגזרה הצפונית מתאפיינת בחיכוך צבאי מתמשך בדרום לבנון ובמתיחות מדינית-ביטחונית גוברת בתוך לבנון מול כוונות הממשלה לפרק את חיזבאללה מנשקו. במקביל, בסוריה מתמודד הממשל החדש עם השלכות תקיפות ישראליות באזור החיץ שהביאו להרג אנשי או\"ם, ופועל לשיקום תשתיות אזרחיות לצד התמודדות עם איומי טרור בדרום המדינה. ישראל ממשיכה לשמור על נוכחות ברצועת הביטחון בדרום לבנון ולתקוף יעדים להסרת איומים, חרף ההסכמים והלחץ הבינלאומי.",
   "fronts": [
    {
     "name": "דרום לבנון / גבול ישראל-לבנון",
     "status": "פעילות צבאית ישראלית ממוקדת הכוללת תקיפות כטב\"מים, מטוסי קרב וארטילריה מול פעילי חיזבאללה בקרבת אזור הביטחון."
    },
    {
     "name": "ביירות / הפוליטיקה הפנימית בלבנון",
     "status": "הסלמה פוליטית חריפה ומחאות רחוב של תומכי חיזבאללה נגד החלטות ממשלת לבנון לפרוק את הארגון מנשקו."
    },
    {
     "name": "דרום סוריה / אזור החיץ ברמת הגולן",
     "status": "מתיחות דיפלומטית ובינלאומית בעקבות הרג משקיפי אונדו\"ף מירי צה\"ל ודרישות סוריות-נפאליות לחקירה בלתי תלויה."
    },
    {
     "name": "פנים סוריה / דרום המדינה",
     "status": "מאמצי שיקום שלטוני ותחבורתי של הממשל החדש בדמשק מול איומי שרידי דאעש ותקיפות תגמול ירדניות."
    }
   ],
   "events": [
    {
     "id": "NORTH-12200346-01",
     "title": "היערכות חיזבאללה לעצרת ומפגן כוח בביירות מול מטה ראש הממשלה",
     "summary": "תומכי חיזבאללה מתכוננים להפגנה מרכזית בכיכר ריאד א-סולח סמוך למטה ראש הממשלה בביירות, על רקע עימות ממושך עם הממשלה שדורשת לפרק את הארגון מנשקו בעקבות תפיסת חצי טון חומרי נפץ. המזכ\"ל נעים קאסם צפוי לשאת נאום טלוויזיוני בעצרת.",
     "axis": "לבנון - פנים וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T16:05:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T16:05:28+00:00",
     "last_update_at": "2026-12-20T02:44:53+00:00",
     "what_is_not_verified": "היקף ההשתתפות בפועל בעצרת וההשלכות של ההסלמה עליה מאיים הארגון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_afp",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-hold-beirut-rally-chiefs-televised-address-front-pm",
       "published_at": "2026-12-20T02:44:53+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_afp",
       "url": "https://t.me/abualiexpress/135523",
       "published_at": "2026-12-19T16:05:28+00:00"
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
     "id": "NORTH-12200346-02",
     "title": "תקיפה ישראלית והריגת שני אנשי חיזבאללה בדרום לבנון",
     "summary": "צה\"ל ביצע תקיפה מהאוויר בדרום לבנון שבה נהרגו שני פעילי חיזבאללה שנעו על אופנוע סמוך לרצועת הביטחון במרחב א-דמשקיה. גורמי רפואה ומדיה בלבנון דיווחו על חילוץ שתי גופות כתוצאה מהתקיפה.",
     "axis": "ישראל - חיזבאללה / לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:47:27+00:00",
     "last_update_at": "2026-12-19T18:22:26+00:00",
     "what_is_not_verified": "סתירות בדיווחים לגבי כלי הרכב המדויק (אופנוע מול רכב) והמיקום המדויק (א-דמשקיה, אל-ג'רמק או כפר תבנית)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25861",
       "published_at": "2026-12-19T12:47:27+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/164942/",
       "published_at": "2026-12-19T18:22:26+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/164922/",
       "published_at": "2026-12-19T17:45:48+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-strike-kills-two-southern-lebanon",
       "published_at": "2026-12-19T15:59:27+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50576",
       "published_at": "2026-12-19T13:15:04+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/bodies-of-2-people-recovered-after-israeli-strike-in-southern-lebanon/4164618",
       "published_at": "2026-12-19T13:07:15+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135517",
       "published_at": "2026-12-19T12:51:08+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-ג'רמק, לבנון",
       "lat": 33.3883,
       "lon": 35.5403
      },
      {
       "name": "כפר תבנית, לבנון",
       "lat": 33.3519,
       "lon": 35.5186
      }
     ]
    },
    {
     "id": "NORTH-12200346-03",
     "title": "תקיפות חיל האוויר הישראלי וירי ארטילרי בדרום לבנון",
     "summary": "מטוסי קרב ישראליים תקפו בעיירות בית יהון ונבטיה אל-פוקא, ובמקביל בוצע ירי ארטילרי לעבר אל-קנטרה ואזור ואדי אל-חוג'יר בדרום לבנון.",
     "axis": "ישראל - חיזבאללה / לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:37:26+00:00",
     "last_update_at": "2026-12-19T18:22:26+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים בתקיפות אלו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/164942/",
       "published_at": "2026-12-19T18:22:26+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135514",
       "published_at": "2026-12-19T12:37:26+00:00"
      }
     ],
     "places": [
      {
       "name": "נבטיה אל-פוקא, לבנון",
       "lat": 33.3619,
       "lon": 35.4987
      },
      {
       "name": "בית יהון, לבנון",
       "lat": 33.1582,
       "lon": 35.4212
      }
     ]
    },
    {
     "id": "NORTH-12200346-04",
     "title": "דרישת סוריה ונפאל לחקירת או\"ם עצמאית של הרג משקיפי אונדו\"ף",
     "summary": "שרי החוץ של סוריה ונפאל דרשו לפתוח בחקירה עצמאית בהובלת האו\"ם בעקבות ירי ארטילרי ישראלי שהרג ארבעה משקיפי שלום נפאלים ופצע 11 באזור החיץ ברמת הגולן.",
     "axis": "ישראל - סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:21:09+00:00",
     "last_update_at": "2026-12-20T02:15:07+00:00",
     "what_is_not_verified": "ממצאי התחקיר הישראלי הפנימי לעומת דרישת האו\"ם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-hails-un-security-council-condemnation-of-israeli-attack-on-peacekeepers/4164880",
       "published_at": "2026-12-20T02:15:07+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/20/iran-war-live-tehran-warns-us-of-greater-risks-if-fighting-resumes?traffic_source=rss",
       "published_at": "2026-12-20T00:00:26+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syria-nepal-push-ind-un-probe-after-4-peacekeepers-killed",
       "published_at": "2026-12-19T17:23:23+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-nepal-call-for-probe-into-israeli-attack-on-undof/",
       "published_at": "2026-12-19T17:19:59+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/syria-nepal-push-independent-un-probe-israeli-fire-killed-four-peacekeepers",
       "published_at": "2026-12-19T13:46:29+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/top-nepalese-diplomat-demands-full-accountability-for-deaths-of-4-un-peacekeepers-in-syria/4164609",
       "published_at": "2026-12-19T12:52:05+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/nepals-foreign-minister-calls-full-accountability-peacekeepers-killing",
       "published_at": "2026-12-19T12:45:06+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/deadly-israeli-attack-on-un-peacekeepers-in-syria-sets-dangerous-precedent-foreign-minister/4164593",
       "published_at": "2026-12-19T12:21:09+00:00"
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
     "id": "NORTH-12200346-05",
     "title": "תנועת אמל דוחה את החלטת האו\"ם על נסיגת יוניפי\"ל מלבנון",
     "summary": "תנועת אמל הלבנונית הודיעה על דחיית החלטת מועצת הביטחון של האו\"ם בנוגע למתווה נסיגת כוחות יוניפי\"ל בשנת 2027, בטענה שההחלטה מתעלמת מהמשך הכיבוש הישראלי של שטחים בלבנון ואינה דורשת את נסיגת ישראל.",
     "axis": "לבנון - פנים ובינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T10:08:12+00:00",
     "last_update_at": "2026-12-19T12:00:35+00:00",
     "what_is_not_verified": "האם התנגדות אמל תשפיע באופן מעשי על יישום תוכנית הנסיגה של האו\"ם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/unifil-outlines-tasks-for-2027-withdrawal-from-lebanon/4164583",
       "published_at": "2026-12-19T12:00:35+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/lebanons-amal-movement-rejects-un-resolution-on-unifil-withdrawal/4164523",
       "published_at": "2026-12-19T10:08:12+00:00"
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
     "id": "NORTH-12200346-06",
     "title": "ירדן הודיעה על כוונתה להוציא להורג מחבלים שביצעו פיגוע בכנסייה",
     "summary": "ירדן מסרה כי תוציא להורג שלושה מורשעים בפיגוע ירי בכנסייה יוונית-אורתודוקסית באוקטובר שבו נרצחו תשעה בני אדם; בעקבות הפיגוע ביצעה ירדן תקיפות נגד יעדי דאעש בדרום סוריה שהובילו לפגיעה באזרחים ולהקמת ועדת ביטחון משותפת בין ירדן לסוריה.",
     "axis": "סוריה - ירדן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T00:02:47+00:00",
     "last_update_at": "2026-12-20T00:31:04+00:00",
     "what_is_not_verified": "המועד המדויק להוצאה להורג וממצאי הוועדה הביטחונית המשותפת של ירדן וסוריה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/jordan-execute-3-men-over-deadly-church-attack-state-media",
       "published_at": "2026-12-20T00:31:04+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/jordan-execute-three-men-sentenced-death-over-church-shooting",
       "published_at": "2026-12-20T00:02:47+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12200346-07",
     "title": "הצהרות נשיא סוריה לגבי שיקום כלכלי ומיגור מחנות העקורים",
     "summary": "נשיא סוריה אחמד א-שראע הצהיר בישיבת ממשלה כי המדינה חייבת למגר את העוני ולפרק את כל מחנות האוהלים במדינה בתוך שנה, במקביל לחזרת כארבעה מיליון פליטים ועקורים מאז נפילת משטר אסד.",
     "axis": "סוריה - פנים ושיקום",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T14:50:40+00:00",
     "last_update_at": "2026-12-19T14:50:40+00:00",
     "what_is_not_verified": "יכולת הממשל הסורי לעמוד ביעד של סגירת כל מחנות האוהלים תוך שנה בהינתן 5.4 מיליון עקורים שנותרו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syrias-sharaa-calls-government-alleviate-poverty",
       "published_at": "2026-12-19T14:50:40+00:00"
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
     "id": "NORTH-12200346-08",
     "title": "התרחבות פעילות התעופה האזרחית והשיקום של נמלי תעופה בסוריה",
     "summary": "רשות התעופה האזרחית בסוריה דיווחה על הפעלת טיסות מתוזמנות ל-32 יעדים בינלאומיים מדמשק, חלב ודיר א-זור, לצד עבודות לשיקום נמלי התעופה בלטקיה ובקמישלי לקראת פתיחתם המחודשת.",
     "axis": "סוריה - פנים ושיקום",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T16:45:10+00:00",
     "last_update_at": "2026-12-19T16:45:10+00:00",
     "what_is_not_verified": "המועד המדויק לפתיחת נמל התעופה בלטקיה והיענות חברות זרות לטוס לקמישלי ודיר א-זור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_9c4fd2414f46e61d",
       "url": "https://english.enabbaladi.net/archives/2026/12/syrias-airports-serve-32-international-destinations/",
       "published_at": "2026-12-19T16:45:10+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      },
      {
       "name": "קמישלי, סוריה",
       "lat": 37.0496,
       "lon": 41.2307
      }
     ]
    }
   ],
   "not_verified": [
    "סתירה בפרטי כלי הרכב שבו הותקפו אנשי חיזבאללה: אופנוע לפי צה\"ל לעומת רכב לפי סוכנות הידיעות הלבנונית",
    "סתירה במיקום התקיפה בדרום לבנון: א-דמשקיה, אל-ג'רמק או אזור כפר תבנית",
    "נסיבות הפגיעה המדויקות של הפגז הישראלי בעמדת משקיפי האו\"ם ברמת הגולן וממצאי התחקירים השונים",
    "מידת ההתקדמות המעשית של ועדת הביטחון המשותפת בין ירדן לסוריה בנוגע לפגיעה באזרחים בתקיפות נגד דאעש",
    "ההיתכנות הממשית לחיסול כל מאהלי העקורים בסוריה בתוך תקופה של שנה אחת"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "שימוש באמצעי לחימה ובחומרי נפץ לצורך המשך המאבק נגד צה\"ל המחזיק בשטחים בדרום לבנון",
      "הפגנת כוח ציבורית והחרפת מחאות הרחוב כנגד ניסיונות ממשלת לבנון לפרק את הארגון מנשקו"
     ],
     "inferred": [
      "שימור כוחו הצבאי והפוליטי בלבנון ומניעת אובדן השפעתו בעקבות השינויים האזוריים",
      "בלימת יישום ההסכם המחייב את פירוק נשקו באמצעות לחץ ישיר על ממשלת לבנון בביירות"
     ],
     "forecast": [
      "המשך חיכוך מוגבל בדרום לבנון בצד התגברות ההפגנות וחסימות הצירים בביירות עד למציאת פשרה שלטונית"
     ]
    },
    {
     "actor": "ממשלת ישראל / צה\"ל",
     "declared": [
      "פעולה מתמדת להסרת איומים ולמניעת פגיעה באזרחי ישראל ובכוחות צה\"ל, תוך מחויבות להסכם הפסקת האש",
      "פירוק תשתיות צבאיות של חיזבאללה ברצועת הביטחון בדרום לבנון ודרישה לפירוק נשקו המלא בטרם נסיגה"
     ],
     "inferred": [
      "שמירה על חופש פעולה התקפי כנגד התעצמות או התקרבות של חיזבאללה לגבול",
      "הפעלת לחץ צבאי וסביבתי מתמשך בדרום לבנון למניעת חזרת פעילי הארגון לקו המגע"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות כנגד חוליות חמושות וסירוב לנסיגה קרקעית מלאה עד שיוכח פירוק מעשי של חיזבאללה"
     ]
    },
    {
     "actor": "הממשל החדש בסוריה",
     "declared": [
      "דרישה לחקירה בינלאומית עצמאית של האו\"ם להעמדת ישראל לדין בגין הרג משקיפי אונדו\"ף",
      "שיקום כלכלי מהיר, החזרת פליטים, מיגור העוני וסגירת כל מחנות האוהלים במדינה תוך שנה",
      "הרחבת קווי התעופה האזרחית ושיקום שדות התעופה בלטקיה ובקמישלי"
     ],
     "inferred": [
      "ביסוס לגיטימציה בינלאומית וריבונות על ידי שיתוף פעולה עם מוסדות האו\"ם ומדינות זרות",
      "מיקוד מאמצים בייצוב שלטוני וכלכלי פנימי ומניעת הידרדרות לעימות צבאי ישיר מול ישראל"
     ],
     "forecast": [
      "התמקדות בזירה הדיפלומטית נגד ישראל לצד מאמצים מוגברים להשגת סיוע בינלאומי לשיקום התשתיות והכלכלה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/20/iran-war-live-tehran-warns-us-of-greater-risks-if-fighting-resumes?traffic_source=rss",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/164942/",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/syria-nepal-push-independent-un-probe-israeli-fire-killed-four-peacekeepers",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/lebanons-amal-movement-rejects-un-resolution-on-unifil-withdrawal/4164523",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syrias-airports-serve-32-international-destinations/",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/jordan-execute-three-men-sentenced-death-over-church-shooting",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syrias-sharaa-calls-government-alleviate-poverty",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135514",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50576",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25861",
     "accessed_at": "2026-12-20T03:46:40+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T15:41:26+00:00",
  "changes": {
   "NORTH-12200346-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "היערכות חיזבאללה לעצרת מחאה המונית במרכז ביירות",
    "score": 1.0
   },
   "NORTH-12200346-02": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "תקיפה ישראלית מן האוויר וחיסול שני פעילי חיזבאללה בדרום לבנון",
    "score": 1.0
   },
   "NORTH-12200346-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות מטוסי קרב ישראליים בכפרים בדרום לבנון",
    "score": 1.0
   },
   "NORTH-12200346-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דרישת סוריה ונפאל לחקירה בינלאומית עצמאית בעקבות הרג פקחי או\"ם",
    "score": 1.0
   },
   "NORTH-12200346-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אישור החלטת מועצת הביטחון של האו\"ם על סיום מנדט יוניפי\"ל ונסיגה הדרגתית מלבנון",
    "score": 0.65
   },
   "NORTH-12200346-06": {
    "kind": "new"
   },
   "NORTH-12200346-07": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הנחיות נשיא סוריה לשיקום כלכלי וטיפול בעוני בעקבות חזרת עקורים",
    "score": 1.0
   },
   "NORTH-12200346-08": {
    "kind": "new"
   }
  }
 }
};
